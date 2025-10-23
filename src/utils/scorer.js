export function assessPronunciation(recognized, target, options = {}) {
  const normalizedRecognized = recognized.trim().toLowerCase();
  const normalizedTarget = target.trim().toLowerCase();

  // Basic accuracy score
  const distance = levenshteinDistance(normalizedRecognized, normalizedTarget);
  const maxLength = Math.max(normalizedRecognized.length, normalizedTarget.length);
  const accuracy = maxLength === 0 ? 100 : (1 - distance / maxLength) * 100;

  // Fluency scoring for passages
  let fluencyScore = 100;
  let speedScore = 100;
  
  if (options.expectedDuration && options.actualDuration && options.wordCount) {
    // Calculate words per minute (WPM)
    const wpm = (options.wordCount / options.actualDuration) * 60;
    const targetWPM = (options.wordCount / options.expectedDuration) * 60;
    
    // Ideal WPM for Tamil reading: 60-100 for elementary
    const idealWPM = targetWPM;
    const wpmDifference = Math.abs(wpm - idealWPM);
    
    // Speed score (too slow or too fast reduces score)
    if (wpm < idealWPM * 0.7) {
      speedScore = (wpm / (idealWPM * 0.7)) * 100;
    } else if (wpm > idealWPM * 1.3) {
      speedScore = ((idealWPM * 1.3) / wpm) * 100;
    }
    
    speedScore = Math.max(0, Math.min(100, speedScore));
    
    // Combine accuracy and speed for fluency
    fluencyScore = (accuracy * 0.7) + (speedScore * 0.3);
  }

  const finalScore = Math.round(options.type === 'news' || options.type === 'paragraph' 
    ? fluencyScore 
    : accuracy);

  // Determine stars and coins
  let stars = 0;
  let coins = 0;
  
  if (finalScore >= 90) {
    stars = 3;
    coins = options.wordCount ? options.wordCount : 10;
  } else if (finalScore >= 75) {
    stars = 2;
    coins = Math.floor((options.wordCount || 10) * 0.7);
  } else if (finalScore >= 60) {
    stars = 2;
    coins = Math.floor((options.wordCount || 10) * 0.5);
  } else if (finalScore >= 40) {
    stars = 1;
    coins = Math.floor((options.wordCount || 10) * 0.3);
  }

  const feedback = generateFeedback(finalScore, normalizedRecognized, normalizedTarget, options);

  return {
    score: finalScore,
    stars,
    coins,
    recognized,
    feedback,
    fluencyDetails: options.actualDuration ? {
      wpm: Math.round((options.wordCount / options.actualDuration) * 60),
      duration: options.actualDuration.toFixed(1),
      speedScore: Math.round(speedScore)
    } : null
  };
}

function levenshteinDistance(str1, str2) {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

function generateFeedback(score, recognized, target, options) {
  if (options.fluencyDetails) {
    const wpm = options.fluencyDetails.wpm;
    if (score >= 90) {
      return `Excellent fluency! Reading speed: ${wpm} WPM`;
    } else if (score >= 75) {
      return `Good reading! ${wpm} WPM - Try to maintain steady pace`;
    } else if (score >= 60) {
      return `Keep practicing! Focus on clarity and speed`;
    } else if (score >= 40) {
      return wpm < 40 ? 'Read a bit faster' : 'Slow down and pronounce clearly';
    } else {
      return 'Take your time. Practice reading each word carefully';
    }
  } else {
    if (score >= 90) return 'Perfect pronunciation!';
    if (score >= 75) return 'Very close! Great job!';
    if (score >= 60) return 'Good attempt! Keep practicing!';
    if (score >= 40) return 'Keep trying! Listen to the example again';
    return 'Practice more. Break it into smaller parts';
  }
}
