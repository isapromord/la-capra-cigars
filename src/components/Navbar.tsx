import React, { useState } from 'react';
import { IMAGES } from '../data/lacapra';

const LINKS = [
  { href: '#catalogo', label: 'Colección' },
  { href: '#lounge', label: 'Lounge' }
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#141312]/90 backdrop-blur-xl border-b border-[#4d4635]/30">
      <div className="h-20 md:h-24 max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between gap-3">
        <a className="flex items-center gap-3 md:gap-4 min-w-0" href="#">
          <img alt="" className="h-14 md:h-18 w-auto object-contain shrink-0" src={IMAGES.logoOficial} />
          <span className="font-headline-sm text-lg md:text-2xl text-[#f2ca50] tracking-[0.06em] md:tracking-[0.14em] uppercase font-bold whitespace-nowrap">
            La Capra Oficial
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 font-label-md text-base font-semibold text-[#e6e1df]">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-3 hover:text-[#f2ca50] transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#reservar" className="btn btn-gold">Agendar Visita</a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden size-12 shrink-0 grid place-items-center text-[#f2ca50] border border-[#f2ca50]/40"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span className="material-symbols-outlined text-[28px]!">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          className="lg:hidden bg-[#181615] border-t border-[#4d4635]/40 px-4 md:px-8 pt-2 pb-6 flex flex-col font-label-md text-lg"
          onClick={() => setMenuOpen(false)}
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-4 border-b border-white/10">
              {link.label}
            </a>
          ))}
          <a href="#reservar" className="btn btn-gold mt-5">Agendar Visita</a>
        </nav>
      )}
    </header>
  );
};
