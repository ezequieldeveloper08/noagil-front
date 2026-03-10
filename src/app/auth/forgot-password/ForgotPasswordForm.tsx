'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './ForgotPasswordForm.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ForgotPasswordForm(): React.JSX.Element {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError('E-mail é obrigatório'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('E-mail inválido'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.ForgotPasswordForm} role="status" aria-live="polite">
        <div className={styles.ForgotPasswordForm__Success}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="24" fill="rgba(39,168,95,0.12)" />
            <path d="M14 24l8 8 12-16" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1 className={styles.ForgotPasswordForm__Title}>E-mail enviado!</h1>
          <p className={styles.ForgotPasswordForm__Subtitle}>
            Verifique sua caixa de entrada em <strong>{email}</strong> para redefinir sua senha.
          </p>
        </div>
        <Link href="/auth/login">
          <Button variant="secondary" fullWidth>Voltar para o login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.ForgotPasswordForm}>
      <div className={styles.ForgotPasswordForm__Header}>
        <h1 className={styles.ForgotPasswordForm__Title}>Recuperar senha</h1>
        <p className={styles.ForgotPasswordForm__Subtitle}>
          Informe seu e-mail e enviaremos um link para criar uma nova senha.
        </p>
      </div>

      <form className={styles.ForgotPasswordForm__Form} onSubmit={HandleSubmit} noValidate>
        <Input
          label="E-mail"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError(''); }}
          error={error}
          placeholder="seu@email.com"
          autoComplete="email"
        />
        <Button type="submit" fullWidth loading={loading}>Enviar link</Button>
      </form>

      <p className={styles.ForgotPasswordForm__Back}>
        <Link href="/auth/login" className={styles.ForgotPasswordForm__BackLink}>
          ← Voltar para o login
        </Link>
      </p>
    </div>
  );
}
