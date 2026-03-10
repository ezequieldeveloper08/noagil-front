'use client';

import React, { useState } from 'react';
import styles from './EvolutionApi.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

export default function EvolutionApiPage(): React.JSX.Element {
  const [fields, setFields] = useState({
    apiUrl: 'https://api.evolution.io',
    apiKey: '',
    instanceName: 'healthbot-instance',
    webhookUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const HandleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setLoading(true);
    TrackEvent(AnalyticsEvents.AdminEvolutionApiSave);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.EvolutionApi}>
      <header className={styles.EvolutionApi__Header}>
        <h1 className={styles.EvolutionApi__Title}>Evolution API</h1>
        <p className={styles.EvolutionApi__Subtitle}>Configure a integração com o WhatsApp via Evolution API</p>
      </header>

      <form className={styles.EvolutionApi__Form} onSubmit={HandleSubmit} noValidate>
        <fieldset className={styles.EvolutionApi__Group}>
          <legend className={styles.EvolutionApi__Legend}>Configuração da API</legend>
          <Input label="URL da API" name="apiUrl" type="url" value={fields.apiUrl} onChange={HandleChange} placeholder="https://api.evolution.io" hint="Endereço base da Evolution API" />
          <div className={styles.EvolutionApi__KeyRow}>
            <Input
              label="Chave da API"
              name="apiKey"
              type={showKey ? 'text' : 'password'}
              value={fields.apiKey}
              onChange={HandleChange}
              placeholder="Insira a API key"
              hint="Nunca compartilhe sua chave de API"
              rightIcon={
                <button type="button" onClick={() => setShowKey((p) => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }} aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}>
                  {showKey ? (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3C4.686 3 2 8 2 8s2.686 5 6 5 6-5 6-5-2.686-5-6-5z" stroke="currentColor" strokeWidth="1.2" /><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" /><path d="M2 2l12 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3C4.686 3 2 8 2 8s2.686 5 6 5 6-5 6-5-2.686-5-6-5z" stroke="currentColor" strokeWidth="1.2" /><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" /></svg>
                  )}
                </button>
              }
            />
          </div>
        </fieldset>

        <fieldset className={styles.EvolutionApi__Group}>
          <legend className={styles.EvolutionApi__Legend}>Instância WhatsApp</legend>
          <Input label="Nome da instância" name="instanceName" type="text" value={fields.instanceName} onChange={HandleChange} placeholder="minha-instancia" />
          <Input label="URL do Webhook" name="webhookUrl" type="url" value={fields.webhookUrl} onChange={HandleChange} placeholder="https://meuapp.com/webhook" hint="URL para receber eventos de mensagens" />
        </fieldset>

        {saved && <p className={styles.EvolutionApi__Saved} role="status" aria-live="polite">Configurações salvas com sucesso!</p>}

        <div className={styles.EvolutionApi__Actions}>
          <Button type="submit" loading={loading} data-analytics={AnalyticsEvents.AdminEvolutionApiSave}>
            Salvar configurações
          </Button>
        </div>
      </form>
    </div>
  );
}
