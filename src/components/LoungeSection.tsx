import React, { useState } from 'react';
import { LOUNGE } from '../data/lacapra';
import { sendToWhatsApp, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/whatsapp';

export const LoungeSection: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('7:30 PM');
  const [enviado, setEnviado] = useState(false);

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    sendToWhatsApp('Solicitud de visita', [
      ['Nombre', nombre],
      ['Teléfono', telefono],
      ['Fecha', fecha.split('-').reverse().join('/')],
      ['Hora', hora]
    ]);
    setEnviado(true);
  };

  return (
    <section className="w-full py-12 md:py-20" id="lounge">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-7 flex flex-col">
          <h2 className="font-headline-lg text-4xl lg:text-5xl">Visite nuestro lounge</h2>

          <ul className="mt-6 flex flex-col gap-2 text-lg leading-snug [&>li]:flex [&>li]:items-start [&>li]:gap-3">
            <li className="py-1">
              <span className="material-symbols-outlined text-[#f2ca50] text-2xl! shrink-0" aria-hidden="true">location_on</span>
              {LOUNGE.direccion}
            </li>
            <li className="py-1">
              <span className="material-symbols-outlined text-[#f2ca50] text-2xl! shrink-0" aria-hidden="true">schedule</span>
              {LOUNGE.horario}
            </li>
            <li>
              <span className="material-symbols-outlined text-[#f2ca50] text-2xl! shrink-0 mt-2.5" aria-hidden="true">call</span>
              <a className="link py-2.5" href={WHATSAPP_URL} target="_blank" rel="noopener">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
          </ul>

          <iframe
            src={LOUNGE.mapaEmbed}
            className="mt-5 w-full h-64 md:h-80 lg:h-auto lg:flex-1 lg:min-h-80 border border-[#4d4635]/40 invert-[.9] hue-rotate-180"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Mapa de La Capra Oficial"
          />
          <a className="link self-start py-3 text-lg" href={LOUNGE.mapa} target="_blank" rel="noopener">
            Cómo llegar
          </a>
        </div>

        <div id="reservar" className="lg:col-span-5 self-start bg-[#211f1e] border border-[#4d4635]/50 p-5 md:p-8">
          <h3 className="font-headline-sm text-3xl">Visitas y Reservas</h3>

          {enviado ? (
            <div className="mt-5" role="status">
              <p className="text-lg leading-relaxed">
                Falta un paso: toque enviar en WhatsApp. Le confirmaremos por ese chat.
              </p>
              <button onClick={() => setEnviado(false)} className="link py-3 text-lg cursor-pointer">
                Volver al formulario
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-4 mt-5" onSubmit={handleReservation}>
              <label className="field">
                Nombre
                <input required type="text" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              </label>
              <label className="field">
                Teléfono
                <input required type="tel" autoComplete="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="field">
                  Fecha
                  <input
                    required
                    type="date"
                    min={new Date().toLocaleDateString('en-CA')}
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                  />
                </label>
                <label className="field">
                  Hora
                  <select value={hora} onChange={(e) => setHora(e.target.value)}>
                    <option>5:00 PM</option>
                    <option>7:30 PM</option>
                    <option>9:30 PM</option>
                    <option>11:00 PM</option>
                  </select>
                </label>
              </div>
              <button className="btn btn-gold w-full mt-2" type="submit">Agendar por WhatsApp</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
