import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import Groq from 'groq-sdk';

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post('/api/generate-simulation', async (req, res) => {
  const { idea } = req.body;

  if (!idea || typeof idea !== 'string') {
    return res.status(400).json({ error: 'idea is required' });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // ✅ current Groq model
      response_format: { type: 'json_object' }, // ✅ force valid JSON
      messages: [
        {
          role: 'system',
          content:
            'You are a UI layout generator. ' +
            'You MUST output ONLY valid JSON with this exact shape: ' +
            '{ "elements": [ { "id": string, "type": "button|text|input|container|screen", "x": number, "y": number, "width": number, "height": number, "content": string, "style": { "backgroundColor": string, "color": string, "fontSize": number, "borderRadius": number } } ], "interactions": [] }. ' +
            'No explanations, no markdown, no extra text – just JSON.',
        },
        {
          role: 'user',
          content: `Generate a UI layout for this app idea: ${idea}`,
        },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? '{}';

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('❌ Failed to parse JSON from Groq:', err);
      console.error('Raw text was:', text);
      return res
        .status(500)
        .json({ error: 'Model did not return valid JSON' });
    }

    // Basic safety: make sure structure exists
    if (!Array.isArray(data.elements)) {
      data.elements = [];
    }
    if (!Array.isArray(data.interactions)) {
      data.interactions = [];
    }

    // ✅ send to frontend
    return res.json(data);
  } catch (err) {
    console.error('Groq generation error:', err);
    return res.status(500).json({ error: 'Groq request failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
