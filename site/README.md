# Gym marketing website (template) — Phase 1

Static, ultra-premium marketing site (Next.js 14 App Router · TypeScript · Tailwind) exported with
`output: 'export'` for GitHub Pages. It is a **template**: every business-specific value lives in one
profile file, so the same code can be rebuilt as a pitch demo for any gym.

Live (Aayush): https://devcognix27007.github.io/aayush-fitness27/
Demo (Fitness World Gym): https://devcognix27007.github.io/fitness-world-gym/ — profile `content/gyms/fitness-world-gym.ts`

## Where content lives

| File | What |
| --- | --- |
| `content/gyms/<slug>.ts` | **All** business data for one gym: name, logo text, tagline, address, maps query, phone/WhatsApp, email, hours, socials, rating (optional), programmes (with `confirmed` flags), memberships, trainers, testimonials, gallery, blog posts, hero copy, accent colour, SEO keywords, `demo` flag |
| `content/types.ts` | The `GymProfile` type (documented field by field) |
| `content/gym-profile.d.ts` | Types the `@gym-profile` module. It is a webpack alias (next.config.mjs), **not** a tsconfig path — a tsconfig path overrides the alias and pins every build to one gym |
| `content/business.ts` | Loads the profile chosen by the `GYM` env var. Components/pages import only from here |
| `public/gyms/<slug>/` | That gym's images (only the selected gym's folder is shipped on deploy) |

No gym-specific text is hard-coded in `app/` or `components/`.

### Profile rules
- `demo: true` → slim banner "Demo website prepared for <Name> by DevCognix" + `robots: noindex, nofollow`. Set `demo: false` when the gym goes live.
- `rating` is optional — the rating block and counters disappear when it's missing. It's the only number animated on the site; only use verified figures.
- `copy.freeTrialConfirmed` — the visit CTA says "Book a Gym Visit" until this is `true`, then it uses `copy.ctaVisitFree`.
- Programmes with `confirmed: false` show an "Ask about availability" tag.
- `memberships[].price` — leave undefined to show "Enquire for current pricing".
- `trainers` / `testimonials` only render entries with `verified: true` / `consent: true`; otherwise an elegant "coming soon" state with a consent note is shown.
- `email` is optional — when omitted the site shows "Email: to be confirmed" and drops all mailto links.
- Blog posts with `draft: true` show a "Draft — pending owner review" label.

## Run locally

```bash
cd site
npm install
npm run dev                       # http://localhost:3100/aayush-fitness27/
npm run build                     # static export → site/out/
```

Env vars (all optional):

| Var | Default | Purpose |
| --- | --- | --- |
| `GYM` | `aayush` | Profile slug in `content/gyms/` |
| `BASE_PATH` | `/aayush-fitness27` | Pages project path (`/<repo-name>`); `""` for a custom domain |
| `SITE_ORIGIN` | profile `siteOrigin` | e.g. `https://<owner>.github.io` (canonical URLs, sitemap, OG) |
| `NEXT_PUBLIC_API_ENDPOINT` | profile `integrations.apiEndpoint` | Post forms to the platform CRM instead of WhatsApp |

## Create a new gym demo

```bash
cd site
scripts/new-gym.sh ironhouse        # = copy content/gyms/aayush.ts → content/gyms/ironhouse.ts (+ images folder)
# edit content/gyms/ironhouse.ts — replace EVERY value; replace images in public/gyms/ironhouse/
GYM=ironhouse BASE_PATH=/ironhouse npm run build
```

## Deploy to GitHub Pages

Each gym gets its own repo; the base path is `/<repo-name>`:

```bash
cd site
scripts/deploy-gh-pages.sh <owner>/<repo-name> <gym-slug>
# e.g. scripts/deploy-gh-pages.sh devcognix27007/aayush-fitness27 aayush
```

The script builds with `GYM`, `BASE_PATH=/<repo-name>` and `SITE_ORIGIN=https://<owner>.github.io`,
keeps only that gym's images, adds `.nojekyll`, and force-pushes a fresh commit to the target repo's
`gh-pages` branch. Then in the repo: Settings → Pages → Deploy from a branch → `gh-pages` / root.
Set `GITHUB_TOKEN` to push with a token instead of your git credentials.

## Forms

GitHub Pages has no server. By default every form (enquiry, membership, gym visit, personal training,
fitness assessment) composes a prefilled WhatsApp message to the profile's `whatsapp` number, with a
mailto fallback on the confirmation screen. No health data is collected.

When `NEXT_PUBLIC_API_ENDPOINT` (or `integrations.apiEndpoint`) is set, forms `POST` JSON to the
platform's `/api/enquiries` in its `publicEnquirySchema` shape:
`{ name, phone, email?, message, interestedIn, source: "WEBSITE", website: "" (honeypot), formStartedAt }`.
The platform must allow CORS from the Pages origin for this to work cross-origin.

## Images

Images in `public/gyms/aayush/` are **AI-generated representative images** (captioned "Representative image").
Replace them with authentic photos of the gym (keep file names, or update paths in the profile) and set
`representative: false` on gallery entries.
