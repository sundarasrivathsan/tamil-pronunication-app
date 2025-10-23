import React, { useState } from 'react';
import PronunciationGame from './components/PronunciationGame';
import GameProgress from './components/GameProgress';
import './App.css';

function App() {
  const [userProfile, setUserProfile] = useState({
    name: '',
    level: 1,
    totalStars: 0,
    totalCoins: 0,
    completedWords: []
  });

  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = (name) => {
    setUserProfile({ ...userProfile, name });
    setGameStarted(true);
  };

  const updateProfile = (updates) => {
    setUserProfile({ ...userProfile, ...updates });
  };

  if (!gameStarted) {
    return (
      <div className="welcome-screen">
        <h1>🎯 தமிழ் உச்சரிப்பு விளையாட்டு</h1>
        <h2>Tamil Pronunciation Game</h2>
        <p>Learn Tamil pronunciation through fun games!</p>
        <input
          type="text"
          placeholder="உங்கள் பெயர் / Your Name"
          onKeyPress={(e) => {
            if (e.key === 'Enter' && e.target.value.trim()) {
              handleStartGame(e.target.value.trim());
            }
          }}
          className="name-input"
        />
        <button 
          onClick={() => {
            const input = document.querySelector('.name-input');
            if (input.value.trim()) handleStartGame(input.value.trim());
          }}
          className="start-button"
        >
          Start Learning
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>தமிழ் Learning</h1>
        <GameProgress 
          userLevel={userProfile.level}
          totalStars={userProfile.totalStars}
          totalCoins={userProfile.totalCoins}
          userName={userProfile.name}
        />
      </header>
      <main className="app-main">
        <PronunciationGame 
          userProfile={userProfile}
          updateProfile={updateProfile}
        />
      </main>
    </div>
  );
}

export default App;
