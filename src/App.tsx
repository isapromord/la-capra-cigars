import { useState } from 'react';
import { VitolaItem } from './data/lacapra';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogoVitolas } from './components/CatalogoVitolas';
import { AniversarioSection } from './components/AniversarioSection';
import { ContactoSection } from './components/ContactoSection';
import { Footer } from './components/Footer';
import { AsignacionModal } from './components/AsignacionModal';
import { AmbientSmoke } from './components/AmbientSmoke';

// No window while the build prerenders the page (see vite.config.ts): leave motion out there
const reducedMotion = typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [selectedOrder, setSelectedOrder] = useState<{ vitola: VitolaItem; denominacion: string } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOrderSent = () => {
    setSelectedOrder(null);
    setToastMessage('Toque enviar en WhatsApp para completar su pedido.');
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="bg-[#141312] text-[#e6e1df] antialiased min-h-screen flex flex-col relative overflow-x-hidden">
      {!reducedMotion && <AmbientSmoke />}

      <Navbar />

      <main className="w-full flex-1 relative z-10">
        <Hero autoplay={!reducedMotion} />
        <CatalogoVitolas
          onSelectVitola={(vitola, denominacion) => setSelectedOrder({ vitola, denominacion })}
        />
        <AniversarioSection />
        <ContactoSection />
      </main>

      <Footer />

      {selectedOrder && (
        <AsignacionModal
          vitola={selectedOrder.vitola}
          initialDenominacion={selectedOrder.denominacion}
          onClose={() => setSelectedOrder(null)}
          onConfirm={handleOrderSent}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 bg-[#1d1b1a] border border-[#f2ca50] px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.9)] text-base text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
