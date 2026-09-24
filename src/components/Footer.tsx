import Logo from './Logo';
import socialInstagram from '../assets/icons/social-instagram.svg';
import socialFacebook from '../assets/icons/social-facebook.svg';
import socialYoutube from '../assets/icons/social-youtube.svg';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PRIVACY_POLICY_PATH,
  TERMS_OF_USE_PATH,
  WHATSAPP_URL,
  YOUTUBE_URL,
} from '../links';

const NAV_LINKS = [
  { label: 'Biografia', href: '#biografia' },
  { label: 'Projetos e Conquistas', href: '#projetos', labelMobile: 'Projetos e conquistas' },
  { label: 'Grupo do WhatsApp', href: WHATSAPP_URL },
];
const CONTACT_ITEMS = ['(41) 99903-1394', CONTACT_EMAIL, 'www.leandre.com.br'];
const SOCIAL_ITEMS = ['@leandredalponte', 'Facebook oficial', 'YouTube oficial'];

function SocialCircles({ iconSize = 17 }: { iconSize?: number }) {
  const items = [
    { icon: socialInstagram, href: INSTAGRAM_URL, label: 'Instagram', w: iconSize, h: iconSize },
    { icon: socialFacebook, href: FACEBOOK_URL, label: 'Facebook', w: iconSize * 0.53, h: iconSize * 0.88 },
    { icon: socialYoutube, href: YOUTUBE_URL, label: 'YouTube', w: iconSize, h: iconSize * 0.72 },
  ];
  return (
    <div className="flex gap-[10px]">
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="w-[42px] h-[42px] rounded-full border-[1.5px] border-white flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <img src={s.icon} alt="" aria-hidden style={{ width: s.w, height: s.h }} />
        </a>
      ))}
    </div>
  );
}

function ColumnHeader({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-bold text-[#7CF0B2] text-[13px] leading-[0.7] tracking-[0.05em]">
      {children}
    </span>
  );
}

/**
 * Footer — deep purple background with magenta glow at the top, brand logo,
 * tagline, social circles, three link columns and the legal bottom row.
 */
export default function Footer() {
  return (
    <footer className="relative bg-[#56116F] overflow-hidden">
      {/* magenta glow along the top edge */}
      <div
        className="absolute top-0 inset-x-0 h-[60px] pointer-events-none"
        style={{
          background:
            'radial-gradient(2147px 67px at 50% 0%, rgba(217,70,239,0.35) 0%, rgba(217,70,239,0) 70%)',
        }}
      />

      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:block relative max-w-[1132px] mx-auto h-[445px]">
        <div className="absolute left-[18px] top-[82px]">
          <Logo size={32} underlineWidth={173} underlineHeight={3} subSize={10} />
        </div>
        <p className="absolute left-0 top-[156px] font-semibold text-[#50FFA8] text-[15px] leading-[21px]">
          Construindo, com técnica e sensibilidade,
          <br />
          um Brasil que cuida, valoriza e garante
          <br />
          direitos em todas as idades.
        </p>
        <div className="absolute left-0 top-[242px]">
          <SocialCircles />
        </div>

        {/* columns */}
        <div className="absolute left-[422px] top-[65px]">
          <ColumnHeader>NAVEGAÇÃO</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="leading-[0.7]">
                <a
                  href={l.href}
                  className="font-medium text-white/75 text-[15px] leading-[0.7] hover:text-[#7CF0B2] transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute left-[670px] top-[65px]">
          <ColumnHeader>CONTATO</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {CONTACT_ITEMS.map((item) => (
              <li key={item} className="font-medium text-white/75 text-[15px] leading-[0.7]">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute left-[914px] top-[65px]">
          <ColumnHeader>REDES SOCIAIS</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {SOCIAL_ITEMS.map((item) => (
              <li key={item} className="font-medium text-white/75 text-[15px] leading-[0.7]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute top-[328px] inset-x-0 h-px bg-white/10" />
        <p className="absolute left-0 top-[356px] text-white/50 text-[13px] leading-[0.7]">
          © 2026 Leandre Dal Ponte. Todos os direitos reservados.
        </p>
        <div className="absolute right-0 top-[356px] flex gap-[22px] text-white/50 text-[13px] leading-[0.7]">
          <a href={PRIVACY_POLICY_PATH} className="hover:text-[#7CF0B2] transition-colors">Política de Privacidade</a>
          <a href={TERMS_OF_USE_PATH} className="hover:text-[#7CF0B2] transition-colors">Termos de Uso</a>
        </div>
      </div>

      {/* ================= MOBILE ================= */}
      <div className="lg:hidden relative px-[24px] pt-[64px] pb-[31px]">
        <Logo size={29} underlineWidth={159} underlineHeight={3} subSize={9} />
        <p className="mt-[17px] font-semibold text-[#7CF0B2] text-[15px] leading-[22px]">
          Construindo, com técnica e sensibilidade, um Brasil
          <br />
          que cuida, valoriza e garante direitos em todas as idades.
        </p>
        <div className="mt-[19.5px]">
          <SocialCircles />
        </div>

        <div className="mt-[37px]">
          <ColumnHeader>NAVEGAÇÃO</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="leading-[0.7]">
                <a href={l.href} className="font-medium text-white/75 text-[15px] leading-[0.7]">
                  {l.labelMobile ?? l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-[45px]">
          <ColumnHeader>CONTATO</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {CONTACT_ITEMS.map((item) => (
              <li key={item} className="font-medium text-white/75 text-[15px] leading-[0.7]">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-[46px]">
          <ColumnHeader>REDES SOCIAIS</ColumnHeader>
          <ul className="mt-[24px] space-y-[21.5px]">
            {SOCIAL_ITEMS.map((item) => (
              <li key={item} className="font-medium text-white/75 text-[15px] leading-[0.7]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[49px] h-px bg-white/10" />
        <p className="mt-[28px] text-white/50 text-[13px] leading-[0.7]">
          © 2026 Leandre Dal Ponte. Todos os direitos reservados.
        </p>
        <div className="mt-[19px] flex gap-[20px] text-white/50 text-[13px] leading-[0.7]">
          <a href={PRIVACY_POLICY_PATH}>Política de Privacidade</a>
          <a href={TERMS_OF_USE_PATH}>Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
}
