# Editorial Luxury Theme

A reusable design-system guide extracted from the ASIOS storefront. Use this as a starting brief when bootstrapping a new site that should feel like a high-end fashion / lifestyle magazine — serif display type, generous whitespace, warm neutral palette, and a single deep-red accent.

---

## 1. Design Language

| Trait | Value |
| --- | --- |
| Mood | Editorial, premium, magazine-like, restrained |
| Style | Luxury fashion / heritage brand |
| Rhythm | Generous whitespace, large hero imagery, slow easing animations |
| Accent | Deep burgundy red, used sparingly for emphasis and underlines |
| Voice | Quiet, confident — typography does the work, not chrome |

---

## 2. Color Tokens

### Brand

| Token | Hex | Use |
| --- | --- | --- |
| `primary` | `#a42832` | Accent (red rules, underlines, hover states, CTAs) |
| `primary-dark` | `#7c1c25` | Hover/pressed state for primary |
| `ink` | `#1a1612` | Body text, dark CTAs, headings |
| `cream` | `#faf8f3` | Soft background |
| `ivory` | `#f4f2ec` | Section / card background |

### Warm Neutral Scale (`sand`)

```
sand-50   #fafaf7   page background tint
sand-100  #f4f2ec   alternate sections, cards
sand-200  #e8e4da   dividers, borders
sand-300  #d4cfc1   muted strokes
sand-400  #a39d8c   muted text
sand-500  #797466   secondary text
sand-600  #56524a   eyebrow / labels
sand-700  #3b3833   strong secondary text
sand-800  #26241f   near-black surface
sand-900  #161412   deepest text on light bg
```

### Utility

| Token | Hex |
| --- | --- |
| `white` | `#ffffff` |
| `black` | `#000000` |
| `gray` | `#d4d4d440` |
| `blue` | `#e7e7e7` |

---

## 3. Typography

Two-family pairing — serif for display, sans-serif for UI.

| Family | Use |
| --- | --- |
| **Cormorant Garamond** (serif) | All display headings, blog headings, blockquotes, italics for emphasis |
| **Montserrat** (sans-serif) | Body copy, nav, eyebrows, buttons, UI |

### Display headings (`.display`)
- Family: `Cormorant Garamond`
- Weight: 500
- Letter-spacing: `-0.01em`
- Line-height: `1.05`
- Color: `ink (#1a1612)`

### Italic variant (`.display-italic`)
- Same family, `font-style: italic`, weight 400 — used for accent words inside headings.

### Eyebrow (`.eyebrow`)
- Family: Montserrat, 11px, weight 600
- `letter-spacing: 0.22em`
- `text-transform: uppercase`
- Color: `sand-600 (#56524a)` (or `rgba(255,255,255,0.85)` on dark via `.eyebrow-light`)

### Type scale (raw tags, responsive)

| Tag | ≥992px | 768–991px | ≤767px |
| --- | --- | --- | --- |
| `h1` | 48 | 40 | 32 |
| `h2` | 36 | 32 | 24 |
| `h3` | 28 | 24 | 20 |
| `p`  | 18 | 16 | 14 |
| `button` | 16 | 14 | 12 |

### Blog body (`.prose-blog`)
- Body 16.5px, line-height 1.85, color `sand-700 (#3b3833)`
- Headings in Cormorant Garamond, ink color
- Links: primary red, underline offset 4px
- Blockquote: left 2px border in primary red, italic Cormorant, 22px

---

## 4. Spacing & Layout

- **Section padding**: `6rem` top/bottom (`.section`), reducing to `4rem` ≤991px and `3rem` ≤767px.
- **Container**:
  - centered
  - default padding `1.5rem`, `md: 2.5rem`, `lg: 3rem`
  - max width at `2xl: 1400px`
- **Rule divider** (`.rule`): 48px × 1px in primary red — used under eyebrows to introduce sections. White variant via `.rule-light`.

---

## 5. Shadows

| Token | Value | Use |
| --- | --- | --- |
| `shadow-soft` | `0 1px 2px rgba(20,16,12,0.04), 0 8px 24px -12px rgba(20,16,12,0.08)` | Cards, soft elevation |
| `shadow-lift` | `0 20px 40px -20px rgba(20,16,12,0.18)` | Hover lift, modals |
| `shadow-ring` | `0 0 0 1px rgba(20,16,12,0.06)` | Hairline ring around surfaces |

---

## 6. Motion

