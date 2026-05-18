# Crisp Sync — build notes

Multi-tenant legal audio/video transcription + sync SaaS landing page.

## Design DNA

Anchored against `mercury.com`, with secondary reads of `stripe.com` and `linear.app`. Premium B2B for the legal industry, restrained palette, generous spacing, sophisticated typography mixing Source Serif Pro (display) and Inter (UI/body). Conservative buyers (Court Reporting Firm owners + Law Firms), so the visual language is trust-forward, never flashy.

## Color tokens (OKLCH)

| Token | Value | Use |
|---|---|---|
| `--bg` | `oklch(98% 0.005 80)` | warm off-white page background |
| `--bg-cream` | `oklch(97% 0.008 80)` | section accent backgrounds |
| `--ink` | `oklch(15% 0.01 50)` | primary body ink |
| `--muted` | `oklch(45% 0.01 50)` | secondary body |
| `--border` | `oklch(92% 0.005 80)` | hairlines |
| `--navy` | `oklch(35% 0.08 240)` | primary accent (trust/legal) |
| `--amber` | `oklch(72% 0.13 80)` | playhead / highlight (used sparingly) |

No purple gradients. No fake testimonials. No fake "Trusted by" rows.

## Typography

- Display headlines: **Source Serif Pro 600** (Mercury-style "italic for emphasis" pattern, e.g. *for Court Reporting Firms*)
- UI + body: **Inter** 400/500/600
- Mono (file formats, IDs): **JetBrains Mono** — used for `XMEF`, `LEF`, `PTX`, `MDB`, etc.

## Sections

1. Sticky nav with backdrop blur
2. Hero (serif headline w/ italic, two CTAs, footnote)
3. **Compatibility strip** (`NCRA PDF · ASCII · XMEF · LEF · PTX · MDB · FLAC · MP4`) — replaces a fake "Trusted by" row with a real "supported formats" pill rail
4. Hero product mockup (Mercury-style faux dashboard) — chrome bar with realistic tenant URL, sidebar nav, job detail view, output file list, right-rail audit log
5. Modules intro
6. **Module 1 — PDF Transcription** — checkbox format selector (PDF Full, PDF Condensed, XMEF, LEF, PTX) with `Catalog: Henderson & Wells` context
7. **Module 2 — Video/Audio Transcription** — Chrome plugin flow card (4-step: Detect → Extract client-side → Upload audio only → Transcribe)
8. **Module 3 — AI Sync** — timeline UI with waveform, playhead, Q/A transcript lines (one active), MDB→outputs pill row
9. **Module 4 — Manual Sync** — vendor queue with SLA pills, 5-step workflow ladder
10. Multi-tenant diagram — 3-tier (Platform host → Court Reporting Firms → Law Firms) with fanout SVG connectors
11. Capabilities grid — 3 columns (CRF features / Operational + Customization / Financial reports + Granular permissions callout)
12. Trust + compliance — bullet list + realistic immutable audit log card
13. Pricing — 3 tiers (Starter / Growth / Enterprise), Growth featured with navy ring
14. FAQ — 8 `<details>` with custom circle+plus icons that flip to navy filled on open
15. Demo CTA — copy + intent capture form (name / firm / email / monthly volume)
16. Footer

## Iteration log

### v1
Initial structure + full CSS. Hero, mockup, four modules, tenancy diagram, capabilities, trust, pricing, FAQ, demo, footer all rendered. Found:
- Headline wrap put "for" in italic mid-line (`built for Court Reporting Firms`) — kept, reads well
- Audit log timeline in Trust section had mis-aligned dots vs. timestamp column
- FAQ icons were basic plus-symbol — felt unrefined for legal industry
- No "logos strip" — couldn't fake testimonials, so needed an alternative trust strip

### v2
- Added **compatibility strip** below hero — pill row of supported file formats (`NCRA PDF`, `ASCII`, `XMEF`, `LEF`, `PTX`, `MDB`, `FLAC`, `MP4`). Replaces "Trusted by 1,000+ firms" with real product-truth.
- Redesigned FAQ icons: small circle borders with a `+` that flips to navy filled on `[open]`.
- First attempt at fixing audit log dot alignment introduced grid-column mismatch.

### v3
- Fixed audit log alignment by reverting to `70px 1fr` grid with absolute-positioned `::after` dots aligned to the 1px vertical guide line at `left: 102px`. Box shadow on dots gives them a clean "punched out of the line" look.
- Bumped dot border for visual weight; first dot filled, rest outlined.

### v4 (final)
- Verified mobile and desktop full-page renders
- Mockup audit log + Trust audit log both align cleanly
- Tenancy diagram fanout SVG renders correctly on white card

## Anti-patterns avoided

- No purple gradients
- No emoji body icons
- No "Trusted by" with fake firm logos
- No centered hero + two giant CTAs cliché
- No childish playful aesthetic
- No heavy dark mode
- Legal terminology used correctly: NCRA, XMEF, LEF, PTX, ASCII, MDB, deposition, court reporter, Law Firm, Court Reporting Firm

## Stack

- Vanilla HTML + vanilla CSS + ~10 lines of vanilla JS (nav shadow on scroll, form fake submit)
- No React, no Tailwind, no build step
- Fonts via Google Fonts CDN
- Inline SVG icons (wordmark, file actions, nav glyphs, tenancy fanout)
- Inline SVG favicon (waveform + document mark)
- Vercel static deployment via `vercel.json`

## Files

- `index.html` — production landing page
- `style.css` — vanilla CSS, all tokens + responsive
- `package.json` — minimal manifest + playwright as devDependency for screenshots
- `vercel.json` — clean static config with security headers
- `.gitignore`
- `README.md`
- `BUILD-NOTES.md` (this file)
- `shots.js` — Playwright sectional screenshot harness
- `screenshot-v*-*.png` — design QA captures across iterations
