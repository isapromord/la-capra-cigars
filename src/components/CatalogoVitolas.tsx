import React from 'react';
import { VITOLAS_LIST, VitolaItem } from '../data/lacapra';

interface CatalogoVitolasProps {
  onSelectVitola: (vitola: VitolaItem) => void;
}

export const CatalogoVitolas: React.FC<CatalogoVitolasProps> = ({ onSelectVitola }) => (
  <section className="w-full py-12 md:py-20" id="catalogo">
    <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12">
      <h2 className="font-headline-lg text-4xl lg:text-5xl mb-7 md:mb-10">Nuestra Colección</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {VITOLAS_LIST.map((vitola) => (
          <article
            key={vitola.id}
            className="bg-[#1d1b1a] border border-[#4d4635]/40 sm:grid sm:grid-cols-2 lg:flex lg:flex-col"
          >
            <img
              alt={vitola.alt}
              loading="lazy"
              className="w-full aspect-square lg:aspect-[4/5] sm:max-lg:h-full object-cover"
              src={vitola.image}
            />

            <div className="p-5 md:p-6 flex flex-col flex-1 sm:justify-center lg:justify-start">
              <h3 className="font-headline-sm text-[1.625rem] leading-tight">{vitola.name}</h3>
              <p className="text-lg text-[#e0d6c2] leading-normal mt-2">{vitola.sabor}</p>

              <dl className="mt-4 mb-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-base [&_dt]:text-[#b8ad96]">
                <dt>Fortaleza</dt>
                <dd className="flex flex-wrap items-center gap-x-3">
                  <span className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((tick) => (
                      <span
                        key={tick}
                        className={`w-3.5 h-2 ${tick <= vitola.fortalezaTicks ? 'bg-[#f2ca50]' : 'bg-[#45413d]'}`}
                      />
                    ))}
                  </span>
                  {vitola.fortalezaLabel}
                </dd>
                <dt>Medida</dt>
                <dd>{vitola.medida}</dd>
                <dt>Capa</dt>
                <dd>{vitola.capa}</dd>
              </dl>

              <button onClick={() => onSelectVitola(vitola)} className="btn btn-gold w-full lg:mt-auto">
                Pedir por WhatsApp
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
