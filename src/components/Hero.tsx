import heroPhoto from '../assets/images/hero-photo.png';
import dlCircle from '../assets/icons/dl-circle.svg';

/**
 * Hero section — purple background with the embrace photo, blurred purple
 * shape on the left (desktop) / layered purple-magenta gradients (mobile),
 * headline, paragraph and the two pill buttons. 1:1 with the Figma SVGs.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#4C0E9E] h-[745px] lg:h-[958px]">
      {/* ================= DESKTOP BACKGROUND (1920px stage, center-anchored) ================= */}
      <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-[1920px] h-[958px]">
        {/* photo (Figma pattern tile + its horizontal wrap) at 60% opacity */}
        <img
          src={heroPhoto}
          alt=""
          aria-hidden
          className="absolute left-[431px] top-[-943px] w-[2000px] h-[3001px] max-w-none opacity-60"
        />
        <img
          src={heroPhoto}
          alt=""
          aria-hidden
          className="absolute left-[-1569px] top-[-943px] w-[2000px] h-[3001px] max-w-none opacity-60"
        />
        {/* vertical darkening overlay (hard-light, 50%) */}
        <div
          className="absolute inset-0 opacity-50 mix-blend-hard-light"
          style={{
            background:
              'linear-gradient(180deg, rgba(68,31,108,0) -35.6%, rgba(49,20,81,0.5) 35.1%, #1F0A36 82.8%)',
          }}
        />
        {/* big blurred purple shape on the left (lighten) */}
        <svg
          className="absolute inset-0 w-[1920px] h-[958px] mix-blend-lighten"
          viewBox="0 0 1920 958"
          fill="none"
          style={{ overflow: 'visible' }}
          aria-hidden
        >
          <defs>
            <linearGradient
              id="heroBlurGrad"
              x1="867"
              y1="465.188"
              x2="252.608"
              y2="455.193"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#2A1145" stopOpacity="0.63" />
              <stop offset="1" stopColor="#5010AF" />
            </linearGradient>
            <filter
              id="heroBlurFilter"
              x="-475"
              y="-639"
              width="1942"
              height="2422"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="150" />
            </filter>
          </defs>
          <path
            d="M252.633 -39H867V1105.49C867 1105.49 450.275 1279.88 252.633 1105.49C-34.5418 852.1 252.633 -39 252.633 -39Z"
            fill="url(#heroBlurGrad)"
            filter="url(#heroBlurFilter)"
          />
        </svg>
      </div>

      {/* ================= MOBILE BACKGROUND (532px design, fluid) ================= */}
      <div className="lg:hidden absolute inset-0">
        {/* layered gradients exactly as the Figma mobile SVG */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 532 745"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient
              id="mHeroG18"
              x1="145.967"
              y1="0"
              x2="775.945"
              y2="779.769"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#3C0C86" />
              <stop offset="0.45" stopColor="#6B21D6" />
              <stop offset="1" stopColor="#C536D8" />
            </linearGradient>
            <radialGradient
              id="mHeroG19"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(414.433 821.565) rotate(-90) scale(920.177 920.177)"
            >
              <stop stopColor="#7C3AED" stopOpacity="0.5" />
              <stop offset="0.55" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="mHeroG20"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(538.763 173.979) rotate(-90) scale(958.348 958.348)"
            >
              <stop stopColor="#7C3AED" stopOpacity="0.65" />
              <stop offset="0.5" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="mHeroG21"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(151.959 231.971) rotate(-90) scale(910.971 910.971)"
            >
              <stop stopColor="#D946EF" stopOpacity="0.55" />
              <stop offset="0.55" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform="translate(-93.0791 -139.59)">
            <rect width="690.722" height="966.548" fill="url(#mHeroG18)" />
            <rect width="690.722" height="966.548" fill="url(#mHeroG19)" />
            <rect width="690.722" height="966.548" fill="url(#mHeroG20)" />
            <rect width="690.722" height="966.548" fill="url(#mHeroG21)" />
          </g>
        </svg>
        {/* photo at 50% opacity */}
        <img
          src={heroPhoto}
          alt=""
          aria-hidden
          className="absolute left-[-17px] top-[-198px] w-[723px] h-[1085px] max-w-none opacity-50"
        />
        {/* bottom-heavy dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(20,6,46,0.86) 0%, rgba(20,6,46,0.28) 54%, rgba(20,6,46,0.15) 100%)',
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
            href="https://app-seven-amber-93.vercel.app/login"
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
            href="https://app-seven-amber-93.vercel.app/login"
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
