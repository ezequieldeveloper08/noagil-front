'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { TrackEvent } from '@/config/analytics.config';

export interface SidebarItem {
  label: string;
  href: string;
  icon: React.JSX.Element;
  analyticsEvent: string;
  badge?: number;
}

export interface SidebarSection {
  sectionLabel: string;
  items: SidebarItem[];
}

interface SidebarProps {
  sections: SidebarSection[];
  clinicName?: string;
}

export function Sidebar({ sections, clinicName }: SidebarProps): React.JSX.Element {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Sincroniza collapsed com o viewport:
  //   ≤ 480px → colapsa automaticamente (sem botão de toggle)
  //   > 480px → expande automaticamente (usuário pode colapsar manualmente)
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 859px)');
    const handleChange = (e: MediaQueryList | MediaQueryListEvent) => {
      setCollapsed(e.matches);
    };
    handleChange(mq);
    mq.addEventListener('change', handleChange as (e: MediaQueryListEvent) => void);
    return () => mq.removeEventListener('change', handleChange as (e: MediaQueryListEvent) => void);
  }, []);

  return (
    /* Outer wrapper needed so the CollapseBtn can be positioned
       absolutely OUTSIDE the <aside> (negative right border) */
    <div className={[styles.SidebarOuter, collapsed ? styles['SidebarOuter--collapsed'] : ''].join(' ')}>
      <aside
        className={[styles.Sidebar, collapsed ? styles['Sidebar--collapsed'] : ''].join(' ')}
        aria-label="Menu de navegação"
      >
        {/* Brand — logo + name only (no button here) */}
        <div className={styles.Sidebar__Brand}>
          <div className={styles.Sidebar__LogoWrap} aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
              <path d="M16 8v16M8 16h16" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          {!collapsed && (
            <span className={styles.Sidebar__ClinicName}>{clinicName ?? 'Logo'}</span>
          )}
        </div>

        {/* Sections + Items */}
        <nav aria-label="Menu principal" className={styles.Sidebar__Nav}>
          {sections.map((section) => (
            <div key={section.sectionLabel} className={styles.Sidebar__Section}>
              {!collapsed && (
                <span className={styles.Sidebar__SectionLabel}>{section.sectionLabel}</span>
              )}
              <ul role="list" className={styles.Sidebar__List}>
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href || pathname.startsWith(item.href + '/');
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={[
                          styles.Sidebar__Link,
                          isActive ? styles['Sidebar__Link--active'] : '',
                        ].join(' ')}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={collapsed ? item.label : undefined}
                        onClick={() =>
                          TrackEvent(
                            item.analyticsEvent as Parameters<typeof TrackEvent>[0],
                          )
                        }
                        data-analytics={item.analyticsEvent}
                      >
                        <span className={styles.Sidebar__Icon} aria-hidden="true">
                          {item.icon}
                        </span>
                        {!collapsed && (
                          <span className={styles.Sidebar__Label}>{item.label}</span>
                        )}
                        {!collapsed && !!item.badge && item.badge > 0 && (
                          <span
                            className={styles.Sidebar__Badge}
                            aria-label={`${item.badge} notificações`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Toggle button — positioned OUTSIDE the sidebar, protruding to the right */}
      <button
        className={styles.Sidebar__CollapseBtn}
        onClick={() => setCollapsed((p) => !p)}
        aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        aria-expanded={!collapsed}
      >
        {collapsed ? (
          /* chevron.forward.2 — expand */
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          /* chevron.backward.2 — collapse */
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M12 3L7 8l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 3L2 8l5 5"  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </div>
  );
}
