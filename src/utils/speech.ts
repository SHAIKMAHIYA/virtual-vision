export const startSpeechRecognition = (
  onResult: (text: string) => void
) => {
  const w = window as any;
  const SpeechRecognition =
    w.SpeechRecognition || w.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert('Speech recognition not supported in this browser');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onerror = () => {
    console.error('Speech recognition error');
  };

  recognition.start();
};
