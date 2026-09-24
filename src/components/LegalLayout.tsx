import type { ReactNode } from 'react';
import Logo from './Logo';
import { PRIVACY_POLICY_PATH, TERMS_OF_USE_PATH } from '../links';

interface LegalLayoutProps {
  title: string;
  /** Shown under the title, e.g. "Última atualização: 24 de setembro de 2026". */
  updatedAt?: string;
  children: ReactNode;
}

/**
 * Shell for the text pages (privacy policy, terms of use, 404): brand header,
 * a readable text column and a compact footer. Unlike the landing page it is
 * fluid, not tied to the Figma canvas widths, so long text stays legible on
 * any screen.
 */
export default function LegalLayout({ title, updatedAt, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFAFF]">
      <header className="bg-[#572E90]">
        <div className="max-w-[1132px] mx-auto px-[24px] py-[32px]">
          <Logo size={26} underlineWidth={141} underlineHeight={3} subSize={8} />
        </div>
      </header>

      <main className="flex-1">
        <article className="max-w-[760px] mx-auto px-[24px] pt-[48px] pb-[72px] lg:pt-[72px]">
          <h1 className="font-black text-[#7C3AED] text-[32px] leading-[38px] lg:text-[44px] lg:leading-[50px]">
            {title}
          </h1>
          {updatedAt && <p className="mt-[12px] text-[#6B5B85] text-[14px]">{updatedAt}</p>}
          <div className="mt-[8px]">{children}</div>
        </article>
      </main>

      <footer className="bg-[#56116F]">
        <div className="max-w-[1132px] mx-auto px-[24px] py-[32px] flex flex-col gap-[16px] lg:flex-row lg:items-center lg:justify-between text-white/60 text-[13px]">
          <p>© 2026 Leandre Dal Ponte. Todos os direitos reservados.</p>
          <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-[24px] gap-y-[8px]">
            <a href="/" className="hover:text-[#7CF0B2] transition-colors">Página inicial</a>
            <a href={PRIVACY_POLICY_PATH} className="hover:text-[#7CF0B2] transition-colors">Política de Privacidade</a>
            <a href={TERMS_OF_USE_PATH} className="hover:text-[#7CF0B2] transition-colors">Termos de Uso</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

/** Titled block of body text inside a LegalLayout page. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[40px]">
      <h2 className="font-bold text-[#2A1145] text-[20px] leading-[28px]">{title}</h2>
      <div className="mt-[12px] space-y-[16px] text-[#6B5B85] text-[16px] leading-[26px]">{children}</div>
    </section>
  );
}

/** Bulleted list styled for LegalSection bodies. */
export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-[24px] space-y-[8px] marker:text-[#7C3AED]">{children}</ul>;
}

/** Inline link; external URLs open in a new tab without leaking the opener. */
export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="font-medium text-[#7C3AED] underline underline-offset-2 hover:text-[#4C0E9E] break-words"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
