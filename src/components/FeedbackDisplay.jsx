import React from 'react';

function FeedbackDisplay({ feedback, attempts, targetWord }) {
  const getEncouragement = (score) => {
    if (score >= 90) return '🌟 Perfect! Excellent pronunciation!';
    if (score >= 75) return '👍 Great job! Very close!';
    if (score >= 60) return '✅ Good! You got it!';
    if (score >= 40) return '💪 Keep trying! You can do it!';
    return '🎯 Try again! Listen carefully to the word.';
  };

  const getStars = (count) => {
    return '⭐'.repeat(count) + '☆'.repeat(3 - count);
  };

  return (
    <div className={`feedback-display ${feedback.score >= 60 ? 'success' : 'try-again'}`}>
      <div className="feedback-score">
        <h3>{feedback.score}/100</h3>
        <div className="stars">{getStars(feedback.stars)}</div>
      </div>

      <div className="feedback-message">
        <p className="encouragement">{getEncouragement(feedback.score)}</p>
        {feedback.score >= 60 && (
          <p className="coins-earned">+{feedback.coins} coins earned! 🪙</p>
        )}
      </div>

      <div className="feedback-details">
        <div className="comparison">
          <div className="target">
            <strong>Target:</strong> {targetWord}
          </div>
          <div className="recognized">
            <strong>You said:</strong> {feedback.recognized || 'Not clear'}
          </div>
        </div>
        
        {feedback.feedback && (
          <p className="tip">{feedback.feedback}</p>
        )}
      </div>

      {attempts > 1 && feedback.score < 60 && (
        <div className="attempt-counter">
          Attempt {attempts} - Keep practicing!
        </div>
      )}
    </div>
  );
}

export default FeedbackDisplay;
