'use client';

import React, { useState } from 'react';
import styles from './TiposAgendamento.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { AppointmentType } from '@/types';

const MockTypes: AppointmentType[] = [
  { id: '1', name: 'Presencial', color: '#5547D2' },
  { id: '2', name: 'Telemedicina', color: '#27A85F' },
  { id: '3', name: 'Urgência', color: '#D94040' },
];

export default function TiposAgendamentoPage(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#5547D2');
  const [loading, setLoading] = useState(false);

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.ConfigNovoTipoAgendSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setOpen(false);
    setName('');
  };

  return (
    <div className={styles.TiposAgendamento}>
      <header className={styles.TiposAgendamento__Header}>
        <h1 className={styles.TiposAgendamento__Title}>Tipos de agendamento</h1>
        <Button onClick={() => setOpen(true)} data-analytics={AnalyticsEvents.ConfigNovoTipoAgendClick}>+ Novo tipo</Button>
      </header>

      <ul className={styles.TiposAgendamento__List} role="list">
        {MockTypes.map((t) => (
          <li key={t.id} className={styles.TiposAgendamento__Item}>
            <span className={styles.TiposAgendamento__Dot} style={{ backgroundColor: t.color }} aria-hidden="true" />
            <span className={styles.TiposAgendamento__Name}>{t.name}</span>
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo tipo de agendamento">
        <form onSubmit={HandleSubmit} className={styles.TiposAgendamento__Form} noValidate>
          <Input label="Nome" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Presencial" required />
          <div className={styles.TiposAgendamento__ColorRow}>
            <label className={styles.TiposAgendamento__ColorLabel} htmlFor="color">Cor</label>
            <input id="color" type="color" value={color} onChange={(e) => setColor(e.target.value)} className={styles.TiposAgendamento__ColorPicker} aria-label="Cor do tipo de agendamento" />
          </div>
          <div className={styles.TiposAgendamento__Actions}>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.ConfigNovoTipoAgendSubmit}>Salvar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
