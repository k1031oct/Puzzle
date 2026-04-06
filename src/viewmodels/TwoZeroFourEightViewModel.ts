import { useState, useCallback, useEffect } from 'react';

export interface TwoZeroFourEightUiState {
  grid: number[][]; // 4x4
  score: number;
  bestScore: number;
  isGameOver: boolean;
  isGameWon: boolean;
}

const GRID_SIZE = 4;

export const useTwoZeroFourEightViewModel = () => {
  const [state, setState] = useState<TwoZeroFourEightUiState>({
    grid: Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0)),
    score: 0,
    bestScore: 0,
    isGameOver: false,
    isGameWon: false,
  });

  const addRandomTile = useCallback((grid: number[][]) => {
    const emptyCells: { r: number; c: number }[] = [];
    grid.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === 0) emptyCells.push({ r, c });
      });
    });

    if (emptyCells.length > 0) {
      const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }
    return grid;
  }, []);

  const initialize = useCallback(() => {
    let newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    setState((prev) => ({
      ...prev,
      grid: newGrid,
      score: 0,
      isGameOver: false,
      isGameWon: false,
    }));
  }, [addRandomTile]);

  const move = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    setState((prev) => {
      if (prev.isGameOver) return prev;

      let newGrid = prev.grid.map((row) => [...row]);
      let currentScore = prev.score;
      let moved = false;

      const rotate = (grid: number[][]) => {
        const rows = grid.length;
        const cols = grid[0].length;
        const result = Array(cols).fill(null).map(() => Array(rows).fill(0));
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            result[c][rows - 1 - r] = grid[r][c];
          }
        }
        return result;
      };

      // Transform to "left" move
      let rotations = 0;
      if (direction === 'up') rotations = 1;
      else if (direction === 'right') rotations = 2;
      else if (direction === 'down') rotations = 3;

      for (let i = 0; i < rotations; i++) newGrid = rotate(newGrid);

      // Core Left Move Logic
      for (let r = 0; r < GRID_SIZE; r++) {
        let row = newGrid[r].filter((val) => val !== 0);
        for (let i = 0; i < row.length - 1; i++) {
          if (row[i] === row[i + 1]) {
            row[i] *= 2;
            currentScore += row[i];
            row.splice(i + 1, 1);
            moved = true;
          }
        }
        while (row.length < GRID_SIZE) row.push(0);
        if (JSON.stringify(newGrid[r]) !== JSON.stringify(row)) moved = true;
        newGrid[r] = row;
      }

      // Rotate back
      for (let i = 0; i < (4 - rotations) % 4; i++) newGrid = rotate(newGrid);

      if (moved) {
        newGrid = addRandomTile(newGrid);
        
        // Check game over
        const isFull = newGrid.every(row => row.every(cell => cell !== 0));
        let canMove = false;
        if (!isFull) canMove = true;
        else {
          for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) {
              if (r < GRID_SIZE - 1 && newGrid[r][c] === newGrid[r+1][c]) canMove = true;
              if (c < GRID_SIZE - 1 && newGrid[r][c] === newGrid[r][c+1]) canMove = true;
            }
          }
        }

        const isGameWon = newGrid.some(row => row.some(cell => cell === 2048));

        return {
          ...prev,
          grid: newGrid,
          score: currentScore,
          isGameOver: !canMove,
          isGameWon,
          bestScore: Math.max(prev.bestScore, currentScore),
        };
      }

      return prev;
    });
  }, [addRandomTile]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return {
    state,
    move,
    initialize,
  };
};
