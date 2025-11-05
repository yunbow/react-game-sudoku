import React from 'react';
import { Button } from '../../../../components/Button/Button';
import styles from './NumberPad.module.css';

interface NumberPadProps {
  onNumberClick: (number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9) => void;
  onErase: () => void;
  onHint: () => void;
  onNotesToggle: () => void;
  noteMode: boolean;
}

export const NumberPad: React.FC<NumberPadProps> = ({
  onNumberClick,
  onErase,
  onHint,
  onNotesToggle,
  noteMode
}) => {
  return (
    <div className={styles.numberPad}>
      {([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map(number => (
        <Button
          key={number}
          variant="number"
          onClick={() => onNumberClick(number)}
        >
          {number}
        </Button>
      ))}
      <Button className={styles.erase} onClick={onErase}>消去</Button>
      <Button className={styles.hint} onClick={onHint}>ヒント</Button>
      <Button className={styles.notes} onClick={onNotesToggle}>
        {noteMode ? 'メモ: ON' : 'メモ'}
      </Button>
    </div>
  );
};