# Post-ship verification (cadencehenderson.com)

Use when the cloud agent VM cannot TLS to `www.cadencehenderson.com` (OpenSSL EOF). Production checks should use **Googlebot** and the **Vercel project that owns the custom domain** (`prj_A3oH1VP1cPZmulQZe1rtACFY7H1D`).

## Sitemap URL set (all locs)

1. Fetch `https://www.cadencehenderson.com/sitemap.xml` (no redirect follow if testing apex-only rules).
2. For each `<loc>`, `GET` with `User-Agent: Googlebot`; expect **200** (retry up to 3×).
3. From a laptop or Vercel MCP `web_fetch_vercel_url`, batch until all locs are covered.

## Phones (baseline includes placeholders)

- Site line: **702-930-8672** (`CONTACT_INFO`, JSON-LD `+1-702-930-8672`, `tel:7029308672`).
- HOA: **702-605-3111** (do not use for client CTAs).
- Rental placeholders (leave until Jan replaces): `(702) 555-5001`, `555-5002`, `555-5003` on `/rentals/*`.
- Builder placeholders: `(702) 555-0101`–`0108` in `app/new-homes/[builder]/page.tsx`.

## Hyperlocal checker

Community label should be **Cadence** (not “Cadence Henderson”) in the checker config — not controlled in this repo.

## Weekly ship (2026-11-30)

Homepage CTA: **What's my Cadence home worth?** → `/sell-in-cadence#valuation-heading` (once, in `key-facts-section.tsx`).

**Production (Dec 2026):** `dabcfec` on `main` — PR #21 LCP/GSC hub nav integrated; deploy `dpl_6rZuwu8XPMUPaur7RheDdXCnLPRh` READY. Verify CTA + `nav` “Cadence neighborhoods” on www before closing the loop.

**PR #14:** unique CF section photos — merge separately after preview (conflicts with LCP/image stack).

**Open follow-ups (Janet):** 555 placeholder phones; hyperlocal checker label **Cadence** (off-repo); run `./scripts/verify-sitemap-locs.sh` from a machine with working TLS to origin.