import type { Meta, StoryObj } from '@storybook/react';
import { NumberPad } from '../features/sudoku/components/NumberPad/NumberPad';

const meta: Meta<typeof NumberPad> = {
  title: 'Sudoku/NumberPad',
  component: NumberPad,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onNumberClick: { action: 'number clicked' },
    onErase: { action: 'erase clicked' },
    onHint: { action: 'hint clicked' },
    onNotesToggle: { action: 'notes toggled' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    noteMode: false,
  },
};

export const NoteMode: Story = {
  args: {
    noteMode: true,
  },
};