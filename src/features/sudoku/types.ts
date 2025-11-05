export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Board = CellValue[][];

export type Position = {
  row: number;
  col: number;
};

export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameState = {
  board: Board;
  solution: Board;
  initialBoard: Board;
  selectedCell: Position | null;
  mistakes: number;
  timer: number;
  timerInterval: number | null;
  isGameOver: boolean;
  noteMode: boolean;
};

export type CellNotes = boolean[];

export type CellState = 'given' | 'correct' | 'error' | 'normal';

export type GameStatus = 'playing' | 'won' | 'lost';

export type ModalState = {
  isOpen: boolean;
  title: string;
  message: string;
};