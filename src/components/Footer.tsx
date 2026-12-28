import React from 'react';
import { IMAGES } from '../data/lacapra';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '../lib/whatsapp';

export const Footer: React.FC = () => (
  <footer className="w-full bg-[#0f0e0d] border-t border-[#4d4635]/30">
    <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-12 py-10 md:py-14">
      <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
        <img alt="La Capra Oficial" className="h-20 w-auto object-contain self-start" src={IMAGES.logoOficial} />
        <div className="text-lg leading-snug">
          <p>Cigarros dominicanos hechos a mano · República Dominicana</p>
          <a
            className="inline-flex items-center gap-2.5 py-2.5 text-[#e6e1df] hover:text-[#f2ca50] transition-colors"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
          >
            <svg viewBox="0 0 24 24" className="size-4 fill-[#f2ca50] shrink-0" aria-hidden="true">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.16c-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.89 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z" />
            </svg>
            {WHATSAPP_DISPLAY}
          </a>
        </div>
        <p className="md:ml-auto md:max-w-[28ch] text-lg leading-snug">
          Solo para mayores de 21 años. Fumar es perjudicial para la salud.
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#4d4635]/40 flex flex-col md:flex-row md:items-center md:justify-between gap-1 text-base text-[#b8ad96]">
        <p>© {new Date().getFullYear()} La Capra Oficial</p>
        <p>
          Diseño web:{' '}
          <a href="https://isapromord.com/?ref=lacapra" target="_blank" rel="noopener" className="link inline-block py-2">
            ISAPromoRD
          </a>
        </p>
      </div>
    </div>
  </footer>
);
