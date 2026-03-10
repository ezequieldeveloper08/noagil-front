'use client';

import React from 'react';
import styles from './TopBar.module.css';
import { AvatarMenu } from './AvatarMenu';
import type { User } from '@/types';

interface TopBarMenuLink {
  label: string;
  href: string;
  icon?: React.JSX.Element;
}

interface TopBarProps {
  user: User;
  menuLinks: TopBarMenuLink[];
  onSignOut?: () => void;
}

export function TopBar({ user, menuLinks, onSignOut }: TopBarProps): React.JSX.Element {
  return (
    <header className={styles.TopBar} role="banner">
      {/* Mobile search icon — visible only at ≤ 480px */}
      <button className={styles.TopBar__SearchBtn} aria-label="Buscar">
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Search input — hidden at ≤ 859px */}
      <div className={styles.TopBar__Search}>
        <svg
          className={styles.TopBar__SearchIcon}
          width="16" height="16" viewBox="0 0 16 16" fill="none"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          className={styles.TopBar__SearchInput}
          placeholder="Procure o que precisa"
          aria-label="Buscar"
        />
      </div>

      {/* User info + avatar */}
      <div className={styles.TopBar__User}>
        <div className={styles.TopBar__UserInfo}>
          <span className={styles.TopBar__UserName}>{user.name}</span>
          <span className={styles.TopBar__UserEmail}>{user.email}</span>
        </div>
        <AvatarMenu user={user} items={menuLinks} onSignOut={onSignOut} />
      </div>
    </header>
  );
}
