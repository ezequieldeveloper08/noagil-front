'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './AvatarMenu.module.css';
import { Avatar } from '@/components/ui/Avatar';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { User } from '@/types';

interface AvatarMenuItem {
  label: string;
  href: string;
  icon?: React.JSX.Element;
}

interface AvatarMenuProps {
  user: User;
  items: AvatarMenuItem[];
  onSignOut?: () => void;
}

export function AvatarMenu({ user, items, onSignOut }: AvatarMenuProps): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const HandleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) TrackEvent(AnalyticsEvents.AvatarMenuOpen);
  };

  const HandleClose = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const HandleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const HandleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') HandleClose();
    };
    document.addEventListener('mousedown', HandleClickOutside);
    document.addEventListener('keydown', HandleEscape);
    return () => {
      document.removeEventListener('mousedown', HandleClickOutside);
      document.removeEventListener('keydown', HandleEscape);
    };
  }, [open]);

  return (
    <div className={styles.AvatarMenu} ref={menuRef}>
      <button
        ref={buttonRef}
        className={styles.AvatarMenu__Trigger}
        onClick={HandleToggle}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Menu do usuário ${user.name}`}
        data-analytics={AnalyticsEvents.AvatarMenuOpen}
      >
        <Avatar name={user.name} src={user.avatarUrl} size="md" />
        <span className={styles.AvatarMenu__Name}>{user.name}</span>
        <svg
          width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform var(--transition-fast)' }}
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          className={styles.AvatarMenu__Dropdown}
          role="menu"
          aria-label="Opções do usuário"
        >
          {/* User info header */}
          <div className={styles.AvatarMenu__Info}>
            <Avatar name={user.name} src={user.avatarUrl} size="lg" />
            <div>
              <p className={styles.AvatarMenu__InfoName}>{user.name}</p>
              <p className={styles.AvatarMenu__InfoEmail}>{user.email}</p>
            </div>
          </div>

          <hr className={styles.AvatarMenu__Divider} />

          {/* Menu items */}
          <ul role="none" className={styles.AvatarMenu__List}>
            {items.map((item) => (
              <li key={item.href} role="none">
                <Link
                  href={item.href}
                  className={styles.AvatarMenu__Item}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                >
                  {item.icon && <span aria-hidden="true">{item.icon}</span>}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {onSignOut && (
            <>
              <hr className={styles.AvatarMenu__Divider} />
              <button
                className={[styles.AvatarMenu__Item, styles['AvatarMenu__Item--signout']].join(' ')}
                role="menuitem"
                onClick={() => { setOpen(false); onSignOut(); }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10.5 5.5L13.5 8.5M13.5 8.5L10.5 11.5M13.5 8.5H5.5M7.5 3.5H3.5C2.9 3.5 2.5 3.9 2.5 4.5V12.5C2.5 13.1 2.9 13.5 3.5 13.5H7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Sair
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
