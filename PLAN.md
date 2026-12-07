# Build Plan: Broker Segment Page

Breakdown of the Figma design (`dat.com_broker.fig`) into tickets, user stories and tasks.

## Source

- Design file: `dat.com_broker.fig` in the repo root, read directly from the file.
- Frames: `1440px`, `960+`, `360 -`, plus a `Prototype` frame that shows what stays fixed on scroll.
- Content: `data/content.json` (stands in for a CMS response).
- Tokens: `styles/tokens.css`.

## Layout reference

| | 1440 | 960+ | 360- |
|---|---|---|---|
| Side padding | 112px | 44px | 16px |
| Section vertical padding | 120px | 88px | 48px (features 56px) |
| Content width | 1216px | 872px | 328px |
| Nav height | 64px | 64px | 76px |
| Sticky bar height | 120px | 136px | 236px |

Type styles used (size / line height):

| Use | Desktop | Phone |
|---|---|---|
| H1 (hero) | 60 / 72, black weight (48 / 56 at 960) | 34 / 36 |
| H2 (features heading) | 34 / 36, bold | 20 / 24, black weight |
| H3 (spotlight, form heading) | 24 / 28, black weight | 24 / 28 |
| Card title | 20 / 24, black weight | 16 / 22 |
| Body | 16 / 22 | 14 / 20 or 16 / 22 |
| Hero paragraph | 16 / 22 | 16 / 22 |

Read sizes from the text style a layer is linked to, not the size stored on the layer. Some layers keep an old size (for example 18px on the hero paragraph) that Figma no longer shows because the linked style overrides it. The same goes for fills: the hero button stores a solid blue but is linked to a gradient style.
| Small (consent, sticky bar text) | 14 / 20 | 14 / 20 |

## Tickets

Build order: 1 first, then 2 to 8 in any order, then 9 and 10. 11 is extra credit, done last if time allows.

### 1. Foundation (blocks everything else)

*As a developer, I want the page shell, tokens and content wired up so that every section builds on the same base.*

- [x] Styling with Tailwind v4 (already in the starter). Reasoning is in `SPEC.md` under "Assumptions & trade-offs"
  - In `app/globals.css`, import `styles/tokens.css`, then map the tokens right below it:
    ```css
    @import "tailwindcss";
    @import "../styles/tokens.css";

    @theme inline {
      --color-primary-500: var(--color-primary-500);
      /* ...every --color-*, --font-weight-*, --radius-* token */
      --font-sans: var(--font-family-base);
      --text-300: var(--font-size-300);
      /* ...every --font-size-* token */
    }
    ```
  - Add the layout table's values as named theme spacing and breakpoints (`tablet` 960, `desktop` 1440) instead of arbitrary values like `px-[112px]`. Done: Tailwind's default breakpoints are removed; `px-gutter` and `py-section` read variables that switch at each breakpoint
  - Add `--color-surface-dark` and `--color-error` (see Token gaps) to the theme the same way
  - Remove the starter's Geist font and `prefers-color-scheme: dark` override from `globals.css`
  - Keep semantic class names on section roots (`hero`, `spotlight`, `authority-form`) alongside the utilities, so the markup still reads clearly
- [x] Load `data/content.json` server-side (no client fetch, so no CORS issue). Done in `lib/content.ts`: typed, imported at build time, marked `server-only`
- [x] Page container and breakpoints using the layout table above. Done: `page-container` utility in `globals.css`; measured 328 / 872 / 1216 at 360 / 960 / 1440, capped and centered above 1440
- [x] Shared Button component. Done: `components/Button.tsx`, values from the Figma Button component set (10px bold uppercase, 1.5px tracking, fully rounded with `--radius-rounded`; nav uses `size="md"` for 12px). Submit uses a `submit` variant (12px, 5% tracking, 22px line height) matching the different component the form uses in the file
  - Primary: "Gradient/Blue 5" fill (`primary-500` to purple, left to right), light text, 36px tall, padding 8 / 24. Every primary button on the page overrides the component's solid fill with this style; the form's Submit is a different component and stays solid
  - Outline (nav Login): 1px light border, transparent fill
  - Ghost (sticky bar "Learn more"): text only, padding 8 / 0
  - Hover `primary-400`, pressed `primary-700`, keyboard focus 4px `primary-200` ring (`--border-weight-focus`)
  - Ghost hover: text shifts to `neutral-100` (the prototype swaps to `primary-300`; pick one and note it)
