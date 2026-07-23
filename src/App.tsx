import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import SecretariaBanner from './components/SecretariaBanner';
import Biography from './components/Biography';
import WhatsAppBanner from './components/WhatsAppBanner';
import Footer from './components/Footer';

/**
 * The mobile layout is designed at a fixed 532px canvas (the Figma mobile SVG).
 * On narrower phones we scale the whole page proportionally so it stays
 * pixel-identical to the design, just smaller.
 */
function useMobileDesignScale(designWidth = 532) {
  useEffect(() => {
    const apply = () => {
      const w = window.innerWidth;
      const html = document.documentElement as HTMLElement & { style: CSSStyleDeclaration };
      if (w < designWidth) {
        html.style.setProperty('zoom', String(w / designWidth));
      } else {
        html.style.removeProperty('zoom');
      }
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [designWidth]);
}

export default function App() {
  useMobileDesignScale();

  return (
    <div className="relative min-h-screen bg-[#FCFAFF]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <SecretariaBanner />
        <Biography />
        <WhatsAppBanner />
      </main>
      <Footer />
    </div>
  );
}
