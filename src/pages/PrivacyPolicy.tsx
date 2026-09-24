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

      <LegalSection title="Responsável">
        <p>
          O responsável pelo site e pelas decisões sobre o tratamento de dados descrito nesta política (controlador,
          nos termos da LGPD) é Leandre Dal Ponte. Contato:{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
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
          Como em qualquer site, para entregar as páginas e protegê-las contra abusos, a infraestrutura de hospedagem
          processa automaticamente dados técnicos de acesso — por exemplo, endereço IP, data e hora do acesso, página
          solicitada e tipo de navegador. A hospedagem é prestada pela Vercel Inc., que atua como operadora desses
          dados em nome do responsável pelo site, em servidores que podem estar localizados fora do Brasil (inclusive
          nos Estados Unidos). Esses dados são usados apenas para operar e proteger o site.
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
          a execução de conteúdo não autorizado e a exibição do site dentro de páginas de terceiros. Este site não
          pede senhas, códigos de verificação nem dados bancários ou de cartão.
        </p>
        <p>
          Encontrou uma falha de segurança? Escreva para{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink> — esse contato também está publicado
          em <LegalLink href="/.well-known/security.txt">/.well-known/security.txt</LegalLink>, no formato padrão
          usado por pesquisadores de segurança.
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
