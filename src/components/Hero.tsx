import heroCampanha from '../assets/primeira-sessao/HERO-sem-texto.png';
import dlCircle from '../assets/icons/dl-circle.svg';

/**
 * Hero section — campaign artwork background (deputada on the right over the
 * solid purple), headline, paragraph and the two pill buttons.
 * The artwork is 1920×880 with a uniform #572E90 background, so the section
 * fills the remaining area with the same color for a seamless blend.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#572E90] h-[745px] lg:h-[958px]">
      {/* ================= DESKTOP BACKGROUND (1920px stage, center-anchored) ================= */}
      <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-[1920px] h-[958px]">
        {/* campaign artwork (1920×880), anchored to the bottom of the hero;
            the strip above it blends into the identical solid background */}
        <img
          src={heroCampanha}
          alt=""
          aria-hidden
          className="absolute bottom-0 left-[240px] w-[1920px] h-[880px] max-w-none"
        />
      </div>

      {/* ================= MOBILE BACKGROUND (532px design, fluid) ================= */}
      <div className="lg:hidden absolute inset-0">
        {/* campaign artwork cropped to keep the deputada on the right side */}
        <img
          src={heroCampanha}
          alt=""
          aria-hidden
          className="absolute bottom-0 h-[560px] w-auto max-w-none"
          style={{ left: -286 }}
        />
        {/* soft bottom-heavy dark overlay for text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(20,6,46,0.55) 0%, rgba(20,6,46,0.15) 54%, rgba(20,6,46,0.05) 100%)',
          }}
        />
      </div>

      {/* ================= CONTENT ================= */}
      {/* Desktop content */}
      <div className="hidden lg:block relative z-10 max-w-[1132px] mx-auto h-full">
        <h1 className="pt-[324px] ml-[17px] font-black text-white text-[92px] leading-[88px]">
          <span style={{ letterSpacing: '2.2px', wordSpacing: '3px' }}>Cuidado que</span>
          <br />
          transforma
          <br />
          <span style={{ letterSpacing: '0.9px', wordSpacing: '2px' }}>o Paraná.</span>
        </h1>
        <p className="mt-[31px] ml-[18px] text-white text-[20px] leading-[28px] font-normal">
          Leandre Dal Ponte não entrou na política para ocupar um cargo.
          <br />
          Entrou para mudar destinos — sua marca está em centenas
          <br />
          de cidades paranaenses, em políticas reconhecidas fora do Brasil
          <br />
          e, principalmente, na vida de quem antes não tinha vez.
        </p>
        <div className="mt-[49px] ml-[17px] flex items-center">
          <a
            href="https://dual-link-ios-android.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center w-[312px] h-[53px] rounded-full pl-[18px]"
            style={{
              background: 'linear-gradient(164deg, #7C3AED 0%, #D946EF 100%)',
              boxShadow: '0 2px 28px rgba(124,58,237,0.55)',
            }}
          >
            <span
              className="font-bold text-white text-[22px] leading-none"
              style={{ textShadow: '0 4px 8px rgba(76,14,158,0.5)' }}
            >
              Conheça o Aplicativo
            </span>
            <img
              src={dlCircle}
              alt=""
              aria-hidden
              className="absolute right-[15px] top-1/2 -translate-y-1/2 w-[34px] h-[32px] mix-blend-plus-lighter"
            />
          </a>
          <a
            href="#projetos"
            className="ml-[14px] flex items-center justify-center w-[138px] h-[53px] rounded-full border-[1.5px] border-white font-medium text-white text-[15px] tracking-[0.01em] hover:bg-white/10 transition-colors"
          >
            SAIBA MAIS
          </a>
        </div>
      </div>

      {/* Mobile content */}
      <div className="lg:hidden relative z-10 px-[24px]">
        <h1 className="pt-[240.5px] font-black text-white text-[38px] leading-[44px]">
          <span style={{ letterSpacing: '0.95px', wordSpacing: '1.5px' }}>Cuidado que</span>
          <br />
          transforma
          <br />
          <span style={{ letterSpacing: '0.55px', wordSpacing: '1.5px' }}>o Paraná</span>
        </h1>
        <p className="mt-[12px] text-white text-[16px] leading-[28px] font-normal">
          Leandre Dal Ponte não entrou na política
          <br />
          para ocupar um cargo. Entrou para mudar
          <br />
          destinos — sua marca está em centenas
          <br />
          de cidades paranaenses, em políticas
          <br />
          reconhecidas fora do Brasil e, principalmente,
          <br />
          na vida de quem antes não tinha vez.
        </p>
        <div className="mt-[39px] flex items-center">
          <a
            href="https://dual-link-ios-android.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center grow max-w-[312px] h-[45px] rounded-full pl-[18px]"
            style={{
              background: 'linear-gradient(164deg, #7C3AED 0%, #D946EF 100%)',
              boxShadow: '0 2px 28px rgba(124,58,237,0.55)',
            }}
          >
            <span
              className="font-bold text-white text-[22px] leading-none"
              style={{ textShadow: '0 4px 8px rgba(76,14,158,0.5)' }}
            >
              Conheça o Aplicativo
            </span>
            <img
              src={dlCircle}
              alt=""
              aria-hidden
              className="absolute right-[17px] top-1/2 -translate-y-1/2 w-[34px] h-[32px] mix-blend-plus-lighter"
            />
          </a>
          <a
            href="#projetos"
            className="ml-[14px] flex items-center justify-center shrink-0 w-[138px] h-[45px] rounded-full border-[1.5px] border-white font-medium text-white text-[15px] tracking-[0.01em]"
          >
            SAIBA MAIS
          </a>
        </div>
      </div>
    </section>
  );
}
