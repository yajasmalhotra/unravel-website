# Unravel redesign (review copy)

A static preview of the redesigned site: the "quiet luxury" direction for the homepage and six inner pages. It sits outside `index.html` and `public/`, so the Vite build, the tests and the live site don't use it. Merging this folder changes nothing on unravelcounselling.com.

## Pages

| Path | Page |
| --- | --- |
| `/` | Homepage |
| `/ocd-therapy-vancouver/` | OCD therapy |
| `/anxiety-counselling-bc/` | Anxiety counselling |
| `/act-therapy-bc/` | ACT therapy |
| `/erp-therapy-bc/` | ERP therapy |
| `/ocd-types/` | OCD types guide |
| `/counsellor/` | Meet Theekshitha |

## View it locally

The pages use root paths (`/css/site.css`, `/assets/...`), so serve this folder as the web root:

```bash
cd redesign
python3 -m http.server 8080
```

Then open http://localhost:8080/.

## What's here

- `index.html` and one folder per inner page, with copy taken from the page drafts.
- `css/site.css`: one stylesheet for every page. The link is versioned (`site.css?v=N`); bump it on every page when the CSS changes.
- `js/site.js`: header behaviour, navbar dropdown animation, mobile menu, accordions, image fades and the light parallax. The link is versioned the same way.
- `assets/`: the sky painting and the portrait as responsive WebP files.
- `DESIGN.md`: the design system and a record of the decisions made for each page.

Moving these pages into the content-driven build (`content/`, `scripts/`, `public/`) is a separate step.
