import { useState, useCallback, useEffect } from 'react';

export interface MinesweeperCell {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
  r: number;
  c: number;
}

export interface MinesweeperUiState {
  grid: MinesweeperCell[][];
  isGameOver: boolean;
  isGameWon: boolean;
  mineCount: number;
  flagCount: number;
  timeElapsed: number;
}

const ROWS = 10;
const COLS = 10;
const TOTAL_MINES = 10;

export const useMinesweeperViewModel = () => {
  const [state, setState] = useState<MinesweeperUiState>({
    grid: [],
    isGameOver: false,
    isGameWon: false,
    mineCount: TOTAL_MINES,
    flagCount: 0,
    timeElapsed: 0,
  });

  const [isActive, setIsActive] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const createEmptyGrid = useCallback(() => {
    const grid: MinesweeperCell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const row: MinesweeperCell[] = [];
      for (let c = 0; c < COLS; c++) {
        row.push({
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
          r, c,
        });
      }
      grid.push(row);
    }
    return grid;
  }, []);

  const initialize = useCallback(() => {
    setState({
      grid: createEmptyGrid(),
      isGameOver: false,
      isGameWon: false,
      mineCount: TOTAL_MINES,
      flagCount: 0,
      timeElapsed: 0,
    });
    setIsActive(false);
    setIsGenerated(false);
  }, [createEmptyGrid]);

  const generateMines = (grid: MinesweeperCell[][], startR: number, startC: number) => {
    let minesPlaced = 0;
    while (minesPlaced < TOTAL_MINES) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      
      // Avoid start position and its immediate neighbors for a fair start
      if (Math.abs(r - startR) <= 1 && Math.abs(c - startC) <= 1) continue;
      if (grid[r][c].isMine) continue;

      grid[r][c].isMine = true;
      minesPlaced++;
    }

    // Calculate neighbors
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c].isMine) continue;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc].isMine) {
              count++;
            }
          }
        }
        grid[r][c].neighborMines = count;
      }
    }
    return grid;
  };

  const revealCell = (r: number, c: number) => {
    if (state.isGameOver || state.isGameWon || state.grid[r][c].isFlagged || state.grid[r][c].isRevealed) return;

    let newGrid = state.grid.map(row => row.map(cell => ({ ...cell })));

    if (!isGenerated) {
      newGrid = generateMines(newGrid, r, c);
      setIsGenerated(true);
      setIsActive(true);
    }

    const revealRecursive = (grid: MinesweeperCell[][], row: number, col: number) => {
      if (row < 0 || row >= ROWS || col < 0 || col * COLS || grid[row][col].isRevealed || grid[row][col].isFlagged) return;
      
      grid[row][col].isRevealed = true;
      if (grid[row][col].isMine) return; // Should not happen with fair start

      if (grid[row][col].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = row + dr;
            const nc = col + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
               revealRecursive(grid, nr, nc);
            }
          }
        }
      }
    };

    if (newGrid[r][c].isMine) {
      // Game Over
      newGrid.forEach(row => row.forEach(cell => { if (cell.isMine) cell.isRevealed = true; }));
      setState(prev => ({ ...prev, grid: newGrid, isGameOver: true }));
      setIsActive(false);
      return;
    }

    revealRecursive(newGrid, r, c);

    // Check win
    const unrevealedNonMines = newGrid.flat().filter(cell => !cell.isMine && !cell.isRevealed).length;
    const isGameWon = unrevealedNonMines === 0;

    setState(prev => ({ ...prev, grid: newGrid, isGameWon }));
    if (isGameWon) setIsActive(false);
  };

  const toggleFlag = (r: number, c: number) => {
    if (state.isGameOver || state.isGameWon || state.grid[r][c].isRevealed) return;

    const newGrid = state.grid.map(row => row.map(cell => ({ ...cell })));
    const cell = newGrid[r][c];
    cell.isFlagged = !cell.isFlagged;

    setState(prev => ({ 
      ...prev, 
      grid: newGrid, 
      flagCount: prev.flagCount + (cell.isFlagged ? 1 : -1) 
    }));
  };

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setState(prev => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return {
    state,
    revealCell,
    toggleFlag,
    initialize,
  };
};
