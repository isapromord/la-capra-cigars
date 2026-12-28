import React, { useEffect, useRef, useState } from 'react';
import { VitolaItem } from '../data/lacapra';
import { sendToWhatsApp } from '../lib/whatsapp';

interface AsignacionModalProps {
  vitola: VitolaItem;
  initialDenominacion?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const AsignacionModal: React.FC<AsignacionModalProps> = ({
  vitola,
  initialDenominacion,
  onClose,
  onConfirm
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [denominacion, setDenominacion] = useState(
    initialDenominacion && vitola.denominaciones.some((d) => d.etiqueta === initialDenominacion)
      ? initialDenominacion
      : vitola.denominaciones[0].etiqueta
  );
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [formato, setFormato] = useState('Cofre de 20');
  const [cantidad, setCantidad] = useState('1');
  const [entrega, setEntrega] = useState('Envío a domicilio');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToWhatsApp('Pedido', [
      ['Línea', vitola.name],
      ['Denominación', denominacion],
      ['Presentación', formato],
      ['Cantidad', cantidad],
      ['Nombre', nombre],
      ['Teléfono', telefono],
      ['Entrega', entrega],
      ['Mayor de 21 años', 'Sí']
    ]);
    onConfirm();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="pedido-titulo"
      className="m-auto w-[calc(100%-1.5rem)] max-w-xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain bg-[#1d1b1a] text-[#e6e1df] border border-[#f2ca50]/50 p-5 sm:p-8 backdrop:bg-black/85"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <h3 id="pedido-titulo" className="font-headline-sm text-[1.625rem] leading-tight pt-1.5">
          {vitola.name}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="size-12 shrink-0 grid place-items-center text-[#e0d6c2] border border-[#4d4635] hover:text-[#f2ca50] cursor-pointer"
          aria-label="Cerrar"
        >
          <span className="material-symbols-outlined text-2xl!">close</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="field">
          Denominación
          <select value={denominacion} onChange={(e) => setDenominacion(e.target.value)}>
            {vitola.denominaciones.map((den) => (
              <option key={den.etiqueta} value={den.etiqueta}>
                {den.etiqueta}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-[1fr_6.5rem] gap-4">
          <label className="field">
            Presentación
            <select value={formato} onChange={(e) => setFormato(e.target.value)}>
              <option>Cofre de 20</option>
              <option>5 sueltos</option>
            </select>
          </label>
          <label className="field">
            Cantidad
            <input
              required
              type="number"
              inputMode="numeric"
              min="1"
              max="10"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />
          </label>
        </div>
        <label className="field">
          Nombre
          <input required type="text" autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </label>
        <label className="field">
          Teléfono
          <input required type="tel" autoComplete="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        </label>
        <label className="field">
          Entrega
          <select value={entrega} onChange={(e) => setEntrega(e.target.value)}>
            <option>Envío a domicilio</option>
            <option>Coordinar entrega por WhatsApp</option>
          </select>
        </label>
        <label className="flex items-center gap-3 min-h-12 text-lg cursor-pointer">
          <input required type="checkbox" className="size-6 shrink-0 accent-[#f2ca50]" />
          Soy mayor de 21 años
        </label>
        <button type="submit" className="btn btn-gold w-full">Pedir por WhatsApp</button>
      </form>
    </dialog>
  );
};
