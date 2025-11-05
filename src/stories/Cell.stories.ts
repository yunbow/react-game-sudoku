import type { Meta, StoryObj } from '@storybook/react';
import { Cell } from '../features/sudoku/components/Cell/Cell';

const meta: Meta<typeof Cell> = {
  title: 'Sudoku/Cell',
  component: Cell,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'select' },
      options: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
    state: {
      control: { type: 'select' },
      options: ['given', 'correct', 'error', 'normal'],
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    value: 0,
    state: 'normal',
    isSelected: false,
    isHighlighted: false,
  },
};

export const Given: Story = {
  args: {
    value: 5,
    state: 'given',
    isSelected: false,
    isHighlighted: false,
  },
};

export const Correct: Story = {
  args: {
    value: 7,
    state: 'correct',
    isSelected: false,
    isHighlighted: false,
  },
};

export const Error: Story = {
  args: {
    value: 3,
    state: 'error',
    isSelected: false,
    isHighlighted: false,
  },
};

export const Selected: Story = {
  args: {
    value: 0,
    state: 'normal',
    isSelected: true,
    isHighlighted: false,
  },
};

export const WithNotes: Story = {
  args: {
    value: 0,
    state: 'normal',
    isSelected: false,
    isHighlighted: false,
    notes: [true, false, true, false, true, false, false, false, true],
  },
};