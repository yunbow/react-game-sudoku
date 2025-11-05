import React from 'react';
import { Difficulty } from '../../types';
import styles from './Select.module.css';

interface SelectProps {
  value: Difficulty;
  onChange: (value: Difficulty) => void;
}

export const Select: React.FC<SelectProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as Difficulty);
  };

  return (
    <select
      className={styles.select}
      value={value}
      onChange={handleChange}
    >
      <option value="easy">初級</option>
      <option value="medium">中級</option>
      <option value="hard">上級</option>
    </select>
  );
};