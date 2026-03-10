import React from 'react';
import styles from './AuthLayout.module.css';
import { CookieConsent } from '@/components/sections/CookieConsent';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps): React.JSX.Element {
  return (
    <div className={styles.AuthLayout}>
      <aside className={styles.AuthLayout__Brand} aria-hidden="true">
        <div className={styles.AuthLayout__BrandInner}>
          <div className={styles.AuthLayout__Logo}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="14" fill="white" fillOpacity="0.15" />
              <path d="M24 12v24M12 24h24" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className={styles.AuthLayout__BrandName}>HealthBot</h1>
          <p className={styles.AuthLayout__BrandTagline}>
            Gerencie sua clínica com inteligência e facilidade
          </p>
        </div>
      </aside>

      <main className={styles.AuthLayout__Content} id="main-content">
        {children}
      </main>

      <CookieConsent />
    </div>
  );
}
