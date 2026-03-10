import React from 'react';
import styles from './Avatar.module.css';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'initials' | 'icon';
}

function GetInitials(name: string): string {
  const parts = name.trim().split(' ');
  const first = parts[0]?.[0] ?? '';
  const last = parts[parts.length - 1]?.[0] ?? '';
  return (first + (parts.length > 1 ? last : '')).toUpperCase();
}

export function Avatar({ name, src, size = 'md', variant = 'initials' }: AvatarProps): React.JSX.Element {
  return (
    <div
      className={[styles.Avatar, styles[`Avatar--${size}`]].join(' ')}
      aria-label={name}
      role="img"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className={styles.Avatar__Image} />
      ) : variant === 'icon' ? (
        <svg className={styles.Avatar__Icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="4" fill="rgba(255,255,255,0.9)" />
          <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" fill="rgba(255,255,255,0.9)" />
        </svg>
      ) : (
        <span className={styles.Avatar__Initials} aria-hidden="true">
          {GetInitials(name)}
        </span>
      )}
    </div>
  );
}
