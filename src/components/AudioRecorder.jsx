import React, { useState, useRef, useEffect } from 'react';

function AudioRecorder({ onTranscription, isRecording, setIsRecording, targetWord }) {
  const [error, setError] = useState(null);
  const [isSupported, setIsSupported] = useState(true);
  const [permissionState, setPermissionState] = useState('prompt');
  const recognitionRef = useRef(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      setError('Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
    }

    // Check microphone permission
    checkPermissions();

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          console.log('Cleanup error:', e);
        }
      }
    };
  }, []);

  const checkPermissions = async () => {
    try {
      // Request microphone permission first using getUserMedia
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop()); // Stop immediately
      setPermissionState('granted');
      console.log('Microphone permission granted');
    } catch (err) {
      console.error('Permission check failed:', err);
      setPermissionState('denied');
      setError('Microphone permission denied. Please allow microphone access in your browser settings.');
    }
  };

  const startRecording = async () => {
    try {
      setError(null);
      
      // Double-check permission before starting
      if (permissionState !== 'granted') {
        await checkPermissions();
        if (permissionState !== 'granted') {
          setError('Please allow microphone access first');
          return;
        }
      }

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      // Create fresh instance each time
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'ta-IN'; // Tamil India
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onstart = () => {
        console.log('Speech recognition started successfully');
        hasStartedRef.current = true;
        setIsRecording(true);
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        console.log('Recognized:', transcript);
        setIsRecording(false);
        hasStartedRef.current = false;
        onTranscription(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        hasStartedRef.current = false;
        
        if (event.error === 'not-allowed') {
          setError('Microphone blocked! Please:\n1. Click the lock icon in address bar\n2. Set Microphone to "Allow"\n3. Refresh the page (Ctrl+Shift+R)\n4. Try again');
          setPermissionState('denied');
        } else if (event.error === 'no-speech') {
          setError('No speech detected. Please speak clearly and try again.');
        } else if (event.error === 'network') {
          setError('Network error. Speech recognition requires internet connection.');
        } else if (event.error === 'aborted') {
          // User stopped - not really an error
          console.log('Recognition aborted by user');
        } else {
          setError(`Error: ${event.error}`);
        }
      };

      recognitionRef.current.onend = () => {
        console.log('Speech recognition ended');
        if (hasStartedRef.current) {
          setIsRecording(false);
          hasStartedRef.current = false;
        }
      };

      // Start recognition
      console.log('Starting speech recognition...');
      recognitionRef.current.start();

    } catch (err) {
      console.error('Error starting recording:', err);
      setIsRecording(false);
      hasStartedRef.current = false;
      setError('Failed to start: ' + err.message);
    }
  };

  const stopRecordingHandler = () => {
    if (recognitionRef.current && hasStartedRef.current) {
      try {
        recognitionRef.current.stop();
        console.log('Stopping speech recognition...');
      } catch (e) {
        console.error('Error stopping:', e);
      }
    }
  };

  if (!isSupported) {
    return (
      <div className="recorder-error">
        <p style={{ color: 'red', marginBottom: '10px' }}>⚠️ {error}</p>
        <p>Please use Google Chrome or Microsoft Edge browser.</p>
      </div>
    );
  }

  return (
    <div className="audio-recorder">
      {error && (
        <div className="recorder-error" style={{ 
          background: '#ffebee', 
          padding: '15px', 
          borderRadius: '8px',
          marginBottom: '20px',
          whiteSpace: 'pre-line'
        }}>
          <p style={{ color: 'red', margin: '0 0 10px 0' }}>⚠️ {error}</p>
          {permissionState === 'denied' && (
            <div>
              <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
                To fix this:
              </p>
              <ol style={{ textAlign: 'left', fontSize: '0.9rem', paddingLeft: '20px' }}>
                <li>Click the lock/info icon in address bar</li>
                <li>Click "Site settings"</li>
                <li>Find "Microphone" and set to "Allow"</li>
                <li>Close settings and refresh page (Ctrl+Shift+R)</li>
              </ol>
              <button 
                onClick={() => {
                  window.location.reload();
                }}
                className="retry-button"
                style={{
                  marginTop: '10px',
                  padding: '10px 20px',
                  background: '#2196F3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Refresh Page
              </button>
            </div>
          )}
        </div>
      )}

      {!isRecording ? (
        <button 
          onClick={startRecording}
          className="record-button"
          disabled={permissionState === 'denied'}
        >
          <span className="mic-icon">🎤</span>
          <span>Click to Speak</span>
        </button>
      ) : (
        <button 
          onClick={stopRecordingHandler}
          className="record-button recording"
        >
          <span className="recording-indicator">⏺️</span>
          <span>Listening... Speak now!</span>
        </button>
      )}
      
      {isRecording && (
        <div className="recording-animation">
          <div className="pulse"></div>
          <p style={{ marginTop: '20px', textAlign: 'center', color: '#666', fontSize: '1.2rem' }}>
            Say: <strong style={{ fontSize: '1.5rem' }}>{targetWord}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default AudioRecorder;
