import type { Metadata } from 'next';
import styles from './Usuarios.module.css';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { AnalyticsEvents } from '@/config/analytics.config';
import type { AdminUser } from '@/types';

export const metadata: Metadata = { title: 'Usuários — Admin' };

const MockUsers: AdminUser[] = [
  { id: '1', name: 'Dra. Carla Mendes', email: 'carla@clinica.com', role: 'doctor', clinicName: 'Clínica Mendes', createdAt: '01/01/2026', status: 'active' },
  { id: '2', name: 'Dr. Bruno Lima',    email: 'bruno@clinica.com', role: 'doctor', clinicName: 'Saúde Total',    createdAt: '15/01/2026', status: 'pending' },
  { id: '3', name: 'Dra. Fernanda Paz', email: 'fernanda@clinica.com', role: 'doctor', clinicName: 'Clinipaz',   createdAt: '20/02/2026', status: 'active' },
  { id: '4', name: 'Dr. Rafael Borges', email: 'rafael@clinica.com', role: 'doctor', clinicName: 'MedCare',      createdAt: '01/03/2026', status: 'inactive' },
];

const StatusVariant = {
  active: 'success',
  pending: 'warning',
  inactive: 'neutral',
} as const;

const StatusLabel = { active: 'Ativo', pending: 'Pendente', inactive: 'Inativo' } as const;

export default function UsuariosPage(): React.JSX.Element {
  return (
    <div className={styles.Usuarios}>
      <header className={styles.Usuarios__Header}>
        <h1 className={styles.Usuarios__Title}>Usuários</h1>
        <span className={styles.Usuarios__Count}>{MockUsers.length} usuários</span>
      </header>

      <div className={styles.Usuarios__Card}>
        <div className={styles.Usuarios__Table} role="table" aria-label="Lista de usuários">
          <div className={styles.Usuarios__Head} role="row">
            <span role="columnheader">Usuário</span>
            <span role="columnheader">Clínica</span>
            <span role="columnheader">Desde</span>
            <span role="columnheader">Status</span>
          </div>
          {MockUsers.map((user) => (
            <div key={user.id} className={styles.Usuarios__Row} role="row">
              <span role="cell">
                <div className={styles.Usuarios__UserCell}>
                  <Avatar name={user.name} size="sm" />
                  <div>
                    <p className={styles.Usuarios__UserName}>{user.name}</p>
                    <p className={styles.Usuarios__UserEmail}>{user.email}</p>
                  </div>
                </div>
              </span>
              <span role="cell">{user.clinicName}</span>
              <span role="cell">{user.createdAt}</span>
              <span role="cell">
                <Badge variant={StatusVariant[user.status]}>{StatusLabel[user.status]}</Badge>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
