import React, { useState } from 'react';
import { sendToWhatsApp, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/whatsapp';

export const ContactoSection: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [solicitud, setSolicitud] = useState('Pedido personal');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fields: [string, string][] = [
      ['Nombre', nombre],
      ['Teléfono', telefono],
      ['Tipo de solicitud', solicitud]
    ];
    if (mensaje.trim()) fields.push(['Mensaje', mensaje.trim()]);
    sendToWhatsApp('Consulta desde la web', fields);
    setEnviado(true);
  };

  return (
    <section className="w-full py-14 md:py-22" id="contacto">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 flex flex-col">
          <p className="font-label-sm text-sm uppercase tracking-[0.18em] text-[#f2ca50]">
            La Capra Oficial · República Dominicana
          </p>
          <h2 className="font-headline-lg text-4xl lg:text-5xl mt-2">
            Pedidos directos y asesoría
          </h2>

          <p className="text-lg md:text-xl text-[#d0c5af] leading-relaxed mt-5 max-w-[50ch]">
            Elaborados totalmente a mano en la República Dominicana, nuestros cigarros abarcan los
            tamaños de mayor aceptación en el mercado con mezclas pensadas para cada paladar.
          </p>

          <p className="text-lg text-[#e0d6c2] leading-relaxed mt-4 max-w-[50ch]">
            Los pedidos, recomendaciones de vitola o maridaje y cotizaciones se coordinan
            directamente por WhatsApp.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="group mt-8 flex items-center gap-4 border border-[#4d4635]/60 bg-[#1d1b1a] p-4 sm:p-5 max-w-md transition-colors hover:border-[#f2ca50]/70"
          >
            <span
              className="size-12 shrink-0 grid place-items-center bg-[#1B4D3E]/40 border border-[#f2ca50]/35 text-[#f2ca50]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.16c-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z" />
              </svg>
            </span>

            <span className="min-w-0 flex flex-col">
              <span className="font-label-sm text-xs uppercase tracking-[0.16em] text-[#b8ad96]">
                WhatsApp directo
              </span>
              <span className="text-xl text-[#e6e1df] tracking-wide whitespace-nowrap mt-0.5">
                {WHATSAPP_DISPLAY}
              </span>
            </span>

            <span className="ml-auto shrink-0 font-label-sm text-xs uppercase tracking-[0.14em] text-[#f2ca50] flex items-center gap-1.5">
              <span className="hidden sm:inline">Escribir</span>
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </span>
          </a>
        </div>

        <div id="pedir" className="lg:col-span-6 bg-[#211f1e] border border-[#4d4635]/50 p-5 md:p-8">
          <h3 className="font-headline-sm text-3xl">Escríbanos por WhatsApp</h3>

          {enviado ? (
            <div className="mt-5" role="status">
              <p className="text-lg leading-relaxed">
                Falta un paso: toque enviar en WhatsApp. Le responderemos por ese chat.
              </p>
              <button
                type="button"
                onClick={() => setEnviado(false)}
                className="link py-3 text-lg cursor-pointer"
              >
                Volver al formulario
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-4 mt-5" onSubmit={handleSubmit}>
              <label className="field">
                Nombre
                <input
                  required
                  type="text"
                  autoComplete="name"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </label>
              <label className="field">
                Teléfono
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                />
              </label>
              <label className="field">
                Tipo de solicitud
                <select value={solicitud} onChange={(e) => setSolicitud(e.target.value)}>
                  <option>Pedido personal</option>
                  <option>Cajas o cofres</option>
                  <option>Asesoría de vitola y maridaje</option>
                  <option>Distribución o eventos</option>
                  <option>Lista 5to Aniversario 2027</option>
                </select>
              </label>
              <label className="field">
                Mensaje (opcional)
                <textarea
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntenos qué línea, denominación o cantidad busca."
                />
              </label>
              <button className="btn btn-gold w-full mt-2" type="submit">
                Enviar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
