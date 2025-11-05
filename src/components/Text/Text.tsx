import React from 'react';
import styles from './Text.module.css';

interface TextProps {
  children: React.ReactNode;
  variant?: 'title' | 'stat' | 'message' | 'modalTitle' | 'modalMessage';
  className?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'text',
  className = ''
}) => {
  const textClasses = [
    styles.text,
    styles[variant],
    className
  ].filter(Boolean).join(' ');

  const Tag = variant === 'title' || variant === 'modalTitle' ? 'h1' : 'div';

  return (
    <Tag className={textClasses}>
      {children}
    </Tag>
  );
};