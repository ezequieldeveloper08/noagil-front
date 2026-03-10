'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './CookieConsent.module.css';
import { Button } from '@/components/ui/Button';
import { LgpdConfig, LoadConsent, SaveConsent, GetDefaultConsent, type ConsentState } from '@/config/lgpd.config';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';

export function CookieConsent(): React.JSX.Element | null {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [consent, setConsent] = useState<ConsentState>(GetDefaultConsent());

  useEffect(() => {
    const stored = LoadConsent();
    if (!stored) setVisible(true);
  }, []);

  const HandleAcceptAll = () => {
    const full: ConsentState = { essential: true, analytics: true, marketing: true, timestamp: new Date().toISOString() };
    SaveConsent(full);
    TrackEvent(AnalyticsEvents.CookieConsentAcceptAll);
    setVisible(false);
  };

  const HandleRejectAll = () => {
    const minimal: ConsentState = GetDefaultConsent();
    SaveConsent(minimal);
    TrackEvent(AnalyticsEvents.CookieConsentReject);
    setVisible(false);
  };

  const HandleSaveCustom = () => {
    SaveConsent({ ...consent, timestamp: new Date().toISOString() });
    TrackEvent(AnalyticsEvents.CookieConsentCustomize);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={styles.CookieConsent}
      role="dialog"
      aria-modal="false"
      aria-label="Consentimento de cookies"
      aria-live="polite"
    >
      <div className={styles.CookieConsent__Content}>
        <p className={styles.CookieConsent__Text}>
          Usamos cookies para melhorar sua experiência. Veja nossa{' '}
          <Link href={LgpdConfig.PrivacyPolicyUrl} className={styles.CookieConsent__Link}>
            política de privacidade
          </Link>.
        </p>

        {showCustomize && (
          <fieldset className={styles.CookieConsent__Options}>
            <legend className={styles.CookieConsent__Legend}>Personalizar cookies</legend>
            <label className={styles.CookieConsent__Check}>
              <input type="checkbox" checked disabled aria-label="Cookies essenciais (obrigatórios)" />
              <span>Essenciais (obrigatórios)</span>
            </label>
            <label className={styles.CookieConsent__Check}>
              <input
                type="checkbox"
                checked={consent.analytics}
                onChange={(e) => setConsent((p) => ({ ...p, analytics: e.target.checked }))}
                aria-label="Cookies de analytics"
              />
              <span>Analytics</span>
            </label>
            <label className={styles.CookieConsent__Check}>
              <input
                type="checkbox"
                checked={consent.marketing}
                onChange={(e) => setConsent((p) => ({ ...p, marketing: e.target.checked }))}
                aria-label="Cookies de marketing"
              />
              <span>Marketing</span>
            </label>
          </fieldset>
        )}

        <div className={styles.CookieConsent__Actions}>
          {!showCustomize ? (
            <>
              <button
                className={styles.CookieConsent__TextBtn}
                onClick={() => setShowCustomize(true)}
                data-analytics={AnalyticsEvents.CookieConsentCustomize}
              >
                Personalizar
              </button>
              <Button variant="secondary" size="sm" onClick={HandleRejectAll} data-analytics={AnalyticsEvents.CookieConsentReject}>
                Recusar
              </Button>
              <Button variant="primary" size="sm" onClick={HandleAcceptAll} data-analytics={AnalyticsEvents.CookieConsentAcceptAll}>
                Aceitar todos
              </Button>
            </>
          ) : (
            <>
              <button className={styles.CookieConsent__TextBtn} onClick={() => setShowCustomize(false)}>
                Voltar
              </button>
              <Button variant="primary" size="sm" onClick={HandleSaveCustom}>
                Salvar preferências
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
