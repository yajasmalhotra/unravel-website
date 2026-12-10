# Unravel Counselling — Visual Direction

This document guides every page of the redesign. The copy drafts are the authority for words; this file is the authority for how they look and move. When the two seem to conflict, the copy wins and this file gets updated.

---

## 0. Current direction: quiet luxury (v3, Dec 2026)

**This section supersedes the typography, components and motion rules further down wherever they disagree.** The palette, the paintings and the "one long afternoon sky" idea are unchanged.

The page should feel open, expansive and expertly made without ever showing off. References studied: Aman (Lyon serif headings at ~31px, 14px UI, slightly open tracking, images carry the scale) and Aesop (one neutral grotesk, regular weights, ~30px headings, #333 ink). What they share: modest type, a lot of air, no bold, no boxes, and motion you only notice if you look for it.

**Type**
- Headings and statements: **Newsreader** (Google Fonts), weight 300, optical sizing on. 400 for H3s and questions. No italics for the seven thoughts: they are set roman 300, which reads more easily.
- Body, navigation, buttons, meta: **Hanken Grotesk** 400 / 500.
- **Kufam** stays only in the "unravel." wordmark.
- H1 `clamp(2.5rem, 1.55rem + 3.1vw, 4.375rem)`, statement `clamp(1.5rem, 1.18rem + 1.15vw, 2.375rem)`, H2 `clamp(1.875rem, 1.52rem + 1.2vw, 2.75rem)`, H3 `clamp(1.25rem, 1.14rem + .38vw, 1.5rem)`, body 17px / 1.75, small 14px, micro 13px.
- Body ink #383735 (11:1 on ivory); meta #6E6C69 (4.78:1).

**Structure and detail**
- Hairlines (`rgba(37,37,37,.13)`) separate list items, columns and accordion rows. No cards, no shadows, no boxes (boxed thought cards were tried and dropped as clunky).
- "Rail" layout for list-like sections: heading in a sticky left rail (5/12), content right (7/12). Centred layouts for statements, the red section and the closing.
- Buttons: 1px outline, transparent, 50px tall, 1px radius, Hanken 500 at 14px with .03em tracking; fill charcoal on hover over .6s. **Every button shares one rule** (`.btn`, `.btn-book`, the mobile menu button); only size differs. On red, the outline is ivory and fills ivory. Never put an entrance transition on a button itself: wrap it (e.g. `.hero__action`) so its hover transition isn't overridden.
- Links: 1px underline in a soft hairline colour, darkening on hover.
- Opening quotation marks hang outside the text edge.
- Section spacing `clamp(112px, 13vw, 216px)`; measure 35rem; max width 1360px.

**Motion (all of it)**
- Arrival only: the painting fades in and settles from 1.06 scale over ~3s; the hero text then fades in, opacity only.
- Images fade in once they've loaded. Paintings drift a few pixels slower than the page (0.08 / 0.05).
- The header is transparent over the painting, turns solid after it, slips away while reading downward and returns on any upward scroll.
- Answers open with a slow height and opacity change; a 13px hairline plus turns into a minus.
- The seven thoughts fade in one by one (opacity only) the first time the field comes into view. Nothing else animates on scroll.

**Homepage sequence (v3)**

| # | Section | Treatment |
|---|---|---|
| 1 | Hero | Full-viewport painting; meta line, H1, hook and one outlined button, bottom-left in clear sky |
| 2 | Intro statement | The hero sub-line as a centred Newsreader statement, with the three facts beneath in small grey |
| 3 | Does any of this sound familiar? | Centred heading. The seven thoughts as plain, centred roman lines in a close ellipse around the paragraph and button (3 above, 1 each side, 2 below) within 1000px, over a faint sky glow. Thoughts in dark ink, the message in soft grey #5E5C59. Below 1024px: one centred column, 4 thoughts, the message, then 3 |
| 4 | OCD, anxiety, or both? | Centred intro; two even columns, each under a hairline; then a centred "Not sure which fits?" with a "Let's unpack it together" booking button |
| 5 | The worries… | Rail with sticky heading; hairline accordion rows |
| 6 | Why people choose Unravel | Deep red, centred intro, three columns under ivory hairlines, button below |
| 7 | Hi, I'm Theekshitha | A quiet introduction: modest 4:5 portrait (her original photo, background matches the page) with a small caption, bio beside it. Placed where the copy doc puts it, after Why. The "Meet your counsellor" section is removed. |
| 8 | Questions | Centred heading; questions beneath in a single ~50rem column, collapsed, with a minimal plus on the right |
| 9 | Ready-ish is enough | Centred; the painting settles beneath as a horizon |
| — | Footer | Linen, charcoal text, same structure |

**Inner pages (first: OCD page, `/ocd-therapy-vancouver/`, Dec 2026).** The homepage was approved as the reference; every new page reuses its parts. Shared inner-page components live in `css/site.css` under "Inner pages".

| # | Section | Treatment |
|---|---|---|
| 1 | Hero | Same painting and arrival as the homepage (`.hero--page`, 92svh); H1, serif lede (first sentence at weight 400 instead of bold), button, then a dotted facts line |
| 2 | Three points + byline | Three short claims under hairlines (`.points`); byline centred in small grey with a link to the counsellor page |
| 3 | Inner-voice passage | Centred H2 and text; the "What if…" thoughts lifted out as three plain serif lines over the sky glow (`.loop`) |
| 4 | Long-form topic | No long rail. Centred H2, serif answer-first lead and paragraph; the themes centred under an H3 as a two-column hairline list (`.theme-list--two`, reads down column one, then column two); the closing sub-topic as a mini-rail under a hairline (`.reassure`). The user rejected the first version: a rail whose right column was one long scroll |
| 5 | Emotional key section | Deep-red band (`.band-red`), centred H2, the direct answer as an ivory serif statement, text in a centred column |
| 6 | Method | Centred intro; two approaches as hairline columns (reuses `.services__cols`); a third topic as a mini-rail under a hairline (`.reassure`) |
| 7 | Process | Centred H2 with the lede beneath; numbered steps (a real sequence) under hairlines, two per row with the odd last step centred (`.steps--grid`); who-it's-for line and button centred below |
| 8 | Counsellor | Homepage portrait layout, photo sticky beside longer text; trainings rewritten as three short first-person paragraphs with serif lead-ins (`.trainings__name`): ERP for OCD, ACT, Education and memberships. No table (user's request); EMDR dropped from this page |
| 9 | Fees | Centred narrow column; serif price, plain description, hairline rows (`.fee-list`) |
| 10 | FAQ | The homepage's accordion: centred heading, questions beneath, collapsed with a thin plus (the user chose this over the brief's visible-answers note) |
| 11 | Closing | Homepage closing with the painting horizon, contact and crisis line |

Spacing on inner pages: consecutive `.section`s drop their top padding (`.page > .section + .section`), so the space between sections is one section's worth, not two. Glows behind text are clipped at the screen edge (`overflow-x: clip` on their section) so phones never scroll sideways.

**Anxiety page (`/anxiety-counselling-bc/`, Dec 2026)** uses the same order and parts as the OCD page, with these differences:
- The four "What if…" thoughts sit two by two (`.loop__thoughts--four`).
- Signs: centred intro, then mind / body / day as three hairline points (`.signs__groups`), then the "That last group matters most" paragraph, centred.
- Types of anxiety: centred heading over the hairline accordion (the FAQ pattern), with six items: the five types plus "Anxiety alongside OCD" (user's request).
- Approach: a centred intro with a serif statement, ACT and Exposure in two columns, then two stacked mini-rails (coping skills; body on high alert).
- The deep-red band is "Anxiety, OCD, or both?", with a light outline booking button under the text (`.tell__action`, `.btn--light`).
- Trainings follow the user's short form: ACT, exposure-based therapy (ERP), Education and memberships. There is no EMDR and no supervisor line.
- The brief asks for the reader's thoughts in italics. They're set roman, per the user's no-italics preference.
- The stylesheet link carries a version (`site.css?v=N`). Bump it on every page when the CSS changes, so browsers don't serve an old copy.

**ACT (`/act-therapy-bc/`), ERP (`/erp-therapy-bc/`) and OCD types (`/ocd-types/`), Dec 2026.** These are built from the same parts. Pages are generated by scratch scripts from the anxiety page's shell, so the head, nav and footer stay identical.

New shared pieces, in `css/site.css` under "ACT, ERP and OCD types pages":
- `.thought`: a thought inside running text, set in the serif (never italic). The drafts asked for italics.
- `.page-intro`: when a hero hook is long, the rest continues as a centred serif passage above the points.
- `.section-head` / `.section-foot` / `.section-action`: a centred heading block, closing line(s) and button for any section.
- `.passage`: a centred heading with a reading column beneath.
- `.hair-pairs`: the reader's own statements as serif lines, two per row under hairlines ("You might be here because…").
- `.pair-grid`: heading-and-text items two per row, with an odd last item centred (ERP exposures, "If ERP didn't work").
- `.lead-list`: a hairline list with serif lead-ins.
- `.sky-note`: a centred serif paragraph over the sky glow (the ACT weather metaphor).
- `.why__list--two`: two research points under ivory hairlines inside the red band.
- `.theme`: one block per OCD theme. The heading and definition sit sticky on the left; "What it can sound like" (serif), compulsions, why it's hard and how therapy helps sit on the right. Old anchors are kept as empty spans so existing links still land.
- `.jump`: the centred "Jump to a theme" menu.

Red bands: ACT "Does ACT work? Yes."; ERP "ERP for intrusive thoughts and mental compulsions"; OCD types "One treatment approach, tailored to your theme".

The OCD page's theme links now use the OCD types draft's anchors (#sexual-orientation-ocd, #real-event-ocd, #checking-ocd).

FAQs on all three use the accordion (the drafts asked for visible answers; the user's standing choice wins). The ERP counsellor section drops the workshop details, per the user's training rule.

**Meet Theekshitha (`/counsellor/`), Dec 2026.** Built the same way from the Counsellor Page Draft. Sequence: hero (small "Your counsellor" line, one-line H1, sub-line, button, fit list) → portrait beside "Why I do this work" (no visible heading, as in the draft; the portrait stays pinned while the story scrolls) → "What it's like to work with me" as a `.pair-grid` of six → "Questions worth asking any OCD counsellor" as the accordion, with the draft's intro under a centred head → red band "Culture, family and language" (two short paragraphs, the confidentiality line as a serif statement between them, "you're welcome here" as the closing line) → "Training and background" as a short rail → "A few fun things about me" as `.fun-list` (three notes under hairlines) → closing "You can say it here" with the fee line (`.closing__fit`: prices on the first line, reduced-fee spots and the fees link on the second).

Choices: the questions use the accordion (the draft asked for visible H3s). Training follows the user's rule: ERP, ACT, the MA (conferral pending, no school) and the memberships as prose; providers, EMDR and the BA are left out. The supervision sentence stays, with no name. Structured data is a ProfilePage with a Person (job title, languages, memberships, worksFor); alumniOf is left out for the same reason. The draft's intro video slot uses the portrait for now.

Earlier versions are kept for comparison: `index-v1-cards.html` (sky stage, thought cards, pinned portrait) and `index-v2-minimal.html` (word-fill thoughts, unpinned portrait swap).

---

## 1. The idea in one line

**A walk through one long afternoon sky.** Each page is a sequence of composed paintings: open blue skies, peach-lit clouds and a warm sand horizon. Between them sit quiet ivory pages of readable writing. The paintings carry the feeling, and the reading sections carry the facts. Neither competes with the other.

Why this suits Unravel: the people arriving are anxious skimmers whose minds are "always one step ahead". The site should feel like the hour the homepage promises, when the mind isn't scanning. It also takes the ACT page's own metaphor literally: thoughts are weather, and you are the sky.

### Where the boldness goes

There is one memorable thing per page, and everything around it stays disciplined:

| Page | Signature moment |
|---|---|
| Homepage | "Theekshitha" in the Meet heading gives way to her portrait as the line rises up the screen |
| OCD | The OCD loop drawn as one slow scroll scene (thought → alarm → compulsion → relief → return) |
| OCD types | The "Jump to a theme" index, a horizon of eleven theme names you can travel along |
| ERP | "Your first month" as a sticky painting whose light warms week by week as you scroll |
| ACT | "One moment, two ways": the same scene, the usual way, then the ACT way, side by side |
| Anxiety | The deep-red "Why coping skills alone often aren't enough" turn |

Deep red is used **once per page**, always at the same moment: **where the page meets the reader's hardest fear or objection.** That gives it a meaning a returning visitor will feel, even if they never name it.

| Page | Red section |
|---|---|
| Homepage | Why people choose Unravel (decided with Theekshitha, Dec 2026) |
| OCD | You can tell me the thought: intrusive thoughts and confidentiality |
| OCD types | How OCD themes work (the loop) |
| ERP | When ERP feels like too much |
| ACT | "So I'm just supposed to live with this?" |
| Anxiety | Why coping skills alone often aren't enough |

---

## 2. What we take from Reyou, and what we leave

Reyou (studied Dec 2, 2026, at 1440 × 900 and 375 × 812, homepage plus `/conditions/ocd` and `/the-reyou-experience`) already uses Kufam and Overpass with the same ivory, charcoal and deep red. It is a close cousin, so Unravel must not read as a reskin.

**Take:**
- Big paintings set against generous ivory, with type that is light, calm and never shouting.
- Kufam 400 headings with slightly negative tracking: −0.016em on H1 at 58px, and −0.55px on 34px H2s.
- Inner-page grammar: a full-bleed painting hero with a statement set low and left. Below it, a three-zone editorial row: a small label rail, a heading column, and body text.
- One deep-red band that changes the page's rhythm.
- Gentle scrubbed parallax on backgrounds. Reyou uses GSAP ScrollTrigger with `scrub: 2` on backgrounds. No pinned scroll-jacking.
- The inline row where text splits around a video ("Reset your mind [video] Reyou your life"). Our homepage copy asks for the same row ("Meet [video], Your Counsellor").

**Leave:**
- Reyou's arched hero frame (a 1440px-radius curve). That is its signature, not ours.
- Tracked ALL-CAPS 12px section labels with a bullet dot.
- Circle-arrow icons on every link and button.
- Testimonial carousels, logo strips and stat counters. Unravel's rules ban testimonials.
- 15px body text. Ours is 17–18px because the copy is long and the readers reread.
- Lenis smooth-scroll. Ours uses native scrolling, so it never feels driven.
- Their photographic-surreal imagery with real-looking people. Ours is painterly.

---

## 3. Colour

| Token | Hex | Role |
|---|---|---|
| `--ivory` | `#F8F4EE` | Default page ground; text on dark and red |
| `--charcoal` | `#252525` | Body text and headings on light grounds; primary button |
| `--graphite` | `#2E2E2E` | Header (solid state), footer, mobile menu, dark bands |
| `--linen` | `#ECE8E1` | Quieter alternate band: fees, FAQ, "Why Unravel" |
| `--deep-red` | `#85181D` | One section per page (see §1) |
| `--sky` | `#8FB2D6` | Link underlines, focus-ring halo, small accents |
| `--sky-soft` | `#A9C3DD` | Sky-tinted bands, hover states on light grounds |
| `--sky-pale` | `#CCDAE6` | "Sound familiar?" band, dropdown hover, selection colour |

**Derived:**
- `--ink-muted`: rgba(37,37,37,.72), about #6E6C69 on ivory, 4.8:1. Used for eyebrows, captions and fit lines.
- `--rule`: `#DDD6CB`, for the rare hairline where space alone isn't enough.

**Peach** only ever comes from the paintings. It is never a CSS fill, button or highlight.

### Contrast rules (checked, not assumed)

| Pairing | Ratio | Use |
|---|---|---|
| Charcoal on ivory | 14.0:1 | All body text |
| Ivory on deep red | 8.9:1 | Red section text and buttons |
| Ivory on graphite | 12.4:1 | Footer, menu |
| Sky-soft on graphite | 7.5:1 | Menu group labels |
| Charcoal on sky-pale | 10.8:1 | Drift band |
| Charcoal on sky-soft | 8.4:1 | — |
| Ink-muted on ivory | 4.8:1 | Eyebrows, captions, fit lines |
| Sky blue on ivory | 2.0:1 | **Never for text.** Underlines and decoration only. |

**Type on paintings.** Pick charcoal or ivory per painting by sampling the actual area behind the text: at least 4.5:1 for body and at least 3:1 for headings 24px and up. The supplied cloud painting's upper sky is mid-blue (≈ #7FA5CB), where ivory text measures 2.35:1 and fails. So on light skies, set **charcoal type in the lightest band of sky**. A soft, local radial scrim (ivory or graphite at 20–35%) is allowed behind a text block. Text shadows are not.

---

## 4. Typography

Both faces come from Google Fonts (OFL) and are **self-hosted as WOFF2** with `font-display: swap`. Only the weights below are subset and preloaded.

- **Kufam 400** (Regular): every heading and statement.
- **Kufam 500** (Medium): H3 questions in FAQs, and the wordmark if it needs weight at small sizes.
- **Overpass 400** (Regular): body, navigation, buttons, captions and labels. Bold body uses Overpass 600 only for the `<strong>` lead-ins the copy already marks, such as "Focused on OCD and anxiety."

### Scale (fluid, 375px → 1440px)

| Role | Size | Line height | Tracking | Face |
|---|---|---|---|---|
| H1 / hero | `clamp(2.25rem, 1.5rem + 3.2vw, 4rem)` → 36–64px | 1.08 | −0.016em | Kufam 400 |
| Statement / hook | `clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem)` → 24–36px | 1.25 | −0.012em | Kufam 400 |
| H2 | `clamp(1.75rem, 1.3rem + 1.6vw, 2.625rem)` → 28–42px | 1.14 | −0.014em | Kufam 400 |
| H3 | `clamp(1.3125rem, 1.15rem + 0.6vw, 1.625rem)` → 21–26px | 1.25 | −0.008em | Kufam 400 (500 in FAQs) |
| Lede (bold first sentence) | 19–20px | 1.6 | 0 | Overpass 600 |
| Body | `clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)` → 17–18px | 1.7 | 0.005em | Overpass 400 |
| Small (fit line, byline, captions) | 15px | 1.55 | 0.01em | Overpass 400 |
| Nav, buttons | 16px (nav 15px desktop) | 1 | 0.01em | Overpass 400 |
| Eyebrow | 15px, **sentence case**, `--ink-muted` | 1.4 | 0.01em | Overpass 400 |

### Setting rules

- **Measure.** Body text runs 60–68 characters (`max-width: 36rem` at 18px). Never wider.
- **Line breaks are composed.** Hero and section headings get hand-placed breaks on desktop, using a `<br class="d">` shown only at 1024px and up. Mobile falls back to `text-wrap: balance`. Body uses `text-wrap: pretty` to avoid orphans. Example: *Online OCD and Anxiety Counselling* / *for Adults Across BC*.
- **No accent words.** Headings are never split into one italic or coloured word.
- **Italics are the reader's own thoughts**, as the copy uses them (*What if I hurt someone?*). They are set in Overpass italic, never in Kufam, so the reader's voice reads differently from the page's voice.
- **Eyebrows** are kept wherever the copy specifies one, in sentence case. There is no all-caps and no bullet dot. Where the copy has no eyebrow, we don't invent one.
- **Fit lines** ("Free 20-minute call · From CAD $145 · No referral needed") are marked up as a `<ul>` and spaced with gap. The middle dots are visual separators drawn in CSS, so screen readers hear three items.

---

## 5. Layout

### Grid

- 12 columns, max width 1440px. Outer margin `clamp(20px, 5vw, 80px)`, gutter `clamp(16px, 2vw, 32px)`.
- **Reading zones** on desktop:
  - **Rail** (columns 1–3): eyebrow, small context.
  - **Column** (columns 4–9): H2 and body, left-aligned.
  - **Margin** (columns 10–12): art that bleeds off the right edge, a pull line, or empty sky.
- Everything is **left-aligned**. Centre alignment is reserved for two things: the hero statement over a symmetrical painting, and the closing "Ready-ish is enough" moment.

### Vertical rhythm

- Section spacing is `clamp(96px, 12vw, 192px)` between reading sections. Paintings sit edge to edge with no gap.
- Space separates sections. **There are no black dividers.** A `--rule` hairline appears only between FAQ items or fee rows, where it encodes structure.

### Section kit (every page is composed from these seven)

```
A. PAINTING — full-bleed, 100svh (min 640px), art with subtle parallax,
   text placed in the quietest region of the picture.
┌──────────────────────────────────────────────────────────┐
│                 ☁☁☁  (big cloud)                          │
│                                                          │
│  H1 Online OCD and Anxiety Counselling                   │
│     for Adults Across BC                                 │
│  Imagine an hour where your mind isn't scanning…         │
│  [Book a free 20-minute consultation]  free · $145 · …   │
│ ~~~~~~~~~~~~~~ warm sand horizon ~~~~~~~~~~~~~~~~~~~~~~~ │
└──────────────────────────────────────────────────────────┘

B. READING — ivory, rail + column, art optional in the margin.
   eyebrow      H2 heading set in two composed lines
                Body paragraph, 64ch, 18/1.7 …              ┌────┐
                Body paragraph …                            │art │→ bleeds
                link · link                                 └────┘

C. STICKY SPLIT — a painting holds still on one side while the text
   scrolls past on the other (used for lists of 3–7 items).
┌──────────────┐   H2
│              │   item one — lead-in. text…
│  painting    │   item two — lead-in. text…
│  (sticky)    │   item three — lead-in. text…
└──────────────┘

D. DRIFT — a pale sky band where short lines of Kufam move sideways
   as the reader scrolls down (scrubbed, never pinned for long).
   ←  "I know it doesn't make sense. I still can't stop."
             "What if I'm secretly a terrible person?"  ←
   ←  "I've checked five times and I'm still not sure."

E. RED — deep red ground, ivory type, same rail + column grid.
   One per page (see §1).

F. SEQUENCE — numbered only because the content is a real sequence
   (what to expect, the first month of ERP, the OCD loop).
   1 ───── 2 ───── 3 ───── 4 ───── 5   (horizontal on desktop,
   heading  heading heading …           vertical on mobile)

G. HORIZON CLOSE — a low, wide painting (60–70svh) with the closing H2,
   CTA, contact details and the crisis line, flowing straight into the footer.
```

**Composition rules:**
- Alternate an immersive section (A, D, E, G) with a quiet one (B, C, F). Never place two immersive sections back to back unless one is the red band.
- Art is **full-bleed** or **hung like a painting**: inset, rectangular, with a 2px radius and generous ivory around it. 4px radius is for buttons and the dropdown panel.
- One exception on the homepage: the worry cards (linen, 6px radius, expand to answer).
- No icons except the menu toggle (+ / ×), the dropdown chevron, and the video play control.

### Homepage sequence (v2, superseded by §0)

| # | Copy section | Treatment |
|---|---|---|
| 1 | Hero | Extended cloud painting, full width, bottom fading into ivory. Two columns at 1100px+: eyebrow, 3-line H1 and hook below the big cloud on the left; sub-line, button and fit line on the right. One load moment: art settles from 1.04 scale, lines rise in sequence. Slow parallax (0.12). |
| 2 | Does any of this sound familiar? | Minimal, on ivory (Reyou-style). The question is a small muted lead-in; the seven thoughts are the large type, centred Kufam lines. Words fill from pale grey to charcoal as you read down (scroll-linked, no pinning). Paragraph and button centred below. |
| 3 | Meet Theekshitha, your counsellor | Centred heading on ivory. As the line rises up the screen, "Theekshitha" fades out and the background-free portrait rises out of the same slot; the rest of the line never moves. No pinning. Below: "Hi, I'm Theekshitha" on the left, the bio as plain body text on the right. |
| 4 | OCD, anxiety, or both? | Centred intro, then OCD and anxiety in two even columns with the same top line. Resource links on their own lines. |
| 5 | The worries that keep people from reaching out | Sticky intro left; five compact linen cards right. Each opens to its answer (turns sky-pale, + becomes −). |
| 6 | Why people choose Unravel | **Deep red**, ivory type. Sticky intro and button left, three Kufam lead-ins with text right. |
| 7 | Questions | Linen. Sticky heading left, all seven answers visible in two columns. |
| 8 | Ready-ish is enough | Centred on ivory, the painting (mirrored) settles beneath as a horizon. Contact and the 9-8-8 crisis line stay with the button. |

No section eyebrows except the hero's; headings carry the copy as written.

The earlier, busier take on sections 2–4 (sky-blue stage with floating thought cards; pinned portrait swap with a sideways bio; offset service columns) is kept as `index-v1-cards.html` for comparison.

### Inner page template (OCD, Types, ERP, ACT, Anxiety, Counsellor)

`A` hero (painting, H1 low-left, bold lede, three trust points, button, fit list, byline) → `B` emotional opening → body sections in B/C/F with one signature moment and one `E` → fees and the counsellor in B on `--linen` → FAQ in B → `G` closing → footer.

---

## 6. Navigation and footer (preserved structure, new skin)

### Header

This keeps the current site's layout exactly.
- **Order:** wordmark `unravel.` (Kufam, 32px, the full stop kept as its own span) left; primary nav; "Book a consultation" button right.
- **Desktop nav (1160px and up):** OCD Therapy · Anxiety Counselling · Approaches ▾ (ACT therapy, ERP therapy, EMDR therapy) · About ▾ (What to expect, Meet Theekshitha) · Fees · OCD types · Blog.
- **Below 1160px:** "Book a consultation" and a **Menu +** toggle (`aria-expanded`, `aria-controls="site-menu"`).
- **Dropdowns** stay as `<details>`/`<summary>`, which work without JavaScript. Close on Escape and when clicking outside.

New skin:
- **Over a painting hero:** the header is transparent. The wordmark and links take the hero's type colour (charcoal on light skies).
- **After 80px of scroll:** the header becomes ivory at 92% opacity with a 12px backdrop blur and charcoal text, and its height eases from 88px to 72px.
- **Dropdown panel:** ivory, 4px radius, 8px padding, hover rows in `--sky-pale`, no shadow heavier than `0 8px 24px rgba(37,37,37,.08)`.
- **Book button:** 1px charcoal outline (or ivory on dark), 4px radius. It fills charcoal on hover.

### Mobile menu (`#site-menu`)

Structure preserved:
- **Top row:** wordmark and a × close button.
- **Links:** OCD Therapy, Anxiety Counselling; an **Approaches** group (ACT, ERP, EMDR); an **About** group (What to expect, Meet Theekshitha); Fees, OCD types, Blog & resources.
- **Booking:** "Book a free consultation".
- **Note:** "Virtual care for adults in Vancouver and across BC".

New skin: a full-screen `--graphite` panel with ivory type. Top-level links are Kufam 28px; group labels are Overpass 15px `--sky-soft`. Focus is trapped while open, and the body doesn't scroll behind it.

### Footer

This keeps the current structure on `--graphite`:
1. **Intro:** the wordmark, then "OCD and anxiety counselling. / Online, for adults across British Columbia."
2. **Directory:** two columns of five links: OCD Therapy, Anxiety Counselling, ACT, ERP, EMDR / What to expect, Counsellor, Fees, OCD types, Blog.
3. **Contact:** Book a free consultation, (825) 435-7577, Contact, theekshitha@unravelcounselling.com.
4. **Bottom row:** © 2026 Unravel Counselling · Instagram · Privacy · Artwork credits · Analytics preferences.

The closing painting (G) runs directly into the footer, with no rule between them.

---

## 7. Components

- **Primary button.** Charcoal fill, ivory text, 4px radius, 52px tall, 0 28px padding, Overpass 16px. On a painting or red ground it inverts to an ivory fill with charcoal text. Labels come from the copy ("Book a free 20-minute consultation"), with no arrows. Hover darkens or lightens 6%; press scales to 0.98.
- **Text link.** Charcoal text with a 1px `--sky` underline at a 0.22em offset. On hover the underline becomes 2px charcoal. On dark grounds, ivory text with a `--sky-soft` underline.
- **Focus.** 2px charcoal outline with a 2px offset plus a 4px `--sky-pale` halo, or an ivory outline on dark and red. Always visible on keyboard focus.
- **Trust points** (the three bolded lead-ins in each hero): a simple list, with the lead-in in Overpass 600 and no icons.
- **Byline:** Overpass italic 15px, `--ink-muted`, with the name linked to `/counsellor/`.
- **FAQ:** each question an H3 (Kufam 500) with its answer visible below. Items are separated by space plus a `--rule` hairline. No accordions, as the copy specifies.
- **Fees block:** a definition list, prices in Kufam 26px and descriptions in Overpass, with plain-text fees for search and AI readers.
- **Citations:** inline links in the sentence, such as (Twohig et al., 2018). No footnote markers.
- **Crisis line:** Overpass 15px, ivory or charcoal at full contrast (never muted), always in the closing section, above the footer.
- **Video** (homepage section 2): a poster frame from the video, a custom play button (ivory circle with a charcoal triangle), and captions required. The title and alt text are "Theekshitha Vadladi introduces Unravel Counselling". It never autoplays with sound.

---

## 8. Motion

The principle: **motion should feel like weather moving, never like the page moving you.**

- **Native scrolling only.** No smooth-scroll library, no scroll snapping, no hijacking.
- **One load moment per page.** The hero painting settles in (scale 1.04 → 1, opacity 0 → 1, 1200ms). The heading lines then rise 16px and fade in, staggered 90ms. Nothing else animates on load.
- **Reveals.** Only H2s and paintings reveal on entry: opacity 0 → 1 and translate 12px → 0, over 700ms, once. Body paragraphs simply appear. Never animate every block.
- **Parallax.** Painting layers shift −6% to +6% of their height, scrubbed to scroll. Foreground text never parallaxes.
- **Sticky compositions** (kit C, ERP first month). The art uses `position: sticky`, and the text scrolls normally. Nothing is pinned with a scroll spacer longer than 150vh.
- **Drift** (kit D). Lines translate horizontally 10–25vw in alternating directions, scrubbed to the band's own scroll progress. Below 768px they stack as a static list.
- **Horizontal scrolling.** It is used only where content is a set to browse: the OCD Types theme index and the ACT "same shift" examples on mobile. It uses native `overflow-x: auto` with visible edge hints, never scroll-jacked.
- **Easing and duration.** `cubic-bezier(.22,.61,.36,1)`, 500–900ms for reveals and 200ms for hovers.
- **`prefers-reduced-motion: reduce`** turns off parallax, drift, video growth and load sequences. Everything renders in its final state.
- **Tooling.** CSS scroll-driven animations where supported, falling back to a small IntersectionObserver and GSAP ScrollTrigger only for the scrubbed scenes. Total JavaScript budget is about 40KB gzipped.

---

## 9. Art direction

### Visual language (taken from the supplied cloud painting)

- **Medium.** Soft oil or gouache with visible, fine brush grain. Edges are slightly lost in the haze, nothing is vector-crisp, and there is no photographic texture.
- **Light.** A low, late-afternoon sun from one side. Clouds are lit from below in peach, apricot and soft coral, and their tops cool into lavender-white.
- **Sky.** Cerulean (≈ #7FA5CB) at the top, easing through `--sky-soft` and `--sky-pale` to a warm sand haze at the horizon (≈ #F1D9B5).
- **Composition.** A low horizon, or none, and **60–80% open sky**. Every painting has one calm area large enough for a heading block.
- **Surrealism.** It stays quiet: one impossible thing per scene, presented as if it were ordinary. No melting clocks, galaxies or floating heads.
- **People.** When a figure appears, it is small, seen from behind or in profile, and simply dressed in ivory, sand or soft blue. Never a face, never distress, never a "therapy" pose.
- **Never:** stock photography, hands holding hands, lotus, leaves, pebbles, brains, puzzle pieces, sunrise-over-mountains wellness clichés, or any text in images.

### Per-page art briefs (each image says something about the page's experience)

| Page / place | Scene | What it means |
|---|---|---|
| Home hero | **The supplied painting**, widened to 16:9 by outpainting more sky and sand at the sides, and upscaled to 2880px wide | The hour where the mind isn't scanning |
| Home, "OCD, anxiety, or both?" | Two empty doorframes standing a little apart on pale sand, each opening onto the same sky, with peach clouds behind | Two doors, one place; you don't need to know which yet |
| Home, "Why Unravel" (sticky) | A single cloud resting low over a calm sea, its reflection perfectly still | Steadiness; a clear shape to the work |
| Home close | A small figure sitting at the waterline at golden hour, with one cloud drifting low enough to touch | Ready-ish is enough |
| OCD hero | One peach cloud caught on a long thread that runs down to the sand, the thread starting to come loose | A thought that won't leave, starting to unravel |
| OCD loop | A path in the sand that curves back on itself under an endless sky | The cycle, and the way out of it |
| OCD types hero | An open plain with a few ordinary things far apart (a chair, a doorway, a small table), each with its own small cloud above it | OCD finds whatever matters most |
| ERP hero | Flat stepping stones laid into still, shallow water, leading toward a low bank of peach cloud | Gradual approach, one step at a time |
| ERP first month (sticky) | The same stones; the light warms from blue hour to golden over four states | Progress you can see |
| ACT hero | A vast sky holding a grey-violet storm cloud and peach fair-weather clouds at once, with a tiny figure watching | You are the sky; weather passes |
| Anxiety hero | A figure walking along a beach, with footprints in the sand already ahead of them | A mind always one step ahead |
| Anxiety, "high alert" | A tall, thin cloud standing upright like a column, slowly softening at its top | The body's alarm easing |
| Counsellor | **Photograph only** (supplied headshot), never composited into art | A real person |

**Production notes (Recraft, later):**
- Create one saved Recraft style from the cloud painting so every image shares its texture and palette.
- Generate at 16:9 for heroes and 4:5 or 3:2 for inset paintings, then upscale to at least 2880px on the long edge.
- Export AVIF and WebP at 640, 1024, 1600, 2400 and 2880 widths.
- Every painting gets an artwork-credits entry, and empty `alt=""` when purely atmospheric. Decorative paintings must never carry information the text doesn't.

---

## 10. Photography

- **Headshot** (`assets/photos/theekshitha-headshot.webp`, 1136 × 1385). It is shown rectangular at 4:5 with a 2px radius. Its own warm off-white backdrop sits naturally on `--ivory`, so there is no frame and no arch mask.
- **Placement:** left of the reading column, offset upward by about 10% of its height against the H2, for an asymmetric, editorial feel.
- **Alt text:** "Theekshitha Vadladi, counsellor at Unravel Counselling".

---

## 11. Quality floor (every page)

- **Responsive** at 375, 768, 1024, 1160 (the nav switch), 1440 and 1920.
- **Accessibility:** WCAG 2.2 AA contrast, visible focus, a skip link, landmarks, one H1, and headings in order.
- **Copy rules carried over:** FAQ answers visible; fees, eligibility and the booking link as plain text; the crisis line on every page.
- **Performance:**
  - The hero painting is preloaded and responsive (`srcset`/`sizes`); everything else lazy-loads.
  - Fonts are subset and preloaded.
  - Targets: Largest Contentful Paint under 2.5s on 4G, no layout shift from the header or fonts.
- **Analytics:** Google Analytics and Clarity load only after consent, using the existing banner. Restyle it to ivory with charcoal text, 4px radius, and equal-weight Allow / Decline buttons.

---

## 12. CSS tokens (starting point)

```css
:root {
  --ivory: #F8F4EE;  --charcoal: #252525;  --graphite: #2E2E2E;
  --linen: #ECE8E1;  --deep-red: #85181D;
  --sky: #8FB2D6;    --sky-soft: #A9C3DD;  --sky-pale: #CCDAE6;
  --ink-muted: rgba(37, 37, 37, .72);      --rule: #DDD6CB;

  --font-display: "Kufam", "Trebuchet MS", sans-serif;
  --font-body: "Overpass", "Helvetica Neue", Arial, sans-serif;

  --fs-h1: clamp(2.25rem, 1.5rem + 3.2vw, 4rem);
  --fs-statement: clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem);
  --fs-h2: clamp(1.75rem, 1.3rem + 1.6vw, 2.625rem);
  --fs-h3: clamp(1.3125rem, 1.15rem + .6vw, 1.625rem);
  --fs-body: clamp(1.0625rem, 1rem + .25vw, 1.125rem);
  --fs-small: .9375rem;

  --margin: clamp(20px, 5vw, 80px);
  --gutter: clamp(16px, 2vw, 32px);
  --section: clamp(96px, 12vw, 192px);
  --measure: 36rem;

  --radius-ui: 4px;   /* buttons, dropdown, banner */
  --radius-art: 2px;  /* inset paintings, portrait */
  --ease: cubic-bezier(.22, .61, .36, 1);
}
```

---

## 13. Open items

1. Done: the painting was extended to 16:9 with Recraft (outpaint, then side clouds erased to open sky), upscaled to 4096px and exported as `assets/art/hero-sky-{640…2880}.webp`.
2. The intro video is no longer used on the homepage (the portrait swap replaced it). It could go on the Meet Theekshitha page.
3. Homepage red is confirmed on "Why people choose Unravel". The other pages’ placements in §1 are still a proposal.
4. Recraft art for the briefs in §9 is to be generated after approval.

**Motion and weight update, Dec 9 2026.** Navbar dropdowns unfold from the top (clip, fade and a short drop, links settling in turn) and fold closed quickly; `js/site.js` holds the details open until the fold ends. Accordions open in about .5s with the answer fading in while the panel opens (the old .7s open with a delayed fade read as laggy). Quoted thoughts (homepage ring, `.loop__thoughts`, `.hair-pairs`, the OCD types voice lines) are Newsreader 500; the font link loads Newsreader 300–500. Inline `.thought` stays 400. The script link is versioned like the stylesheet (`site.js?v=N`).

**Spacing, booking box and polish, Dec 9 2026.** One spacing scale in `:root` replaces the per-section values: `--section` (80–144px between sections), `--band` (88–160px inside red bands), `--gap-m` (56–88px between blocks in a section), `--gap-s` (36–52px from a heading block to its content, and from content to its button or closing line) and `--gap-xs` (20–30px from a small heading to its content). A heading and its own lede always use the h2 margin (.7em). The OCD page has a "Let's find out together" booking panel (`.book-box`, linen fill, no border or shadow) after the themes list. The ACT hero hook now carries the whole opening passage (`.hero__hook--long`). Polish: balanced line breaks on centred paragraphs, hanging opening quotes, no tap flash on phones, 2px corners on the portrait.

**Header and anxiety page, Dec 10 2026.** The header (wordmark, links and "Book a consultation") stays fixed in view on every page; it no longer tucks away while scrolling down. On the anxiety page, the Statistics Canada figure, "That last group matters most." and the Arch et al. (2012) trial sentence were removed at the owner's request.
