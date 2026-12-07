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
| H1 (hero) | 60 / 72, black weight (48 / 56 at 960) | 34 / 36 in the frame; built to scale with the screen (see Ticket 3) |
| H2 (features heading) | 34 / 36, bold | 20 / 24, black weight |
| Spotlight heading (H2) | 24 / 28, black weight | 16 / 22 (the layer stores a stale 24) |
| Form heading | 24 / 28, black weight | 24 / 28 |
| Card title | 20 / 24, black weight | 16 / 22 |
| Body | 16 / 22 | 14 / 20 or 16 / 22 |
| Hero paragraph | 16 / 22 | 16 / 22 |
| Small (consent, sticky bar text) | 14 / 20 | 14 / 20 |

Read sizes from the text style a layer is linked to, not the size stored on the layer. Some layers keep an old size (for example 18px on the hero paragraph) that Figma no longer shows because the linked style overrides it. The same goes for fills: the hero button stores a solid blue but is linked to a gradient style.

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
  - Hover `primary-400`, pressed `primary-700`, keyboard focus 4px `primary-200` outline (`--border-weight-focus`)
  - Ghost hover: **Decided** `primary-300` (the prototype's choice; the component's `neutral-100` barely differs from the resting text). Reasoning in `SPEC.md`
- [x] Section divider: 1px `neutral-200`, inset 62px on desktop, 48px on tablet, 16px on phone. Done: `components/Divider.tsx`, measured 328 / 864 / 1316 at 360 / 960 / 1440. Goes above each spotlight and above the form
- [x] Export images from the Figma file to `public/` (hero image, three feature screenshots, spotlight background). Done: original PNGs in `public/images/`, served through `next/image` (WebP, sized per screen)
  - `hero.png`: hero
  - `load-board.png`: feature card 1 (Move Freight) and spotlight 1 (Load Board and Beyond) screenshot
  - `rateview.png`: feature card 2 (Optimize Your Business) and spotlight 2 (Market Insights) screenshot
  - `contract-bid.png`: feature card 3 (Get on the routing guide)
  - `spotlight-background.png`: background of both spotlight panels

### 2. Sticky header

*As a broker, I want navigation always in reach so that I can move around the site from anywhere on the page.*

- [x] Built for real instead of a static image (see Ticket 11)
- [x] Pinned to the top on scroll (`position: sticky`); `scroll-padding-top` (76px phone, 64px from 960) keeps anchor targets and focused fields clear of it. "Get started" lands the form exactly at the header's bottom edge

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
- [x] Phone H1 (revised): size scales with the screen, `clamp(28px, 10.8vw - 3.4px, 48px)`, so the longer line fills about 83% of the row on every phone (the 360 frame fills 82%; wider fonts reach about 94%), topping out at the tablet's 48px around 480. Line height keeps the frame's 36/34 ratio. `max-w-[9.5em]` (relative to the font, so it scales too) plus `text-balance` keep it on two lines, broken after "Solutions for", for every font tested from 320 to 959. Replaces the fixed-35px version below, which only filled about 67% on wide phones
- [x] (superseded) Phone H1: 35px (design 34px, `text-600`) because the system font runs narrower than Sequel Sans; lines measure 224 / 267px vs the frame's 226 / 268. Capped at 328px (`max-w-82`) so it wraps at every phone width up to 959 (before, it fit on one line from about 500px), and `text-balance` so the break lands after "Solutions for" as in the 360 frame whatever the system font (on iOS, San Francisco fit "Solutions for Freight" on one line and left "Brokers" alone; the width cap alone only worked for the Windows font). Verified with five fonts, narrow to wide. Not a token size: a deliberate one-off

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

Done: `components/Spotlight.tsx`. Measured at 360 / 960 / 1440: section heights (701 and 496 at 1440 and 960), media sizes and text positions match the frames; no console errors.

- [x] One reusable component driven by `mediaPosition` ("Load Board and Beyond" media right, "Market Insights" media left). Each spotlight is its own section with an H2. The text comes first in the markup either way, so screen readers hear the heading before the image
- [x] Text column 439px: title, description (8px below), then three benefits 16px below (24px check-circle icon in `neutral-1000`, bold 16 / 22 text, 16px between rows)
- [x] Media 705 x 461: `surface-dark` panel (radius 8px), the trucks photo at 20% opacity filling it, and the screenshot centered on top (about 87% of the panel width; the frames vary between 86% and 90%)
- [x] Gap 72px between text and media; text vertically centered. Columns keep the frames' proportions between 960 and 1440
- [x] Tablet: 351px text, 449 x 320 media
- [x] Phone: media first (328 x 236), 24px gap, then text, for both spotlights. Title 16 / 22, text 14 / 20
- [x] Divider line above each spotlight (`app/page.tsx`)
- [x] Screenshots: spotlight 1 is `load-board.png`, spotlight 2 is `rateview.png`, as in the 1440, 960 and 360 frames

