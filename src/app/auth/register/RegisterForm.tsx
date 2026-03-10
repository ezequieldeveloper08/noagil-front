'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './RegisterForm.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

interface RegisterFields {
  name: string;
  email: string;
  password: string;
  clinicName: string;
}

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  clinicName?: string;
}

export function RegisterForm(): React.JSX.Element {
  const [fields, setFields] = useState<RegisterFields>({ name: '', email: '', password: '', clinicName: '' });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const ValidateStep1 = (): boolean => {
    const next: RegisterErrors = {};
    if (!fields.name.trim()) next.name = 'Nome é obrigatório';
    if (!fields.email) next.email = 'E-mail é obrigatório';
    else if (!/\S+@\S+\.\S+/.test(fields.email)) next.email = 'E-mail inválido';
    if (!fields.password || fields.password.length < 8) next.password = 'Mínimo 8 caracteres';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const HandleNextStep = () => {
    if (ValidateStep1()) setStep(2);
  };

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: RegisterErrors = {};
    if (!fields.clinicName.trim()) next.clinicName = 'Nome da clínica é obrigatório';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    TrackEvent(AnalyticsEvents.AuthRegisterFormSubmit);
    TrackEvent(AnalyticsEvents.AuthCreateClinicFormSubmit);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
  };

  return (
    <div className={styles.RegisterForm}>
      <div className={styles.RegisterForm__Header}>
        <h1 className={styles.RegisterForm__Title}>Criar sua conta</h1>
        <p className={styles.RegisterForm__Subtitle}>
          {step === 1 ? 'Passo 1 de 2 — Dados pessoais' : 'Passo 2 de 2 — Sua clínica'}
        </p>

        {/* Step indicator */}
        <div className={styles.RegisterForm__Steps} aria-label={`Passo ${step} de 2`}>
          <div className={[styles.RegisterForm__Step, styles['RegisterForm__Step--active']].join(' ')} />
          <div className={[styles.RegisterForm__Step, step === 2 ? styles['RegisterForm__Step--active'] : ''].join(' ')} />
        </div>
      </div>

      <form className={styles.RegisterForm__Form} onSubmit={HandleSubmit} noValidate>
        {step === 1 ? (
          <>
            <Input label="Nome completo" type="text" name="name" value={fields.name} onChange={HandleChange} error={errors.name} placeholder="Dr. João Silva" autoComplete="name" />
            <Input label="E-mail" type="email" name="email" value={fields.email} onChange={HandleChange} error={errors.email} placeholder="seu@email.com" autoComplete="email" />
            <Input label="Senha" type="password" name="password" value={fields.password} onChange={HandleChange} error={errors.password} placeholder="Mínimo 8 caracteres" autoComplete="new-password" hint="Use letras, números e símbolos para uma senha forte" />
            <Button type="button" fullWidth onClick={HandleNextStep}>Próximo</Button>
          </>
        ) : (
          <>
            <Input label="Nome da clínica" type="text" name="clinicName" value={fields.clinicName} onChange={HandleChange} error={errors.clinicName} placeholder="Clínica Saúde & Vida" autoComplete="organization" />
            <div className={styles.RegisterForm__BtnRow}>
              <Button type="button" variant="ghost" onClick={() => setStep(1)}>Voltar</Button>
              <Button type="submit" fullWidth loading={loading} data-analytics={AnalyticsEvents.AuthRegisterFormSubmit}>Criar conta</Button>
            </div>
          </>
        )}
      </form>

      <div className={styles.RegisterForm__Divider} aria-hidden="true"><span>ou</span></div>

      <button
        type="button"
        className={styles.RegisterForm__SocialBtn}
        onClick={() => TrackEvent(AnalyticsEvents.AuthRegisterSocialClick, { provider: 'google' })}
        data-analytics={AnalyticsEvents.AuthRegisterSocialClick}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M19.99 10.19c0-.68-.06-1.36-.18-2.03H10v3.84h5.61a4.8 4.8 0 01-2.08 3.15v2.62h3.36c1.97-1.81 3.1-4.48 3.1-7.58z" fill="#4285F4"/>
          <path d="M10 20c2.8 0 5.15-.93 6.87-2.52l-3.36-2.62c-.93.63-2.12 1-3.51 1-2.7 0-4.99-1.82-5.81-4.27H.71v2.7C2.42 17.78 5.97 20 10 20z" fill="#34A853"/>
          <path d="M4.19 11.59A6.02 6.02 0 013.88 10c0-.55.09-1.09.31-1.59V5.71H.71A10.02 10.02 0 000 10c0 1.63.39 3.18 1.07 4.56l3.12-2.97z" fill="#FBBC05"/>
          <path d="M10 3.96a5.44 5.44 0 013.85 1.5l2.87-2.87A9.67 9.67 0 0010 0C5.97 0 2.42 2.22.71 5.44l3.48 2.7C5 5.78 7.3 3.96 10 3.96z" fill="#EA4335"/>
        </svg>
        Cadastrar com Google
      </button>

      <p className={styles.RegisterForm__Login}>
        Já tem uma conta?{' '}
        <Link href="/auth/login" className={styles.RegisterForm__LoginLink}>Entrar</Link>
      </p>
    </div>
  );
}
