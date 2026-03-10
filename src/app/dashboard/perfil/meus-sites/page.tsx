'use client';

import React, { useState } from 'react';
import styles from './MeusSites.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

const MockSites = [
  { id: '1', label: 'Site profissional', url: 'https://drandretoni.com.br' },
  { id: '2', label: 'Doctoralia',         url: 'https://doctoralia.com.br/andre-toni' },
];

export default function MeusSitesPage(): React.JSX.Element {
  const [sites] = useState(MockSites);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.PerfilMeusSitesClick);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setLabel(''); setUrl('');
  };

  return (
    <div className={styles.MeusSites}>
      <header className={styles.MeusSites__Header}>
        <h1 className={styles.MeusSites__Title}>Meus sites</h1>
      </header>

      <div className={styles.MeusSites__Card}>
        <h2 className={styles.MeusSites__CardTitle}>Adicionar link</h2>
        <form onSubmit={HandleSubmit} className={styles.MeusSites__Form} noValidate>
          <div className={styles.MeusSites__Row}>
            <Input label="Nome" type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Ex: Site profissional" />
            <Input label="URL" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://meusite.com.br" />
          </div>
          <Button type="submit" loading={loading}>Adicionar</Button>
        </form>
      </div>

      <ul className={styles.MeusSites__List} role="list">
        {sites.map((s) => (
          <li key={s.id} className={styles.MeusSites__Item}>
            <span className={styles.MeusSites__Label}>{s.label}</span>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.MeusSites__Url}>{s.url}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
