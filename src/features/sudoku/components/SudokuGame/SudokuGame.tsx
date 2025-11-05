import React from 'react';
import { Text } from '../../../../components/Text/Text';
import { GameControls } from '../GameControls/GameControls';
import { GameStats } from '../GameStats/GameStats';
import { SudokuBoard } from '../SudokuBoard/SudokuBoard';
import { NumberPad } from '../NumberPad/NumberPad';
import { Modal } from '../Modal/Modal';
import { useSudokuGame } from '../../useSudokuGame';
import { GAME_CONFIG } from '../../../../Config';
import styles from './SudokuGame.module.css';

export const SudokuGame: React.FC = () => {
  const {
    gameState,
    cellNotes,
    difficulty,
    message,
    modal,
    startNewGame,
    selectCell,
    enterNumber,
    eraseNumber,
    showHint,
    toggleNoteMode,
    showSolution,
    validateBoard,
    setDifficulty,
    closeModal,
    formattedTimer
  } = useSudokuGame();

  return (
    <div className={styles.container}>
      <Text variant="title">数独ゲーム</Text>

      <GameControls
        difficulty={difficulty}
        onNewGame={startNewGame}
        onSolve={showSolution}
        onCheck={validateBoard}
        onDifficultyChange={setDifficulty}
      />

      <GameStats
        timer={formattedTimer}
        mistakes={gameState.mistakes}
        maxMistakes={GAME_CONFIG.MAX_MISTAKES}
      />

      <SudokuBoard
        board={gameState.board}
        solution={gameState.solution}
        initialBoard={gameState.initialBoard}
        selectedCell={gameState.selectedCell}
        cellNotes={cellNotes}
        onCellClick={selectCell}
      />

      <NumberPad
        onNumberClick={enterNumber}
        onErase={eraseNumber}
        onHint={showHint}
        onNotesToggle={toggleNoteMode}
        noteMode={gameState.noteMode}
      />

      {message && (
        <Text variant="message" className={styles.message}>
          {message}
        </Text>
      )}

      <Modal modal={modal} onClose={closeModal} />
    </div>
  );
};