- [x] Section divider: 1px `neutral-200`, inset 62px on desktop, 48px on tablet, 16px on phone. Done: `components/Divider.tsx`, measured 328 / 864 / 1316 at 360 / 960 / 1440. Goes above each spotlight and above the form
- [x] Export images from the Figma file to `public/` (hero image, three feature screenshots, spotlight background). Done: original PNGs in `public/images/`, served through `next/image` (WebP, sized per screen)
  - `hero.png`: hero
  - `load-board.png`: feature card 1 (Move Freight) and spotlight 1 (Load Board and Beyond) screenshot
  - `rateview.png`: feature card 2 (Optimize Your Business) and spotlight 2 (Market Insights) screenshot
  - `contract-bid.png`: feature card 3 (Get on the routing guide)
  - `spotlight-background.png`: background of both spotlight panels

### 2. Sticky header (static image)

*As a broker, I want navigation always in reach so that I can move around the site from anywhere on the page.*

- [ ] Static image of the nav bar at each frame size, as the brief allows. Building it for real is in Extra credit below
- [ ] Fixed to the top on scroll; offset anchor targets so the bar does not cover them

### 3. Hero

*As a broker, I want to see at once what DAT offers brokers so that I know I'm in the right place.*

Done: `components/Hero.tsx`. Measured at 360 / 960 / 1440: image 328 x 202, 405 x 249, 544 x 335; callout, padding and colors match the frames; no console errors.

- [x] Background: white with two blurred `primary-100` shapes (top left and bottom right). Done: blurred ellipses sized and placed per frame; the right one is pinned to the bottom right corner
- [x] Two columns on desktop: 624px text, 544 x 335 image, gap 48px; padding 88 / 112. Done: the columns keep the frames' proportions between 960 and 1440 instead of jumping
- [x] H1 "Solutions for Freight Brokers", then the intro paragraph, gap 24px
- [x] Authority callout
  - `primary-050` box, radius 4px, padding 24 / 16, gap 16px
  - 40px round `primary-100` icon holder with a 24px bank icon (the Material icon the file uses, inlined in `components/icons.tsx`, in `primary-500`)
  - Two lines of 16 / 22 text in `primary-700`: the first bold, the second regular
  - Primary "Get started" button on the right
- [x] "Get started" scrolls to the authority form (`#get-authority`). Smooth scroll, turned off for visitors who ask their system for reduced motion. Works once the form exists (Ticket 6)
- [x] Tablet: 435px text, 405 x 249 image, gap 32px, padding 56 / 44
- [x] Phone: stacked; callout button goes full width under the text; image last (327 x 201)

### 4. Features: "Broker freight with confidence"

*As a broker, I want a quick summary of the main benefits so that I can judge fit in seconds.*

Done: `components/Features.tsx`. Measured at 360 / 960 / 1440: panels, image insets and text positions match the frames to the pixel; no console errors.

- [x] Centered H2 (34 / 36 bold); left-aligned 20 / 24 black on phone. Gap to the cards 37px, 32px on phone
- [x] Three cards, gap 24px
  - Screenshot on a `neutral-050` panel, radius 8px (390 x 238 desktop, 275 x 182 tablet, 328 x 205 phone), image centered inside with the frames' insets
  - Title 24px below the panel, description 16px below the title (8px on phone)
  - Title 20 / 24 black, description 16 / 22; phone 16 / 22 and 14 / 20
  - Card 3's image is cropped in Figma to its top 84%; `contract-bid.png` is cropped to match
- [x] Three columns on desktop and tablet; the panels keep their shape between frames
- [x] Phone: the cards sit in one row wider than the screen (328px cards, 40px gap), so it's a horizontal swipe row that snaps one card at a time. Native scrolling gives the smooth swipe-to-pan. The rubber band at both ends is done in `SwipeRow` (Android only stretches): past the first or last card the row follows the finger with growing resistance, reaching its 40px limit after 150px of pull and stopping there, and springs back on release. The browser's own edge effect is off (`overscroll-x-none`), so the band looks the same on Android and iOS and edge swipes can't trigger the back gesture. Each card is as wide as the content column (328px on a 360px screen, as designed), so no other card peeks in at any phone width. Three page dots under the row (not in the design; 24px tap targets per WCAG 2.2 AA 2.5.8, so 16px apart) highlight the card in view in `primary-500`; tapping a dot scrolls to that card. Dots are hidden from 960 up. `components/SwipeRow.tsx`
- [x] Section padding 120 / 88, and 56px on phone

