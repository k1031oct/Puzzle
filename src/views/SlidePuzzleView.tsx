import React, { useEffect } from 'react';
import { useSlidePuzzleViewModel } from '../viewmodels/SlidePuzzleViewModel';
import { GameStatsRepository } from '../repositories/GameStatsRepository';

interface SlidePuzzleViewProps {
  onBack: () => void;
}

const SlidePuzzleView: React.FC<SlidePuzzleViewProps> = ({ onBack }) => {
  const { state, shuffle, moveTile } = useSlidePuzzleViewModel();

  useEffect(() => {
    shuffle(); // Shuffle on load
  }, [shuffle]);

  // Handle victory completion side effects
  useEffect(() => {
    if (state.isSolved && state.moveCount > 0) {
      GameStatsRepository.saveStat('slide', state.timeElapsed, state.moveCount);
    }
  }, [state.isSolved, state.moveCount, state.timeElapsed]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card animate-fade-in">
      <div className="flex-between mb-8">
        <button className="back-link" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h2 className="text-4xl font-bold">15 Puzzle</h2>
        <div style={{ width: '100px' }}></div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <p className="stat-label">Moves</p>
          <p className="stat-value">{state.moveCount}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Time</p>
          <p className="stat-value">{formatTime(state.timeElapsed)}</p>
        </div>
      </div>

      <div className="grid-puzzle">
        {state.grid.map((num, idx) => (
          <div
            key={idx}
            className={`tile ${num === 0 ? 'empty' : ''}`}
            onClick={() => moveTile(idx)}
          >
            {num !== 0 ? num : ''}
          </div>
        ))}
      </div>

      {state.isSolved && (
        <div className="success-badge">
          🎉 Puzzle Solved! Well done!
        </div>
      )}

      <button className="btn-primary mt-8" onClick={shuffle}>
        {state.isSolved ? 'New Game' : 'Reset & Shuffle'}
      </button>
    </div>
  );
};

export default SlidePuzzleView;
