import tlHeartPurple from '../assets/icons/tl-heart-purple.svg';
import tlHeartPink from '../assets/icons/tl-heart-pink.svg';
import tlGradcap from '../assets/icons/tl-gradcap.svg';
import tlHousePink from '../assets/icons/tl-house-pink.svg';
import tlHousePurple from '../assets/icons/tl-house-purple.svg';
import tlShield from '../assets/icons/tl-shield.svg';

interface TimelineItem {
  tag: string;
  title: React.ReactNode;
  titleMobile: React.ReactNode;
  desc: React.ReactNode;
  descMobile: React.ReactNode;
  icon: string;
  /** ring color of the round icon — desktop / mobile (they differ on item 2) */
  color: string;
  colorMobile: string;
  /** fixed card height on mobile, from the Figma SVG */
  heightMobile: number;
}

const TIMELINE: TimelineItem[] = [
  {
    tag: 'ORIGEM',
    title: <>A caçula entre 11 irmãos</>,
    titleMobile: <>A caçula entre 11 irmãos</>,
    desc: <>Cresceu em uma família numerosa, onde aprendeu desde cedo o valor do cuidado mútuo e da solidariedade.</>,
    descMobile: (
      <>
        Cresceu em uma família numerosa, onde aprendeu<br />
        desde cedo o valor do cuidado mútuo e da solidariedade.
      </>
    ),
    icon: tlHeartPurple,
    color: '#7C3AED',
    colorMobile: '#7C3AED',
    heightMobile: 138,
  },
  {
    tag: 'INÍCIO NA GESTÃO PÚBLICA',
    title: <>Secretária Municipal de Saúde</>,
    titleMobile: <>Secretária Municipal de Saúde</>,
    desc: <>Iniciou a carreira pública cuidando diretamente da saúde de sua cidade.</>,
    descMobile: (
      <>
        Iniciou a carreira pública cuidando diretamente<br />
        da saúde de sua cidade.
      </>
    ),
    icon: tlHeartPink,
    color: '#D946EF',
    colorMobile: '#CF45E4',
    heightMobile: 138,
  },
  {
    tag: 'FORMAÇÃO',
    title: <>Engenheira civil</>,
    titleMobile: <>Engenheira civil</>,
    desc: <>Formou-se engenheira, unindo técnica e sensibilidade à gestão pública.</>,
    descMobile: (
      <>
        Formou-se engenheira, unindo técnica e sensibilidade à<br />
        gestão pública.
      </>
    ),
    icon: tlGradcap,
    color: '#2FAE72',
    colorMobile: '#2FAE72',
    heightMobile: 138,
  },
  {
    tag: 'LEGADO SOCIAL',
    title: <>Fundadora da maior casa de apoio do Brasil</>,
    titleMobile: <>Fundadora da maior casa de apoio do Brasil</>,
    desc: <>Criou um espaço de acolhimento que se tornou referência nacional em cuidado e hospitalidade.</>,
    descMobile: (
      <>
        Criou um espaço de acolhimento que se tornou<br />
        referência nacional em cuidado e hospitalidade.
      </>
    ),
    icon: tlHousePink,
    color: '#D946EF',
    colorMobile: '#D946EF',
    heightMobile: 138,
  },
  {
    tag: '2015 – 2016',
    title: <>1ª mulher Deputada Federal por 3 mandatos consecutivos</>,
    titleMobile: (
      <>
        1ª mulher Deputada Federal<br />
        por 3 mandatos consecutivos
      </>
    ),
    desc: <>Levou a pauta do cuidado, das mulheres e da pessoa idosa para o Congresso Nacional.</>,
    descMobile: (
      <>
        Levou a pauta do cuidado, das mulheres e da pessoa<br />
        idosa para o Congresso Nacional.
      </>
    ),
    icon: tlHousePurple,
    color: '#7C3AED',
    colorMobile: '#7C3AED',
    heightMobile: 158,
  },
  {
    tag: 'GOVERNO DO PARANÁ',
    title: <>1ª Secretária de Estado da Mulher, Igualdade Racial e Pessoa Idosa</>,
    titleMobile: (
      <>
        1ª Secretária de Estado da Mulher,<br />
        Igualdade Racial e Pessoa Idosa
      </>
    ),
    desc: <>Transformou anos de experiência legislativa em política pública, criando o Programa Paraná Amigo da Pessoa Idosa.</>,
    descMobile: (
      <>
        Transformou anos de experiência legislativa em política<br />
        pública, criando o Programa Paraná Amigo da Pessoa<br />
        Idosa.
      </>
    ),
    icon: tlShield,
    color: '#2FAE72',
    colorMobile: '#2FAE72',
    heightMobile: 181,
  },
];

