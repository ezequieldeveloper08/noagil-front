'use client';

import React from 'react';
import styles from './AdminLayout.module.css';
import { Sidebar } from '@/components/sections/Sidebar';
import { TopBar } from '@/components/sections/TopBar';
import { CookieConsent } from '@/components/sections/CookieConsent';
import { AnalyticsEvents } from '@/config/analytics.config';
import type { User } from '@/types';

const AdminUser: User = {
  id: 'admin-1',
  name: 'Admin Sistema',
  email: 'admin@healthbot.com.br',
  role: 'admin',
};

const AdminSidebarItems = [
  {
    label: 'Resumo',
    href: '/admin/resumo',
    analyticsEvent: AnalyticsEvents.SidebarResumoClick,
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="1" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: 'Usuários',
    href: '/admin/usuarios',
    analyticsEvent: AnalyticsEvents.SidebarUsuariosClick,
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 16c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Evolution API',
    href: '/admin/evolution-api',
    analyticsEvent: AnalyticsEvents.SidebarEvolutionApiClick,
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1.5" y="3" width="15" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 9h3M10 9h3M5 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const AdminAvatarLinks = [
  { label: 'Configurações', href: '/admin/configuracoes' },
  { label: 'Perfil', href: '/admin/perfil' },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps): React.JSX.Element {
  return (
    <div className={styles.AdminLayout}>
      <Sidebar sections={[{ sectionLabel: "Admin", items: AdminSidebarItems }]} clinicName="Admin · HealthBot" />
      <div className={styles.AdminLayout__Main}>
        <TopBar user={AdminUser} menuLinks={AdminAvatarLinks} onSignOut={() => {}} />
        <main id="main-content" className={styles.AdminLayout__Content}>
          {children}
        </main>
      </div>
      <CookieConsent />
    </div>
  );
}
