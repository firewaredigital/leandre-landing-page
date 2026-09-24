import whatsappCrowd from '../assets/images/whatsapp-crowd.jpg';
import waLogo from '../assets/icons/wa-logo.svg';
import { WHATSAPP_URL } from '../links';

/**
 * "VEM COM A GENTE E FIQUE POR DENTRO!" gradient card with the crowd photo,
 * green WhatsApp circle and white pill CTA. 1:1 with the Figma SVGs.
 */
export default function WhatsAppBanner() {
  return (
    <section className="bg-[#FCFAFF]">
      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:block pt-[51px] pb-[46px]">
        <div className="relative max-w-[1132px] mx-auto h-[448px] rounded-[28px] overflow-hidden shadow-[0_16px_40px_rgba(76,14,158,0.18)]">
          {/* base gradient */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1132 448"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="waBanG"
                x1="0"
                y1="0"
                x2="306.582"
                y2="774.67"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4C0E9E" />
                <stop offset="0.55" stopColor="#7C3AED" />
                <stop offset="1" stopColor="#D946EF" />
              </linearGradient>
            </defs>
            <rect width="1132" height="448" fill="url(#waBanG)" />
          </svg>
          {/* crowd photo, soft-light 30% */}
          <img
            src={whatsappCrowd}
            alt=""
            aria-hidden
            className="absolute left-0 top-[-169px] w-[1132px] h-[754px] max-w-none opacity-30 mix-blend-soft-light"
          />

          <div className="relative flex flex-col items-center">
            <div className="mt-[44px] w-[64px] h-[64px] rounded-full bg-[#7CF0B2] flex items-center justify-center shadow-[0_10px_24px_rgba(47,174,114,0.6)]">
              <img src={waLogo} alt="" aria-hidden className="w-[35px] h-[35px]" />
            </div>
            <h2 className="mt-[17.5px] text-center font-black text-white text-[48px] leading-[46px]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              VEM COM A GENTE
              <br />E FIQUE POR DENTRO!
            </h2>
            <p className="mt-[28px] text-center text-white text-[19px] leading-[25px]">
              Entre no grupo do WhatsApp e acompanhe as
              <br />
              conquistas que estão transformando o Paraná.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[30px] flex items-center justify-center w-[374px] h-[54px] rounded-full bg-white font-bold text-[#7C3AED] text-[21px] shadow-[0_12px_24px_#7C3AED] hover:bg-[#F5F0FF] transition-colors"
            >
              Entrar no grupo do WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden pt-[39px] pb-[41px]">
        <div className="relative mx-[24px] h-[403px] rounded-[28px] overflow-hidden shadow-[0_16px_40px_rgba(76,14,158,0.18)]">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 484 403"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="waBanGm"
                x1="0"
                y1="0"
                x2="396.207"
                y2="475.97"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4C0E9E" />
                <stop offset="0.55" stopColor="#7C3AED" />
                <stop offset="1" stopColor="#D946EF" />
              </linearGradient>
              <linearGradient
                id="waBanGm2"
                x1="178"
                y1="13.12"
                x2="185.712"
                y2="231.54"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4C0E9E" />
                <stop offset="0.73395" stopColor="#7C3AED" stopOpacity="0.7" />
                <stop offset="1" stopColor="#D946EF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="484" height="403" fill="url(#waBanGm)" />
          </svg>
          <img
            src={whatsappCrowd}
            alt=""
            aria-hidden
            className="absolute left-0 bottom-0 w-[495px] h-[330px] max-w-none object-cover opacity-15 mix-blend-luminosity"
          />
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 484 403"
            preserveAspectRatio="none"
            aria-hidden
          >
            <rect width="484" height="403" fill="url(#waBanGm2)" />
          </svg>

          <div className="relative flex flex-col items-center">
            <div className="mt-[44px] w-[64px] h-[64px] rounded-full bg-[#50FFA8] flex items-center justify-center shadow-[0_10px_24px_rgba(47,174,114,0.6)]">
              <img src={waLogo} alt="" aria-hidden className="w-[35px] h-[35px]" />
            </div>
            <h2 className="mt-[16px] text-center font-black text-white text-[29px] leading-[32px]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              VEM COM A GENTE
              <br />E FIQUE POR DENTRO!
            </h2>
            <p
              className="mt-[13px] text-center text-white text-[17px] leading-[23px]"
              style={{ textShadow: '3px 1px 4.5px rgba(77,16,164,0.5)' }}
            >
              Entre no grupo do WhatsApp e acompanhe as
              <br />
              conquistas que estão transformando o Paraná.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[61px] flex items-center justify-center w-[310px] h-[50px] rounded-full bg-white font-bold text-[#7C3AED] text-[15px] shadow-[0_12px_24px_#7C3AED]"
            >
              Entrar no grupo do WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