| Token | Value | Use |
| --- | --- | --- |
| `editorial` easing | `cubic-bezier(0.22, 1, 0.36, 1)` | Default for hover, slide, fade |
| Durations | 0.3s–0.55s | UI states; 38s for the announcement marquee |

Principles:
- Slow, smooth easing — never bouncy.
- Hover transitions: color, transform (small), underline reveal.
- Marquee strip pauses on hover.
- Honor `prefers-reduced-motion` (the skeleton loader already does).

---

## 7. Component Recipes

### Solid CTA — `.btn-primary`
- bg `ink (#1a1612)`, text white, 1px border `ink`
- Font: Montserrat 13px, weight 500, `letter-spacing: 0.18em`, uppercase
- Padding `14px 28px`
- Hover: bg becomes `primary (#a42832)`, border to match
- Active: `transform: translateY(1px)`
- Variants:
  - `.btn-primary--ghost` — transparent bg, ink text; fills ink on hover
  - `.btn-primary--invert` — white on dark hero; turns red on hover

### Text-link CTA — `.btn-link`
- Inline-flex with arrow, animated underline (right→left on hover, left→right on enter)
- Font: Montserrat 12px, weight 600, `letter-spacing: 0.22em`, uppercase
- Arrow shifts `4px` on hover
- Light variant: `.btn-link--light`

### Nav link with sliding red underline — `.nav-link`
- 11.5px Montserrat, `letter-spacing: 0.24em`, uppercase
- Subtle ink-78% color; full ink on hover/active
- 1px red underline scales from right→0 on rest, left→1 on hover/active

### Letter-stagger nav — `.nav-letter`
- Magazine-style hover where letters slide up to reveal a red duplicate underneath
- Optional chevron rotates 180° on hover
- 4px red dot indicator under the active item

### Marquee announcement strip — `.marquee` / `.marquee__track`
- Continuous horizontal scroll (`38s linear infinite`)
- Soft mask fades both edges to transparent
- Pauses on hover

### Transparent header pattern
- `header.is-transparent` switches nav text to white over dark hero, while keeping the red ghost copy of the letter-stagger effect.

---

## 8. Imagery & Iconography

- Photography: editorial, soft natural light, neutral palette, lots of negative space. Prefer portraits / product still-lifes shot on cream/ivory backgrounds. Avoid heavy filters.
- Icons: thin-stroke line icons (react-icons set used in source). Keep stroke weights consistent.
- No drop shadows on photography — let it sit flush.

---

## 9. Tech Stack (current implementation)

| Layer | Choice |
| --- | --- |
| Framework | React 18 + Vite |
| Styling | Tailwind CSS 3 (config below) + a small custom utility layer in `index.css` |
| Routing | react-router-dom 6 |
| Animation | framer-motion, gsap |
| Carousel | swiper |
| Icons | react-icons |
| Helmet | react-helmet (per-page `<head>`) |

You can swap React for Next.js / Astro / SvelteKit without losing the design — the design contract lives entirely in the Tailwind tokens + `index.css` utility classes.

---

## 10. Bootstrapping a new site

1. Install Tailwind and copy `tailwind.config.js` from this app — keep both the legacy top-level `colors` block (for back-compat) and the `extend.colors` block (preferred).
2. Copy the `@tailwind base / components / utilities` plus the editorial utility layer from `src/index.css` (everything from `/* ----- Editorial type scale ----- */` through `/* ----- Editorial blog body styles ----- */`).
3. Load the two fonts in `index.html`:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
   ```
4. Build pages out of the existing utility classes — `.display`, `.display-italic`, `.eyebrow`, `.rule`, `.section`, `.btn-primary`, `.btn-link`, `.nav-letter`, `.marquee`, `.prose-blog`.
5. Use the `sand` scale for neutrals; use `primary (#a42832)` sparingly — usually a rule, an underline, a hover state, or a single accent word in italics.

---

## 11. Quick reference — section pattern

```jsx
<section className="section">
  <div className="container">
    <span className="eyebrow">Collection</span>
    <span className="rule mt-3 mb-6" />
    <h2 className="display text-[44px] md:text-[64px] max-w-3xl">
      Crafted in <span className="display-italic">India</span>, worn everywhere.
    </h2>
    <p className="mt-6 max-w-xl text-sand-700">
      Small intro paragraph in Montserrat sets the tone for the section.
    </p>
    <a className="btn-link mt-10">Explore the edit <span className="arrow">→</span></a>
  </div>
</section>
```

That single block captures the theme: eyebrow → red rule → big serif headline with one italic word → muted body copy → text-link CTA with animated underline.
