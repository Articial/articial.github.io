# articial.me — Design System & Editorial Rules

**Goal:** A recruiter for operations, e-commerce, or tech roles understands who Akbar Alfa Rizqy (Abay) is, sees real work, and reaches his CV within 30 seconds. This site is a portfolio, not an app.

**Direction:**
- Personal character and direct voice (`seanhalpin.software`) paired with visual precision and restraint (`rauno.me`).
- Light, editorial surface. Dark cinematic presentation (Artfolio/Stageshow) is reserved for `articial.tech`.
- Every fact is verified and unchanged; no invented metrics, clients, testimonials, or results.

---

## 1. Typography

- **Families:**
  - Sans: `Instrument Sans`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif` (all headings and body copy).
  - Mono: `DM Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace` (metadata only: dates, tags, labels, technical identifiers).
  - No serif or italic serif anywhere (`Newsreader` is removed).
- **Scale (5 sizes total):**

| Token | Desktop | Mobile (`< 640px`) | Line height | Letter spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-display` | `36px` | `28px` | `1.12` | `-0.03em` | Page `h1` only |
| `--text-heading` | `20px` | `20px` | `1.3` | `-0.02em` | Section `h2` |
| `--text-title` | `16px` | `16px` | `1.4` | `-0.015em` | Card/entry `h3`, hero role |
| `--text-body` | `15px` | `15px` | `1.65` | `0` | Body copy, summaries |
| `--text-meta` | `13px` | `13px` | `1.5` | `0` | Mono metadata, nav links, captions, footer |

---

## 2. Spacing & Layout

- **Scale (8px base):** `4px` (micro), `8px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`.
- **Container:** Single max content width of `896px` (`56rem`), centered, with `32px` horizontal padding (`24px` below `640px`).
- **Section rhythm:** `64px` vertical padding (`48px` below `640px`), separated by `1px solid var(--border)`.
- **Reading measure:** Prose blocks capped at `62ch`.

---

## 3. Color (Light Mode)

Neutrals plus one grounded editorial accent. All text/surface pairs meet WCAG AA contrast (`>= 4.5:1`).

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg` | `#FAF9F7` | Page background (warm paper) |
| `--surface` | `#F3F1EC` | Subtle visual frame / diagram surface |
| `--surface-card` | `#FFFFFF` | Card background |
| `--ink` | `#171614` | Primary text and headings |
| `--ink-secondary` | `#4F4D49` | Body paragraphs and descriptions |
| `--ink-muted` | `#66635D` | Metadata, dates, secondary links |
| `--border` | `#E5E2DC` | Hairline dividers and card borders |
| `--border-strong` | `#CFCBC2` | Interactive hover borders |
| `--accent` | `#1E5B43` | Primary CTA, focus rings, active links |
| `--accent-hover` | `#164633` | Primary CTA hover state |
| `--accent-soft` | `#E8F1EC` | Subtle highlight fill in diagrams |

---

## 4. Components

- **No tabs, carousels, or project rotation** on the homepage.
- **Hero:** Name (`h1`), one-line role + location, one-sentence summary, primary CV download button (`Download CV (PDF)`), and direct contact link.
- **Featured Projects (3 cards):** MGJ Catalog Operations, Chat Saver, WhatsApp Hub. Each card has:
  1. A `16:10` visual frame (diagram or real screenshot).
  2. Title + mono metadata.
  3. One-line summary.
  4. Link to its case study on `articial.me` (plus GitHub link where public).
- **Experience:** Compact rows (`Role · Organization · Dates` + one line each). Full detail remains in the CV and case studies.
- **Primitives:** Plain semantic HTML and hairline-bordered primitives (buttons, cards, definition lists). No Rare UI components used on the homepage (zero client JS required).

---

## 5. Motion

- **Allowed:** Hover and focus/state transitions only (`150ms ease` on `color`, `background-color`, `border-color`).
- **Disallowed:** Entrance animations, scroll-linked animations, parallax, or auto-rotating headlines.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` sets all transitions to `none`.
