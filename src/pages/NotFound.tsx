import LegalLayout from '../components/LegalLayout';

export default function NotFound() {
  return (
    <LegalLayout title="Página não encontrada">
      <p className="mt-[24px] text-[#6B5B85] text-[18px] leading-[28px]">
        O endereço que você acessou não existe ou foi removido. As páginas do site antigo foram substituídas por este
        novo site.
      </p>
      <a
        href="/"
        className="mt-[32px] inline-flex items-center justify-center h-[53px] px-[32px] rounded-full font-bold text-white text-[18px]"
        style={{
          background: 'linear-gradient(164deg, #7C3AED 0%, #D946EF 100%)',
          boxShadow: '0 2px 28px rgba(124,58,237,0.55)',
        }}
      >
        Ir para a página inicial
      </a>
    </LegalLayout>
  );
}
