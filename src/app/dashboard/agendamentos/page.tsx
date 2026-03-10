import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './Agendamentos.module.css';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AnalyticsEvents } from '@/config/analytics.config';
import type { Appointment, AppointmentStatus } from '@/types';

export const metadata: Metadata = { title: 'Agendamentos' };

const StatusLabel: Record<AppointmentStatus, string> = {
  pending: 'Pendente',
  confirmed: 'Confirmado',
  cancelled: 'Cancelado',
  completed: 'Concluído',
};

const StatusBadge: Record<AppointmentStatus, 'warning' | 'success' | 'error' | 'neutral'> = {
  pending: 'warning',
  confirmed: 'success',
  cancelled: 'error',
  completed: 'neutral',
};

const MockAppointments: Appointment[] = [
  { id: '1', patientName: 'Maria Santos',   patientPhone: '(11) 99999-0001', date: '2026-03-07', time: '14:00', serviceType: 'Consulta', location: 'Clínica Central', status: 'confirmed' },
  { id: '2', patientName: 'João Oliveira',  patientPhone: '(11) 99999-0002', date: '2026-03-07', time: '14:30', serviceType: 'Retorno',  location: 'Clínica Central', status: 'pending' },
  { id: '3', patientName: 'Ana Lima',       patientPhone: '(11) 99999-0003', date: '2026-03-07', time: '15:00', serviceType: 'Consulta', location: 'Clínica Central', status: 'confirmed' },
  { id: '4', patientName: 'Carlos Pereira', patientPhone: '(11) 99999-0004', date: '2026-03-08', time: '09:00', serviceType: 'Exame',   location: 'Unidade Norte',   status: 'pending' },
];

export default function AgendamentosPage(): React.JSX.Element {
  return (
    <div className={styles.Agendamentos}>
      <header className={styles.Agendamentos__Header}>
        <h1 className={styles.Agendamentos__Title}>Agendamentos</h1>
        <Link href="/dashboard/agendamentos/criar" data-analytics={AnalyticsEvents.AgendamentosCriarClick}>
          <Button size="md" data-analytics={AnalyticsEvents.AgendamentosCriarClick}>
            + Novo agendamento
          </Button>
        </Link>
      </header>

      <div className={styles.Agendamentos__Card}>
        <div
          className={styles.Agendamentos__Table}
          role="table"
          aria-label="Lista de agendamentos"
        >
          <div className={styles.Agendamentos__Head} role="row">
            <span role="columnheader">Paciente</span>
            <span role="columnheader">Data e hora</span>
            <span role="columnheader">Serviço</span>
            <span role="columnheader">Local</span>
            <span role="columnheader">Status</span>
          </div>
          {MockAppointments.map((appt) => (
            <div key={appt.id} className={styles.Agendamentos__Row} role="row">
              <span role="cell">
                <span className={styles.Agendamentos__PatientName}>{appt.patientName}</span>
                <span className={styles.Agendamentos__PatientPhone}>{appt.patientPhone}</span>
              </span>
              <span role="cell">{new Date(appt.date + 'T00:00').toLocaleDateString('pt-BR')} {appt.time}</span>
              <span role="cell">{appt.serviceType}</span>
              <span role="cell">{appt.location}</span>
              <span role="cell">
                <Badge variant={StatusBadge[appt.status]}>{StatusLabel[appt.status]}</Badge>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
