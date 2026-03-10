'use client';

import React from 'react';
import styles from './DashboardLayout.module.css';
import { Sidebar } from '@/components/sections/Sidebar';
import { TopBar } from '@/components/sections/TopBar';
import { CookieConsent } from '@/components/sections/CookieConsent';
import { AnalyticsEvents } from '@/config/analytics.config';
import type { User } from '@/types';

const MockUser: User = {
  id: '1',
  name: 'Toni Foguel',
  email: 'tonifoguel@gmail.com',
  role: 'doctor',
  clinicId: 'clinic-1',
};

const SidebarSections = [
  {
    sectionLabel: 'General',
    items: [
      {
        label: 'Resumo',
        href: '/dashboard/resumo',
        analyticsEvent: AnalyticsEvents.SidebarResumoClick,
        icon: (
          /* chart.bar — SF Symbols style */
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1.5" y="10" width="4" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="7"   y="6"  width="4" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="12.5" y="2" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        label: 'Agendamento',
        href: '/dashboard/agendamentos',
        analyticsEvent: AnalyticsEvents.SidebarAgendamentosClick,
        icon: (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1.5" y="3" width="15" height="13.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M1.5 7.5h15M6 1.5v3M12 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        label: 'Chat',
        href: '/dashboard/chat',
        analyticsEvent: AnalyticsEvents.SidebarChatClick,
        icon: (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M1.5 3a1.5 1.5 0 011.5-1.5h12A1.5 1.5 0 0116.5 3v9a1.5 1.5 0 01-1.5 1.5H5.25L1.5 16.5V3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
];

const AvatarMenuLinks = [
  { label: 'Convites', href: '/dashboard/convites' },
  { label: 'Configurações', href: '/dashboard/configuracoes' },
  { label: 'Locais de atendimento', href: '/dashboard/locais-atendimento' },
  { label: 'Perfil', href: '/dashboard/perfil' },
  { label: 'Horários semanais', href: '/dashboard/horarios-semanais' },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps): React.JSX.Element {
  return (
    <div className={styles.DashboardLayout}>
      <Sidebar sections={SidebarSections} clinicName="Logo" />
      <div className={styles.DashboardLayout__Main}>
        <TopBar user={MockUser} menuLinks={AvatarMenuLinks} onSignOut={() => {}} />
        <main id="main-content" className={styles.DashboardLayout__Content}>
          {children}
        </main>
      </div>
      <CookieConsent />
    </div>
  );
}
