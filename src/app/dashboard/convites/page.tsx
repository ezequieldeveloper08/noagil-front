'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import styles from './Convites.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

const MockInvites = [
  { id: '1', email: 'dra.silva@email.com', status: 'pending' as const, sentAt: '05/03/2026' },
  { id: '2', email: 'dr.souza@email.com',  status: 'accepted' as const, sentAt: '01/03/2026' },
];

export default function ConvitesPage(): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) { setError('E-mail inválido'); return; }
    setLoading(true);
    TrackEvent(AnalyticsEvents.ConvitesFormSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className={styles.Convites}>
      <header className={styles.Convites__Header}>
        <h1 className={styles.Convites__Title}>Convites</h1>
      </header>

      <div className={styles.Convites__Card}>
        <h2 className={styles.Convites__CardTitle}>Enviar convite</h2>
        <form className={styles.Convites__Form} onSubmit={HandleSubmit} noValidate>
          <Input
            label="E-mail do convidado"
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            error={error}
            placeholder="colega@clinica.com"
            autoComplete="off"
          />
          {sent && <p className={styles.Convites__Success} role="status" aria-live="polite">Convite enviado com sucesso!</p>}
          <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.ConvitesEnviarClick}>
            Enviar convite
          </Button>
        </form>
      </div>

      <div className={styles.Convites__Card}>
        <h2 className={styles.Convites__CardTitle}>Convites enviados</h2>
        <ul className={styles.Convites__List} role="list">
          {MockInvites.map((inv) => (
            <li key={inv.id} className={styles.Convites__Item}>
              <span className={styles.Convites__Email}>{inv.email}</span>
              <span className={styles.Convites__Date}>{inv.sentAt}</span>
              <Badge variant={inv.status === 'accepted' ? 'success' : 'warning'}>
                {inv.status === 'accepted' ? 'Aceito' : 'Pendente'}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
