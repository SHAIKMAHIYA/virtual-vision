import { Mic, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { startSpeechRecognition } from '../utils/speech';

interface InputAreaProps {
  onIdeaSubmit: (idea: string) => void;
  isGenerating: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({
  onIdeaSubmit,
  isGenerating
}) => {
  const [idea, setIdea] = useState('');
  const [listening, setListening] = useState(false);

  const handleMic = () => {
    setListening(true);
    startSpeechRecognition(text => {
      setIdea(text);
      setListening(false);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;
    onIdeaSubmit(idea.trim());
  };

  return (
    <div className="max-w-4xl mx-auto mb-10">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={idea}
            onChange={e => setIdea(e.target.value)}
            placeholder="Type your app idea here..."
            className="w-full h-32 rounded-3xl bg-white/10 border border-white/20 text-white text-lg p-6 pr-24 resize-none outline-none focus:border-blue-400"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={handleMic}
              className={`p-3 rounded-2xl ${
                listening ? 'bg-red-500 animate-pulse' : 'bg-white/20 hover:bg:white/30'
              }`}
            >
              <Mic size={18} />
            </button>
            <button
              type="button"
              className="p-3 rounded-2xl bg-white/20"
              title="Magic draw (future)"
            >
              <Wand2 size={18} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={!idea.trim() || isGenerating}
          className="w-full py-4 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? 'Generating…' : 'Generate Virtual App'}
        </button>
      </form>
    </div>
  );
};
