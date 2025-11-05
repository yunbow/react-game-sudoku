import React from 'react';
import { Button } from '../../../../components/Button/Button';
import { Select } from '../Select/Select';
import { Difficulty } from '../../types';
import styles from './GameControls.module.css';

interface GameControlsProps {
  difficulty: Difficulty;
  onNewGame: () => void;
  onSolve: () => void;
  onCheck: () => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  difficulty,
  onNewGame,
  onSolve,
  onCheck,
  onDifficultyChange
}) => {
  return (
    <div className={styles.gameControls}>
      <Button onClick={onNewGame}>新しいゲーム</Button>
      <Select value={difficulty} onChange={onDifficultyChange} />
      <Button onClick={onSolve}>解答</Button>
      <Button onClick={onCheck}>チェック</Button>
    </div>
  );
};