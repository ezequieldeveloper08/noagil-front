'use client';

import React, { useState } from 'react';
import styles from './Servicos.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { Service } from '@/types';

const MockServices: Service[] = [
  { id: '1', name: 'Consulta', duration: 30, price: 150 },
  { id: '2', name: 'Retorno',  duration: 20, price: 80 },
  { id: '3', name: 'Exame',    duration: 45, price: 200 },
];

export default function ServicosPage(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [loading, setLoading] = useState(false);

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.ConfigNovoServicoSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setOpen(false);
    setName(''); setDuration('');
  };

  return (
    <div className={styles.Servicos}>
      <header className={styles.Servicos__Header}>
        <h1 className={styles.Servicos__Title}>Serviços</h1>
        <Button onClick={() => setOpen(true)} data-analytics={AnalyticsEvents.ConfigNovoServicoClick}>+ Novo serviço</Button>
      </header>

      <ul className={styles.Servicos__List} role="list">
        {MockServices.map((s) => (
          <li key={s.id} className={styles.Servicos__Item}>
            <span className={styles.Servicos__Name}>{s.name}</span>
            <span className={styles.Servicos__Duration}>{s.duration} min</span>
            {s.price && <span className={styles.Servicos__Price}>R$ {s.price}</span>}
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo serviço">
        <form onSubmit={HandleSubmit} className={styles.Servicos__Form} noValidate>
          <Input label="Nome do serviço" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Consulta" required />
          <Input label="Duração (minutos)" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="30" required />
          <div className={styles.Servicos__ModalActions}>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.ConfigNovoServicoSubmit}>Salvar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
