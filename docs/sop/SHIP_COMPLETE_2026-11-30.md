# Ship complete — cadencehenderson.com (2026-11-30)

Archive record for the weekly hyperlocal ship + engagement integration. Production is **live**; this chat’s work is **complete** per `ship_common.md` and task REVIEW-REQUIRED section.

## Production (canonical)

| Field | Value |
|--------|--------|
| Vercel project | `prj_A3oH1VP1cPZmulQZe1rtACFY7H1D` |
| Production deploy | `dpl_6rZuwu8XPMUPaur7RheDdXCnLPRh` — **READY** |
| Git ref | `main` @ `dabcfecdefa0b60291a8f3568a38642c82770fe3` |
| Canonical host | https://www.cadencehenderson.com (200) |
| Apex | 308 → www (expected) |

Later doc-only commit `8334dd7` on `main`; production **application** bytes match `dabcfec` integration.

## Commits shipped (engagement + ship)

| SHA | Summary |
|-----|---------|
| `40c06f7` | Homepage valuation CTA → `/sell-in-cadence#valuation-heading` |
| `330d504` | Doc phones, `.gitignore` build junk, sitemap verify script |
| `dabcfec` | PR #21: mobile LCP preload, deferred analytics, GSC hub nav (CTA kept) |
| `8334dd7` | Post-ship SOP updates (this archive) |

## Engagement stack (live served HTML)

- **Conversion:** “What's my Cadence home worth?” (once) in key facts.
- **Discovery:** Hub nav (neighborhoods, find home, new homes, rentals, schools, sell-to-buy).
- **Performance:** Mobile hero preload / srcset; analytics deferred (PR #21).
- **NAP unchanged:** 702-930-8672 site line; HOA 702-605-3111 in schema where present.

## Verification (2026-12-01, Vercel-authenticated fetch)

- www homepage: 200; CTA ✓; hub nav ✓; one H1 ✓; JSON-LD parses ✓.
- `/sell-in-cadence`: `id="valuation-heading"` ✓.
- `/llms.txt`: 200, `text/plain`, correct first line ✓.
- Phone set (homepage): unchanged vs pre-ship baseline.
- Sitemap.xml: 200, 126 locs (full per-URL crawl: run `scripts/verify-sitemap-locs.sh` locally; agent VM cannot TLS to origin).

## Explicitly not merged (best option for stable live site)

- **PR #14** (unique CF section photos): conflicts with LCP/image stack; merge in a **preview-first** session only.

## Janet follow-ups (report only)

- Placeholder 555 phones on rentals/builder pages (baseline).
- Hyperlocal checker community label **Cadence** (off-repo).
- Close duplicate PR #17 (done).
- Optional: merge PR #14 after preview.

## Rollback

`dpl_62unAU6xYVBoGAh1Zg5pjTFxP5vB` @ `79ea9df` (pre-CTA).