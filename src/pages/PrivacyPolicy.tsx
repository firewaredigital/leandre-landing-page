import LegalLayout, { LegalLink, LegalList, LegalSection } from '../components/LegalLayout';
import { CONTACT_EMAIL, TERMS_OF_USE_PATH } from '../links';

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Política de Privacidade" updatedAt="Última atualização: 24 de setembro de 2026">
      <LegalSection title="Resumo">
        <p>
          O site <strong>leandre.com.br</strong> é informativo e foi construído para tratar o mínimo possível de
          informações de quem o visita. Ele não tem formulários, cadastro ou área de login, não usa cookies e não
          utiliza ferramentas de rastreamento ou publicidade.
        </p>
      </LegalSection>

      <LegalSection title="Dados que este site coleta">
        <LegalList>
          <li>Nenhum dado pessoal é solicitado: não há formulários, cadastro, login nem pagamentos.</li>
          <li>
            Não usamos cookies, pixels de publicidade, ferramentas de análise de audiência nem qualquer outro
            mecanismo de rastreamento, e nada é gravado no armazenamento do seu navegador.
          </li>
          <li>
            Fontes, imagens e demais arquivos são servidos pelo próprio domínio, sem carregar conteúdo de terceiros
            durante a navegação.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Registros técnicos de acesso">
        <p>
          Como em qualquer site, a infraestrutura de hospedagem (Vercel Inc.) processa automaticamente dados técnicos
          necessários para entregar as páginas e protegê-las contra abusos — por exemplo, endereço IP, data e hora do
          acesso, página solicitada e tipo de navegador. Esse tratamento é feito pelo provedor, conforme a política de
          privacidade dele, com a finalidade de operar e proteger o site.
        </p>
      </LegalSection>

      <LegalSection title="Links para outros sites e aplicativos">
        <p>
          O site contém links para serviços de terceiros, como WhatsApp, Instagram, Facebook, YouTube, App Store e
          Google Play. Ao seguir esses links você deixa este site e passa a estar sujeito às políticas de privacidade
          de cada serviço.
        </p>
      </LegalSection>

      <LegalSection title="Seus direitos">
        <p>
          A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante a você, entre outros, os direitos de
          confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados
          (art. 18). Como este site não coleta dados pessoais diretamente, em geral não haverá dados a informar — mas
          você pode fazer qualquer solicitação pelo e-mail{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection title="Segurança">
        <p>
          O site é servido exclusivamente por conexão criptografada (HTTPS) e usa cabeçalhos de segurança que impedem
          a execução de conteúdo não autorizado e a exibição do site dentro de páginas de terceiros. Este site nunca
          pede senhas, dados bancários, códigos de verificação ou pagamentos.
        </p>
        <p>
          Encontrou uma falha de segurança? Escreva para{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink> — as instruções para pesquisadores
          estão em <LegalLink href="/.well-known/security.txt">/.well-known/security.txt</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection title="Alterações desta política">
        <p>
          Esta política pode ser atualizada para refletir mudanças no site; a data da última atualização aparece no
          topo da página. Veja também os <LegalLink href={TERMS_OF_USE_PATH}>Termos de Uso</LegalLink>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
