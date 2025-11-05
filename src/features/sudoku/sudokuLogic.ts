import { Board, CellValue, Difficulty } from './types';
import { GAME_CONFIG } from '../../Config';

export const createEmptyBoard = (): Board =>
  Array(GAME_CONFIG.BOARD_SIZE).fill(null).map(() => Array(GAME_CONFIG.BOARD_SIZE).fill(0));

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const isValidMove = (board: Board, row: number, col: number, num: CellValue): boolean => {
  if (num === 0) return true;

  // 行チェック
  for (let c = 0; c < GAME_CONFIG.BOARD_SIZE; c++) {
    if (board[row][c] === num) {
      return false;
    }
  }

  // 列チェック
  for (let r = 0; r < GAME_CONFIG.BOARD_SIZE; r++) {
    if (board[r][col] === num) {
      return false;
    }
  }

  // 3x3ブロックチェック
  const blockRow = Math.floor(row / GAME_CONFIG.BLOCK_SIZE) * GAME_CONFIG.BLOCK_SIZE;
  const blockCol = Math.floor(col / GAME_CONFIG.BLOCK_SIZE) * GAME_CONFIG.BLOCK_SIZE;

  for (let r = 0; r < GAME_CONFIG.BLOCK_SIZE; r++) {
    for (let c = 0; c < GAME_CONFIG.BLOCK_SIZE; c++) {
      if (board[blockRow + r][blockCol + c] === num) {
        return false;
      }
    }
  }

  return true;
};

export const findEmptyCell = (board: Board): [number, number] | null => {
  for (let row = 0; row < GAME_CONFIG.BOARD_SIZE; row++) {
    for (let col = 0; col < GAME_CONFIG.BOARD_SIZE; col++) {
      if (board[row][col] === 0) {
        return [row, col];
      }
    }
  }
  return null;
};

export const solveSudoku = (board: Board): boolean => {
  const emptyCell = findEmptyCell(board);
  if (!emptyCell) {
    return true;
  }

  const [row, col] = emptyCell;
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9] as CellValue[]);

  for (const num of numbers) {
    if (isValidMove(board, row, col, num)) {
      board[row][col] = num;

      if (solveSudoku(board)) {
        return true;
      }

      board[row][col] = 0;
    }
  }

  return false;
};

export const generateSolution = (): Board => {
  const board = createEmptyBoard();
  solveSudoku(board);
  return board;
};

export const generateSudoku = (difficulty: Difficulty): { board: Board; solution: Board } => {
  const solution = generateSolution();
  const board = solution.map(row => [...row]);

  const cellsToRemove = GAME_CONFIG.DIFFICULTY_SETTINGS[difficulty].cellsToRemove;
  let removed = 0;

  while (removed < cellsToRemove) {
    const row = Math.floor(Math.random() * GAME_CONFIG.BOARD_SIZE);
    const col = Math.floor(Math.random() * GAME_CONFIG.BOARD_SIZE);

    if (board[row][col] !== 0) {
      board[row][col] = 0;
      removed++;
    }
  }

  return { board, solution };
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

export const isBoardComplete = (board: Board, solution: Board): boolean => {
  for (let row = 0; row < GAME_CONFIG.BOARD_SIZE; row++) {
    for (let col = 0; col < GAME_CONFIG.BOARD_SIZE; col++) {
      if (board[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }
  return true;
};

export const countErrors = (board: Board, solution: Board): number => {
  let errors = 0;
  for (let row = 0; row < GAME_CONFIG.BOARD_SIZE; row++) {
    for (let col = 0; col < GAME_CONFIG.BOARD_SIZE; col++) {
      const value = board[row][col];
      if (value !== 0 && value !== solution[row][col]) {
        errors++;
      }
    }
  }
  return errors;
};