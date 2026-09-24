# Deployment, domain and security

## Production architecture

| Piece | Where |
| --- | --- |
| Hosting | Vercel project `leandre-landing-page` (Git integration: every push to `main` deploys to production; other branches get preview deployments) |
| Official address | **https://leandre.com.br** — custom domain attached to the Vercel project. `*.vercel.app` is only the platform URL and must never be the address people are sent to |
| DNS | Hostinger (`ns1/ns2.dns-parking.com`). E-mail is hosted by Skymail and must keep working |
| Security headers, redirects, clean URLs | [`vercel.json`](vercel.json) |
| Build | `npm run build` → `dist/` (multi-page: `/`, `/politica-de-privacidade`, `/termos-de-uso`, `404.html`) |

Local tooling requires **Node.js ≥ 22.12** (Vite 8 and oxlint refuse older versions and npm then silently skips their native bindings):

```bash
npm ci          # install exactly what package-lock.json pins
npm run dev     # local dev server
npm run lint    # oxlint
npm run build   # type-check + production build
```

> The old manual FTP upload (zip extracted into Hostinger's `public_html`) is **retired**. A copy uploaded that way is served without any of the headers below and goes stale on the next change. Deploy only through Git → Vercel.

## Security baseline (`vercel.json`)

| Header | Value | Why |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'`, no inline scripts/styles, `img-src 'self' data:`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-ancestors 'none'`, `upgrade-insecure-requests` | Only code shipped with the site can run; nothing can be injected or framed |
| `Strict-Transport-Security` | `max-age=63072000` | HTTPS only, for two years. **No `includeSubDomains`/`preload`**: some `leandre.com.br` subdomains (e-mail services) are run by third parties without certificates for those names, and HSTS on them would lock users out |
| `X-Frame-Options` | `DENY` | Clickjacking protection for older browsers |
| `X-Content-Type-Options` | `nosniff` | No MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Does not leak full URLs to other sites |
| `Permissions-Policy` | camera, microphone, geolocation, payment, USB, sensors, autoplay, fullscreen, Topics API and other powerful features disabled | The site never needs them |
| `Cross-Origin-Opener-Policy` / `-Embedder-Policy` / `-Resource-Policy` | `same-origin` / `require-corp` / `same-origin` | Cross-origin isolation; other sites cannot embed our files |
| `Origin-Agent-Cluster`, `X-Permitted-Cross-Domain-Policies`, `X-DNS-Prefetch-Control`, `X-XSS-Protection` | `?1`, `none`, `off`, `0` | Hardening / disables the legacy XSS auditor |
| `Access-Control-Allow-Origin` | `https://leandre.com.br` | Replaces Vercel's default `*` |

Rules that keep the policy strict:

- **No third-party requests.** Fonts are self-hosted (`src/fonts.ts`); every external destination is a plain link listed in `src/links.ts`. Adding analytics, embeds or a CDN requires updating the CSP (and COEP/CORP) first.
- **No inline `<script>`/`<style>`** in the HTML files. React `style={{…}}` props are fine (they go through the CSSOM). `<script type="application/ld+json">` is a data block and is not affected by the CSP.
- Preview deployments block the Vercel Toolbar (`vercel.live`) because of the CSP — expected.

Other public files: `/.well-known/security.txt` (RFC 9116 contact; renew `Expires` before 2027-09-23), `/robots.txt`, `/sitemap.xml`, `/og-image.jpg` (link previews). URLs of the previous PHP site (`/index.php`, `/noticias`, `/contato`, …) redirect permanently to the new pages.

## Domain cutover (one-time)

Goal: `leandre.com.br` is served **directly** by Vercel. No redirect to `*.vercel.app`, and nothing left running on the old hosting.

> **Hostinger remains the DNS host.** Its nameservers (`ns1/ns2.dns-parking.com`) also serve the e-mail records (Skymail). Retiring the website must never delete the DNS zone or cancel the plan/domain service that keeps it. Moving DNS to another provider means copying every record first.

0. **Prepare (at least one hour before):**
   - Export or screenshot the **complete** DNS zone. That copy is the rollback.
   - Lower the TTL of the `A @` record (3600 s today) and of the `CNAME www` to 300 s, then wait one hour, so a rollback propagates in minutes.
   - If the Hostinger CDN is enabled for the domain (hPanel → *Websites → CDN*), disable it: it manages the `@` A/AAAA and `www` records (60 s TTL, rotating addresses) and can recreate them.
1. **Vercel** → project → *Settings → Domains*: add `leandre.com.br` and `www.leandre.com.br`, and set `www` to redirect (308) to `leandre.com.br`. Write down the exact A value and CNAME target the domain cards show (the A value is usually `76.76.21.21`; the CNAME looks like `xxxxxxxx.vercel-dns-0xx.com`).
2. **Hostinger hPanel** → *Domains → leandre.com.br → DNS / Nameservers*:
   - Delete the `A @` record (Hostinger IP), **both `AAAA @` records** (they would keep IPv6 visitors on the old server) and the `CNAME www` pointing to `…cdn.hstgr.net`.
   - Delete the `deputada` A/AAAA records as well (the stale copy on Hostinger's CDN). If that name must keep working, add it to the Vercel project as a redirect to `leandre.com.br` and point it to Vercel instead; never leave it pointing at the retired hosting.
   - Add `A @` → the value from Vercel, and `CNAME www` → the target from Vercel.
   - Add `CAA @ 0 issue "letsencrypt.org"` and `CAA @ 0 issue "pki.goog"`.
   - Add `TXT _dmarc` → `v=DMARC1; p=none; rua=mailto:<mailbox that will read reports>`. Once the reports show only legitimate senders, tighten it to `p=quarantine` and then `p=reject`.
   - **Do not touch** the MX, SPF (`v=spf1 include:spf.skymail.net.br -all`), the verification TXT records (`google-site-verification=…` and the 64-character hex token), or the `mail`, `webmail`, `smtp`, `imap`, `pop`, `pop3`, `autodiscover` and `autoconfig` records (Skymail e-mail).
3. Wait for Vercel to show **Valid Configuration** and issue the certificate for both names.
4. **Retire the old hosting**:
   - Download a backup of `public_html` (and of any database) and keep it offline with restricted access: the old site had contact and poll forms, so it may hold personal data (LGPD).
   - The backup contains `/livros/Livro-Brasil-Verde.pdf`, linked from many old pages. To keep that URL alive, add the file to `public/livros/` (and check it opens under the site headers) before deleting the old hosting; otherwise the URL returns 404.
   - Delete the old PHP site, the `deputada.leandre.com.br` copy and every redirect rule in hPanel. Remove the `ftp` record if FTP is no longer used.
   - Change the hPanel/FTP passwords and enable two-factor authentication on Hostinger and Registro.br.
   - Re-check `dig MX` / `dig TXT` for the domain and send a test e-mail in both directions.
5. **Only after step 3 works**, add this rule at the top of `redirects` in `vercel.json` so the platform URL also sends visitors to the official address (adding it earlier creates a redirect loop with the old Hostinger redirect):

   ```json
   {
     "source": "/:path*",
     "has": [{ "type": "host", "value": "leandre-landing-page.vercel.app" }],
     "destination": "https://leandre.com.br/:path*",
     "permanent": true
   }
   ```

6. Optional: host the app download page at `app.leandre.com.br` (add the domain to that Vercel project plus a `CNAME app` record), then update `APP_DOWNLOAD_URL` in `src/links.ts`.
7. Optional: DNSSEC. Hostinger's DNS or Registro.br's own DNS can sign the zone; Vercel DNS cannot.

### Verify the cutover

```bash
dig +short A leandre.com.br          # Vercel IP only
dig +short AAAA leandre.com.br       # empty
dig +short CNAME www.leandre.com.br  # Vercel target
dig +short TXT _dmarc.leandre.com.br # DMARC record
dig +short CAA leandre.com.br        # letsencrypt.org + pki.goog
dig +short MX leandre.com.br         # unchanged (Skymail)
dig +short A deputada.leandre.com.br # empty, or Vercel if kept as a redirect
curl -sI https://leandre.com.br/            # 200, server: Vercel, all headers above
curl -sI https://www.leandre.com.br/        # 308 → https://leandre.com.br/
curl -sI https://leandre.com.br/index.php   # 308 → /
```

**Rollback (only meaningful before step 4):** restore the exported `A @`, `AAAA @` and `CNAME www` records at Hostinger. With the 300 s TTL from step 0 it takes effect within minutes.

## Reputation check (after every incident or domain move)

Check the domain on [VirusTotal](https://www.virustotal.com/gui/domain/leandre.com.br) and click **Reanalyze**. If any engine still lists it as phishing or malicious after the cutover, ask that vendor to review it, as the site owner, pointing out that the site is served directly on the domain over HTTPS, has no forms and collects no data:

| Vendor | Review request |
| --- | --- |
| Bitdefender (also used by G DATA and others) | https://www.bitdefender.com/consumer/support/answer/29358/ |
| ESET | https://phishing.eset.com/en-us/remove |
| G DATA | https://submit.gdatasoftware.com/url |
| Gridinsoft | https://portal.gridinsoft.com/false-positive |
| alphaMountain.ai | https://www.alphamountain.ai/false-positive/ |
| SafeToOpen | https://safetoopen.com/en/unblock/ |

External scanners worth re-running after changes: [SiteSecurityScore](https://www.sitesecurityscore.com/sitescan/leandre.com.br), [UpGuard](https://www.upguard.com/instant-security-score/report?c=leandre.com.br), [SSLTrust](https://www.ssltrust.com.au/ssl-tools/website-security-check?domain=leandre.com.br&ssl=true).
