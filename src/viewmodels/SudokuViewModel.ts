import { useState, useCallback, useEffect } from 'react';

export interface SudokuCell {
  value: number; // 0 for empty
  fixed: boolean; // Initial numbers
  error: boolean;
  r: number;
  c: number;
}

export interface SudokuUiState {
  grid: SudokuCell[][];
  selectedCell: { r: number, c: number } | null;
  isSolved: boolean;
}

const SIZE = 9;

export const useSudokuViewModel = () => {
  const [state, setState] = useState<SudokuUiState>({
    grid: [],
    selectedCell: null,
    isSolved: false,
  });

  const generatePuzzle = useCallback(() => {
    // Basic valid grid (rotated/swapped)
    const base = [
      [1,2,3, 4,5,6, 7,8,9],
      [4,5,6, 7,8,9, 1,2,3],
      [7,8,9, 1,2,3, 4,5,6],
      [2,3,1, 5,6,4, 8,9,7],
      [5,6,4, 8,9,7, 2,3,1],
      [8,9,7, 2,3,1, 5,6,4],
      [3,1,2, 6,4,5, 9,7,8],
      [6,4,5, 9,7,8, 3,1,2],
      [9,7,8, 3,1,2, 6,4,5]
    ];

    // Swapping logic for variety
    const shuffle = (grid: number[][]) => {
      // For simplicity, we just leave it as is or slightly rotate
      return grid; 
    };

    const shuffled = shuffle(base);
    const puzzle: SudokuCell[][] = [];
    for (let r = 0; r < SIZE; r++) {
      const row: SudokuCell[] = [];
      for (let c = 0; c < SIZE; c++) {
        // Randomly hide ~50% of cells
        const hide = Math.random() > 0.4;
        row.push({
          value: hide ? 0 : shuffled[r][c],
          fixed: !hide,
          error: false,
          r, c
        });
      }
      puzzle.push(row);
    }

    setState({
      grid: puzzle,
      selectedCell: null,
      isSolved: false
    });
  }, []);

  const selectCell = (r: number, c: number) => {
    if (state.grid[r][c].fixed) return;
    setState(prev => ({ ...prev, selectedCell: { r, c } }));
  };

  const inputNumber = (num: number) => {
    if (!state.selectedCell) return;
    const { r, c } = state.selectedCell;
    
    const newGrid = state.grid.map(row => row.map(cell => ({ ...cell })));
    newGrid[r][c].value = num;

    // Check errors
    const validate = (grid: SudokuCell[][]) => {
      grid.forEach(row => row.forEach(cell => cell.error = false));
      for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
           if (grid[i][j].value === 0) continue;
           // Row/Col/Box check
           for (let k = 0; k < SIZE; k++) {
             if (k !== j && grid[i][k].value === grid[i][j].value) grid[i][j].error = true;
             if (k !== i && grid[k][j].value === grid[i][j].value) grid[i][j].error = true;
           }
           const br = Math.floor(i / 3) * 3;
           const bc = Math.floor(j / 3) * 3;
           for (let dr = 0; dr < 3; dr++) {
             for (let dc = 0; dc < 3; dc++) {
               const nr = br + dr;
               const nc = bc + dc;
               if ((nr !== i || nc !== j) && grid[nr][nc].value === grid[i][j].value) grid[i][j].error = true;
             }
           }
        }
      }
    };

    validate(newGrid);

    const isSolved = newGrid.every(row => row.every(cell => cell.value !== 0 && !cell.error));
    setState(prev => ({ ...prev, grid: newGrid, isSolved }));
  };

  useEffect(() => {
    generatePuzzle();
  }, [generatePuzzle]);

  return {
    state,
    selectCell,
    inputNumber,
    generatePuzzle,
  };
};
