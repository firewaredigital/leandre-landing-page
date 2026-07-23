import carouselIdosas from '../assets/images/carousel-idosas.png';
import tabHeart from '../assets/icons/tab-heart.svg';
import tabFemale from '../assets/icons/tab-female.svg';
import tabPuzzle from '../assets/icons/tab-puzzle.svg';
import tabBall from '../assets/icons/tab-ball.svg';
import tabHandheart from '../assets/icons/tab-handheart.svg';
import tabLeaf from '../assets/icons/tab-leaf.svg';
import progHandheart from '../assets/icons/prog-handheart.svg';
import progParanaAmigo from '../assets/icons/prog-parana-amigo.svg';
import progCuida from '../assets/icons/prog-cuida.svg';
import progComplexo from '../assets/icons/prog-complexo.svg';
import progViaja from '../assets/icons/prog-viaja.svg';
import progCarteira from '../assets/icons/prog-carteira.svg';
import progUniversidade from '../assets/icons/prog-universidade.svg';

const TAB_GRADIENTS = [
  'linear-gradient(135deg, #7C3AED 0%, rgba(124,58,237,0.4) 100%)',
  'linear-gradient(135deg, #D946EF 0%, #F0A8F2 100%)',
  'linear-gradient(135deg, #E8873D 0%, #FF67FF 100%)',
  'linear-gradient(135deg, #FF67FF 0%, rgba(124,58,237,0.8) 59.1%, #7CF0B2 100%)',
  'linear-gradient(135deg, #7C3AED 0%, #AC7CEA 100%)',
  'linear-gradient(135deg, #20FF8A 0%, rgba(107,0,255,0.5) 100%)',
];
const TAB_ICONS = [tabHeart, tabFemale, tabPuzzle, tabBall, tabHandheart, tabLeaf];

/** gray program card — icon geometry (left/top/width/height) and text offset from the Figma SVG */
interface GrayCard {
  icon: string;
  iconLeft: number;
  iconTop: number;
  iconW: number;
  iconH: number;
  textLeft: number;
  title: React.ReactNode;
}

const GRAY_CARDS: GrayCard[] = [
  {
    icon: progParanaAmigo, iconLeft: 23, iconTop: 27.5, iconW: 64, iconH: 43, textLeft: 111.5,
    title: <>Paraná amigo da pessoa idosa</>,
  },
  {
    icon: progCuida, iconLeft: 17, iconTop: 28, iconW: 77, iconH: 33, textLeft: 110.5,
    title: <>Ônibus Cuida+ Paraná</>,
  },
  {
    icon: progComplexo, iconLeft: 30, iconTop: 18.5, iconW: 46.2, iconH: 65.2, textLeft: 117.5,
    title: <>Complexo Cidade Amiga<br />da Pessoa Idosa</>,
  },
  {
    icon: progViaja, iconLeft: 21, iconTop: 34, iconW: 84, iconH: 35, textLeft: 145,
    title: <>Viaja +60</>,
  },
  {
    icon: progCarteira, iconLeft: 22, iconTop: 23, iconW: 62, iconH: 44, textLeft: 115.5,
    title: <>Carteira da Pessoa<br />Idosa Paranaense</>,
  },
  {
    icon: progUniversidade, iconLeft: 22.5, iconTop: 22, iconW: 56, iconH: 47, textLeft: 115,
    title: <>Universidade Aberta<br />da Pessoa Idosa</>,
  },
];

function HighlightCard() {
  return (
    <div className="relative w-full h-full rounded-[14px] bg-[#7D44EA] overflow-hidden">
      <img
        src={progHandheart}
        alt=""
        aria-hidden
        className="absolute left-[21px] top-[19.5px] w-[59px] h-[60px]"
      />
      <div className="absolute left-[111px] top-1/2 -translate-y-1/2">
        <span className="block font-semibold text-[#7CF0B2] text-[14px] leading-[0.7] tracking-[0.05em] whitespace-nowrap">
          AUXÍLIO SOCIAL INOVADOR
        </span>
        <span className="mt-[6.5px] block font-bold text-white text-[17px] leading-[0.7] tracking-[0.01em] whitespace-nowrap">
          BOLSA CUIDADOR FAMILIAR
        </span>
      </div>
    </div>
  );
}

