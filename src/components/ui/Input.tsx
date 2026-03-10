'use client';

import React, { useId } from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  id: externalId,
  className = '',
  ...props
}: InputProps): React.JSX.Element {
  const generatedId = useId();
  const id = externalId ?? generatedId;
  const descId = `${id}-desc`;
  const hasDesc = !!(error || hint);

  return (
    <div className={[styles.Input__Wrapper, className].join(' ')}>
      <label className={styles.Input__Label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.Input__Field}>
        {leftIcon && (
          <span className={styles.Input__IconLeft} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          className={[
            styles.Input__Control,
            error ? styles['Input__Control--error'] : '',
            leftIcon ? styles['Input__Control--hasLeft'] : '',
            rightIcon ? styles['Input__Control--hasRight'] : '',
          ].join(' ')}
          aria-describedby={hasDesc ? descId : undefined}
          aria-invalid={!!error}
          {...props}
        />
        {rightIcon && (
          <span className={styles.Input__IconRight} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>
      {hasDesc && (
        <p
          id={descId}
          className={error ? styles.Input__Error : styles.Input__Hint}
          role={error ? 'alert' : undefined}
          aria-live={error ? 'polite' : undefined}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
