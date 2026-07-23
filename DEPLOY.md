# Deploy da landing page na Hostinger (FTP)

## Arquivo pronto: `leandre-landing-page.zip`

O arquivo de deploy está na raiz do projeto: **`leandre-landing-page.zip`** (18,6 MB). Se te pediram "o arquivo" para subir, é esse que você envia.

## O que ele contém (e por quê)

O que vai para o servidor **não é o projeto React** (nada de `src/`, `node_modules/` etc.) — é só o **build de produção**: o `index.html`, o JS/CSS compilados e as imagens. Antes de zipar, foi feito um ajuste importante: o Vite foi configurado com `base: './'` (caminhos relativos), o que garante que o site funciona tanto na raiz do domínio quanto dentro de qualquer subpasta do servidor — isso evita o problema mais comum de deploy na Hostinger (página branca porque os assets não carregam). O build foi refeito e testado: renderizando perfeitamente.

## Como subir na Hostinger — 2 caminhos

### Opção 1 — Gerenciador de Arquivos do hPanel (mais fácil, recomendado)

1. Entre no hPanel da Hostinger → **Arquivos → Gerenciador de Arquivos**.
2. Abra a pasta **`public_html`** (se o site for num subdomínio, abra a pasta correspondente a ele).
3. Faça **upload do `leandre-landing-page.zip`**.
4. Clique com o botão direito no zip → **Extrair** (extraia ali mesmo, em `public_html`).
5. Apague o `.zip` depois de extrair. Pronto — o site já estará no ar no domínio.

### Opção 2 — FTP com FileZilla

1. No hPanel → **Arquivos → Contas FTP** você encontra: **host** (algo como `ftp.seudominio.com.br` ou um IP), **usuário**, **senha** (pode redefinir ali) e **porta 21**.
2. Conecte no FileZilla com esses dados.
3. No painel direito, entre em **`public_html`**.
4. No painel esquerdo, abra a pasta `dist/` do projeto e arraste **o conteúdo dela** (o `index.html`, `favicon.svg`, `icons.svg` e a pasta `assets/`) para dentro de `public_html`.

> **O ponto crítico nos dois casos:** o `index.html` precisa ficar **diretamente em `public_html/index.html`** — não em `public_html/dist/index.html`. O zip gerado já extrai do jeito certo (os arquivos estão na raiz do zip, sem pasta aninhada).

Se preferir, o upload também pode ser feito por linha de comando — bastaria fornecer host, usuário e senha do FTP. Nesse caso, por segurança, recomenda-se redefinir a senha no hPanel depois do envio.

## Uma observação sobre o peso

O site está com ~18,6 MB, quase tudo por causa de 3 imagens extraídas do design em resolução original (o banner desktop tem 7,8 MB em PNG e a foto do hero 5,6 MB). Funciona normalmente, mas em conexão de celular o carregamento vai ser lento. Um próximo passo possível é converter essas fotos para WebP/JPEG otimizado — dá para cair para ~2 MB sem diferença visual perceptível. Basta pedir que a conversão é feita e um novo zip é gerado.

## Regenerar o zip após mudanças no código

```bash
npm run build
cd dist && zip -r ../leandre-landing-page.zip . && cd ..
```
