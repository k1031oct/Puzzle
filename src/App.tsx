import './App.css';
import { usePuzzleDashboardViewModel } from './viewmodels/PuzzleDashboardViewModel';
import DashboardView from './views/DashboardView';
import SlidePuzzleView from './views/SlidePuzzleView';
import TwoZeroFourEightView from './views/TwoZeroFourEightView';
import MinesweeperView from './views/MinesweeperView';
import SudokuView from './views/SudokuView';

function App() {
  const { state, selectGame, backToDashboard } = usePuzzleDashboardViewModel();

  return (
    <div className="container-center">
      {state.activeGame === 'none' && (
        <DashboardView onSelectGame={selectGame} />
      )}
      {state.activeGame === 'slide' && (
        <SlidePuzzleView onBack={backToDashboard} />
      )}
      {state.activeGame === '2048' && (
        <TwoZeroFourEightView onBack={backToDashboard} />
      )}
      {state.activeGame === 'minesweeper' && (
        <MinesweeperView onBack={backToDashboard} />
      )}
      {state.activeGame === 'sudoku' && (
        <SudokuView onBack={backToDashboard} />
      )}
    </div>
  );
}

export default App;
