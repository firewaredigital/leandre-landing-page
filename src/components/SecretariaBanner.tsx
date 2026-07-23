import bannerDesktop from '../assets/images/banner-secretaria-desktop.png';
import bannerMobile from '../assets/images/banner-secretaria-mobile.jpg';

/**
 * "PRIMEIRA SECRETÁRIA DA MULHER, IGUALDADE RACIAL E PESSOA IDOSA" photo banner.
 * Desktop: photo + purple color-burn gradient (text kept exactly as in the SVG).
 * Mobile: different photo crop + 30% diagonal gradient + vertical magenta wash.
 */
export default function SecretariaBanner() {
  return (
    <section className="relative">
      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:block bg-[#FBEFFD] h-[425px] pt-[27px]">
        <div className="relative max-w-[1132px] mx-auto h-[357px] rounded-[28px] overflow-hidden shadow-[0_16px_40px_rgba(76,14,158,0.18)]">
          <img
            src={bannerDesktop}
            alt="Leandre Dal Ponte no Encontro Estadual de Políticas de Cuidado"
            className="absolute left-0 top-[-45px] w-[1132px] h-[567px] max-w-none"
          />
          <svg
            className="absolute inset-0 w-full h-full mix-blend-color-burn"
            viewBox="0 0 1132 357"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="secBanG"
                x1="-80.5"
                y1="-351.03"
                x2="-444.588"
                y2="392.29"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#6B00FF" stopOpacity="0" />
                <stop offset="1" stopColor="#6B00FF" />
              </linearGradient>
            </defs>
            <rect width="1132" height="357" fill="url(#secBanG)" />
          </svg>
          <div className="absolute left-[41px] bottom-[30px] font-black text-white text-[42px] leading-[52px]">
            PRIMEIRA SECRETÁRIA
            <br />
            DA MULHER, IGUALDADE
            <br />
            RACIALE PESSOA IDOSA
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden bg-[#FCFAFF] h-[447px] pt-[40px]">
        <div className="relative mx-[24px] h-[363px] rounded-[28px] overflow-hidden shadow-[0_16px_40px_rgba(76,14,158,0.18)]">
          <img
            src={bannerMobile}
            alt="Leandre Dal Ponte no Encontro Estadual de Políticas de Cuidado"
            className="absolute left-[-27px] top-0 w-[544.5px] h-[363px] max-w-none object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(157deg, #7C3AED 0%, #D946EF 100%)',
              opacity: 0.3,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(124,58,237,0) 44.6%, #D946EF 100%)',
            }}
          />
          <div
            className="absolute left-[39px] bottom-[36px] font-extrabold text-white text-[25px] leading-[30px]"
            style={{ textShadow: '3px 1px 4.5px rgba(76,16,164,0.5)' }}
          >
            PRIMEIRA SECRETÁRIA
            <br />
            DA MULHER, IGUALDADE RACIAL
            <br />
            E PESSOA IDOSA
          </div>
        </div>
      </div>
    </section>
  );
}
