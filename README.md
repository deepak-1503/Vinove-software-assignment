# Vinove Software — Front-End Assignment

ValueCoders "Team Extension" landing page, hand-coded from the supplied Figma design.

**Live demo:** _add your deployed URL here_
**Design:** [Assignment-Vinove (Figma)](https://www.figma.com/design/vvIsYoJIFNl4hiBrdQtCm2/Assignment-Vinove)

---

## Stack

| | |
|---|---|
| Markup | Semantic HTML5 |
| Styles | Hand-written CSS — custom properties, Flexbox, CSS Grid. No framework. |
| Scripts | jQuery 3.7.1 |
| Build | None. Static files — open `index.html`. |

No preprocessor or bundler. The brief asked for HTML, CSS and JavaScript/jQuery,
so the output is exactly what ships.

## Running it

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly also works.

## Structure

```
.
├── index.html          # single page, one comment banner per section
│                       # opens with an inline SVG icon sprite (<symbol> set)
├── css/
│   └── style.css       # tokens → reset → base → components → sections → breakpoints
├── js/
│   └── main.js         # nav, scroll-spy, marquee, 2 accordions, form validation
└── assets/img/         # real client/hero artwork + placeholder SVGs — see "Assets"
```

`style.css` opens with a `:root` token block. Every colour, font size, spacing
step and container width lives there; nothing downstream hard-codes a value.

## Sections, in page order

1. Header — logo, nav, search field, "Get an Estimate"
2. Hero — rating pill, headline, partner badges, floating stat cards
3. Marquee — infinite scrolling fact ticker
4. Trusted by — nine client logos with rules either side of the heading
5. The Engagement — two-column copy + "What is staff augmentation?" card
6. How it works — dark section, four expandable detail blocks
7. Engagement model comparison — four-column table, Team Extension highlighted
8. Onboarding — six numbered steps with dashed connectors
9. Stats band — "Scale Your Team, Not Your Hiring." + three metric cards
10. Proof — two case-study cards with three metrics each
11. FAQ — six-item accordion, third open by default (as designed)
12. CTA band — centred closing call to action
13. Book Free Consultation — split layout, contact sidebar + form with captcha
14. Footer — four office cards, five link columns, social, copyright bar

## Responsive behaviour

Type scales fluidly with `clamp()` between 375px and 1440px rather than jumping
at each breakpoint.

| Width | Behaviour |
|---|---|
| `> 1100px` | Full desktop — 3-up steps, 2-up cases, 8 logos, 5 footer columns, 4 office cards |
| `≤ 1100px` | Logo row to 4-up, nav spacing tightens |
| `≤ 992px` | Nav collapses to a hamburger drawer; hero, stats, engagement, how-it-works and FAQ all stack; steps to 2-up; consultation to one column |
| `≤ 768px` | Steps and cases to single column, stat cards stack, hero floating chips hidden, form to one column |
| `≤ 480px` | Full-width buttons, partner badges and award badges to 2-up, footer to one column |

The comparison table keeps a `900px` minimum and scrolls inside its own
`overflow-x: auto` wrapper, so the page body never scrolls sideways.

## Interactions

- Mobile drawer — `aria-expanded`, Escape to close, closes on link tap and on resize past 992px, body scroll locked while open
- Sticky header that gains a shadow once scrolled
- Scroll-spy active nav link
- Marquee — the list is cloned in JS so `translateX(-50%)` loops seamlessly; pauses on hover
- "How it works" accordion — multi-open (independent detail blocks)
- FAQ accordion — single-open, matching the design
- Form — inline validation, arithmetic captcha with refresh, filename readout on upload, focus moved to the first invalid field

## Accessibility

- Landmarks throughout, one `h1`, ordered heading levels
- Skip-to-content link
- Visible `:focus-visible` rings, never removed
- Every image has `alt` (empty for decorative) plus `width`/`height`
- Form errors announced through `role="status"`
- Icon-only controls keep their 26–28px visual size from the design but carry a 44px touch target via a transparent `::after` overlay
- `prefers-reduced-motion` disables transitions, the marquee animation and smooth scrolling

## Performance

- No CSS or JS framework beyond jQuery
- The one photograph ships as WebP (84 KB); everything else is SVG or a trimmed
  PNG, so the whole `assets/img/` folder is well under 300 KB
- Dimensions on every image to prevent layout shift
- `loading="lazy"` below the fold
- Scroll handler throttled with `requestAnimationFrame`
- Fonts preconnected

## Assets

**Real artwork (supplied):**

| File | Source | Preparation |
|---|---|---|
| `hero-engineer.webp` | figure cut-out | empty top band trimmed off the alpha; bottom **9.5% cropped away** (see below); scaled to 960w, WebP q86 — 74 KB vs 776 KB as PNG |
| `avatars.png` | avatar strip | flat `#102668` background flood-filled to transparent so the ring gaps read as the card gradient, then trimmed |
| `client-yale.png` · `client-dubai-police.png` · `client-kuwait-police.png` · `client-panasonic.png` · `client-infosys.png` · `client-kia.png` · `client-hitachi.png` · `client-orange.png` · `client-who.png` | nine client marks | trimmed to its own ink bounding box, then **padded onto one shared 440×200 canvas** so every cell in the logo row renders at exactly the same width, height and spacing |
| `case-fintech.webp` · `case-health.webp` | four phone mockups | front handset cut out of each 4000×3000 mockup and paired on a brand-colour panel (periwinkle for SaaS/FinTech, navy for ISV/Healthcare), cropped at the panel's bottom edge |
| `flag-usa.png` · `flag-uk.png` · `flag-uae.png` · `flag-india.png` | office flags | scaled to cover and masked to a 96px circle, so the rectangular and already-circular sources match |

Aspect ratios across those nine run from 6.3:1 (Yale) to 0.9:1 (Kuwait Police).
Rather than let each file set its own box, every mark is centred on the same
440×200 canvas, so all nine render identically — measured at 121×55 on desktop
and 96.8×44 on phones, one value across the whole row. A 6:1 wordmark still
cannot carry as much ink as a square crest without being distorted, so the
*marks* differ in visual weight even though the *cells* do not.
The row's `grayscale(1)` filter was dropped now that the marks are real
colour artwork — it is one line in `.trusted__logos img` if you want it back.

**Icons** are an inline SVG sprite at the top of `index.html` — thirteen
`<symbol>`s covering the two hero chips, the three contact links, the three
trust rows and the five social marks. Inline rather than files because a
`<use>` reference takes `currentColor`, so one glyph serves the light sidebar
and the dark footer, and it costs no extra request.

**The four hero partner badges are markup, not images.** An SVG loaded through
`<img>` is a sandboxed document that cannot reach the page's webfont, so those
badges were rendering in Arial on a white card. As HTML they take Figtree and
sit on the hero ground; the Microsoft four-square is drawn with four
`linear-gradient` backgrounds and the AWS smile with a bottom-radius arc, so
neither needs an asset.

**Still generated SVG placeholders** — the Figma file was supplied as flattened
frame images, so these were not extractable. Drop Figma exports in at the same
filenames and nothing else needs to change:

`logo.svg` · `badge-{cmmi,deloitte,great-place,retail}.svg` ·
`rev-{clutch,g2,goodfirms,sitejabber}.svg` ·
`partner-{microsoft,aws,google,clutch}.svg` (still used by the light
consultation sidebar, where the white card is correct)

## Assumptions

Where the design was ambiguous or unavailable:

1. **Font family.** The exact Figma face could not be read from flattened frames.
   `Figtree` is used as the closest Google Fonts match. It is a **one-line swap** —
   change `--font` in `css/style.css`. Confirm by clicking any text layer in Figma
   and reading the font name.
2. **Colour values** were sampled from the frame images rather than the inspect
   panel, so hex codes are very close but may be a shade or two off. All live in
   the `:root` token block.
   The "What is staff augmentation?" card carries a **3px blue rule on its top
   edge only**, with the ordinary hairline on the other three. Both widths are
   integers on purpose: the 1.5px border used at first rounded to a different
   number of device pixels per edge on fractional-DPR displays, which painted the
   top solid blue and the rest as a washed-out hairline.
3. **Section order** was confirmed against the frames — the dark
   "Scale Your Team, Not Your Hiring." band sits after the Onboarding section,
   between the six-step process and the Proof cards.
4. **Collapsed content.** Only "Team Composition" and one FAQ answer are expanded
   in the design. Copy for the other accordion panels is written in the same
   register as the visible text.
5. **Table copy.** The "Ramp speed / Team Extension" cell reads
   "Per-engineer, monthly" in the design — the same value as the Billing row.
   This looks like a copy slip in the source but is reproduced exactly as given.
6. **Case study copy.** The first card's body text mentions FreshThread and
   PixelCrayons, which do not match its own heading. Reproduced as designed
   rather than silently rewritten.
7. **Form** has no backend; submission validates, confirms and resets.
8. Footer text links keep the design's compact density rather than being padded
   to 44px, which would visibly change the footer.
9. **WHO mark.** The supplied file is cropped mid-wordmark ("World Healt… /
   Organi…"), so only the circular emblem is used — a truncated wordmark would
   read as a broken image. Swap in a full lockup export and the row picks it up
   with no CSS change.
10. **Kuwait Police** was supplied alongside the eight marks already in the
   build, so the logo row is nine wide rather than eight.
11. **The India flag was not supplied** — only USA, UK and UAE were. It is drawn
   to match the circular treatment of the other three. Replace
   `flag-india.png` with a real export and nothing else changes.
12. **Case-study art.** Four phone mockups were supplied for two cards, so each
   card pairs its two screens on one panel rather than leaving two unused. The
   panel colours are taken from the token set (`--blue-400` family for
   SaaS/FinTech, `--navy-700` family for ISV/Healthcare).
13. **Hero CTA size.** "Talk to Us" and "Book a Call" run at 52px rather than the
   42px shared by the in-page buttons, so they hold their own against the 66px
   headline. One line: `.hero .btn`.
14. **Social marks** are the footer's ground colour punched out of a grey disc,
   which is how the frame draws them — not a white glyph on grey. They invert to
   white-on-blue on hover.
15. **"Follow Us" sits in the Solutions column** and is allowed to run past it.
   The track is `minmax(0, 1fr)`, so the row overflows visually without widening
   the grid; that is the only way it reads as one line at the width the frame
   shows, since the row needs ~282px against a ~222px column.

## Layout accuracy

Page grid is taken from the frames: **1240px content with 100px page margins at
1440px**, i.e. `--shell: 1288px` including the 24px gutters. Hero element
positions were measured against the frame and land within ~5px:

| Element | Frame | Built |
|---|---|---|
| Brand | 100 | 100 |
| Nav links | 450–795 | 457–779 |
| Search | 920–1150 | 910–1129 |
| "Get an Estimate" right edge | 1340 | 1340 |
| Partner badges | 100–500 | 100–500 |
| "675+" card | 903–1090 | 903–1093 |
| "Code Quality" chip | 910–1057 | 908–1062 |
| "Debuggability" chip | 925–1075 | 924–1083 |

The hero photo is a cut-out sitting right with a circular backdrop behind it and
the three cards down its left edge, matching the frame — not a rounded image card.
It is sized from the band's **height**, not its width: the element is pinned to
the right and dropped `--sp-8` below its column so the figure stands on the
section's bottom edge at every desktop width, with `max-width` and `object-fit:
contain` guaranteeing it is never stretched. Where the width cap binds — around
1120px, when the copy column wraps taller — the slack falls as a letterbox at the
*top*, because `object-position` is `bottom right`; the figure never floats off
the fold.

The supplied cut-out runs to mid-thigh, and its last rows are the figure's dark
jeans: measured, they land within ~35 of the `--navy-900` hero ground, so the
bottom of the figure dissolved into the background and the photo read as ending
level with the CTA buttons. The bottom 9.5% is therefore cropped out of the
source, leaving a bottom edge at RGB ~171,181,198 — a clean cut against the navy
rather than a fade. The crop also shortens the file from 960x1304 to 960x1180, so
the same band height now renders the figure about 13% larger (measured head width
135px to 153px), which is why `max-width` has to clear the media column at 110%. Paint order is disc (auto) → stat card (`z-1`) →
photo (`z-2`) → the two chips (`z-3`), which is what puts the head across the
card's right edge and the chips over the laptop, as in the frame.

The disc behind the figure is a **solid** circle with a hard rim that closes
inside the band, not a glow. It began as a radial gradient fading to
`transparent` at 70%, which dissolves the rim — `border-radius` has nothing to
cut against, so the circle was effectively absent. Every stop is now opaque with
the last at 100%. Geometry is measured off the frame: 78% of the media column,
inset 18% from its left edge, putting the foot 188px clear of the marquee.

## Verification

Checked in-browser at 1440, 1280, 768 and 375px:

- No console errors; jQuery 3.7.1 loaded
- Zero horizontal page overflow at every breakpoint
- All 30 images resolve; none broken; all carry `alt` and dimensions
- Hero cut-out lands flush on the section's bottom edge at 1440, 1280 and 1000px,
  undistorted at each, and returns to normal flow below 992px
- Logo row: all nine marks measure one identical size — 121×55 desktop,
  96.8×44 phones; 9 columns above 1100px, 3 below — never an orphan row
- All thirteen sprite `<use>` references resolve (a broken one lays out at 0×0)
- Partner badges compute in Figtree, not the `<img>`-SVG Arial fallback, and
  share one height
- "Follow Us" and the five social marks stay on one line down to 375px
- Hero disc measures a 416px circle at (895, 285) with its foot 188px clear of
  the marquee — a closed shape sitting on the ground
- Client row order matches the frame: Yale, Kuwait Police, Dubai Police,
  Panasonic, Infosys, Kia, Hitachi, Orange, WHO
- Every logo's `width`/`height` attribute equals its real intrinsic size, so the
  reserved box is correct before decode
- Grid collapse confirmed per breakpoint by reading computed `grid-template-columns`
- Comparison table scrolls inside its wrapper, page body does not
- Marquee list cloned; captcha randomises; FAQ enforces single-open; how-it-works allows multi-open
- Form: 4 errors on empty submit, email and captcha messages correct, success path resets the form and reissues the captcha

Please give the mobile drawer's open state a look in a normal browser — the
preview environment used here resolves stylesheet styles once for the initial DOM
and does not re-resolve on class changes, so pure-CSS class states could not be
confirmed visually there.

## Browser support

Current Chrome, Firefox and Edge, plus mobile Safari and Chrome Android.