function GrayProgramCard({ card }: { card: GrayCard }) {
  return (
    <div className="relative w-full h-full rounded-[14px] bg-[#F5F6F7] overflow-hidden">
      <img
        src={card.icon}
        alt=""
        aria-hidden
        className="absolute"
        style={{ left: card.iconLeft, top: card.iconTop, width: card.iconW, height: card.iconH }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 font-semibold text-[#6B5B85] text-[18px] leading-[25px]"
        style={{ left: card.textLeft }}
      >
        {card.title}
      </div>
    </div>
  );
}

function Bullets({ mobile }: { mobile?: boolean }) {
  const dotCls = 'shrink-0 rounded-full w-[7px] h-[7px] mt-[7px]';
  const textCls = mobile
    ? 'text-[#6B5B85] text-[14px] leading-[21.5px]'
    : 'text-[#6B5B85] text-[20px] leading-[22px]';
  return (
    <ul className={mobile ? 'space-y-[7px]' : 'space-y-[15px]'}>
      <li className="flex gap-[11px]">
        <span className={`${dotCls} ${mobile ? 'bg-[#6B00FF]' : 'bg-[#7C3AED]'}`} />
        <span className={textCls}>
          {mobile ? (
            <>
              Autora da Lei n 15069/2024, que criou a Politica<br />
              Nacional do Cuidado: reconhece o cuidado como<br />
              um direito de todos, uma responsabilidade do Estado<br />
              e o reconhecimento de quem cuida;
            </>
          ) : (
            <>
              Autora da Lei n 15069/2024, que criou a Politica Nacional do<br />
              Cuidado: reconhece o cuidado como um direito de todos, uma<br />
              responsabilidade do Estado{' '} e o reconhecimento de quem cuida;
            </>
          )}
        </span>
      </li>
      <li className="flex gap-[11px]">
        <span className={`${dotCls} bg-[#7C3AED]`} />
        <span className={textCls}>
          {mobile ? (
            <>
              Luta pela regulamentação da profissão de cuidador,<br />
              garantindo mais segurança, qualificação e reconhecimento
            </>
          ) : (
            <>
              Luta pela regulamentação da profissão de cuidador,<br />
              garantindo mais segurança, qualificação e reconhecimento;
            </>
          )}
        </span>
      </li>
      <li className="flex gap-[11px]">
        <span className={`${dotCls} bg-[#7C3AED]`} />
        <span className={textCls}>
          {mobile ? (
            <>
              Transformou o Paraná no 1° Estado da América do Sul<br />
              reconhecido pela OMS como amigo da pessoa idosa;
            </>
          ) : (
            <>
              Transformou o Paraná no 1° Estado da América do Sul reconhecido<br />
              pela OMS como amigo da pessoa idosa;
            </>
          )}
        </span>
      </li>
    </ul>
  );
}

function SectionLabel({ mobile }: { mobile?: boolean }) {
  return (
    <div className="flex items-center gap-[9px]">
      <span className="w-[18px] h-[2px] rounded-full bg-[#D946EF]" />
      <span
        className={`font-bold text-[#D946EF] leading-[0.7] tracking-[0.02em] ${
          mobile ? 'text-[14px]' : 'text-[16px]'
        }`}
      >
        PROJETOS E CONQUISTAS
      </span>
    </div>
  );
}

/**
 * "Projetos e Conquistas" section — heading, category icon tabs (desktop) /
 * photo carousel (mobile), and the big white card with bullets + program grid.
 */
export default function Projects() {
  return (
    <section id="projetos" className="relative bg-[#FCFAFF]">
      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:block">
        <div className="max-w-[1132px] mx-auto relative pb-[21.5px]">
          <div className="pt-[91.5px]">
            <SectionLabel />
          </div>
          <h2 className="mt-[12px] font-black text-[#7C3AED] text-[51px] leading-[54px]">
            Conheça tudo o que
            <br />
            já construímos juntos
          </h2>

          {/* category icon tabs */}
          <div className="absolute top-[217px] right-[78px] flex gap-[23px]">
            {TAB_GRADIENTS.map((g, i) => (
              <button
                key={i}
                type="button"
                className="w-[48px] h-[48px] rounded-[14px] flex items-center justify-center"
                style={{ background: g }}
              >
                <img src={TAB_ICONS[i]} alt="" aria-hidden className="w-[25px] h-[25px]" />
              </button>
            ))}
          </div>

          {/* big white card */}
          <div className="mt-[62px] ml-[-23px] w-[1155px] h-[828px] rounded-[20px] bg-white border-2 border-[#EDE3FA] shadow-[0_8px_24px_rgba(42,17,69,0.12)]">
            <div className="pl-[163px] pr-[100px] pt-[70px] pb-[73px]">
              <h3 className="font-extrabold text-[#6B5B85] text-[33px] leading-[0.7]">
                Pessoas Idosas
              </h3>
              <div className="mt-[29.5px]">
                <Bullets />
              </div>

              {/* program grid: 2 columns of 406px */}
              <div className="mt-[47px] grid grid-cols-[406px_406px] gap-x-[24px] gap-y-[15px]">
                <div className="h-[88.7px]"><HighlightCard /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[0]} /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[1]} /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[2]} /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[3]} /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[4]} /></div>
                <div className="h-[88.7px]"><GrayProgramCard card={GRAY_CARDS[5]} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden relative">
        {/* soft white fade at the very top of the section (transition from hero) */}
        <div
          className="absolute top-0 inset-x-0 h-[200px] pointer-events-none"
          style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #F9F9FB 100%)' }}
        />
        <div className="relative px-[24px] pt-[71px]">
          <SectionLabel mobile />
          <h2 className="mt-[12px] font-black text-[#7C3AED] text-[31px] leading-[35px]">
            Conheça tudo o que
            <br />
            já construímos juntos
          </h2>
        </div>

        {/* photo carousel strip */}
        <div className="relative mt-[37px]">
          <div className="relative h-[213px] overflow-hidden">
            <img
              src={carouselIdosas}
              alt="Pessoas Idosas"
              className="absolute right-[-12.6px] top-[-67px] w-[924.6px] h-[280px] max-w-none object-cover"
            />
            {/* desaturation + purple/pink wash + white fade — same blend stack as the SVG */}
            <div className="absolute inset-0 bg-black mix-blend-color" />
            <svg
              className="absolute inset-0 w-full h-full mix-blend-overlay"
              viewBox="0 0 532 213"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="carG7" x1="314" y1="80.5" x2="495.278" y2="318.05" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7C3AED" stopOpacity="0" />
                  <stop offset="0.743516" stopColor="#FF67FF" />
                </linearGradient>
              </defs>
              <rect width="532" height="213" fill="url(#carG7)" fillOpacity="0.7" />
            </svg>
            <svg
              className="absolute inset-0 w-full h-full mix-blend-color-dodge"
              viewBox="0 0 532 213"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="carG8" x1="-24.9" y1="105.8" x2="-24.9" y2="213" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6D24E9" stopOpacity="0" />
                  <stop offset="0.734226" stopColor="white" />
                </linearGradient>
              </defs>
              <rect width="532" height="213" fill="url(#carG8)" />
            </svg>
            {/* white fade toward the bottom (page background merge) */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 532 213"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="carG3" x1="305" y1="95" x2="291" y2="235" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor="white" />
                </linearGradient>
              </defs>
              <rect width="532" height="213" fill="url(#carG3)" />
            </svg>
            {/* carousel indicators */}
            <div className="absolute left-[43px] top-[109.5px] flex gap-[6px]">
              <span className="w-[53.33px] h-[5px] rounded-[2.5px] bg-[#7C3AED]" />
              <span className="w-[53.33px] h-[5px] rounded-[2.5px] bg-white" />
              <span className="w-[53.33px] h-[5px] rounded-[2.5px] bg-white" />
              <span className="w-[53.33px] h-[5px] rounded-[2.5px] bg-white" />
            </div>
          </div>

          {/* big white card overlapping the photo */}
          <div className="relative z-10 mt-[-80.5px] mb-[15.5px] mx-[24px] h-[760px] rounded-[20px] bg-white border-2 border-[#EDE3FA] shadow-[0_8px_24px_rgba(42,17,69,0.12)]">
            <div className="pt-[25px] pb-[25px]">
              <div
                className="ml-[23px] w-[48px] h-[48px] rounded-[14px] flex items-center justify-center"
                style={{ background: TAB_GRADIENTS[0] }}
              >
                <img src={tabHeart} alt="" aria-hidden className="w-[25px] h-[25px]" />
              </div>
              <h3 className="ml-[24px] mt-[17.5px] font-bold text-[#6B5B85] text-[19px] leading-[0.7]">
                Pessoas Idosas
              </h3>
              <div className="ml-[24px] mt-[21px]">
                <Bullets mobile />
              </div>
              <span className="ml-[23px] mt-[24px] block font-bold text-[#7C3AED] text-[12px] leading-[0.7] tracking-[0.02em]">
                PROGRAMAS E AÇÕES
              </span>

              {/* program cards list, clipped with purple fade on the last one */}
              <div className="relative ml-[30px] mr-[36px] mt-[9px]">
                <div className="h-[376px] overflow-hidden rounded-b-[10px] space-y-[10px]">
                  <div className="h-[93px]"><HighlightCard /></div>
                  <div className="h-[93px]"><GrayProgramCard card={GRAY_CARDS[0]} /></div>
                  <div className="h-[93px]"><GrayProgramCard card={GRAY_CARDS[1]} /></div>
                  <div className="h-[93px]"><GrayProgramCard card={GRAY_CARDS[2]} /></div>
                </div>
                <div
                  className="absolute bottom-0 inset-x-0 h-[53px] rounded-[10px] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(125,68,234,0) 49%, rgba(125,68,234,0.53) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
