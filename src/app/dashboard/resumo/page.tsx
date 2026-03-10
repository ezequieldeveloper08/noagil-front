'use client';

import React from 'react';
import styles from './Resumo.module.css';
import { Avatar } from '@/components/ui/Avatar';

/* ─── Stat Card ──────────────────────────────────────────── */
const StatPeriods = ['Hoje', 'Semana', 'Mês'] as const;
type StatPeriod = typeof StatPeriods[number];

interface StatCardProps {
  label: string;
  value: string;
  subLabel: string;
  pct: number;
  trend: string;
  trendUp: boolean;
}

function StatCard({ label, value, subLabel, pct, trend, trendUp }: StatCardProps): React.JSX.Element {
  const [period, setPeriod] = React.useState<StatPeriod>('Hoje');
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className={styles.StatCard} aria-label={`${label}: ${value}`}>
      <div className={styles.StatCard__Header}>
        <span className={styles.StatCard__Label}>{label}</span>
        <div className={styles.StatCard__FilterWrap} ref={wrapRef}>
          <button
            className={styles.StatCard__Filter}
            aria-label={`Filtrar ${label}`}
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={() => setOpen((o) => !o)}
          >
            {period}
            <svg
              width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
              style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform var(--transition-fast)' }}
            >
              <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {open && (
            <ul className={styles.StatCard__Dropdown} role="listbox" aria-label={`Período — ${label}`}>
              {StatPeriods.map((p) => (
                <li
                  key={p}
                  role="option"
                  aria-selected={period === p}
                  className={[styles.StatCard__DropdownItem, period === p ? styles['StatCard__DropdownItem--active'] : ''].join(' ')}
                  onClick={() => { setPeriod(p); setOpen(false); }}
                >
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div
        className={styles.StatCard__BarTrack}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${pct}% concluído`}
      >
        <div className={styles.StatCard__BarFill} style={{ width: `${pct}%` }} />
      </div>

      <div className={styles.StatCard__Bottom}>
        <div className={styles.StatCard__ValueRow}>
          <span className={styles.StatCard__Value}>{value}</span>
          <span className={styles.StatCard__SubLabel}>{subLabel}</span>
        </div>
        <span className={[styles.StatCard__Trend, trendUp ? styles['StatCard__Trend--up'] : styles['StatCard__Trend--down']].join(' ')}>
          {trend}
          {trendUp ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 10L5 6l3 2 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 3h3v3"          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 4L5 8l3-2 5 5"  stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 11h3V8"         stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
    </div>
  );
}

/* ─── Chart Types ─────────────────────────────────────────── */
type ChartPeriod = 'Semana' | 'Meses' | 'Anos';
const ChartPeriods: ChartPeriod[] = ['Semana', 'Meses', 'Anos'];

const PeriodComparisonLabel: Record<ChartPeriod, string> = {
  Semana: 'semana anterior',
  Meses:  'mês anterior',
  Anos:   'ano anterior',
};

interface ChartStat {
  label: string;
  value: string;
  trend: string;
  up: boolean;
}

const ChartStatsDataByPeriod: Record<ChartPeriod, ChartStat[]> = {
  Semana: [
    { label: 'Consultas agendadas',  value: '10', trend: '+50%', up: true  },
    { label: 'Consultas realizadas', value: '07', trend: '-50%', up: false },
    { label: 'Consultas remarcadas', value: '01', trend: '+50%', up: true  },
    { label: 'Consultas de retorno', value: '02', trend: '-50%', up: false },
  ],
  Meses: [
    { label: 'Consultas agendadas',  value: '70', trend: '+46%', up: true  },
    { label: 'Consultas realizadas', value: '62', trend: '+55%', up: true  },
    { label: 'Consultas remarcadas', value: '05', trend: '-17%', up: false },
    { label: 'Consultas de retorno', value: '08', trend: '+33%', up: true  },
  ],
  Anos: [
    { label: 'Consultas agendadas',  value: '520', trend: '+16%', up: true  },
    { label: 'Consultas realizadas', value: '460', trend: '+18%', up: true  },
    { label: 'Consultas remarcadas', value: '032', trend: '-11%', up: false },
    { label: 'Consultas de retorno', value: '048', trend: '+26%', up: true  },
  ],
};

interface ChartEntry {
  key: string;
  part1: string;   /* bold label (day / "Jan/25" / "2024") */
  part2?: string;  /* regular label suffix — only for Semana (month name) */
  scheduled: number;
  attended: number;
  active?: boolean;
}

const ChartDataByPeriod: Record<ChartPeriod, ChartEntry[]> = {
  Semana: [
    { key: '16dez', part1: '16', part2: 'Dez', scheduled: 3,  attended: 2 },
    { key: '17dez', part1: '17', part2: 'Dez', scheduled: 4,  attended: 3 },
    { key: '18dez', part1: '18', part2: 'Dez', scheduled: 6,  attended: 5 },
    { key: '19dez', part1: '19', part2: 'Dez', scheduled: 10, attended: 8 },
    { key: '20dez', part1: '20', part2: 'Dez', scheduled: 8,  attended: 6, active: true },
    { key: '21dez', part1: '21', part2: 'Dez', scheduled: 0,  attended: 0 },
    { key: '22dez', part1: '22', part2: 'Dez', scheduled: 0,  attended: 0 },
    { key: '23dez', part1: '23', part2: 'Dez', scheduled: 0,  attended: 0 },
  ],
  Meses: [
    { key: 'mai25', part1: 'Mai/25', scheduled: 38, attended: 32 },
    { key: 'jun25', part1: 'Jun/25', scheduled: 45, attended: 38 },
    { key: 'jul25', part1: 'Jul/25', scheduled: 52, attended: 44 },
    { key: 'ago25', part1: 'Ago/25', scheduled: 61, attended: 55 },
    { key: 'set25', part1: 'Set/25', scheduled: 48, attended: 40 },
    { key: 'out25', part1: 'Out/25', scheduled: 70, attended: 62, active: true },
    { key: 'nov25', part1: 'Nov/25', scheduled: 35, attended: 28 },
    { key: 'dez25', part1: 'Dez/25', scheduled: 20, attended: 14 },
  ],
  Anos: [
    { key: '2018', part1: '2018', scheduled: 180, attended: 155 },
    { key: '2019', part1: '2019', scheduled: 220, attended: 190 },
    { key: '2020', part1: '2020', scheduled: 195, attended: 160 },
    { key: '2021', part1: '2021', scheduled: 260, attended: 230 },
    { key: '2022', part1: '2022', scheduled: 320, attended: 280 },
    { key: '2023', part1: '2023', scheduled: 450, attended: 390 },
    { key: '2024', part1: '2024', scheduled: 520, attended: 460, active: true },
    { key: '2025', part1: '2025', scheduled: 120, attended:  95 },
  ],
};

/* ─── Bar Chart ──────────────────────────────────────────── */
function BarChart({ entries }: { entries: ChartEntry[] }): React.JSX.Element {
  const max = Math.max(...entries.map((d) => d.scheduled), 1);

  return (
    <div className={styles.Chart} aria-label="Consultas agendadas por período" role="img">
      {entries.map((d) => {
        const hasData      = d.scheduled > 0;
        const scheduledPct = hasData ? (d.scheduled / max) * 100 : 0;
        const noShowTopPct = hasData ? ((d.scheduled - d.attended) / d.scheduled) * 100 : 0;
        const ariaLabel    = `${d.part1}${d.part2 ? ' ' + d.part2 : ''}: ${d.attended} de ${d.scheduled}`;

        return (
          <div
            key={d.key}
            className={styles.Chart__Col}
            style={hasData ? { height: `${scheduledPct}%` } : {}}
          >
            {hasData && (
              <div className={styles.Chart__ColInner} aria-label={ariaLabel}>
                <div className={styles.Chart__BgBar} />
                <div
                  className={[styles.Chart__FillBar, d.active ? styles['Chart__FillBar--active'] : ''].join(' ')}
                  style={{ top: `${noShowTopPct}%` }}
                />
              </div>
            )}
            <p className={styles.Chart__Label}>
              {d.part2
                ? <><strong>{d.part1}</strong>{' '}{d.part2}</>
                : d.part1
              }
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Chart Section (with period dropdown) ───────────────── */
function ChartSection(): React.JSX.Element {
  const [period, setPeriod] = React.useState<ChartPeriod>('Semana');
  const [open, setOpen]     = React.useState(false);
  const wrapRef             = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <section className={styles.Resumo__ChartSection} aria-label="Consultas agendadas">
      <div className={styles.Resumo__ChartHeader}>
        <span className={styles.Resumo__ChartTitle}>Consultas agendadas</span>

        {/* Period dropdown — Semana / Meses / Anos */}
        <div className={styles.StatCard__FilterWrap} ref={wrapRef}>
          <button
            className={styles.StatCard__Filter}
            aria-label="Filtrar por período"
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={() => setOpen((o) => !o)}
          >
            {period}
            <svg
              width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
              style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform var(--transition-fast)' }}
            >
              <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {open && (
            <ul className={styles.StatCard__Dropdown} role="listbox" aria-label="Selecionar período">
              {ChartPeriods.map((p) => (
                <li
                  key={p}
                  role="option"
                  aria-selected={period === p}
                  className={[styles.StatCard__DropdownItem, period === p ? styles['StatCard__DropdownItem--active'] : ''].join(' ')}
                  onClick={() => { setPeriod(p); setOpen(false); }}
                >
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.Resumo__ChartBody}>
        <BarChart entries={ChartDataByPeriod[period]} />

        <div className={styles.Resumo__ChartStats}>
          {ChartStatsDataByPeriod[period].map((s) => (
            <div key={s.label} className={styles.ChartStat}>
              <div className={styles.ChartStat__Content}>
                <span className={styles.ChartStat__Value}>{s.value}</span>
                <span className={styles.ChartStat__Label}>{s.label}</span>
              </div>
              <span className={[styles.ChartStat__Trend, s.up ? styles['ChartStat__Trend--up'] : styles['ChartStat__Trend--down']].join(' ')}>
                {s.trend}
                {s.up ? (
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 10L5 6l3 2 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 3h3v3"          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 4L5 8l3-2 5 5"  stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 11h3V8"         stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </div>
          ))}
          <p className={styles.Resumo__ChartStatsNote}>
            Estatísticas comparadas à {PeriodComparisonLabel[period]}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── Recent Patients ────────────────────────────────────── */
interface PatientRowProps {
  name: string;
  since: string;
  rating: number;
}

function PatientRow({ name, since, rating }: PatientRowProps): React.JSX.Element {
  return (
    <li className={styles.PatientRow}>
      <Avatar name={name} size="md" variant="icon" />
      <div className={styles.PatientRow__Info}>
        <span className={styles.PatientRow__Name}>{name}</span>
        <span className={styles.PatientRow__Since}>{since}</span>
      </div>
      <div className={styles.PatientRow__Rating} aria-label={`Avaliação: ${rating}`}>
        <span className={styles.PatientRow__RatingValue}>{rating.toFixed(1)}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="#F59E0B" aria-hidden="true">
          <path d="M7 1.5l1.545 3.13L12 5.135l-2.5 2.435.59 3.44L7 9.365 3.91 11.01l.59-3.44L2 5.135l3.455-.505L7 1.5z" />
        </svg>
      </div>
    </li>
  );
}

/* ─── Page ───────────────────────────────────────────────── */
export default function ResumoPage(): React.JSX.Element {
  return (
    <div className={styles.Resumo}>
      <div className={styles.Resumo__Container}>

        <section className={styles.Resumo__Stats} aria-label="Métricas principais">
          <StatCard label="Consultas agendadas" value="7"  subLabel="Consultas realizadas" pct={70} trend="50%"  trendUp />
          <StatCard label="Pacientes"            value="10" subLabel="Ativos"              pct={85} trend="-50%" trendUp={false} />
          <StatCard label="Horas agendadas"      value="48" subLabel="Horas trabalhadas"   pct={60} trend="-50%" trendUp={false} />
        </section>

        <ChartSection />

        <section className={styles.Resumo__Patients} aria-label="Pacientes recentes">
          <h2 className={styles.Resumo__SectionTitle}>Pacientes recentes</h2>
          <ul className={styles.Resumo__PatientList} role="list">
            {[
              { name: 'Yasmin Lopes', since: '5 dias', rating: 5.0 },
              { name: 'Yasmin Lopes', since: '5 dias', rating: 5.0 },
              { name: 'Yasmin Lopes', since: '5 dias', rating: 5.0 },
            ].map((p, i) => (
              <PatientRow key={i} {...p} />
            ))}
          </ul>
        </section>

      </div>
    </div>
  );
}
