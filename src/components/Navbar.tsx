import Logo from './Logo';
import { WHATSAPP_URL } from '../links';

/**
 * Navbar overlaid on the hero, exactly as in the Figma SVGs.
 * Desktop: logo left (32px) + BIO / PAUTAS / FAÇA PARTE on the right.
 * Mobile: smaller logo + BIO / PAUTAS / FAÇA PARTE! inline (no hamburger in the design).
 */
export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-30">
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="max-w-[1132px] mx-auto flex items-start justify-between">
          <div className="pt-[49px] ml-[18px]">
            <Logo size={32} underlineWidth={173} underlineHeight={3} subSize={10} />
          </div>
          <div className="pt-[64px] flex text-white font-medium text-[16px] leading-[0.7]">
            <a href="#biografia" className="mr-[32px] hover:opacity-80 transition-opacity">BIO</a>
            <a href="#projetos" className="mr-[35px] hover:opacity-80 transition-opacity">PAUTAS</a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              FAÇA PARTE
            </a>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden flex items-start justify-between pl-[31px] pr-[36px]">
        <div className="pt-[33px]">
          <Logo size={22} underlineWidth={121} underlineHeight={2.5} subSize={7} />
        </div>
        <div className="pt-[44px] flex gap-[8px] text-white font-medium text-[14px] leading-[0.7]">
          <a href="#biografia">BIO</a>
          <a href="#projetos">PAUTAS</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            FAÇA PARTE!
          </a>
        </div>
      </div>
    </nav>
  );
}
