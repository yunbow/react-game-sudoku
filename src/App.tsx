import { SudokuGame } from './features/sudoku/components/SudokuGame/SudokuGame';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <SudokuGame />
    </div>
  );
}

export default App;