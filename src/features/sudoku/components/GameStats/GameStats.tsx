import React from 'react';
import { Text } from '../../../../components/Text/Text';
import styles from './GameStats.module.css';

interface GameStatsProps {
  timer: string;
  mistakes: number;
  maxMistakes: number;
}

export const GameStats: React.FC<GameStatsProps> = ({
  timer,
  mistakes,
  maxMistakes
}) => {
  return (
    <div className={styles.gameStats}>
      <Text variant="stat">時間: <span>{timer}</span></Text>
      <Text variant="stat">ミス: <span>{mistakes}</span>/{maxMistakes}</Text>
    </div>
  );
};