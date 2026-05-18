# Artha — Website

A modern, cinematic, single-page website for **Artha**, a strategy and messaging consultancy.
Light editorial design with burnt-amber accents, real motion, and parallax imagery.

Built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scroll. Lucide React for iconography.

---

## Quick start

```bash
# install dependencies
npm install

# run dev server
npm run dev          # http://localhost:3000

# production build
npm run build
npm start
```

Node 18.17 or later required.

---

## Deploy to Vercel

```bash
# install Vercel CLI (one time)
npm i -g vercel

# from the project root
vercel              # follow prompts → project goes live
vercel --prod       # promote to production
```

Or push the repo to GitHub and click **Import** at [vercel.com/new](https://vercel.com/new). No config needed — Vercel detects Next.js automatically.

---

## What to customize before launch

Everything you'd actually want to change is in **one of three places**:

### 1. `lib/constants.ts`
- `WHATSAPP_HREF` — your WhatsApp link with the pre-filled message
- `PHONE_DISPLAY` — visible phone number on the final CTA
- `SITE.email`, `SITE.url`, `SITE.description` — meta and footer

### 2. Section copy
Each section is its own component in `/components/`. The copy lives at the top of each file as `const` data or directly inside JSX:

- `Hero.tsx` — headline words, subhead
- `TrustStrip.tsx` — `CLIENTS` array
- `Problem.tsx` — the one-sentence problem
- `WhatIDo.tsx` — `ITEMS` array (3 columns)
- `Results.tsx` — `CASES` array (3 case studies + stats)
- `Method.tsx` — `STEPS` array (5 steps)
- `About.tsx` — three paragraphs + pull quote
- `FinalCTA.tsx` — headline, subline
- `Footer.tsx` — pulls from `lib/constants.ts`

### 3. Images
The site currently uses Unsplash placeholder URLs. Search queries are noted in JSDoc comments above each `Image` import. Swap each URL with your own art-directed shot:

| Slot                | File                | Suggested query |
|---------------------|---------------------|-----------------|
| Hero background     | `Hero.tsx`          | "moody boardroom evening light" |
| Case 1 — Nadini     | `Results.tsx`       | "child learning sunlit warm" |
| Case 2 — Hemsons    | `Results.tsx`       | "warm industrial workshop golden light" |
| Case 3 — Evian      | `Results.tsx`       | "classroom warm light students" |
| Portrait            | `About.tsx`         | "portrait moody natural light south asian man" |

**Tip:** drop your files into `/public/images/` and reference them as `/images/hero.jpg`. Next/Image will optimize automatically.

For the hero, you can also swap the `<Image>` for a muted `<video autoPlay loop muted playsInline>` element with a 6-second loop — the parallax wrapper still works.

---

## Design tokens

All defined in `tailwind.config.ts`:

```
paper        #FAF9F6   warm off-white base
ink          #0F0F12   near-black type
ink-muted    #5C5C66   secondary text
rule         #E6E3DC   thin dividers
amber        #D85427   burnt amber accent
amber-soft   #E26F44   accent hover / italic display
```

Typography:
- **Display**: Cormorant Garamond (Google Fonts) — headlines, italic moments
- **Body**: Inter (Google Fonts) — UI, paragraphs, captions

---

## What's in the box

```
app/
  layout.tsx        Root layout, fonts, metadata, providers
  page.tsx          Single-page composition
  globals.css       Tailwind + Lenis base styles
components/
  Hero.tsx          Full-bleed image, parallax, staggered headline
  TrustStrip.tsx    Greyscale client marquee
  Problem.tsx       One-sentence statement, icon
  WhatIDo.tsx       Three-column grid
  Results.tsx       Three case study cards, animated stats, parallax
  Method.tsx        Five-step list, dark cinematic
  About.tsx         Portrait + bio + pull quote
  FinalCTA.tsx      Massive headline, WhatsApp button, phone
  Footer.tsx        Minimal contact + socials
  SmoothScroll.tsx  Lenis wrapper
  CursorDot.tsx     Blurred amber dot cursor (desktop only)
  MagneticButton.tsx  CTA buttons with cursor-pull effect
  GrainOverlay.tsx  Persistent SVG noise overlay
  CountUp.tsx       Animated numerics
lib/
  constants.ts      WhatsApp link, phone, brand strings
```

---

## Animation reference

| Effect                       | Where                                  |
|------------------------------|----------------------------------------|
| Staggered headline reveal    | `Hero.tsx`                             |
| Parallax background image    | `Hero.tsx`, `Results.tsx`, `About.tsx` |
| Fade-up on scroll            | every section (`whileInView`)          |
| Animated number count-up     | `Results.tsx` via `CountUp.tsx`        |
| Marquee scroll               | `TrustStrip.tsx`                       |
| Magnetic button hover        | `MagneticButton.tsx`                   |
| Cursor-following blurred dot | `CursorDot.tsx`                        |
| Smooth scroll                | `SmoothScroll.tsx` (Lenis)             |
| Film grain texture           | `GrainOverlay.tsx`                     |

All motion respects user device. Cursor dot only activates on `(hover: hover) and (pointer: fine)` — touch devices get a normal cursor and the same motion via Framer Motion only.

---

## Performance

- Fonts loaded via `next/font` with `display: swap` (no FOIT, no layout shift)
- Images served through `next/image` (lazy by default, eager on hero with `priority`)
- No client-side data fetching — every section is pre-rendered static HTML
- Lenis runs on a single `requestAnimationFrame` loop
- Lighthouse target: 90+ on all four scores (Performance, Accessibility, Best Practices, SEO)

When you swap in optimized real photos (≤ 200KB each), expect 95+ Performance on Vercel.

---

## License

Your work. Ship it.
