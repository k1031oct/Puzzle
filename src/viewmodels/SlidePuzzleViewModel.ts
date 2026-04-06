import { useState, useCallback, useEffect } from 'react';

export interface SlidePuzzleUiState {
  grid: number[]; // 0 for empty space
  moveCount: number;
  isSolved: boolean;
  timeElapsed: number; // in seconds
}

const GRID_SIZE = 4;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

export const useSlidePuzzleViewModel = () => {
  const [state, setState] = useState<SlidePuzzleUiState>({
    grid: Array.from({ length: TOTAL_TILES }, (_, i) => (i + 1) % TOTAL_TILES),
    moveCount: 0,
    isSolved: false,
    timeElapsed: 0,
  });

  const [isActive, setIsActive] = useState(false);

  // Victory check
  const checkSolved = (grid: number[]) => {
    for (let i = 0; i < TOTAL_TILES - 1; i++) {
      if (grid[i] !== i + 1) return false;
    }
    return grid[TOTAL_TILES - 1] === 0;
  };

  // Shuffle logic (Fisher-Yates) - but must be solvable
  const shuffle = useCallback(() => {
    let newGrid = Array.from({ length: TOTAL_TILES }, (_, i) => (i + 1) % TOTAL_TILES);
    
    // Simple but secure way: perform random valid moves
    for (let i = 0; i < 200; i++) {
       const emptyIndex = newGrid.indexOf(0);
       const neighbors = getNeighbors(emptyIndex);
       const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
       
       // Swap
       const temp = newGrid[emptyIndex];
       newGrid[emptyIndex] = newGrid[randomNeighbor];
       newGrid[randomNeighbor] = temp;
    }

    setState({
      grid: newGrid,
      moveCount: 0,
      isSolved: false,
      timeElapsed: 0,
    });
    setIsActive(true);
  }, []);

  const getNeighbors = (index: number) => {
    const neighbors: number[] = [];
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;

    if (row > 0) neighbors.push(index - GRID_SIZE); // Up
    if (row < GRID_SIZE - 1) neighbors.push(index + GRID_SIZE); // Down
    if (col > 0) neighbors.push(index - 1); // Left
    if (col < GRID_SIZE - 1) neighbors.push(index + 1); // Right

    return neighbors;
  };

  const moveTile = (index: number) => {
    if (state.isSolved) return;

    const emptyIndex = state.grid.indexOf(0);
    const neighbors = getNeighbors(emptyIndex);

    if (neighbors.includes(index)) {
      const newGrid = [...state.grid];
      newGrid[emptyIndex] = newGrid[index];
      newGrid[index] = 0;

      const solved = checkSolved(newGrid);
      setState((prev) => ({
        ...prev,
        grid: newGrid,
        moveCount: prev.moveCount + 1,
        isSolved: solved,
      }));

      if (solved) {
        setIsActive(false);
      }
    }
  };

  // Timer logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && !state.isSolved) {
      interval = setInterval(() => {
        setState((prev) => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, state.isSolved]);

  return {
    state,
    shuffle,
    moveTile,
  };
};
