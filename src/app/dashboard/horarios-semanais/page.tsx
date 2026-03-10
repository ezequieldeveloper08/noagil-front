'use client';

import React, { useState } from 'react';
import styles from './HorariosSemanais.module.css';
import { Button } from '@/components/ui/Button';
import { AnalyticsEvents, TrackEvent } from '@/config/analytics.config';
import type { Weekday, WeeklySchedule } from '@/types';

const DayLabels: Record<Weekday, string> = {
  sunday: 'Domingo', monday: 'Segunda', tuesday: 'Terça', wednesday: 'Quarta',
  thursday: 'Quinta', friday: 'Sexta', saturday: 'Sábado',
};

const Days: Weekday[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const DefaultSchedule: WeeklySchedule = {
  monday:    { enabled: true,  slots: [{ start: '08:00', end: '18:00' }] },
  tuesday:   { enabled: true,  slots: [{ start: '08:00', end: '18:00' }] },
  wednesday: { enabled: true,  slots: [{ start: '08:00', end: '18:00' }] },
  thursday:  { enabled: true,  slots: [{ start: '08:00', end: '18:00' }] },
  friday:    { enabled: true,  slots: [{ start: '08:00', end: '17:00' }] },
  saturday:  { enabled: false, slots: [{ start: '09:00', end: '12:00' }] },
  sunday:    { enabled: false, slots: [] },
};

export default function HorariosSemanaisPage(): React.JSX.Element {
  const [schedule, setSchedule] = useState<WeeklySchedule>(DefaultSchedule);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const ToggleDay = (day: Weekday) => {
    setSchedule((p) => ({ ...p, [day]: { ...p[day], enabled: !p[day].enabled } }));
  };

  const UpdateSlot = (day: Weekday, index: number, field: 'start' | 'end', value: string) => {
    setSchedule((p) => {
      const slots = [...p[day].slots];
      slots[index] = { ...slots[index], [field]: value };
      return { ...p, [day]: { ...p[day], slots } };
    });
  };

  const HandleSave = async () => {
    setLoading(true);
    TrackEvent(AnalyticsEvents.HorariosSemanaisSave);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.HorariosSemanais}>
      <header className={styles.HorariosSemanais__Header}>
        <h1 className={styles.HorariosSemanais__Title}>Horários semanais</h1>
      </header>

      <div className={styles.HorariosSemanais__Card}>
        {Days.map((day) => {
          const dayData = schedule[day];
          return (
            <div key={day} className={styles.HorariosSemanais__Row}>
              <label className={styles.HorariosSemanais__DayToggle}>
                <input
                  type="checkbox"
                  checked={dayData.enabled}
                  onChange={() => ToggleDay(day)}
                  aria-label={`Habilitar ${DayLabels[day]}`}
                />
                <span className={[styles.HorariosSemanais__DayName, !dayData.enabled ? styles['HorariosSemanais__DayName--disabled'] : ''].join(' ')}>
                  {DayLabels[day]}
                </span>
              </label>

              {dayData.enabled && dayData.slots.map((slot, i) => (
                <div key={i} className={styles.HorariosSemanais__Slots}>
                  <input
                    type="time" value={slot.start}
                    onChange={(e) => UpdateSlot(day, i, 'start', e.target.value)}
                    className={styles.HorariosSemanais__TimeInput}
                    aria-label={`${DayLabels[day]} início`}
                  />
                  <span className={styles.HorariosSemanais__Sep}>até</span>
                  <input
                    type="time" value={slot.end}
                    onChange={(e) => UpdateSlot(day, i, 'end', e.target.value)}
                    className={styles.HorariosSemanais__TimeInput}
                    aria-label={`${DayLabels[day]} fim`}
                  />
                </div>
              ))}

              {!dayData.enabled && <span className={styles.HorariosSemanais__Closed}>Fechado</span>}
            </div>
          );
        })}
      </div>

      {saved && <p className={styles.HorariosSemanais__Saved} role="status" aria-live="polite">Horários salvos com sucesso!</p>}

      <Button onClick={HandleSave} loading={loading} data-analytics={AnalyticsEvents.HorariosSemanaisSave}>
        Salvar horários
      </Button>
    </div>
  );
}
