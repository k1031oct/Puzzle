import React, { useEffect } from 'react';
import { useTwoZeroFourEightViewModel } from '../viewmodels/TwoZeroFourEightViewModel';

interface TwoZeroFourEightViewProps {
  onBack: () => void;
}

const TwoZeroFourEightView: React.FC<TwoZeroFourEightViewProps> = ({ onBack }) => {
  const { state, move, initialize } = useTwoZeroFourEightViewModel();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': move('up'); break;
        case 'ArrowDown': move('down'); break;
        case 'ArrowLeft': move('left'); break;
        case 'ArrowRight': move('right'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [move]);

  const getTileClass = (value: number) => {
    if (value === 0) return 'empty';
    if (value <= 2048) return `tile-${value}`;
    return 'tile-2048'; // Multi-fallback
  };

  return (
    <div className="glass-card animate-fade-in">
      <div className="flex-between mb-8">
        <button className="back-link" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h2 className="title-large" style={{ margin: 0 }}>2048</h2>
        <div style={{ width: '100px' }}></div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <p className="stat-label">Score</p>
          <p className="stat-value text-gradient">{state.score}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Best</p>
          <p className="stat-value">{state.bestScore}</p>
        </div>
      </div>

      <div className="grid-puzzle" style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '12px', borderRadius: '12px' }}>
        {state.grid.flat().map((cell, idx) => (
          <div key={idx} className={`tile ${getTileClass(cell)}`}>
            {cell !== 0 ? cell : ''}
          </div>
        ))}
      </div>

      {state.isGameOver && (
        <div className="success-badge" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          💀 Game Over!
        </div>
      )}

      {state.isGameWon && (
        <div className="success-badge">
          🏆 2048 Reached! You Win!
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={initialize}>New Game</button>
      </div>

      <p className="subtitle" style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
        Use Arrow Keys to move tiles. Merge numbers to reach 2048!
      </p>
    </div>
  );
};

export default TwoZeroFourEightView;
