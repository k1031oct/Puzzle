import React, { useEffect } from 'react';
import { useSudokuViewModel } from '../viewmodels/SudokuViewModel';

interface SudokuViewProps {
  onBack: () => void;
}

const SudokuView: React.FC<SudokuViewProps> = ({ onBack }) => {
  const { state, selectCell, inputNumber, generatePuzzle } = useSudokuViewModel();

  // Handle keyboard input for numbers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        inputNumber(num);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        inputNumber(0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputNumber]);

  return (
    <div className="glass-card animate-fade-in" style={{ minWidth: '500px' }}>
      <div className="flex-between mb-8">
        <button className="back-link" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h2 className="title-large" style={{ margin: 0 }}>Sudoku</h2>
        <div style={{ width: '100px' }}></div>
      </div>

      <div className="grid-sudoku">
        {state.grid.flat().map((cell, idx) => (
          <div
            key={idx}
            className={`sudoku-cell ${cell.fixed ? 'fixed' : ''} ${state.selectedCell?.r === cell.r && state.selectedCell?.c === cell.c ? 'selected' : ''} ${cell.error ? 'error' : ''}`}
            onClick={() => selectCell(cell.r, cell.c)}
          >
            {cell.value !== 0 ? cell.value : ''}
          </div>
        ))}
      </div>

      <div className="number-pad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
          <button
            key={num}
            className="btn-num"
            onClick={() => inputNumber(num)}
            style={num === 0 ? { gridColumn: 'span 2' } : {}}
          >
            {num === 0 ? 'Clear' : num}
          </button>
        ))}
      </div>

      {state.isSolved && (
        <div className="success-badge">
          🎉 Sudoku Completed correctly! Excellent!
        </div>
      )}

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={generatePuzzle}>New Game</button>
      </div>

      <p className="subtitle" style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
        Select a cell and press a number key or use the pad.
      </p>
    </div>
  );
};

export default SudokuView;
