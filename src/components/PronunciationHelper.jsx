import React, { useState, useEffect } from 'react';

function PronunciationHelper({ word, pronunciation }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const [tamilVoice, setTamilVoice] = useState(null);

  useEffect(() => {
    // Load voices
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      // Find Tamil voice
      const tamil = availableVoices.find(
        voice => voice.lang === 'ta-IN' || voice.lang.startsWith('ta')
      );
      
      if (tamil) {
        setTamilVoice(tamil);
        console.log('Tamil voice found:', tamil.name);
      } else {
        console.log('No Tamil voice found, will use default');
      }
    };

    // Load voices immediately
    loadVoices();

    // Also load when voices change (some browsers need this)
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakWord = () => {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(word);
    
    // Use Tamil voice if available
    if (tamilVoice) {
      utterance.voice = tamilVoice;
    }
    
    utterance.lang = 'ta-IN';
    utterance.rate = 0.8; // Slower for learning
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setIsSpeaking(true);
      console.log('Speaking:', word);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      console.log('Finished speaking');
    };

    utterance.onerror = (event) => {
      setIsSpeaking(false);
      console.error('Speech error:', event.error);
    };

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="pronunciation-helper">
      <button 
        onClick={speakWord}
        className={`listen-button ${isSpeaking ? 'speaking' : ''}`}
        disabled={isSpeaking}
      >
        <span className="speaker-icon">🔊</span>
        <span>{isSpeaking ? 'Speaking...' : 'Listen to Pronunciation'}</span>
      </button>
      
      {!tamilVoice && (
        <p style={{ 
          fontSize: '0.8rem', 
          color: '#ff9800', 
          marginTop: '5px',
          textAlign: 'center'
        }}>
          ⚠️ No Tamil voice available - using system default
        </p>
      )}
    </div>
  );
}

export default PronunciationHelper;
