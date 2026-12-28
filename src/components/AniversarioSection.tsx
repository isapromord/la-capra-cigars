import React from 'react';
import { ONE_MILLION_LAUNCH } from '../data/lacapra';
import { ONE_MILLION_WHATSAPP_URL } from '../lib/whatsapp';

export const AniversarioSection: React.FC = () => (
  <section
    id="aniversario"
    className="w-full py-14 md:py-22 bg-[#181615] border-y border-[#4d4635]/40"
  >
    <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-sm border border-[#f2ca50]/35 bg-[#11100f] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
          <img
            src={ONE_MILLION_LAUNCH.image}
            alt={ONE_MILLION_LAUNCH.alt}
            loading="lazy"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-7 flex flex-col items-start">
        <p className="inline-block px-3 py-1 bg-[#1B4D3E]/60 border border-[#f2ca50]/45 font-label-sm text-xs md:text-sm uppercase tracking-[0.16em] text-[#f2ca50]">
          {ONE_MILLION_LAUNCH.kicker}
        </p>

        <h2 className="font-headline-lg text-4xl lg:text-5xl mt-4 leading-tight">
          {ONE_MILLION_LAUNCH.name}
        </h2>

        <p className="font-label-sm text-sm md:text-base uppercase tracking-[0.12em] text-[#e8d5b5] mt-3">
          {ONE_MILLION_LAUNCH.subtitulo}
        </p>

        <p className="text-lg md:text-xl text-[#d0c5af] leading-relaxed mt-5 max-w-[54ch]">
          {ONE_MILLION_LAUNCH.descripcion}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
          <a
            href={ONE_MILLION_WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="btn btn-gold w-full sm:w-auto"
          >
            Reservar aviso de lanzamiento
          </a>
        </div>
      </div>
    </div>
  </section>
);
