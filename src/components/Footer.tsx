import React from 'react';
import { IMAGES, LOUNGE } from '../data/lacapra';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/whatsapp';

export const Footer: React.FC = () => (
  <footer className="w-full bg-[#0f0e0d] border-t border-[#4d4635]/30">
    <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">
      <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
        <img alt="La Capra Cigars" className="h-20 w-auto object-contain self-start" src={IMAGES.logoOficial} />
        <div className="text-lg leading-snug">
          <p>{LOUNGE.direccion}</p>
          <a className="link inline-block py-2.5" href={WHATSAPP_URL} target="_blank" rel="noopener">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
        <p className="md:ml-auto md:max-w-[28ch] text-lg leading-snug">
          Solo para mayores de 21 años. Fumar es perjudicial para la salud.
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#4d4635]/40 flex flex-col md:flex-row md:items-center md:justify-between gap-1 text-base text-[#b8ad96]">
        <p>© {new Date().getFullYear()} La Capra Cigars SRL</p>
        <p>
          Diseño web:{' '}
          <a href="https://isapromord.github.io/isapromord.com/?ref=lacapra" target="_blank" rel="noopener" className="link inline-block py-2">
            ISAPromoRD
          </a>
        </p>
      </div>
    </div>
  </footer>
);