### 6. Authority form

*As a broker without authority, I want to request it on this page so that I don't have to call anyone.*

- [x] Section id `get-authority`; centered 576px column; heading "Get Your Authority" centered (20 / 24 black on phone, 34 / 36 bold from 960, per the linked styles)
- [x] Eight fields from `content.json`, two columns (24px column gap, 29px row gap); one column on phone
  - First Name, Last Name, Email, Phone, Company Name (required)
  - Company Type, State, Transportation Role (selects, optional)
- [x] Field: 56px tall, 16px padding, white fill, label shown inside the field at 16 / 22 in `neutral-500`
- [x] Field states (from the "Text Input" component set, 56px variant)
  - Default: 1px `neutral-400` border
  - Hover: 1px dark border (`#192129`, mapped to `neutral-1000`)
  - Focus: 2px `primary-500` border; an empty field keeps its label inside, as drawn
  - Filled: label floats to the top border at 12 / 16 (`primary-500` while focused)
  - Error: red border and label (`#e10600`), 2px when focused; helper text 12 / 16 under the field (the component's hidden "Helper text" row)
- [x] "Authority Needed?" group: Trucker, Broker, Other; 16px square checkboxes, 14 / 20 labels, 32px apart in a row; stacked 16px apart on phone. Error uses the "Checkbox Error" variant (red border). A restyled native checkbox (a shadcn Checkbox was tried and reverted by Neil: no gain over native, and more JavaScript)
- [x] Consent text 14 / 20
- [x] Full-width Submit button, 36px tall
- [x] Validation on submit (custom, `noValidate`): required fields, email format, 10-digit US phone, at least one authority type. Errors tied to fields with `aria-invalid` and `aria-describedby`; focus moves to the first invalid field; a message clears as soon as its field is fixed. Submit goes nowhere, per the brief
- [x] Valid submit: a simulated 2s request with a custom "lane" loader in the button (three route stops, a load travelling origin to destination, each stop lighting as it passes; `aria-disabled` + `aria-busy`, "Submitting" for screen readers). Then the form fades out (200ms), the area eases from the form's height to the thank-you message's (500ms), and the message draws in: gradient ring ("Gradient/Blue 5"), check, then text. The heading takes focus. Reduced motion: no travel or drawing; the stops only pulse and the swap is instant. Keyframes in `globals.css`
- [x] Option lists for the three selects are not in the design or `content.json`; placeholder lists live in `lib/formOptions.ts`. The selects use the library's ArrowDropDown icon (the design draws no chevron)
- Done: positions match the 360, 960 and 1440 frames (consent wraps one line shorter because of the font)

### 7. Sticky "Get started today" bar

*As a broker, I want the next step always visible so that I can act when I'm ready.*

- [x] Dark bar (`surface-dark`) pinned to the bottom of the viewport, padding 32 / 56 (`components/CtaBar.tsx`)
- [x] Heading 24 / 28 bold and one line of 14 / 20 text, both in `neutral-050`
- [x] "Learn more" (ghost) and "Request a demo" (primary, gradient) on the right, gap 24px
- [x] Tablet: 20 / 24 heading. The text fits one line with the system font (Figma wraps it to two), so the bar is 116px instead of 136px
- [x] Phone: stacked, padding 24px, full-width buttons, primary first (visually; markup keeps content order so keyboard order matches desktop). 216px instead of 236px, same font reason
- [x] Never covers the footer: instead of bottom page padding, the bar is the last element in `<main>` with `position: sticky; bottom: 0`, so it docks above the footer when you reach it
- [x] `scroll-padding-bottom` on `html` reserves the bar's height, so focused fields and scroll targets never end up behind it (WCAG 2.4.11)

### 8. Footer

*As a visitor, I want the standard footer links so that I can find company and support pages.*

- [x] Built for real instead of a static image (see Ticket 11)

### 9. Responsive and accessibility pass

Checked headless (Playwright + axe-core 4.14, WCAG 2.2 AA + best practice) at 320, 360, 414, 600, 768, 959, 960, 1024, 1200, 1439, 1440 and 1920.

- [x] Compare against all three frames at 1440, 960 and 360 (each section was measured against its frame when built)
- [x] Widths between the frames: no horizontal overflow at any width (only the hero's blurred shapes extend past the edge, clipped). Fixed: footer review badges left one badge alone on a row at 600 to 850 and 960 to 990; now capped to 2 + 2 below 960, and 48px gaps from 960 to 1439 so all four fit (64px at 1440 as designed)
- [x] One H1, ordered headings (H1, then H2 per section, H3 per feature card), `header` / `main` / `footer` landmarks, two named navs (Main, Footer), each section labelled by its heading, `lang="en"`, page title
- [x] Every field labelled; `fieldset` + `legend` "Authority Needed?" for the checkboxes; axe clean on the form's error state
- [x] Keyboard pass at 360 and 1440: every tab stop shows the focus outline and none is hidden behind the pinned header or bar (WCAG 2.4.11). Fixed: the shadcn components' `outline-none` also reset the outline style, so the desktop nav links and the phone menu's accordion buttons had no visible focus; removed it (browsers already hide outlines for mouse focus). Fixed: the phone swipe row scrolled but couldn't be reached by keyboard (axe `scrollable-region-focusable`); it is now a tab stop with a name while it scrolls, and not as a grid
- [x] Phone menu open and desktop dropdown open: axe clean, except Radix's hidden focus proxy span in the open dropdown (`aria-hidden-focus`), which is intentional in Radix and a known axe flag
- [x] No console errors at any width
- [x] Footer column links were 16px tall with no gap (the design's spacing), below the 24px minimum target size (WCAG 2.5.8, axe `target-size`). Neil chose to add 8px between links (`grid content-start gap-2`; `content-start` stops shorter columns stretching to the tallest one's height in the subgrid). Footer is 696px at 1440 vs the design's 651. axe now clean at 360, 960 and 1440. SPEC notes the design's AA failure needs approval

### 10. Docs

- [x] `README.md`: overview of the main files, prerequisites, run steps, lint; no tests in this pass
- [x] `SPEC.md`: written by Neil; AI changes only with his approval. Line 53 (phone feature cards) reworded as a decision; more example prompts proposed
- [x] Docs reviewed against what was built; stale PLAN entries updated (ghost hover, phone H1, client components, footer height, token gaps)
- [x] Cleanup: personal `allowedDevOrigins` removed from `next.config.ts`; unused `lucide-react` uninstalled and dropped from `components.json`; accidental `CHALLENGE.md` edit reverted
- [x] Final checks: `npm run lint` clean, `npm run build` succeeds (page prerendered as static), production server: no console errors or failed requests at 360 / 960 / 1440, axe clean, full submit flow works

### 11. Extra credit: build the header and footer

Done ahead of 9 and 10, at Neil's request. Replaces the static images from tickets 2 and 8.

- [x] shadcn for the interactive parts (Sheet, Navigation Menu, Accordion on Radix), added by hand with a manual `components.json` (`shadcn init` would overwrite `globals.css` with its own theme). Restyled to the tokens: `tablet:` breakpoints, `surface-dark`, focus outline, `ExpandMoreIcon` / `CloseIcon` from `icons.tsx`. `lib/utils.ts` `cn` is extended with the font-size scale, otherwise `text-300` was dropped when merged with a text color
- [x] Header (`Header.tsx`, `DesktopNav.tsx`, `MobileMenu.tsx`)
  - Desktop bar: 64px, `surface-dark`, padding 48px, logo 35px tall; links 20 / 24 light, 48px apart
  - Tablet: 16 / 28 links, 16px gaps, 24px padding, 29px logo
  - Phone: 76px, 33px logo plus a menu button opening a right-side Sheet: links (menus as an Accordion), Search, then full-width Login / Sign up. Focus trapped, Escape and backdrop close, focus returns to the button, choosing a link closes it
  - Menus: `content.json` flags Products, Solutions, Resources with `hasMenu` but gives no items, so each borrows the footer column with the same heading. Solutions has no column, so it is a plain link
  - Current link (`current` in `content.json`) is white (`neutral-000`) with `aria-current="page"`: this is the Solutions page (Neil confirmed); the Figma frames disagree on which link is current
  - Hover (and an open dropdown): the link turns white (`neutral-000`) and gets the Figma 1px underline 2px below the baseline (desktop; the phone menu only turns white). The Figma nav also draws it bold; Neil left the bold off because it widens the word (the earlier reserved-width `.nav-label` trick is removed)
  - Sign up is a new `solid` Button variant (drawn plain `primary-500`, no gradient); Search is a link to `#`
  - Logo rebuilt as SVG from the Figma vector data (`public/images/dat-logo.svg`)
- [x] Footer (`Footer.tsx`)
  - `neutral-1000`, padding 48 / 96, 1248px max; rows 12px apart with `neutral-300` rules
  - Column headings and links are centered in each column (Figma text boxes are 128px wide, center-aligned; first built left-aligned because the .fig helper didn't print text alignment, now it does). The phone 2 x 2 grid centers too
  - Columns 128px, 48px apart, with headings on one row and a full-width rule under them (CSS subgrid, so each column stays one heading plus list in the markup); 2 x 2 grid on phone (phone layout is ours; the 360 frame has no footer)
  - Social icons extracted from Figma; App Store and Google Play badges are the official artwork (Wikimedia Commons SVGs), replacing the Figma badge whose text wraps; review badges exported from Figma
  - Small text uses `neutral-400` instead of the design's `neutral-500` (3.7:1, below AA)
  - 696px tall at 1440 vs the 651px frame: mostly the 8px between column links added for WCAG target size (Ticket 9), plus 1px per rule where Figma's rules take none
- [x] Verified headless at 360 / 960 / 1440: sizes match the frames, dropdowns open on hover and keyboard and close on leave and Escape, mobile Sheet focus trap holds, no console errors
- [x] Recorded in `SPEC.md` (dropdowns, mobile menu, search, hover jitter, footer contrast and spacing, badges)

## Design issues to decide

| Issue | What the file shows | Recommendation |
|---|---|---|
| H1 size | Resolved: the 34px on the 1440 layer is a stale value; its linked text style is 60 / 72. The 960 frame's style is 48 / 56 | Built from the linked styles |
| Stale phone copy | Two phone feature cards have leftover text ("Make & send awards") | **Decided:** `content.json` at every width |
| Phone feature card styles | On phone, cards 1 and 2 use 16 / 22 titles and 14 / 20 text; card 3 uses the desktop 20 / 24 and 16 / 22 | All three use cards 1 and 2's styles, so the row is consistent |
| No hint the phone row scrolls | With 328px cards and a 40px gap, the second card starts at 384px, off a 360px screen, so nothing shows there is more to swipe | **Decided:** one full-width card at a time with no peeking, and page dots under the row |
| Nav active state | The design highlights Products; `content.json` marks Solutions as current | Follow the JSON |
| Tablet nav label | The tablet nav component says "Support"; the page overrides it to "Contact" | Use "Contact" |
| Phone sticky bar | 236px tall, about a third of a phone screen | **Decided:** keep it as designed and pinned at every width (Neil) |
| Checkboxes or radios | "Authority Needed?" uses checkbox components | Keep checkboxes (multiple selections allowed as drawn) |
| Field labels | Form fields in the design all read "Label" | Use the labels in `content.json` |
| Prototype spotlight images | The "Prototype" frame (Designs page, far left of the canvas, a 1440 x 888 window whose content scrolls inside it) has an older three-image collage in both spotlights. It only shows when the prototype is played, so it's invisible on the canvas. The 1440, 960 and 360 frames show one product screenshot each | Follow the three frames |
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

All live in `app/globals.css`, leaving `tokens.css` untouched. `--color-surface-dark` is an alias that points at an existing token (no new raw value); `--color-error` and `--color-gradient-blue-end` are the only genuinely new values. Reasoning is in `SPEC.md` under "Design token usage".

## Performance decisions

Choices made along the way that keep the page fast. Each one is measured or checked, not assumed.

| Decision | Effect |
|---|---|
| Images served through `next/image` | The PNGs from the Figma file are converted to WebP at the size each screen needs. The 1.5MB spotlight background loads as about 24KB on a phone and 50KB on desktop |
| `content.json` read on the server (`lib/content.ts`, marked `server-only`) | The page is rendered to HTML at build time. The JSON is never sent to the browser and there is no fetch on load. Checked: it does not appear in the client JavaScript |
| Starter's Geist fonts removed | The tokens use the system font stack, so the page downloads no font files and text shows immediately |
| Server components by default | Hero, Features, Spotlight, CtaBar, Footer and the header shell ship no JavaScript of their own. Client components are only where there is interaction: the phone swipe row (`SwipeRow`, which tracks the card in view with an `IntersectionObserver` rather than a scroll listener), the authority form, and the nav (`DesktopNav`, `MobileMenu` on Radix) |
| Tailwind | Only the classes the page uses end up in the CSS file |
| Layout values switch through CSS variables (`--page-gutter`, `--section-space`) | One class per element (`px-gutter`, `py-section`) instead of a class per breakpoint, so the markup and CSS stay smaller |
| Unused starter files removed | The five starter SVGs in `public/` are gone |
| Hero image uses `preload` | It's the largest thing on screen when the page opens, so the browser starts fetching it from the `<head>` instead of waiting to find the `<img>` |
| Icons inlined as SVG | The few Material and social icons the design uses are copied in as small SVGs (`components/icons.tsx`) instead of installing an icon package (shadcn's default `lucide-react` was removed) |
