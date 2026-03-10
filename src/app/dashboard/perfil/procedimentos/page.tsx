'use client';

import React, { useState } from 'react';
import styles from './Procedimentos.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { Procedure } from '@/types';

const MockProcedures: Procedure[] = [
  { id: '1', name: 'Eletrocardiograma', description: 'Exame do coração', price: 120 },
  { id: '2', name: 'Ultrassom abdominal', description: 'Ultrassonografia', price: 180 },
];

export default function ProcedimentosPage(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState({ name: '', description: '', price: '' });
  const [loading, setLoading] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const HandleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.PerfilNovoProcedimentoSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setOpen(false);
  };

  return (
    <div className={styles.Procedimentos}>
      <header className={styles.Procedimentos__Header}>
        <h1 className={styles.Procedimentos__Title}>Procedimentos</h1>
        <Button onClick={() => setOpen(true)} data-analytics={AnalyticsEvents.PerfilNovoProcedimentoClick}>+ Novo procedimento</Button>
      </header>

      <ul className={styles.Procedimentos__List} role="list">
        {MockProcedures.map((p) => (
          <li key={p.id} className={styles.Procedimentos__Item}>
            <div>
              <p className={styles.Procedimentos__Name}>{p.name}</p>
              {p.description && <p className={styles.Procedimentos__Desc}>{p.description}</p>}
            </div>
            {p.price && <span className={styles.Procedimentos__Price}>R$ {p.price}</span>}
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo procedimento">
        <form onSubmit={HandleSubmit} className={styles.Procedimentos__Form} noValidate>
          <Input label="Nome" name="name" type="text" value={fields.name} onChange={HandleChange} placeholder="Ex: Eletrocardiograma" required />
          <Input label="Descrição" name="description" type="text" value={fields.description} onChange={HandleChange} placeholder="Breve descrição" />
          <Input label="Valor (R$)" name="price" type="number" value={fields.price} onChange={HandleChange} placeholder="150" />
          <div className={styles.Procedimentos__Actions}>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.PerfilNovoProcedimentoSubmit}>Salvar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
