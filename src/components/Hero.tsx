import React from 'react';

// Portrait cut for phones and tablets, landscape cut for wide screens
const cut = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? 'desktop' : 'mobile';

export const Hero: React.FC<{ autoplay: boolean }> = ({ autoplay }) => (
  <section className="relative w-full overflow-hidden min-h-[max(34rem,calc(100svh-5rem))] md:min-h-[max(34rem,calc(100svh-6rem))] flex items-end lg:items-center">
    {/* The poster is the video's first frame, so there is no jump when it starts */}
    <video
      className="absolute inset-0 w-full h-full object-cover object-top lg:object-right"
      poster={`/images/hero-${cut}.webp`}
      src={autoplay ? `/hero-${cut}.mp4` : undefined}
      autoPlay={autoplay}
      loop
      muted
      playsInline
      aria-label="Cigarros La Capra"
    />
    <div className="absolute inset-0 bg-linear-to-t from-[#141312] from-12% via-[#141312]/85 via-32% to-transparent to-55% lg:bg-linear-to-r lg:from-[#141312]/80 lg:from-5% lg:via-[#141312]/60 lg:via-38% lg:to-62%" />
    <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#141312] to-transparent" />

    <div className="relative w-full max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 pb-8 lg:pb-0">
      <h1 className="font-headline-xl text-[2.625rem] md:text-6xl lg:text-7xl leading-[1.08] tracking-[-0.02em]">
        La Capra Oficial
        <span className="block italic text-[#f2ca50] lg:max-w-[9em]">
          Hecho a mano, <span className="inline-block">para gente real</span>
        </span>
      </h1>

      <p className="text-lg md:text-xl lg:text-2xl text-[#e6e1df] leading-normal mt-3 lg:mt-6">
        Del Valle del Cibao, República Dominicana.
      </p>

      <div className="grid grid-cols-2 sm:flex gap-3 mt-5 lg:mt-8 max-sm:[&>.btn]:px-2">
        <a className="btn btn-gold" href="#catalogo">Ver colección</a>
        <a className="btn btn-outline" href="#reservar">Agendar Visita</a>
      </div>
    </div>
  </section>
);
