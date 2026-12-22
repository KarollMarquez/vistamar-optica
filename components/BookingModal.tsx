import React, { useState } from 'react';
import { IconMap } from './Icons';
import { OWNER_EMAIL, WHATSAPP_NUMBER } from '../constants';

interface BookingModalProps { isOpen: boolean; onClose: () => void; }

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', service: 'Examen Visual' });
  if (!isOpen) return null;

  const update = (key: string, value: string) => setFormData(current => ({ ...current, [key]: value }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setStep(2); };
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
          <label className="booking-field"><span>Fecha</span><input required type="date" min={new Date().toISOString().split('T')[0]} value={formData.date} onChange={e => update('date', e.target.value)} /></label>
          <label className="booking-field"><span>Hora</span><select required value={formData.time} onChange={e => update('time', e.target.value)}><option value="">Selecciona...</option><option value="09:00">09:00 AM</option><option value="10:00">10:00 AM</option><option value="11:00">11:00 AM</option><option value="14:00">02:00 PM</option><option value="15:00">03:00 PM</option><option value="16:00">04:00 PM</option><option value="17:00">05:00 PM</option><option value="18:00">06:00 PM</option></select></label>
        </div>
        <button type="submit" className="booking-submit">Confirmar cita <IconMap.calendar /></button><p className="booking-note">Se enviará una invitación a {OWNER_EMAIL} y a tu correo.</p>
      </form> : <div className="booking-success"><div className="booking-success-icon"><IconMap.check /></div><h4>¡Cita agendada!</h4><p>Te esperamos el <strong>{formData.date}</strong> a las <strong>{formData.time}</strong>.</p><button className="booking-submit" onClick={() => window.open(calendarUrl(), '_blank')}>Ver en Google Calendar <IconMap.calendar /></button><button className="booking-whatsapp" onClick={finalize}>Confirmar por WhatsApp <IconMap.phone /></button></div>}</div>
    </div>
  </div>;
};

export default BookingModal;
