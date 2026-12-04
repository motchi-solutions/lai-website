# Audit findings

Lasting findings and open items. Remove an item once it ships.

## Open (next release)

- **Privacy policy:** the site has a contact form (Google Sheets), analytics and Cloudflare Turnstile but no privacy policy page. Add `/privacy-policy` covering Vercel (hosting, CDN, Web Analytics: cookie-free, path plus `utm_*` only), Cloudflare Turnstile, Google Sheets (where enquiries are stored and who can access them) and Upstash Redis via Vercel (hashed rate-limit keys only). Link it from the footer and from the contact form's Turnstile notice, and add it to `src/app/sitemap.ts`.
- **Standardize Upstash access:** `src/lib/rate-limit.ts` uses the `@upstash/redis` and `@upstash/ratelimit` SDKs. motchi-website, kamanda-website and vietbites call the Upstash REST API with plain `fetch` and the Vercel `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables (see motchi-website `src/lib/security/rate-limit.ts`). Move lai to the same approach, keeping the `lai:` key prefix and hashed keys, then remove both Upstash packages and refresh `docs/DEPENDENCIES.md`. Also confirm in Vercel that lai is connected to the shared `motchi-contact-limits` store.
