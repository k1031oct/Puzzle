<!-- ORBIT_ID: 1775483251408 -->
<!-- ORBIT_NAME: Puzzle -->
<!-- ORBIT_PATH: C:\Engineering\Puzzle -->

# DATA_FLOW for Puzzle

## システム構造

└─ Puzzle: Puzzle Package App (Tauri v2 + React)
   ├─ UI: Presentation Layer
   │  ├─ DashboardView: Game selection
   │  ├─ SlidePuzzleView: 15-Puzzle UI
   │  ├─ MinesweeperView: Minesweeper UI
   │  └─ 2048View: 2048 UI
   ├─ ViewModel: Logic & State Management
   │  ├─ PuzzleDashboardViewModel: Game switching logic
   │  ├─ SlidePuzzleViewModel: Grid management & move logic
   │  ├─ MinesweeperViewModel: Field generation & reveal logic
   │  └─ 2048ViewModel: Swipe logic & tile merging
   └─ Repository: Data Source
      ├─ GameStatsRepository: Clear times, best scores (Local)
      └─ AppSettingsRepository: Visual themes, sound settings

## データフロー

1.  **Game Selection**: 
    `DashboardViewModel` -> Selects Game -> Updates `AppUiState` -> Renders corresponding Game View.
2.  **Puzzle Play (Slide Puzzle)**:
    `User Click` -> `SlidePuzzleViewModel` -> Validates move -> Updates `PuzzleState` -> Updates `UI`.
3.  **Puzzle Play (2048)**:
    `Keyboard/Swipe` -> `TwoZeroFourEightViewModel` -> `Merge/Shift Logic` -> Add random `2 or 4` tile -> Updates `State` -> Updates `UI`.
4.  **Puzzle Play (Minesweeper)**:
    `Right-Click (Flag)` -> `MinesweeperViewModel` -> Updates `Cell.isFlagged` -> Updates `UI`.
    `Left-Click (Reveal)` -> `MinesweeperViewModel` -> Reveals `Cell` -> (If 0) `Recursive Reveal` -> Updates `UI`.
5.  **Puzzle Play (Sudoku)**:
    `Number Input` -> `SudokuViewModel` -> Checks unique in (Row, Col, 3x3) -> Updates `Cell` -> Updates `UI`.
6.  **Score Saving**:
    `Puzzle Completion` -> `ViewModel` -> `GameStatsRepository` -> Persists results -> Updates `UI` (Best Score).
