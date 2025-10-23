// Simplified audio processor using Web Speech API
let recognizer = null;
let recognition = null;

export async function processAudio(audioBlob, preloadOnly = false) {
  // Check if Web Speech API is available
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    throw new Error('Speech recognition not supported in this browser. Please use Chrome or Edge.');
  }

  if (preloadOnly) {
    // No preloading needed for Web Speech API
    return true;
  }

  // For now, we'll use a simple approach
  // In production, you'd want to use the blob directly
  return new Promise((resolve, reject) => {
    try {
      // This is a placeholder - Web Speech API works with live audio
      // not blobs directly. We'll handle this differently.
      resolve('');
    } catch (error) {
      reject(error);
    }
  });
}

// New function for live speech recognition
export function createSpeechRecognizer(onResult, onError) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    onError(new Error('Speech recognition not supported'));
    return null;
  }

  recognition = new SpeechRecognition();
  recognition.lang = 'ta-IN'; // Tamil India
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log('Recognized:', transcript);
    onResult(transcript);
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    onError(event.error);
  };

  recognition.onend = () => {
    console.log('Speech recognition ended');
  };

  return recognition;
}

export function startRecognition(recognition) {
  if (recognition) {
    recognition.start();
    return true;
  }
  return false;
}

export function stopRecognition(recognition) {
  if (recognition) {
    recognition.stop();
  }
}
