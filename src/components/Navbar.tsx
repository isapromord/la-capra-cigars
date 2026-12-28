import React, { useEffect, useState } from 'react';
import { IMAGES } from '../data/lacapra';
import { WHATSAPP_URL } from '../lib/whatsapp';

const LINKS = [
  { href: '#catalogo', label: 'Colección' },
  { href: '#aniversario', label: '5to Aniversario' },
  { href: '#contacto', label: 'Contacto' }
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#141312]/72 backdrop-blur-xl border-b border-[#4d4635]/35 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#141312]/42 backdrop-blur-md border-b border-[#f2ca50]/18 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
      }`}
    >
      <div className="h-18 md:h-24 max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between gap-3">
        <a className="flex items-center gap-3 md:gap-4 min-w-0" href="#">
          <img alt="" className="h-12 md:h-18 w-auto object-contain shrink-0" src={IMAGES.logoOficial} />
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
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-gold">
            Pedir por WhatsApp
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden size-12 shrink-0 grid place-items-center text-[#f2ca50] border border-[#f2ca50]/40 bg-[#141312]/35 backdrop-blur-sm"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span className="material-symbols-outlined text-[28px]!">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          className="lg:hidden bg-[#141312]/88 backdrop-blur-xl border-t border-[#4d4635]/40 px-4 md:px-8 pt-2 pb-6 flex flex-col font-label-md text-lg"
          onClick={() => setMenuOpen(false)}
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="py-4 border-b border-white/10">
              {link.label}
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-gold mt-5">
            Pedir por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
};
