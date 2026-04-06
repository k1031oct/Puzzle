import { useState } from 'react';

export type GameType = 'none' | 'slide' | '2048' | 'minesweeper' | 'sudoku';

export interface PuzzleDashboardUiState {
  activeGame: GameType;
}

export const usePuzzleDashboardViewModel = () => {
  const [state, setState] = useState<PuzzleDashboardUiState>({
    activeGame: 'none',
  });

  const selectGame = (game: GameType) => {
    setState((prev) => ({ ...prev, activeGame: game }));
  };

  const backToDashboard = () => {
    setState((prev) => ({ ...prev, activeGame: 'none' }));
  };

  return {
    state,
    selectGame,
    backToDashboard,
  };
};
