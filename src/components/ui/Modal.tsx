'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Modal.module.css';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  'aria-describedby'?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  size = 'md',
  'aria-describedby': describedBy,
}: ModalProps): React.JSX.Element | null {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `modal-title-${title.replace(/\s+/g, '-').toLowerCase()}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const HandleClose = () => onClose();
    dialog.addEventListener('close', HandleClose);
    return () => dialog.removeEventListener('close', HandleClose);
  }, [onClose]);

  const HandleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={[styles.Modal, styles[`Modal--${size}`]].join(' ')}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      onClick={HandleBackdropClick}
    >
      <div className={styles.Modal__Content}>
        <header className={styles.Modal__Header}>
          <h2 id={titleId} className={styles.Modal__Title}>{title}</h2>
          <button
            className={styles.Modal__Close}
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <div className={styles.Modal__Body}>
          {children}
        </div>
      </div>
    </dialog>
  );
}
