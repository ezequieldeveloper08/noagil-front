'use client';

import React, { useState } from 'react';
import styles from './LocaisAtendimento.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { AttendanceLocation } from '@/types';

const MockLocations: AttendanceLocation[] = [
  { id: '1', name: 'Clínica Central', address: 'Av. Paulista, 1000', city: 'São Paulo', state: 'SP', phone: '(11) 3000-0001' },
  { id: '2', name: 'Unidade Norte',   address: 'Rua da Saúde, 200',  city: 'São Paulo', state: 'SP' },
];

export default function LocaisAtendimentoPage(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [fields, setFields] = useState({ name: '', address: '', city: '', state: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const HandleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.LocaisNovoLocalSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setOpen(false);
  };

  return (
    <div className={styles.LocaisAtendimento}>
      <header className={styles.LocaisAtendimento__Header}>
        <h1 className={styles.LocaisAtendimento__Title}>Locais de atendimento</h1>
        <Button onClick={() => setOpen(true)} data-analytics={AnalyticsEvents.LocaisNovoLocalClick}>+ Novo local</Button>
      </header>

      <ul className={styles.LocaisAtendimento__List} role="list">
        {MockLocations.map((loc) => (
          <li key={loc.id} className={styles.LocaisAtendimento__Card}>
            <h2 className={styles.LocaisAtendimento__Name}>{loc.name}</h2>
            <p className={styles.LocaisAtendimento__Address}>{loc.address}, {loc.city} — {loc.state}</p>
            {loc.phone && <p className={styles.LocaisAtendimento__Phone}>{loc.phone}</p>}
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="Novo local de atendimento">
        <form onSubmit={HandleSubmit} className={styles.LocaisAtendimento__Form} noValidate>
          <Input label="Nome" name="name" type="text" value={fields.name} onChange={HandleChange} placeholder="Ex: Clínica Central" required />
          <Input label="Endereço" name="address" type="text" value={fields.address} onChange={HandleChange} placeholder="Av. Exemplo, 123" />
          <div className={styles.LocaisAtendimento__Row}>
            <Input label="Cidade" name="city" type="text" value={fields.city} onChange={HandleChange} placeholder="São Paulo" />
            <Input label="Estado" name="state" type="text" value={fields.state} onChange={HandleChange} placeholder="SP" />
          </div>
          <Input label="Telefone" name="phone" type="tel" value={fields.phone} onChange={HandleChange} placeholder="(11) 3000-0000" />
          <div className={styles.LocaisAtendimento__Actions}>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.LocaisNovoLocalSubmit}>Salvar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
