import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['control', 'number'],
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Control: Story = {
  args: {
    children: '新しいゲーム',
    variant: 'control',
  },
};

export const Number: Story = {
  args: {
    children: '5',
    variant: 'number',
  },
};

export const Disabled: Story = {
  args: {
    children: 'ヒント',
    variant: 'control',
    disabled: true,
  },
};