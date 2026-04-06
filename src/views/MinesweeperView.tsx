import React from 'react';
import { useMinesweeperViewModel } from '../viewmodels/MinesweeperViewModel';

interface MinesweeperViewProps {
  onBack: () => void;
}

const MinesweeperView: React.FC<MinesweeperViewProps> = ({ onBack }) => {
  const { state, revealCell, toggleFlag, initialize } = useMinesweeperViewModel();

  const handleContextMenu = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    toggleFlag(r, c);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card animate-fade-in" style={{ minWidth: '480px' }}>
      <div className="flex-between mb-8">
        <button className="back-link" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h2 className="title-large" style={{ margin: 0 }}>Minesweeper</h2>
        <div style={{ width: '100px' }}></div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <p className="stat-label">Mines</p>
          <p className="stat-value text-gradient">{state.mineCount - state.flagCount}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Time</p>
          <p className="stat-value">{formatTime(state.timeElapsed)}</p>
        </div>
      </div>

      <div className="grid-minesweeper">
        {state.grid.flat().map((cell, idx) => (
          <div
            key={idx}
            className={`cell ${cell.isRevealed ? 'revealed' : ''} ${cell.isFlagged ? 'flagged' : ''} ${cell.isMine && cell.isRevealed ? 'mine' : ''}`}
            onClick={() => revealCell(cell.r, cell.c)}
            onContextMenu={(e) => handleContextMenu(e, cell.r, cell.c)}
          >
            {cell.isRevealed ? (
              cell.isMine ? '💣' : (cell.neighborMines > 0 ? <span className={`cell-${cell.neighborMines}`}>{cell.neighborMines}</span> : '')
            ) : (
              cell.isFlagged ? '🚩' : ''
            )}
          </div>
        ))}
      </div>

      {state.isGameOver && (
        <div className="success-badge" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          💥 BOOM! Game Over.
        </div>
      )}

      {state.isGameWon && (
        <div className="success-badge">
          🎉 All Mines Cleared! You Win!
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={initialize}>New Game</button>
      </div>

      <p className="subtitle" style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
        Left-click to reveal. Right-click to flag mines.
      </p>
    </div>
  );
};

export default MinesweeperView;
