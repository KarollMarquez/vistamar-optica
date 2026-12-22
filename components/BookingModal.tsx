import React, { useState } from 'react';
import { IconMap } from './Icons';
import { OWNER_EMAIL, WHATSAPP_NUMBER } from '../constants';

interface BookingModalProps { isOpen: boolean; onClose: () => void; }

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [timeOpen, setTimeOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1); });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', service: 'Examen Visual' });
  if (!isOpen) return null;

  const update = (key: string, value: string) => setFormData(current => ({ ...current, [key]: value }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!formData.date) { setDateOpen(true); return; } if (!formData.time) { setTimeOpen(true); return; } setStep(2); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const firstDay = calendarMonth.getDay();
  const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarDays = Array.from({ length: firstDay + daysInMonth }, (_, index) => index < firstDay ? null : index - firstDay + 1);
  const formatDateValue = (day: number) => `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const monthTitle = calendarMonth.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' });
  const isPastDay = (day: number) => new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day) < today;
  const calendarUrl = () => {
    const start = new Date(`${formData.date}T${formData.time}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const format = (value: Date) => value.toISOString().replace(/-|:|\.\d\d\d/g, '');
    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.set('action', 'TEMPLATE');
    url.searchParams.set('text', `Cita Vistamar Óptica - ${formData.service}`);
    url.searchParams.set('dates', `${format(start)}/${format(end)}`);
    url.searchParams.set('details', `Cita para ${formData.service}\nCliente: ${formData.name}\nContacto: ${formData.email}`);
    url.searchParams.set('location', 'Éxito Murillo, Barranquilla, Colombia');
    url.searchParams.set('add', formData.email);
    return url.toString();
  };
  const finalize = () => {
    const message = `¡Confirmado! Cita el ${formData.date} a las ${formData.time} para ${formData.service}. Soy ${formData.name}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
    onClose(); setStep(1);
  };

  return <div className="booking-backdrop" role="dialog" aria-modal="true" aria-label="Agendar cita">
    <div className="booking-dialog">
      <div className="booking-header"><div><h3>Agendar cita</h3><p>Reserva tu examen visual en pocos pasos</p></div><button className="booking-close" onClick={onClose} aria-label="Cerrar">×</button></div>
      <div className="booking-body">{step === 1 ? <form onSubmit={handleSubmit} className="booking-form">
        <div className="booking-grid">
          <label className="booking-field booking-field-full"><span>Nombre completo</span><input required type="text" placeholder="Andrés Pérez" value={formData.name} onChange={e => update('name', e.target.value)} /></label>
          <label className="booking-field"><span>Correo electrónico</span><input required type="email" placeholder="andres@email.com" value={formData.email} onChange={e => update('email', e.target.value)} /></label>
          <label className="booking-field"><span>Celular / WhatsApp</span><input required type="tel" placeholder="321 000 0000" value={formData.phone} onChange={e => update('phone', e.target.value)} /></label>
          <div className="booking-field"><span>Fecha</span><div className="booking-select-wrap"><button type="button" className="booking-select booking-date-select" onClick={() => setDateOpen(open => !open)}><span>{formData.date ? formData.date.split('-').reverse().join('/') : 'dd/mm/aaaa'}</span><IconMap.calendar /></button>{dateOpen && <div className="booking-calendar" role="dialog" aria-label="Seleccionar fecha"><div className="calendar-head"><button type="button" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))}>‹</button><strong>{monthTitle}</strong><button type="button" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))}>›</button></div><div className="calendar-weekdays">{['Do','Lu','Ma','Mi','Ju','Vi','Sá'].map(day => <span key={day}>{day}</span>)}</div><div className="calendar-days">{calendarDays.map((day, index) => day === null ? <span key={`empty-${index}`} /> : <button type="button" disabled={isPastDay(day)} className={formData.date === formatDateValue(day) ? 'calendar-day selected' : 'calendar-day'} onClick={() => { update('date', formatDateValue(day)); setDateOpen(false); }}>{day}</button>)}</div><div className="calendar-actions"><button type="button" onClick={() => { update('date', ''); setDateOpen(false); }}>Borrar</button><button type="button" onClick={() => { const now = new Date(); setCalendarMonth(new Date(now.getFullYear(), now.getMonth(), 1)); update('date', formatDateValue(now.getDate())); setDateOpen(false); }}>Hoy</button></div></div>}</div></div>
          <div className="booking-field"><span>Hora</span><div className="booking-select-wrap"><button type="button" className="booking-select" aria-haspopup="listbox" aria-expanded={timeOpen} onClick={() => setTimeOpen(open => !open)}><span>{formData.time ? ({'09:00':'09:00 AM','10:00':'10:00 AM','11:00':'11:00 AM','14:00':'02:00 PM','15:00':'03:00 PM','16:00':'04:00 PM','17:00':'05:00 PM','18:00':'06:00 PM'} as Record<string,string>)[formData.time] : 'Selecciona...'}</span><b>⌄</b></button>{timeOpen && <div className="booking-options" role="listbox">{[['09:00','09:00 AM'],['10:00','10:00 AM'],['11:00','11:00 AM'],['14:00','02:00 PM'],['15:00','03:00 PM'],['16:00','04:00 PM'],['17:00','05:00 PM'],['18:00','06:00 PM']].map(([value, label]) => <button type="button" role="option" aria-selected={formData.time === value} className={formData.time === value ? 'booking-option selected' : 'booking-option'} key={value} onClick={() => { update('time', value); setTimeOpen(false); }}>{label}</button>)}</div>}</div></div>
        </div>
        <button type="submit" className="booking-submit">Confirmar cita <IconMap.calendar /></button><p className="booking-note">Se enviará una invitación a {OWNER_EMAIL} y a tu correo.</p>
      </form> : <div className="booking-success"><div className="booking-success-icon"><IconMap.check /></div><h4>¡Cita agendada!</h4><p>Te esperamos el <strong>{formData.date}</strong> a las <strong>{formData.time}</strong>.</p><button className="booking-submit" onClick={() => window.open(calendarUrl(), '_blank')}>Ver en Google Calendar <IconMap.calendar /></button><button className="booking-whatsapp" onClick={finalize}>Confirmar por WhatsApp <IconMap.phone /></button></div>}</div>
    </div>
  </div>;
};

export default BookingModal;
