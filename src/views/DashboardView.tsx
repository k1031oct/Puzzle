import React from 'react';
import { GameType } from '../viewmodels/PuzzleDashboardViewModel';

interface DashboardViewProps {
  onSelectGame: (game: GameType) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ onSelectGame }) => {
  const games = [
    { type: 'slide' as GameType, name: '15 Puzzle', description: 'Classic sliding tile puzzle.', icon: '🧩' },
    { type: '2048' as GameType, name: '2048', description: 'Merge numbers to reach 2048!', icon: '🔢' },
    { type: 'minesweeper' as GameType, name: 'Minesweeper', description: 'Clear the minefield without exploding.', icon: '💣' },
    { type: 'sudoku' as GameType, name: 'Sudoku', description: 'Enter numbers into the 9x9 grid.', icon: '✍️' },
  ];

  return (
    <div className="animate-fade-in">
      <h1 className="title-large text-gradient">
        Puzzle Collection
      </h1>
      <p className="subtitle">Various brain-teasing puzzle games in one package.</p>
      
      <div className="dashboard-grid">
        {games.map((game) => (
          <div
            key={game.type}
            className="game-card"
            onClick={() => onSelectGame(game.type)}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{game.icon}</div>
            <h3>{game.name}</h3>
            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{game.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardView;
