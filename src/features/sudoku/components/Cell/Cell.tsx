import React from 'react';
import { CellValue, CellNotes, CellState } from '../../types';
import styles from './Cell.module.css';

interface CellProps {
  value: CellValue;
  notes?: CellNotes;
  state: CellState;
  isSelected: boolean;
  isHighlighted: boolean;
  onClick: () => void;
}

export const Cell: React.FC<CellProps> = ({
  value,
  notes,
  state,
  isSelected,
  isHighlighted,
  onClick
}) => {
  const cellClasses = [
    styles.cell,
    state === 'given' && styles.given,
    state === 'error' && styles.error,
    state === 'correct' && styles.correct,
    isSelected && styles.selected,
    isHighlighted && styles.highlighted
  ].filter(Boolean).join(' ');

  const renderNotes = () => {
    if (!notes || !notes.some(note => note)) return null;

    return (
      <div className={styles.notesContainer}>
        {notes.map((hasNote, index) => (
          <div key={index} className={styles.note}>
            {hasNote ? index + 1 : ''}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={cellClasses} onClick={onClick}>
      {value !== 0 ? value : renderNotes()}
    </div>
  );
};