### 5. Product spotlights

*As a broker, I want to see what the products look like so that I can research before talking to sales.*

- [ ] One reusable component driven by `mediaPosition` ("Load Board and Beyond" media right, "Market Insights" media left)
- [ ] Text column 439px: title, description, then three benefits (24px check-circle icon, bold 16 / 22 text, 16px between rows)
- [ ] Media 705 x 461: dark rounded panel (radius 8px) with a background image and the screenshot inset
- [ ] Gap 72px between text and media; text vertically centered
- [ ] Tablet: 351px text, 449 x 320 media
- [ ] Phone: media first (328 x 236), then text, for both spotlights
- [ ] Divider line above each spotlight

### 6. Authority form

*As a broker without authority, I want to request it on this page so that I don't have to call anyone.*

- [ ] Section id `get-authority`; centered 576px column; heading "Get Your Authority" centered
- [ ] Eight fields from `content.json`, two columns (24px column gap, 29px row gap); one column on phone
  - First Name, Last Name, Email, Phone, Company Name (required)
  - Company Type, State, Transportation Role (selects, optional)
- [ ] Field: 56px tall, 16px padding, white fill, label shown inside the field at 16 / 22 in `neutral-500`
- [ ] Field states
  - Default: 1px `neutral-400` border
  - Hover: 1px dark border (`#192129`)
  - Focus: 2px `primary-500` border
  - Filled: label floats to the top border at 12 / 16
  - Error: red border and label (`#e10600`), helper text 12 / 16 under the field
- [ ] "Authority Needed?" group: Trucker, Broker, Other; 16px square checkboxes, 14 / 20 labels, 32px apart in a row; stacked 16px apart on phone
- [ ] Consent text 14 / 20
- [ ] Full-width Submit button, 36px tall
- [ ] Native required and type validation; submit goes nowhere, per the brief
- [ ] Option lists for the three selects are not in the design or `content.json`; supply sensible ones (US states, etc.) and note it

### 7. Sticky "Get started today" bar

*As a broker, I want the next step always visible so that I can act when I'm ready.*

- [ ] Dark bar (`#192129`) fixed to the bottom of the viewport, padding 32 / 56
- [ ] Heading 24 / 28 bold and one line of 14 / 20 text, both in `neutral-050`
- [ ] "Learn more" (ghost) and "Request a demo" (primary) on the right, gap 24px
- [ ] Tablet: 20 / 24 heading, text wraps to two lines
- [ ] Phone: stacked, padding 24px, full-width buttons, primary first
- [ ] Add bottom page padding equal to the bar height so it never covers the footer

### 8. Footer (static image)

*As a visitor, I want the standard footer links so that I can find company and support pages.*

- [ ] Static image of the footer at each frame size, as the brief allows. Building it for real is in Extra credit below

### 9. Responsive and accessibility pass

- [ ] Compare against all three frames at 1440, 960 and 360
- [ ] Check widths between the frames (for example 600px and 1200px) so nothing breaks in the gaps
- [ ] One H1, ordered headings, `header` / `main` / `footer` landmarks
- [ ] Labelled fields; `fieldset` and `legend` for the checkbox group
- [ ] Keyboard pass with visible focus on every control
- [ ] No console errors

### 10. Docs

- [ ] `README.md`: prerequisites and run steps
- [ ] `SPEC.md`: AI prompts, token judgment calls, interaction decisions, assumptions

### 11. Extra credit: build the header and footer

Only after 1 to 10 are done. Replaces the static images from tickets 2 and 8.

- [ ] Header
  - Desktop bar: 64px, dark (`surface-dark`), padding 48px, logo left
  - Links: Products, Solutions, Resources (each with a chevron), Contact; 20px, gap 48px
  - Search icon, Login (outline), Sign up (primary), gap 16px between the buttons
  - Tablet: same layout, 16px links, 16px gaps, 24px side padding, smaller logo
  - Phone: 76px, logo plus menu icon only, 16px padding
  - Decide dropdown, search and phone menu behavior (not designed) and record it in `SPEC.md`
- [ ] Footer
  - 651px tall on desktop, `neutral-1000` background, padding 48 / 96
  - Built from `content.json`: four link columns, social icons, app download, legal links, copyright

## Design issues to decide

