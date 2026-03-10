'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './LoginForm.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

interface LoginFields {
  email: string;
  password: string;
}

interface LoginErrors {
  email?: string;
  password?: string;
  general?: string;
}

export function LoginForm(): React.JSX.Element {
  const [fields, setFields] = useState<LoginFields>({ email: '', password: '' });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [loading, setLoading] = useState(false);

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const Validate = (): boolean => {
    const next: LoginErrors = {};
    if (!fields.email) next.email = 'E-mail é obrigatório';
    else if (!/\S+@\S+\.\S+/.test(fields.email)) next.email = 'E-mail inválido';
    if (!fields.password) next.password = 'Senha é obrigatória';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const HandleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!Validate()) return;
    setLoading(true);
    TrackEvent(AnalyticsEvents.AuthLoginFormSubmit);
    // TODO: call auth API
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
  };

  const HandleSocialLogin = (provider: string) => {
    TrackEvent(AnalyticsEvents.AuthLoginSocialClick, { provider });
  };

  return (
    <div className={styles.LoginForm}>
      <div className={styles.LoginForm__Header}>
        <div className={styles.LoginForm__LogoMobile} aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="var(--color-primary)" />
            <path d="M18 9v18M9 18h18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className={styles.LoginForm__Title}>Bem-vindo de volta</h1>
        <p className={styles.LoginForm__Subtitle}>Faça login para acessar seu painel</p>
      </div>

      {errors.general && (
        <div className={styles.LoginForm__Alert} role="alert" aria-live="polite">
          {errors.general}
        </div>
      )}

      <form className={styles.LoginForm__Form} onSubmit={HandleSubmit} noValidate>
        <Input
          label="E-mail"
          type="email"
          name="email"
          value={fields.email}
          onChange={HandleChange}
          error={errors.email}
          placeholder="seu@email.com"
          autoComplete="email"
          required
          aria-required="true"
        />
        <Input
          label="Senha"
          type="password"
          name="password"
          value={fields.password}
          onChange={HandleChange}
          error={errors.password}
          placeholder="••••••••"
          autoComplete="current-password"
          required
          aria-required="true"
        />

        <div className={styles.LoginForm__ForgotRow}>
          <Link
            href="/auth/forgot-password"
            className={styles.LoginForm__ForgotLink}
            data-analytics={AnalyticsEvents.AuthForgotPasswordClick}
          >
            Esqueceu a senha?
          </Link>
        </div>

        <Button
          type="submit"
          fullWidth
          loading={loading}
          data-analytics={AnalyticsEvents.AuthLoginFormSubmit}
        >
          Entrar
        </Button>
      </form>

      <div className={styles.LoginForm__Divider} aria-hidden="true">
        <span>ou continue com</span>
      </div>

      <div className={styles.LoginForm__Social}>
        <button
          type="button"
          className={styles.LoginForm__SocialBtn}
          onClick={() => HandleSocialLogin('google')}
          data-analytics={AnalyticsEvents.AuthLoginSocialClick}
          aria-label="Entrar com Google"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M19.99 10.19c0-.68-.06-1.36-.18-2.03H10v3.84h5.61a4.8 4.8 0 01-2.08 3.15v2.62h3.36c1.97-1.81 3.1-4.48 3.1-7.58z" fill="#4285F4"/>
            <path d="M10 20c2.8 0 5.15-.93 6.87-2.52l-3.36-2.62c-.93.63-2.12 1-3.51 1-2.7 0-4.99-1.82-5.81-4.27H.71v2.7C2.42 17.78 5.97 20 10 20z" fill="#34A853"/>
            <path d="M4.19 11.59A6.02 6.02 0 013.88 10c0-.55.09-1.09.31-1.59V5.71H.71A10.02 10.02 0 000 10c0 1.63.39 3.18 1.07 4.56l3.12-2.97z" fill="#FBBC05"/>
            <path d="M10 3.96a5.44 5.44 0 013.85 1.5l2.87-2.87A9.67 9.67 0 0010 0C5.97 0 2.42 2.22.71 5.44l3.48 2.7C5 5.78 7.3 3.96 10 3.96z" fill="#EA4335"/>
          </svg>
          Google
        </button>
      </div>

      <p className={styles.LoginForm__Register}>
        Não tem uma conta?{' '}
        <Link href="/auth/register" className={styles.LoginForm__RegisterLink}>
          Criar conta
        </Link>
      </p>
    </div>
  );
}
