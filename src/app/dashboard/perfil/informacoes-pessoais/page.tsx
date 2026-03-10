'use client';

import React, { useState } from 'react';
import styles from './InfoPessoais.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

interface InfoFields {
  name: string;
  email: string;
  phone: string;
  crm: string;
  specialty: string;
  bio: string;
}

export default function InformacoesPessoaisPage(): React.JSX.Element {
  const [fields, setFields] = useState<InfoFields>({
    name: 'Dr. André Toni',
    email: 'andre@clinica.com',
    phone: '(11) 99999-0000',
    crm: 'CRM/SP 123456',
    specialty: 'Cardiologia',
    bio: 'Especialista em cardiologia com 15 anos de experiência.',
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const HandleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.PerfilInfoPessoaisEditarSubmit);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.InfoPessoais}>
      <header className={styles.InfoPessoais__Header}>
        <h1 className={styles.InfoPessoais__Title}>Informações pessoais</h1>
      </header>

      <form className={styles.InfoPessoais__Form} onSubmit={HandleSubmit} noValidate>
        <fieldset className={styles.InfoPessoais__Group}>
          <legend className={styles.InfoPessoais__Legend}>Dados pessoais</legend>
          <div className={styles.InfoPessoais__Row}>
            <Input label="Nome completo" name="name" type="text" value={fields.name} onChange={HandleChange} autoComplete="name" />
            <Input label="E-mail" name="email" type="email" value={fields.email} onChange={HandleChange} autoComplete="email" />
          </div>
          <Input label="Telefone" name="phone" type="tel" value={fields.phone} onChange={HandleChange} autoComplete="tel" />
        </fieldset>

        <fieldset className={styles.InfoPessoais__Group}>
          <legend className={styles.InfoPessoais__Legend}>Dados profissionais</legend>
          <div className={styles.InfoPessoais__Row}>
            <Input label="CRM" name="crm" type="text" value={fields.crm} onChange={HandleChange} />
            <Input label="Especialidade" name="specialty" type="text" value={fields.specialty} onChange={HandleChange} />
          </div>
          <div className={styles.InfoPessoais__BioGroup}>
            <label className={styles.InfoPessoais__BioLabel} htmlFor="bio">Biografia</label>
            <textarea id="bio" name="bio" className={styles.InfoPessoais__Bio} value={fields.bio} onChange={HandleChange} rows={4} />
          </div>
        </fieldset>

        {saved && <p className={styles.InfoPessoais__Saved} role="status" aria-live="polite">Informações salvas com sucesso!</p>}

        <div className={styles.InfoPessoais__Actions}>
          <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.PerfilInfoPessoaisEditarSubmit}>
            Salvar alterações
          </Button>
        </div>
      </form>
    </div>
  );
}