| Issue | What the file shows | Recommendation |
|---|---|---|
| H1 size | Resolved: the 34px on the 1440 layer is a stale value; its linked text style is 60 / 72. The 960 frame's style is 48 / 56 | Built from the linked styles |
| Stale phone copy | Two phone feature cards have leftover text ("Make & send awards") | Use `content.json` |
| Phone feature card styles | On phone, cards 1 and 2 use 16 / 22 titles and 14 / 20 text; card 3 uses the desktop 20 / 24 and 16 / 22 | All three use cards 1 and 2's styles, so the row is consistent |
| No hint the phone row scrolls | With 328px cards and a 40px gap, the second card starts at 384px, off a 360px screen, so nothing shows there is more to swipe | **Decided:** one full-width card at a time with no peeking, and page dots under the row |
| Nav active state | The design highlights Products; `content.json` marks Solutions as current | Follow the JSON |
| Tablet nav label | The tablet nav component says "Support"; the page overrides it to "Contact" | Use "Contact" |
| Phone sticky bar | 236px tall, about a third of a phone screen | Consider a compact version; note it in `SPEC.md` |
| Checkboxes or radios | "Authority Needed?" uses checkbox components | Keep checkboxes (multiple selections allowed as drawn) |
| Field labels | Form fields in the design all read "Label" | Use the labels in `content.json` |
| Missing tablet divider | The 1440 and 360 frames have a divider between the two spotlights; the 960 frame doesn't | Show it at every width, for consistency |

## Token gaps

A "nearest token choice" means picking the token in `styles/tokens.css` closest to a value the design uses but the token file lacks, instead of hardcoding the design's exact value. The brief scores both visual accuracy and token usage, and these four values are where the two pull against each other. Record each decision in `SPEC.md`.

| Design value | Used for | Closest token | Trade-off |
|---|---|---|---|
| `#192129` | Nav, sticky bar, spotlight panel | `--color-neutral-800` (`#2d3943`, dE 11.1) is lighter; `--color-neutral-1000` (`#0a0d10`, dE 10.0) is darker | **Decided:** surfaces use `neutral-800` through the alias `--color-surface-dark`, so the sticky bar stays distinct from the `neutral-1000` footer |
| `#192129` | Body text, field hover border | `--color-neutral-1000` | **Decided:** `neutral-1000`; near-black text on white looks the same |
| `#e10600` | Field error state | None; there is no red in the tokens (nearest is dE 106 away) | **Decided:** new value `--color-error`; 4.97:1 on white passes WCAG AA |
| `#9900e0` | End of the "Gradient/Blue 5" style on the hero and sticky bar buttons (starts at `primary-500`) | None; no purple in the tokens | **Decided:** new value `--color-gradient-blue-end`. Hover and pressed keep the component's solid `primary-400` / `primary-700`. The gradient is blended in sRGB, as Figma does |
| Sequel Sans | All text | `--font-family-base` (system font stack) | Text widths and line wraps will differ slightly from the design |

Both live in `app/globals.css`, leaving `tokens.css` untouched. `--color-surface-dark` is an alias that points at an existing token (no new raw value); `--color-error` is the only genuinely new value. Reasoning is in `SPEC.md` under "Design token usage".

## Performance decisions

Choices made along the way that keep the page fast. Each one is measured or checked, not assumed.

| Decision | Effect |
|---|---|
| Images served through `next/image` | The PNGs from the Figma file are converted to WebP at the size each screen needs. The 1.5MB spotlight background loads as about 24KB on a phone and 50KB on desktop |
| `content.json` read on the server (`lib/content.ts`, marked `server-only`) | The page is rendered to HTML at build time. The JSON is never sent to the browser and there is no fetch on load. Checked: it does not appear in the client JavaScript |
| Starter's Geist fonts removed | The tokens use the system font stack, so the page downloads no font files and text shows immediately |
| Server components by default | Sections ship no JavaScript of their own. The only client component so far is the small phone swipe row (`SwipeRow`), which tracks the card in view with an `IntersectionObserver` rather than a scroll listener |
| Tailwind | Only the classes the page uses end up in the CSS file |
| Layout values switch through CSS variables (`--page-gutter`, `--section-space`) | One class per element (`px-gutter`, `py-section`) instead of a class per breakpoint, so the markup and CSS stay smaller |
| Unused starter files removed | The five starter SVGs in `public/` are gone |
| Hero image uses `preload` | It's the largest thing on screen when the page opens, so the browser starts fetching it from the `<head>` instead of waiting to find the `<img>` |
| Icons inlined as SVG | The few Material icons the design uses are copied in as small SVGs instead of installing an icon package |
