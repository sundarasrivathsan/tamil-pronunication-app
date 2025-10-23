import React from 'react';

function GameProgress({ userLevel, totalStars, totalCoins, userName }) {
  return (
    <div className="game-progress">
      <div className="user-info">
        <span className="user-name">👤 {userName}</span>
      </div>
      
      <div className="progress-stats">
        <div className="stat">
          <span className="stat-label">Level</span>
          <span className="stat-value">{userLevel}</span>
        </div>
        
        <div className="stat">
          <span className="stat-label">Stars</span>
          <span className="stat-value">⭐ {totalStars}</span>
        </div>
        
        <div className="stat">
          <span className="stat-label">Coins</span>
          <span className="stat-value">🪙 {totalCoins}</span>
        </div>
      </div>
    </div>
  );
}

export default GameProgress;
