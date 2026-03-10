'use client';

import type { Metadata } from 'next';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './CriarAgendamento.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

interface AgendamentoFields {
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  serviceType: string;
  location: string;
  notes: string;
}

export default function CriarAgendamentoPage(): React.JSX.Element {
  const router = useRouter();
  const [fields, setFields] = useState<AgendamentoFields>({
    patientName: '', patientPhone: '', date: '', time: '', serviceType: '', location: '', notes: '',
  });
  const [loading, setLoading] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.AgendamentosCriarSubmit);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.push('/dashboard/agendamentos');
  };

  return (
    <div className={styles.CriarAgendamento}>
      <header className={styles.CriarAgendamento__Header}>
        <button className={styles.CriarAgendamento__Back} onClick={() => router.back()} aria-label="Voltar">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className={styles.CriarAgendamento__Title}>Novo agendamento</h1>
      </header>

      <form className={styles.CriarAgendamento__Form} onSubmit={HandleSubmit} noValidate>
        <fieldset className={styles.CriarAgendamento__Group}>
          <legend className={styles.CriarAgendamento__Legend}>Dados do paciente</legend>
          <div className={styles.CriarAgendamento__Row}>
            <Input label="Nome do paciente" type="text" name="patientName" value={fields.patientName} onChange={HandleChange} placeholder="Nome completo" autoComplete="off" required aria-required="true" />
            <Input label="Telefone" type="tel" name="patientPhone" value={fields.patientPhone} onChange={HandleChange} placeholder="(11) 99999-9999" autoComplete="off" />
          </div>
        </fieldset>

        <fieldset className={styles.CriarAgendamento__Group}>
          <legend className={styles.CriarAgendamento__Legend}>Data e horário</legend>
          <div className={styles.CriarAgendamento__Row}>
            <Input label="Data" type="date" name="date" value={fields.date} onChange={HandleChange} required aria-required="true" />
            <Input label="Horário" type="time" name="time" value={fields.time} onChange={HandleChange} required aria-required="true" />
          </div>
        </fieldset>

        <fieldset className={styles.CriarAgendamento__Group}>
          <legend className={styles.CriarAgendamento__Legend}>Serviço e local</legend>
          <div className={styles.CriarAgendamento__Row}>
            <Input label="Tipo de serviço" type="text" name="serviceType" value={fields.serviceType} onChange={HandleChange} placeholder="Ex: Consulta, Retorno" />
            <Input label="Local de atendimento" type="text" name="location" value={fields.location} onChange={HandleChange} placeholder="Nome da unidade" />
          </div>
        </fieldset>

        <div className={styles.CriarAgendamento__Notes}>
          <label className={styles.CriarAgendamento__NotesLabel} htmlFor="notes">Observações</label>
          <textarea
            id="notes"
            name="notes"
            className={styles.CriarAgendamento__Textarea}
            value={fields.notes}
            onChange={HandleChange}
            placeholder="Informações adicionais..."
            rows={3}
          />
        </div>

        <div className={styles.CriarAgendamento__Actions}>
          <Button type="button" variant="ghost" onClick={() => router.back()}>Cancelar</Button>
          <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.AgendamentosCriarSubmit}>Salvar agendamento</Button>
        </div>
      </form>
    </div>
  );
}
