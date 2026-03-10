import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './Configuracoes.module.css';
import { AnalyticsEvents } from '@/config/analytics.config';

export const metadata: Metadata = { title: 'Configurações' };

export default function ConfiguracoesPage(): React.JSX.Element {
  return (
    <div className={styles.Configuracoes}>
      <header className={styles.Configuracoes__Header}>
        <h1 className={styles.Configuracoes__Title}>Configurações</h1>
      </header>

      <div className={styles.Configuracoes__Grid}>
        <Link
          href="/dashboard/configuracoes/servicos"
          className={styles.Configuracoes__Card}
          data-analytics={AnalyticsEvents.ConfigNovoServicoClick}
        >
          <div className={styles.Configuracoes__Icon} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 6v12M6 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <h2 className={styles.Configuracoes__CardTitle}>Serviços</h2>
          <p className={styles.Configuracoes__CardDesc}>Gerencie os tipos de serviços oferecidos pela clínica</p>
        </Link>

        <Link
          href="/dashboard/configuracoes/tipos-agendamento"
          className={styles.Configuracoes__Card}
          data-analytics={AnalyticsEvents.ConfigNovoTipoAgendClick}
        >
          <div className={styles.Configuracoes__Icon} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 9h18M8 2v4M16 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className={styles.Configuracoes__CardTitle}>Tipos de agendamento</h2>
          <p className={styles.Configuracoes__CardDesc}>Configure os tipos de consultas e atendimentos</p>
        </Link>
      </div>
    </div>
  );
}
