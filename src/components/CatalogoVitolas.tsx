import React, { useState } from 'react';
import {
  DENOMINACIONES_FILTRO,
  DenominacionNombre,
  VITOLAS_LIST,
  VitolaItem
} from '../data/lacapra';

interface CatalogoVitolasProps {
  onSelectVitola: (vitola: VitolaItem, denominacion: string) => void;
}

type Filtro = 'Todas' | DenominacionNombre;

interface VitolaCardProps {
  vitola: VitolaItem;
  filtro: Filtro;
  onSelect: (vitola: VitolaItem, denominacion: string) => void;
}

const VitolaCard: React.FC<VitolaCardProps> = ({ vitola, filtro, onSelect }) => {
  const matched =
    filtro !== 'Todas'
      ? vitola.denominaciones.find((d) => d.nombre === filtro)
      : undefined;

  const [selectedEtiqueta, setSelectedEtiqueta] = useState<string>(
    matched?.etiqueta ?? vitola.denominaciones[0].etiqueta
  );

  // When the top size filter changes, prefer the matching denomination if still valid
  const activeEtiqueta =
    matched && matched.etiqueta !== selectedEtiqueta && !vitola.denominaciones.some((d) => d.nombre === filtro && d.etiqueta === selectedEtiqueta)
      ? matched.etiqueta
      : vitola.denominaciones.some((d) => d.etiqueta === selectedEtiqueta)
        ? selectedEtiqueta
        : (matched?.etiqueta ?? vitola.denominaciones[0].etiqueta);

  return (
    <article className="bg-[#1d1b1a] border border-[#4d4635]/40 flex flex-col hover:border-[#f2ca50]/45 transition-colors">
      <div className="bg-[#11100f] border-b border-[#4d4635]/30 overflow-hidden">
        <img
          alt={vitola.alt}
          loading="lazy"
          className="w-full aspect-[5/6] object-cover"
          src={vitola.image}
        />
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-1">
        <h3 className="font-headline-sm text-[1.625rem] leading-tight text-[#f2ca50]">
          {vitola.name}
        </h3>
        <p className="text-base md:text-lg text-[#e0d6c2] leading-normal mt-2">
          {vitola.sabor}
        </p>

        <div className="mt-5">
          <p className="font-label-sm text-xs uppercase tracking-[0.16em] text-[#b8ad96] mb-2">
            Denominaciones disponibles
          </p>
          <div className="flex flex-wrap gap-2">
            {vitola.denominaciones.map((den) => {
              const isActive = den.etiqueta === activeEtiqueta;
              return (
                <button
                  key={den.etiqueta}
                  type="button"
                  onClick={() => setSelectedEtiqueta(den.etiqueta)}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 text-sm border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f2ca50] text-[#2b2100] border-[#f2ca50] font-semibold'
                      : 'bg-[#141312] text-[#e6e1df] border-[#4d4635]/70 hover:border-[#f2ca50]/60'
                  }`}
                >
                  {den.nombre}{' '}
                  <span className={isActive ? 'text-[#2b2100]/85' : 'text-[#b8ad96]'}>
                    {den.pulgadas}×{den.cepo}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <dl className="mt-5 mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[0.95rem] leading-snug [&_dt]:text-[#b8ad96]">
          <dt>Fortaleza</dt>
          <dd className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="flex gap-1" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((tick) => (
                <span
                  key={tick}
                  className={`w-3 h-2 ${
                    tick <= vitola.fortalezaTicks ? 'bg-[#f2ca50]' : 'bg-[#45413d]'
                  }`}
                />
              ))}
            </span>
            <span>{vitola.fortalezaLabel}</span>
          </dd>
          <dt>Capa</dt>
          <dd>{vitola.capa}</dd>
          <dt>Capote</dt>
          <dd>{vitola.capote}</dd>
          <dt>Tripa</dt>
          <dd>{vitola.tripa}</dd>
          <dt>Maridaje</dt>
          <dd>{vitola.maridaje}</dd>
          {vitola.tiempoFumada && (
            <>
              <dt>Fumada</dt>
              <dd>{vitola.tiempoFumada}</dd>
            </>
          )}
        </dl>

        <button
          type="button"
          onClick={() => onSelect(vitola, activeEtiqueta)}
          className="btn btn-gold w-full mt-auto"
        >
          Pedir por WhatsApp
        </button>
      </div>
    </article>
  );
};

export const CatalogoVitolas: React.FC<CatalogoVitolasProps> = ({ onSelectVitola }) => {
  const [filtro, setFiltro] = useState<Filtro>('Todas');

  const vitolasFiltradas =
    filtro === 'Todas'
      ? VITOLAS_LIST
      : VITOLAS_LIST.filter((v) => v.denominaciones.some((d) => d.nombre === filtro));

  const filtros: Filtro[] = ['Todas', ...DENOMINACIONES_FILTRO];

  return (
    <section className="w-full py-14 md:py-22" id="catalogo">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
        <p className="font-label-sm text-sm uppercase tracking-[0.18em] text-[#f2ca50]">
          Vitolario oficial · Hecho a mano en República Dominicana
        </p>
        <h2 className="font-headline-lg text-4xl lg:text-5xl mt-2">Nuestra Colección</h2>
        <p className="text-lg md:text-xl text-[#d0c5af] leading-relaxed mt-3 max-w-[60ch]">
          Fumadas para todo gusto. Aromas y sabores diseñados para quienes se inician en esta
          afición y para los fumadores más exigentes.
        </p>

        <div
          className="mt-7 mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar por denominación"
        >
          {filtros.map((item) => {
            const isActive = filtro === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFiltro(item)}
                aria-pressed={isActive}
                className={`px-4 py-2.5 font-label-sm text-sm font-semibold uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#f2ca50] text-[#2b2100] border-[#f2ca50]'
                    : 'bg-[#1d1b1a] text-[#e6e1df] border-[#4d4635]/60 hover:border-[#f2ca50]/70'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {vitolasFiltradas.map((vitola) => (
            <VitolaCard
              key={vitola.id}
              vitola={vitola}
              filtro={filtro}
              onSelect={onSelectVitola}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
