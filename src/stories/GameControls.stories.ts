import type { Meta, StoryObj } from '@storybook/react';
import { GameControls } from '../features/sudoku/components/GameControls/GameControls';

const meta: Meta<typeof GameControls> = {
  title: 'Sudoku/GameControls',
  component: GameControls,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    difficulty: {
      control: { type: 'select' },
      options: ['easy', 'medium', 'hard'],
    },
    onNewGame: { action: 'new game' },
    onSolve: { action: 'solve' },
    onCheck: { action: 'check' },
    onDifficultyChange: { action: 'difficulty changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    difficulty: 'easy',
  },
};