import React from 'react';
import { Cell } from '../Cell/Cell';
import { Board, Position, CellNotes, CellState } from '../../types';
import { GAME_CONFIG } from '../../../../Config';
import styles from './SudokuBoard.module.css';

interface SudokuBoardProps {
  board: Board;
  solution: Board;
  initialBoard: Board;
  selectedCell: Position | null;
  cellNotes: Map<string, CellNotes>;
  onCellClick: (row: number, col: number) => void;
}

export const SudokuBoard: React.FC<SudokuBoardProps> = ({
  board,
  solution,
  initialBoard,
  selectedCell,
  cellNotes,
  onCellClick
}) => {
  const getCellState = (row: number, col: number): CellState => {
    const value = board[row][col];

    if (initialBoard[row][col] !== 0) {
      return 'given';
    }

    if (value !== 0) {
      if (value !== solution[row][col]) {
        return 'error';
      }
      return 'correct';
    }

    return 'normal';
  };

  const isHighlighted = (row: number, col: number): boolean => {
    if (!selectedCell) return false;

    const { row: selectedRow, col: selectedCol } = selectedCell;
    const value = board[selectedRow][selectedCol];
    const currentValue = board[row][col];

    // 同じ行、列、ブロック
    const sameRow = row === selectedRow;
    const sameCol = col === selectedCol;
    const sameBlock = Math.floor(row / GAME_CONFIG.BLOCK_SIZE) === Math.floor(selectedRow / GAME_CONFIG.BLOCK_SIZE) &&
                     Math.floor(col / GAME_CONFIG.BLOCK_SIZE) === Math.floor(selectedCol / GAME_CONFIG.BLOCK_SIZE);

    // 同じ数字(0以外)
    const sameValue = value !== 0 && currentValue === value;

    return (sameRow || sameCol || sameBlock || sameValue) && !(row === selectedRow && col === selectedCol);
  };

  const cells = [];
  for (let row = 0; row < GAME_CONFIG.BOARD_SIZE; row++) {
    for (let col = 0; col < GAME_CONFIG.BOARD_SIZE; col++) {
      const key = `${row}-${col}`;
      const notes = cellNotes.get(key);

      cells.push(
        <Cell
          key={key}
          value={board[row][col]}
          notes={notes}
          state={getCellState(row, col)}
          isSelected={selectedCell?.row === row && selectedCell?.col === col}
          isHighlighted={isHighlighted(row, col)}
          onClick={() => onCellClick(row, col)}
        />
      );
    }
  }

  return (
    <div className={styles.sudokuBoard}>
      {cells}
    </div>
  );
};