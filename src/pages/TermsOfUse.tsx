import LegalLayout, { LegalLink, LegalList, LegalSection } from '../components/LegalLayout';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PRIVACY_POLICY_PATH,
  WHATSAPP_URL,
  YOUTUBE_URL,
} from '../links';

export default function TermsOfUse() {
  return (
    <LegalLayout title="Termos de Uso" updatedAt="Última atualização: 24 de setembro de 2026">
      <LegalSection title="Finalidade do site">
        <p>
          O site <strong>leandre.com.br</strong> apresenta a trajetória, as pautas e as realizações de Leandre Dal
          Ponte e tem caráter exclusivamente informativo. Ao navegar por ele, você concorda com estes termos.
        </p>
      </LegalSection>

      <LegalSection title="Canais oficiais">
        <p>Os canais oficiais divulgados por este site são:</p>
        <LegalList>
          <li>
            Site: <LegalLink href="/">leandre.com.br</LegalLink>
          </li>
          <li>
            Instagram: <LegalLink href={INSTAGRAM_URL}>@leandredalponte</LegalLink>
          </li>
          <li>
            Facebook: <LegalLink href={FACEBOOK_URL}>facebook.com/LeandreOficial</LegalLink>
          </li>
          <li>
            YouTube: <LegalLink href={YOUTUBE_URL}>canal Leandre Dal Ponte</LegalLink>
          </li>
          <li>
            WhatsApp: <LegalLink href={WHATSAPP_URL}>(41) 99903-1394</LegalLink>
          </li>
          <li>Aplicativo: “Deputada Leandre Dal Ponte”, na App Store e no Google Play</li>
        </LegalList>
        <p>
          Nem este site nem esses canais pedem <strong>senhas ou códigos de verificação</strong>, e este site não
          solicita dados bancários ou de cartão. Desconfie de páginas, perfis ou mensagens que usem o nome de Leandre
          Dal Ponte para pedir esse tipo de informação e, se encontrar algum, avise pelo e-mail{' '}
          <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>

      <LegalSection title="Conteúdo e propriedade intelectual">
        <p>
          Textos, fotografias, marcas e demais conteúdos exibidos no site são protegidos pela legislação de propriedade
          intelectual. Compartilhar links para as páginas é livre; a reprodução ou alteração do conteúdo depende de
          autorização.
        </p>
      </LegalSection>

      <LegalSection title="Links externos">
        <p>
          Os serviços de terceiros acessados a partir do site (redes sociais, WhatsApp e lojas de aplicativos) têm
          termos e políticas próprios, que passam a valer quando você os utiliza.
        </p>
      </LegalSection>

      <LegalSection title="Disponibilidade e alterações">
        <p>
          Buscamos manter o site disponível e as informações atualizadas, mas o conteúdo pode ser alterado ou removido
          a qualquer momento. Estes termos também podem ser atualizados; a data da última atualização aparece no topo
          da página.
        </p>
      </LegalSection>

      <LegalSection title="Privacidade e contato">
        <p>
          O tratamento de dados está descrito na{' '}
          <LegalLink href={PRIVACY_POLICY_PATH}>Política de Privacidade</LegalLink>. Dúvidas sobre estes termos podem
          ser enviadas para <LegalLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</LegalLink>.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
