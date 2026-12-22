import React, { useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, Eye, Layers3, LocateFixed, MapPin, MessageCircle, Monitor, Sparkles, Sun, Target, X } from 'lucide-react';
import BookingModal from './components/BookingModal';
import { WHATSAPP_NUMBER } from './constants';

const services = [
  ['Examen visual', 'Revisamos tu salud visual con equipos digitales. Es gratis cuando compras tus lentes con nosotros.', Eye],
  ['Filtro Blue UV', 'Lentes pensados para quienes pasan horas frente a pantallas y quieren menos cansancio visual.', Monitor],
  ['Lentes Transitions', 'Fotosensibles: se oscurecen con el sol y se aclaran en interiores, sin cambiar de gafas.', Sun],
  ['Lentes de contacto', 'Adaptación personalizada y marcas de última generación.', Target],
  ['Lentes progresivos', 'Un solo lente para ver de cerca, a media distancia y de lejos. Te explicamos cómo adaptarte.', Layers3],
  ['Monturas y asesoría', 'Te ayudamos a escoger el marco que va con tu rostro y tu estilo. Desde $120.000.', Sparkles],
];
const frames = [
  { name: 'Monturas de diseño', image: '/images/hero-glasses.jpg', featured: true },
  { name: 'Modelo clásico', image: '/images/Gemini_Generated_Image_4t07d64t07d64t07-removebg-preview.png' },
  { name: 'Modelo moderno', image: '/images/Gemini_Generated_Image_ikt88nikt88nikt8-removebg-preview.png' },
  { name: 'Modelo elegante', image: '/images/Gemini_Generated_Image_lgnzazlgnzazlgnz-removebg-preview.png' },
  { name: 'Estilo para cada rostro', image: '/images/frame-feature.png' },
  { name: 'Nuevos diseños', image: '/images/frame-alt.png' },
];
const whatsapp = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

const App: React.FC = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site-shell">
    <div className="topbar">Éxito Murillo, carrera 27 · Lunes a sábado 9:00 am – 7:00 pm · Domingos hasta las 3:00 pm</div>
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Vistamar Óptica"><img src="/images/logo_vistamar.png" alt="Vistamar Óptica" /></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X /> : <span>☰</span>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a><a href="#monturas" onClick={() => setMenuOpen(false)}>Monturas</a><a href="#visita" onClick={() => setMenuOpen(false)}>Tu visita</a><a href="#ubicacion" onClick={() => setMenuOpen(false)}>Ubicación</a>
        <button className="button button-primary" onClick={() => setBookingOpen(true)}><CalendarDays size={18} /> Agendar examen</button>
      </nav>
    </header>
    <main>
      <section id="inicio" className="hero"><div className="hero-overlay" /><div className="hero-content"><span className="eyebrow eyebrow-light">Óptica en Barranquilla</span><h1>Tu estilo define<br /><em>tu mirada.</em></h1><p>Examen visual, lentes y monturas de diseño en un solo lugar. Más de 15 años mejorando tu visión y la de tu familia.</p><div className="hero-actions"><button className="button button-primary" onClick={() => setBookingOpen(true)}>Agendar examen visual <ArrowRight size={18} /></button><a className="button button-outline" href="#monturas">Ver monturas</a></div></div><div className="hero-stats"><div><strong>15+</strong><span>años cuidando la visión de Barranquilla</span></div><div><strong>Gratis</strong><span>examen visual con la compra de tus lentes</span></div><div><strong>$120.000</strong><span>precio de partida en monturas</span></div></div></section>
      <section id="servicios" className="section services-section"><div className="section-heading"><div><span className="eyebrow">Servicios</span><h2>Todo para ver<br />bien y verte mejor</h2></div><p>Del examen a tus lentes, con atención cercana y sin que tengas que ir a otro lado.</p></div><div className="service-grid">{services.map(([title, desc, Icon], index) => { const ServiceIcon = Icon as React.ElementType; return <article className={index === 5 ? 'service-card service-card-dark' : 'service-card'} key={title as string}><div className="icon-box"><ServiceIcon size={25} /></div><h3>{title as string}</h3><p>{desc as string}</p></article>; })}</div></section>
      <section id="monturas" className="section frames-section"><div className="section-heading"><div><span className="eyebrow">Monturas</span><h2>Un marco para cada rostro</h2></div><p>Pruébate las que te gusten en tienda. Hay opciones desde $120.000.</p></div><div className="frames-grid">{frames.map(frame => <article className={frame.featured ? 'frame-card frame-featured' : 'frame-card'} key={frame.name}><img src={frame.image} alt={frame.name} />{frame.featured && <span>{frame.name}</span>}</article>)}</div><div className="catalog-cta"><p>¿Quieres ver más modelos? Escríbenos o pasa por la tienda.</p><a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">Pedir catálogo <ArrowRight size={18} /></a></div></section>
      <section id="visita" className="section visit-section"><span className="eyebrow">Tu visita</span><h2>De la consulta a tus<br />gafas, en una sola visita</h2><div className="steps"><div><b>1</b><h3>Examen visual</h3><p>Medimos tu visión y te explicamos el resultado con calma.</p></div><div><b>2</b><h3>Escoge tu montura</h3><p>Pruébate varias y te asesoramos según tu rostro y tu estilo.</p></div><div><b>3</b><h3>Elige tus lentes</h3><p>Con filtro Blue UV, Transitions o progresivos, según lo que necesites.</p></div></div></section>
      <section id="ubicacion" className="location-section"><div><span className="eyebrow">Visítanos</span><h2>Estamos en el<br />Éxito Murillo</h2><div className="contact-line"><MapPin /><p><strong>Dirección</strong>Éxito Murillo, carrera 27, Barranquilla</p></div><div className="contact-line"><Clock3 /><p><strong>Horario</strong>Lunes a sábado: 9:00 am – 7:00 pm<br />Domingos: hasta las 3:00 pm</p></div><div className="contact-line"><MessageCircle /><p><strong>WhatsApp</strong><a href={whatsapp} target="_blank" rel="noreferrer">Escríbenos para agendar</a></p></div></div><div className="location-card"><LocateFixed size={44} /><h3>Ven a hacerte tu<br />examen visual</h3><p>Es gratis cuando compras tus lentes con nosotros.</p><div className="map-preview"><iframe title="Mapa de Vistamar Óptica" src="https://www.google.com/maps?q=Exito+Murillo+Barranquilla&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><a className="button button-white" href="https://www.google.com/maps/search/?api=1&query=Exito+Murillo+Barranquilla" target="_blank" rel="noreferrer">Abrir en Google Maps</a></div></section>
    </main>
    <footer><div className="footer-main"><div><img src="/images/logo_vistamar.png" alt="Vistamar Óptica" /><p>Mejoramos tu visión y la de tu familia.</p></div><div><span>Explora</span><a href="#servicios">Servicios</a><a href="#monturas">Monturas</a><a href="#visita">Tu visita</a></div><div><span>Tienda</span><p>Éxito Murillo, carrera 27</p><p>Lun–sáb 9:00 am – 7:00 pm</p><p>Domingos hasta las 3:00 pm</p></div></div><div className="footer-bottom">© 2026 Vistamar Óptica, Barranquilla. Mejoramos tu visión y la de tu familia.</div></footer>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle /></a><BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
  </div>;
};
export default App;