function TimelineIcon({ item, mobile }: { item: TimelineItem; mobile?: boolean }) {
  const color = mobile ? item.colorMobile : item.color;
  return (
    <div
      className="absolute left-[-34px] top-0 w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shadow-[0_6px_14px_rgba(124,58,237,0.4)]"
      style={{ border: `1.5px solid ${color}` }}
    >
      <img src={item.icon} alt="" aria-hidden className="w-[19px] h-[18px] object-contain" />
    </div>
  );
}

/**
 * Biography section — label, heading, sub-paragraph and the vertical gradient
 * timeline with white cards + round outlined icons. 1:1 with the Figma SVGs.
 */
export default function Biography() {
  return (
    <section id="biografia" className="relative bg-[#FBEFFD] overflow-hidden">
      {/* decorative magenta radial blob on the right edge (desktop) */}
      <div
        className="hidden lg:block absolute w-[340px] h-[340px] right-[-140px] top-[-120px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(217,70,239,0.18) 0%, rgba(217,70,239,0) 70%)' }}
      />

      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:block max-w-[1132px] mx-auto relative pt-[81.5px] pb-[60.5px]">
        <div className="flex items-center gap-[9px]">
          <span className="w-[18px] h-[2px] rounded-full bg-[#D946EF]" />
          <span className="font-bold text-[#D946EF] text-[13px] leading-[0.7] tracking-[0.02em]">
            BIOGRAFIA
          </span>
        </div>
        <h2 className="mt-[7.5px] font-black text-[#7C3AED] text-[51px] leading-[54px]">
          Cuidar das pessoas sempre
          <br />
          foi a sua vocação
        </h2>
        <p className="mt-[10.5px] text-[#6B5B85] text-[20px] leading-[28px]">
          Da infância em uma família numerosa até a construção de uma política
          <br />
          nacional — conheça os marcos que formaram a trajetória de Leandre.
        </p>

        {/* timeline */}
        <div className="relative mt-[44px] ml-[34px]">
          {/* vertical gradient line */}
          <div
            className="absolute left-[-15px] top-[6px] w-[3px] rounded-full"
            style={{
              height: 845,
              background: 'linear-gradient(180deg, #7C3AED 0%, #D946EF 50%, #7CF0B2 100%)',
            }}
          />
          <div className="space-y-[34px]">
            {TIMELINE.map((item) => (
              <div key={item.tag} className="relative">
                <TimelineIcon item={item} />
                <div className="w-[1098px] h-[116px] rounded-[14px] bg-white border-2 border-[#EDE3FA] shadow-[0_8px_24px_rgba(42,17,69,0.12)] pl-[21px] pt-[28px]">
                  <span className="block font-bold text-[#7C3AED] text-[12px] leading-[0.7] tracking-[0.05em]">
                    {item.tag}
                  </span>
                  <span className="mt-[11.5px] block font-bold text-[#2A1145] text-[20.5px] leading-[0.7]">
                    {item.title}
                  </span>
                  <span className="mt-[16px] block text-[#6B5B85] text-[16px] leading-[0.7]">
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden px-[24px] pt-[61px] pb-[71px]">
        <div className="flex items-center gap-[9px]">
          <span className="w-[18px] h-[2px] rounded-full bg-[#D946EF]" />
          <span className="font-bold text-[#D946EF] text-[12px] leading-[0.7] tracking-[0.05em]">
            BIOGRAFIA
          </span>
        </div>
        <h2 className="mt-[13px] font-black text-[#7C3AED] text-[30px] leading-[34px]">
          Cuidar das pessoas
          <br />
          sempre foi a sua vocação
        </h2>
        <p className="mt-[8px] text-[#6B5B85] text-[16px] leading-[24px]">
          Da infância em uma família numerosa até a construção de
          <br />
          uma política nacional — conheça os marcos que formaram
          <br />
          a trajetória de Leandre.
        </p>

        {/* timeline */}
        <div className="relative mt-[55px] ml-[34px]">
          <div
            className="absolute left-[-15px] top-[6px] bottom-[6px] w-[3px] rounded-full"
            style={{
              background: 'linear-gradient(180deg, #7C3AED 0%, #D946EF 50%, #7CF0B2 100%)',
            }}
          />
          <div className="space-y-[34px]">
            {TIMELINE.map((item) => (
              <div key={item.tag} className="relative">
                <TimelineIcon item={item} mobile />
                <div className="rounded-[14px] bg-white border-2 border-[#EDE3FA] shadow-[0_8px_24px_rgba(42,17,69,0.12)] pl-[21px] pr-[12px] pt-[27px]" style={{ height: item.heightMobile }}>
                  <span className="block font-bold text-[#7C3AED] text-[10px] leading-[0.7] tracking-[0.05em]">
                    {item.tag}
                  </span>
                  <span className="mt-[12px] block font-bold text-[#2A1145] text-[18.5px] leading-[24px] whitespace-nowrap">
                    {item.titleMobile}
                  </span>
                  <span className="mt-[9px] block text-[#6B5B85] text-[14px] leading-[21px] whitespace-nowrap">
                    {item.descMobile}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
