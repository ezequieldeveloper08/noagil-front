import React from 'react';
import styles from './Badge.module.css';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'error' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

export function Badge({ children, variant = 'neutral' }: BadgeProps): React.JSX.Element {
  return (
    <span className={[styles.Badge, styles[`Badge--${variant}`]].join(' ')}>
      {children}
    </span>
  );
}
