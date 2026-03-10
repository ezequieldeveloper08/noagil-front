import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './Perfil.module.css';
import { AnalyticsEvents } from '@/config/analytics.config';

export const metadata: Metadata = { title: 'Perfil' };

const PerfilLinks = [
  { label: 'Procedimentos', desc: 'Gerencie os procedimentos que você realiza', href: '/dashboard/perfil/procedimentos', analytics: AnalyticsEvents.PerfilProcedimentosClick, icon: '🩺' },
  { label: 'Meus sites', desc: 'Configure seus links e sites profissionais', href: '/dashboard/perfil/meus-sites', analytics: AnalyticsEvents.PerfilMeusSitesClick, icon: '🌐' },
  { label: 'Informações pessoais', desc: 'Atualize seus dados de contato e perfil', href: '/dashboard/perfil/informacoes-pessoais', analytics: AnalyticsEvents.PerfilInfoPessoaisClick, icon: '👤' },
];

export default function PerfilPage(): React.JSX.Element {
  return (
    <div className={styles.Perfil}>
      <header className={styles.Perfil__Header}>
        <h1 className={styles.Perfil__Title}>Perfil</h1>
      </header>
      <div className={styles.Perfil__Grid}>
        {PerfilLinks.map((link) => (
          <Link key={link.href} href={link.href} className={styles.Perfil__Card} data-analytics={link.analytics}>
            <span className={styles.Perfil__CardIcon} aria-hidden="true">{link.icon}</span>
            <h2 className={styles.Perfil__CardTitle}>{link.label}</h2>
            <p className={styles.Perfil__CardDesc}>{link.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
