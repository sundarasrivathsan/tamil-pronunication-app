import React, { useState, useEffect, useCallback } from 'react';
import AudioRecorder from './AudioRecorder';
import FeedbackDisplay from './FeedbackDisplay';
import PronunciationHelper from './PronunciationHelper';
import { getTamilWords } from '../utils/tamilWords';
import { assessPronunciation } from '../utils/scorer';

function PronunciationGame({ userProfile, updateProfile }) {
  const [currentContent, setCurrentContent] = useState(null);
  const [contentIndex, setContentIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [levelContent, setLevelContent] = useState([]);
  const [readingStartTime, setReadingStartTime] = useState(null);
  const [readingDuration, setReadingDuration] = useState(null);

  useEffect(() => {
    const content = getTamilWords(userProfile.level);
    setLevelContent(content);
    setContentIndex(0);
  }, [userProfile.level]);

  useEffect(() => {
    if (levelContent.length > 0) {
      if (contentIndex < levelContent.length) {
        setCurrentContent(levelContent[contentIndex]);
        setFeedback(null);
        setAttempts(0);
        setReadingDuration(null);
      } else {
        handleLevelComplete();
      }
    }
  }, [contentIndex, levelContent]);

  const handleLevelComplete = () => {
    updateProfile({ level: userProfile.level + 1 });
    alert(`🎉 Level ${userProfile.level} Complete! Moving to Level ${userProfile.level + 1}`);
  };

  const handleTranscription = async (transcribedText) => {
    if (!currentContent) return;

    // Calculate reading duration
    const duration = readingDuration || 0;
    
    const result = assessPronunciation(
      transcribedText, 
      currentContent.tamil,
      {
        expectedDuration: currentContent.expectedDuration,
        actualDuration: duration,
        wordCount: currentContent.wordCount,
        type: currentContent.type
      }
    );
    
    setFeedback(result);
    setAttempts(prev => prev + 1);

    if (result.score >= 60) {
      const newStars = userProfile.totalStars + result.stars;
      const newCoins = userProfile.totalCoins + result.coins;
      const newCompleted = [...userProfile.completedWords, currentContent.tamil.substring(0, 20)];
      
      updateProfile({
        totalStars: newStars,
        totalCoins: newCoins,
        completedWords: newCompleted
      });

      setTimeout(() => {
        setContentIndex(prev => prev + 1);
      }, 4000);
    }
    
    setReadingStartTime(null);
    setReadingDuration(null);
  };

  const handleRecordingStart = () => {
    setReadingStartTime(Date.now());
  };

  const handleRecordingStop = () => {
    if (readingStartTime) {
      const duration = (Date.now() - readingStartTime) / 1000; // in seconds
      setReadingDuration(duration);
    }
  };

  const skipContent = () => {
    setContentIndex(prev => prev + 1);
  };

  if (!currentContent || levelContent.length === 0) {
    return <div className="loading">Loading content...</div>;
  }

  const isPassage = currentContent.type !== 'sentence';

  return (
    <div className="pronunciation-game">
      <div className="game-card">
        <div className="level-indicator">
          Level {userProfile.level} • {currentContent.type === 'sentence' ? 'Sentence' : 'Passage'} {contentIndex + 1}/{levelContent.length}
        </div>
        
        <div className="word-display">
          <h3 style={{ color: '#667eea', marginBottom: '10px' }}>
            {currentContent.english}
          </h3>
          
          <div className={`tamil-content ${isPassage ? 'passage' : 'sentence'}`}>
            {currentContent.tamil}
          </div>
          
          {isPassage && currentContent.wordCount && (
            <p style={{ 
              fontSize: '0.9rem', 
              color: '#666', 
              marginTop: '10px',
              fontStyle: 'italic'
            }}>
              📊 {currentContent.wordCount} words • Target: {currentContent.expectedDuration}s
              {readingDuration && ` • Your time: ${readingDuration.toFixed(1)}s`}
            </p>
          )}
          
          <PronunciationHelper 
            word={currentContent.tamil}
            pronunciation={currentContent.pronunciation}
          />
        </div>

        <AudioRecorder 
          onTranscription={handleTranscription}
          isRecording={isRecording}
          setIsRecording={setIsRecording}
          targetWord={currentContent.tamil}
          onRecordingStart={handleRecordingStart}
          onRecordingStop={handleRecordingStop}
        />

        {feedback && (
          <FeedbackDisplay 
            feedback={feedback}
            attempts={attempts}
            targetWord={currentContent.tamil}
            isPassage={isPassage}
          />
        )}

        <div className="game-actions">
          <button 
            onClick={skipContent}
            className="skip-button"
            disabled={isRecording}
          >
            Skip {isPassage ? 'Passage' : 'Sentence'} →
          </button>
        </div>
      </div>

      <div className="practice-tips">
        <h3>💡 Reading Tips:</h3>
        <ul>
          <li>Read at a steady, natural pace</li>
          <li>Pronounce each word clearly</li>
          <li>Pay attention to punctuation pauses</li>
          <li>Read with expression and confidence</li>
          {isPassage && <li>Aim to read fluently without stopping</li>}
        </ul>
      </div>
    </div>
  );
}

export default PronunciationGame;
