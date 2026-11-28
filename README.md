# abhishek.design

Portfolio of Abhishek P K, AI-native product designer.

**Live:** https://abhishekpk.vercel.app · **Repo:** https://github.com/abhishekpk123/abhishek-portfolio

Built with [Astro](https://astro.build) (static output, TypeScript strict), plain CSS with design tokens, [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering) for motion, deployed on [Vercel](https://vercel.com).

---

## Run it locally

Needs Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, drafts visible, hot reload
npm run build     # production build into dist/
npm run preview   # serve dist/ at http://localhost:4321
npm run check     # type-check .astro and .ts files
npm run og        # regenerate public/og.png (the social share image)
```

## Where everything lives

```
src/
  data/            all page copy (edit these, not the components)
  content/work/    case studies, one Markdown file per project
  components/      one component per section (Hero, Work, Path, ...)
  pages/           index (home), work/ (all projects), work/[slug] (case study), 404
  layouts/Base.astro   head, SEO, JSON-LD, fonts, page transitions, analytics
  styles/          tokens.css (colors, type, spacing), global.css, motion.css
  scripts/         motion and interaction (see "Motion" below)
public/            favicon, og.png, robots.txt
scripts/og.mjs     the OG image generator
design/            the original design exports, for reference only (not built)
```

### Copy

| What | File |
| --- | --- |
| Name, email, links, nav, hero, stats, outcomes, section titles | `src/data/site.ts` |
| Projects (cards on the home page and on /work/) | `src/data/projects.ts` |
| Method steps | `src/data/steps.ts` |
| Path timeline | `src/data/experience.ts` |
| Skills and tools | `src/data/stack.ts` |
| Certifications and education | `src/data/certs.ts` |
| Case studies | `src/content/work/*.md` |
| Page title and description (SEO) | `src/data/site.ts` (`title`, `description`) |

Text in `[square brackets]` is a placeholder. It renders in muted italic on purpose so it is easy to spot.

House rule for copy: no em dashes. Use commas, colons, full stops or " - ".

## Projects

`src/data/projects.ts` holds every project, in display order.

- The home page shows the first three projects with `featured: true`.
- `/work/` lists all of them, in the same order.
- A card links to its case study when one is published (see below), otherwise to `href` if set (for example a Framer portfolio page). With neither, the card is shown without a link.
- `art` picks the CSS thumbnail: `invoice`, `sessions`, `dashboard`, `browser`, `procure`, `launcher`, `phone` or `finance`.

### Add a real project image

1. Put the image in `src/assets/work/` (create the folder), for example `src/assets/work/gst-billing.png`. Use at least 1200 px wide, 4:3.
2. In `src/data/projects.ts`, import it and set `image` and `imageAlt`:

   ```ts
   import gstBilling from '../assets/work/gst-billing.png';
   // ...
   { slug: 'gst-billing-application', image: gstBilling, imageAlt: 'The billing screen with a GST invoice', ... }
   ```

The image replaces the CSS art and is served as AVIF and WebP in several sizes automatically. For the case-study hero, set `cover` and `coverAlt` in the case study's front matter the same way (path relative to the Markdown file, for example `cover: ../../assets/work/gst-billing.png`).

## Case studies

Each file in `src/content/work/` is one case study. The front matter holds the facts (title, client, type, year, summary, role, stack, chips, order) and the body holds the story under `##` headings, which also build the page's table of contents.

1. **Write it.** Replace the `[TODO]` lines. Run `npm run dev` and open `http://localhost:4321/work/<slug>/` to preview: drafts show in dev with a "Draft preview" label.
2. **Publish it.** Change `draft: true` to `draft: false`, commit and push.
3. That is all. The page is built at `/work/<slug>/`, added to the sitemap, and the project's card (home and /work/) now links to it with the shared-element transition: the thumbnail and title morph into the case-study hero.

While `draft: true`, the page is not built at all and is not in the sitemap. `order` sets the "Next project" sequence between published case studies.

## Motion

Everything is in `src/scripts/`, started by one lifecycle in `motion.ts` (`initMotion()` / `destroyMotion()`), which also re-runs after each page transition.

- The hero intro is pure CSS (`styles/motion.css`, `html.intro`) and plays once per browser session.
- Scroll reveals, counters, cards and the timeline: `reveals.ts`, `counters.ts`, `cards.ts` (one-shot reveals use IntersectionObserver; ScrollTrigger is only used for scrubbed effects).
- Smooth scroll and anchor links: `scroll-motion.ts`, `scroll.ts` (Lenis).
- Header, mobile menu, Cmd K / Ctrl K palette, Method stepper, copy email: `header.ts`, `palette.ts`, `method.ts`, `copy.ts`.

With reduced motion turned on in the OS there is no smooth scroll and no animation, and everything is visible immediately. With JavaScript off, every section is visible and every link works. If the motion code ever fails to start within 2 seconds, the page shows everything without animation.

## Deploys

The GitHub repo is connected to the Vercel project `abhishekpk`:

- Every push to `main` deploys to production at https://abhishekpk.vercel.app.
- Every other branch gets its own preview URL (these need a Vercel login to view).

Check deploys with `npx vercel ls` or in the Vercel dashboard. Web Analytics and Speed Insights are wired in; Web Analytics needs its **Enable** toggle in the dashboard (Project, Analytics tab) to start collecting.

## Add a custom domain later

1. In this folder: `npx vercel domains add yourdomain.com` (the folder is already linked to the project).
2. Add the DNS records Vercel prints at your domain registrar, then wait for it to show as valid (`npx vercel domains inspect yourdomain.com`).
3. Update the site URL in two places and push:
   - `astro.config.mjs`: `site: 'https://yourdomain.com'` (canonical URLs, Open Graph and the sitemap use it)
   - `public/robots.txt`: the `Sitemap:` line

## Quality bar

Measured on the production URL with PageSpeed Insights (Lighthouse 13.6), Performance / Accessibility / Best Practices / SEO:

| Page | Mobile | Desktop | Mobile LCP, TBT, CLS |
| --- | --- | --- | --- |
| `/work/` (28 Nov 2026, current build) | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.5 s, 0 ms, 0 |
| `/` (28 Nov 2026, before page transitions and the new project list) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.9 s, 0 ms, 0 |

Re-run any time at https://pagespeed.web.dev. Total JavaScript is about 64 KB gzipped, loaded after first paint.

## Remaining placeholders

Visible on the live site now:

| File | Line | Placeholder |
| --- | --- | --- |
| `src/data/experience.ts` | 28 | Irokob Studio: one line on what you designed and one result |
| `src/data/experience.ts` | 36 | Elevate Labs: one line on what you designed and one result |
| `src/data/experience.ts` | 44 | Zidio Development: one line on what you designed and one result |
| `src/data/certs.ts` | 6 | NodeJS certificate: `[ISSUER]` |
| `src/data/projects.ts` | 115 | NIVA: one-line summary (also has no year) |

In draft case studies (not public until you set `draft: false`):

| File | Lines | Placeholder |
| --- | --- | --- |
| `src/content/work/gst-billing-application.md` | 8, 9 | role, stack |
| `src/content/work/gst-billing-application.md` | 17, 21, 25, 29, 33, 37 | Problem, My role, Process, Key decisions, Outcome, What I'd do next |
| `src/content/work/mank-gtms.md` | 8, 9 | role, stack |
| `src/content/work/mank-gtms.md` | 17, 21, 25, 29, 33, 37 | Problem, My role, Process, Key decisions, Outcome, What I'd do next |
| `src/content/work/fgz-customer-manager.md` | 8 | role |
| `src/content/work/fgz-customer-manager.md` | 17, 21, 25, 29, 33, 37 | Problem, My role, Process, Key decisions, Outcome, What I'd do next |
| `src/content/work/kayora-design-company.md` | 8 | role |
| `src/content/work/kayora-design-company.md` | 17, 21, 25, 29, 33, 37 | Problem, My role, Process, Key decisions, Outcome, What I'd do next |
| `src/content/work/mank-game-manager.md` | 8 | role |
| `src/content/work/mank-game-manager.md` | 17, 21, 25, 29, 33, 37 | Problem, My role, Process, Key decisions, Outcome, What I'd do next |

To find them all again: `git grep -n -E "\[(TODO|Add |ISSUER)" -- src` (or search the project for `[TODO`, `[Add` and `[ISSUER]`).
