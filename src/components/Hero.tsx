import React, { useEffect, useState } from 'react';
import { WHATSAPP_URL } from '../lib/whatsapp';

type HeroCut = 'desktop' | 'mobile';

export const Hero: React.FC<{ autoplay: boolean }> = ({ autoplay }) => {
  // Mobile-first during SSR/prerender; reactively switches when resizing or rotating
  const [cut, setCut] = useState<HeroCut>('mobile');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setCut(mq.matches ? 'desktop' : 'mobile');
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section className="relative w-full overflow-hidden min-h-[max(36rem,100svh)] flex items-end lg:items-center">
      {/* The poster is the video's first frame, so there is no jump when it starts */}
      <video
        key={cut}
        className="absolute inset-0 w-full h-full object-cover object-top lg:object-right"
        poster={`/images/hero-${cut}.webp`}
        src={autoplay ? `/hero-${cut}.mp4` : undefined}
        autoPlay={autoplay}
        loop
        muted
        playsInline
        aria-label="Cigarros La Capra"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-[#141312]/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#141312] from-12% via-[#141312]/85 via-32% to-transparent to-55% lg:bg-linear-to-r lg:from-[#141312]/80 lg:from-5% lg:via-[#141312]/60 lg:via-38% lg:to-62%" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#141312] to-transparent" />

      <div className="relative w-full max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 pt-24 md:pt-28 pb-9 lg:pb-0">
        <h1 className="font-headline-xl text-[2.625rem] md:text-6xl lg:text-7xl leading-[1.08] tracking-[-0.02em]">
          La Capra Oficial
          <span className="block italic text-[#f2ca50] lg:max-w-[9em]">
            Hecho a mano, <span className="inline-block">para gente real</span>
          </span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-[#e6e1df] leading-normal mt-3 lg:mt-6 max-w-[42ch]">
          Elaborados totalmente a mano en la República Dominicana. Fumadas para todo gusto.
        </p>

        <div className="grid grid-cols-2 sm:flex gap-3 mt-5 lg:mt-8 max-sm:[&>.btn]:px-2">
          <a className="btn btn-gold" href="#catalogo">Ver colección</a>
          <a className="btn btn-outline" href={WHATSAPP_URL} target="_blank" rel="noopener">
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
