'use client';

import React from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  disabled,
  className = '',
  ...props
}: ButtonProps): React.JSX.Element {
  return (
    <button
      className={[
        styles.Button,
        styles[`Button--${variant}`],
        styles[`Button--${size}`],
        fullWidth ? styles['Button--fullWidth'] : '',
        loading ? styles['Button--loading'] : '',
        className,
      ].join(' ')}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span className={styles.Button__Spinner} aria-hidden="true" />
      )}
      <span className={loading ? styles.Button__TextHidden : ''}>
        {children}
      </span>
    </button>
  );
}
