import React from 'react';

export const Hero: React.FC<{ autoplay: boolean }> = ({ autoplay }) => (
  <section className="relative w-full overflow-hidden pt-8 pb-10 md:py-16 lg:py-20">
    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[750px] h-[550px] bg-[#f2ca50]/10 rounded-full blur-[160px] pointer-events-none"></div>

    <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 md:gap-12 items-center">
      <div className="lg:col-span-7">
        <h1 className="font-headline-xl text-[2.625rem] lg:text-7xl leading-[1.08] tracking-[-0.02em]">
          La Capra Cigars
          <span className="block italic text-[#f2ca50]">
            Humo Real, <span className="inline-block">para gente real</span>
          </span>
        </h1>

        <p className="text-xl lg:text-2xl text-[#e0d6c2] leading-relaxed max-w-[26ch] lg:max-w-[32ch] mt-5">
          Cigarros dominicanos hechos a mano en el Valle del Cibao.
        </p>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 mt-7">
          <a className="btn btn-gold" href="#catalogo">Ver cigarros</a>
          <a className="btn btn-outline" href="#reservar">Reservar mesa</a>
        </div>
      </div>

      {/* The poster is the video's first frame, so there is no jump when it starts */}
      <video
        className="lg:col-span-5 w-full aspect-[4/5] max-w-[480px] mx-auto object-cover bg-[#0f0e0d] border border-[#4d4635]/40 shadow-2xl"
        poster="/images/hero-poster.webp"
        src={autoplay ? '/hero.mp4' : undefined}
        autoPlay={autoplay}
        loop
        muted
        playsInline
        aria-label="Cigarros La Capra"
      />
    </div>
  </section>
);
