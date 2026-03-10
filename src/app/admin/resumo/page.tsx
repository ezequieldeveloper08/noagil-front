import type { Metadata } from 'next';
import styles from './AdminResumo.module.css';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = { title: 'Resumo — Admin' };

export default function AdminResumoPage(): React.JSX.Element {
  return (
    <div className={styles.AdminResumo}>
      <header className={styles.AdminResumo__Header}>
        <h1 className={styles.AdminResumo__Title}>Painel Administrativo</h1>
        <p className={styles.AdminResumo__Date}>7 de março de 2026</p>
      </header>

      <section className={styles.AdminResumo__Stats} aria-label="Métricas da plataforma">
        {[
          { label: 'Total de usuários',     value: '1.248', trend: '+12 este mês',  up: true  },
          { label: 'Clínicas ativas',        value: '346',   trend: '+5 esta semana', up: true },
          { label: 'Agendamentos hoje',      value: '3.892', trend: '↑ 8%',           up: true  },
          { label: 'Conversas WhatsApp',     value: '12.4k', trend: '↑ 23%',          up: true  },
        ].map((s) => (
          <div key={s.label} className={styles.AdminResumo__StatCard}>
            <p className={styles.AdminResumo__StatLabel}>{s.label}</p>
            <p className={styles.AdminResumo__StatValue}>{s.value}</p>
            <span className={s.up ? styles['AdminResumo__Trend--up'] : styles['AdminResumo__Trend--down']}>{s.trend}</span>
          </div>
        ))}
      </section>

      <section className={styles.AdminResumo__Section} aria-label="Usuários recentes">
        <div className={styles.AdminResumo__SectionHeader}>
          <h2 className={styles.AdminResumo__SectionTitle}>Usuários recentes</h2>
          <a href="/admin/usuarios" className={styles.AdminResumo__SeeAll}>Ver todos</a>
        </div>
        <ul className={styles.AdminResumo__List} role="list">
          {[
            { name: 'Dra. Carla Mendes', email: 'carla@clinica.com', clinic: 'Clínica Mendes', status: 'active' as const },
            { name: 'Dr. Bruno Lima',    email: 'bruno@clinica.com', clinic: 'Saúde Total',    status: 'pending' as const },
          ].map((u) => (
            <li key={u.email} className={styles.AdminResumo__ListItem}>
              <div>
                <p className={styles.AdminResumo__UserName}>{u.name}</p>
                <p className={styles.AdminResumo__UserEmail}>{u.email}</p>
              </div>
              <span className={styles.AdminResumo__Clinic}>{u.clinic}</span>
              <Badge variant={u.status === 'active' ? 'success' : 'warning'}>
                {u.status === 'active' ? 'Ativo' : 'Pendente'}
              </Badge>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
