# Project Spec & Notes

## AI usage

<!-- Which tools did you use, and for what? Include representative prompts
     (not a full transcript) — enough for us to see how you direct AI and
     evaluate what it gives you. -->
### Tools Used
- Claude Code
     - Claude Code is ideal for general use, and can consume the entirety of the folder's contents and create output in a variety of ways, from code changes to asset files.  Has access to the most popular and cutting edge models (i.e. Fable 5.2) and where I have the most tokens through a paid plan, so that's what we're primarily using!
- Cursor
     - Cursor is useful as an IDE for seeing individual code changes and visual diffs, so we get a full understanding at a glance of what is changing in the code.  I used to utilize Cursor's paid Pro plan, but now just using Claude Max inside of Cursor via the Claude VSCode extension.  Cursor is virtually identical to VSCode, so either would be an acceptable IDE since I am no longer using Cursor's built-in AI tools or Grok models.

### Example Prompts
1. "Run an analysis of this folder and the instructions in CHALLENGE.md"
     - This general agent run provided useful context, gaps and risks.  It highlighted the main requirements for the challenge, and important items from this SPEC.md, including uncommitted changes to CHALLENGE.md, notably that AI is now a requirement instead of a suggestion, and responsive mobile functionality.
2. "Analyze the Figma design, and break it down into user stories, and further into individual deliverable tasks as necessary.  For example: sticky header, hero section, authority form"
     - This prompt generated a list of tasks and subtasks to cover all aspects of the page, saved as 'PLAN.md'.  An actual list of user stories is generated, with story statements: "As a broker, I want navigation always in reach so that I can move around the site from anywhere on the page."
3. "Should we use Tailwind here?"
     - Claude recommended CSS Modules instead so token usage easier for a reviewer to see, and that the design's one-off pixel values would become arbitrary Tailwind values. I overrode this and kept Tailwind, but went with its suggestions for implementing into Tailwind cleanly by using `@theme` mappings.
4. "Do not make any changes to SPEC.md without approval."
     - This file is meant specifically for me to explain my thought process, not to be used by the AI models as their ledger or a place to dump slop.  Any AI changes to this file should be minimal, and must at least be filtered by my brain and align with what I'm actually thinking.
5. "Make note of any specific decisions related to performance, etc at the bottom of PLAN.md."
     - PLAN.md is meant to be the AI's primary reference for its own work, so this is a fine place for it to take notes on any decisions that we can then reference later on.
6. "Verify the visual accuracy by comparing to this screenshot. (insert screenshot)"
     - AI did a pretty good job of translating the Figma file to working code, but was not able to get every single detail correctly.  It misread some button border radius data, couldn't tell there was a gradient on a button, and misread some text weight and sizing.  One example was that a font size was set on a parent layer that contained text (18px), but did not get passed down correctly, and Claude read that layer instead of the actual text's font size (16px).  Providing screenshots allowed it to recognize these gaps and apply appropriate fixes.
7. "Find a better 'Download on App Store' image -  the one in the Figma has broken text wrapping."
     - Claude had extracted the badge exactly as it was in the file. I noticed the broken text wrapping, and swapped both store badges for the official Apple and Google artwork.
8. "Do a full analysis of this repo and identify any files or sections of files that are extraneous, unnecessary, or could be cleaned up." (ran at the very end)
     - Claude reviewed every tracked file and its dependencies, and came up with a list of changes worth implementing, as well as a number that it considered optional but not worth implementing at this time.  It identified some typos, a formatting mistake in the README.md, and unused parts of our shadcn components that are not being utilized and could be trimmed down. 
9. "If we had more time, we would implement unit tests, a validation library, clean up types, and some additional UX i.e. the search bar.  Is there anything else that comes to mind that we could do if I had more time?"
     - This is an AI use case I frequently utilize: having it brainstorm new features and any opportunities to offer suggestions on clean up or improve what we're building.  It suggested to include accessibility in unit tests, including visual checks, measure page performance using Lighthouse / Core Web Vitals, and implement SEO and analytics.

## Design token usage

<!-- How did you use the tokens in styles/tokens.css? Any places you had to
     make a judgment call because a token didn't quite fit? -->
- The main tokens file, `styles/tokens.css`, is left untouched and stays the single source of truth. It is imported in `app/globals.css`, and the tokens are mapped into Tailwind.
- Most token names already match how Tailwind defines them (i.e. `--color-*`, `--font-weight-*`, `--radius-*`). Font sizes are renamed because Tailwind calls them `--text-*` (`--text-300: var(--font-size-300)`), and the font family maps as `--font-sans: var(--font-family-base)`.
- `--border-weight-focus` has no Tailwind namespace, so focus outlines reference it as `outline-(length:--border-weight-focus)`. An outline rather than a ring, so it stays visible in Windows high-contrast mode.
- No raw hex values - any missing tokekns should be defined as one-offs (see "Token gaps" in `PLAN.md`).
- **Dark surfaces (`#192129` in the design):** are not in the tokens. The two closest matches (`neutral-800` and `neutral-1000`) are about equally far off. I chose `neutral-800` for the nav, sticky bar and spotlight panel because `neutral-1000` would make the sticky bar merge into the `neutral-1000` footer. Body text uses `neutral-1000`, where the difference isn't visible.
- **`surface-dark` alias:** rather than writing `bg-neutral-800` on each dark element, I added one alias, `--color-surface-dark: var(--color-neutral-800)`. It names the design element instead of the color's shade, so markup reads as intent (`bg-surface-dark`), and if the color changes (for example to `neutral-1000`, or a real token if the design system adds one) it changes in one line rather than in every component.
- **Error red (`#e10600`):** the tokens have no red at all, only blues and grays, so we added this as a one-off.  AI noted that it "has 4.97:1 contrast on white", which passes WCAG AA requirements for people with visual disabilities.
- **Button gradient:** the primary buttons use the Figma style "Gradient/Blue 5", which runs from `primary-500` to a purple (`#9900e0`) that isn't in the tokens. It's defined once as `--color-gradient-blue-end`. Hover and pressed keep the component's solid colors, so there's still a visible change.
- **Font family:** the design uses Sequel Sans, which isn't in the tokens, so text uses `--font-family-base` (the system font stack). It runs wider, so some text wraps a little differently than in the design, and body text looks slightly heavier (Sequel Sans "Book" is lighter than most fonts' regular weight).
- **Phone headline size:** the difference in font made the hero headline look quite small on phones, so I applied a custom scaling solution to it so it looks a little better and more like a header. It scales with the screen width instead of using a fixed token size, so it fills the row the way the 360 frame does on any phone (the design's 34px only fits that on a 360px screen).

## Interaction & UX decisions

<!-- The design doesn't spell out every interaction. What did you decide,
     and why? -->
- Navigation dropdowns - `content.json` marks Products, Solutions and Resources as having menus but gives no items, so each menu reuses the footer column with the same heading. Solutions has no matching column, so it's a plain link. Dropdown items use the nav's font and dark container, one size smaller. Built with shadcn (Radix) Navigation Menu, which handles hover, keyboard and Escape.
- Nav link hover - the Figma treatment turns the link bold and underlined, but going bold changes how much horizontal space the text takes up, so the word visibly widens on hover, which reads as a jitter. I kept the underline and the color change and left the bold off.
- Mobile menu - the menu button opens a panel from the right (shadcn Sheet). Menus expand in place, and Login / Sign up sit at the bottom. Focus stays inside the panel until it closes.
- Search - I did not implement the search bar as part of the nav. The search icon is a link with no behavior.  We could implement it by displaying it over the navigation links, or by anchoring it underneath the navbar so it doesn't cover any links.
- Footer text contrast - the design's gray text (`neutral-500`) is 3.7:1 on the footer, below WCAG AA, so it uses `neutral-400` (5.3:1).
- Footer link spacing - the design stacks the footer column links with no space between them, which fails the WCAG 2.2 AA minimum target size (24px, 2.5.8). I added 8px between the links so they pass, which makes the footer a bit taller than the design. The AA failure in the design should get approval before this ships.
- Section dividers - the dividers between sections (and between the footer rows) are `<hr>` elements, so screen readers announce each one as "separator". The sections are already separated by their headings, so these announcements don't add anything; they could be hidden from screen readers with no visual change.
- App store badges - the Figma App Store badge's text wraps oddly, so both badges use the official Apple and Google artwork.
- Mobile - triple-feature section - the three cards sit in a row wider than a phone screen, so I made it a swipe row: one card at a time that snaps into place, with a rubber band at both ends that behaves the same on iOS and Android, and page dots underneath that show which card is in view.
- Mobile - Feature row dots (phone) - each dot has a 24px tap target, following the WCAG 2.2 AA target size guideline (2.5.8), so they're easy to tap without hitting the wrong one.
- Authority form submit - the form doesn't send anywhere (per the brief), so we fake the submission with a 2s load time. The button shows a custom loader themed on a freight lane (a load travelling between three stops), then the section shrinks smoothly to a "Thanks for your submission!" message. With reduced motion turned on, the loader only pulses and the swap is instant.
- Ghost button hover ("Learn more" in the sticky bar) - the Figma button component turns the text `neutral-100`, while the prototype frame turns it `primary-300`. I went with `primary-300`, since the near-white barely differs from the default text on the dark bar, and the blue clearly shows it's interactive.
- Sticky "Get started today" bar - AI made the decision to have the bar stay pinned to the bottom of the screen and then sit above the footer once you scroll to it, instead of covering the footer. We kind of liked it, but it isn't in the design, so it would need approval before shipping.
- "Get started" in the hero - scrolls smoothly down to the authority form, so the visitor sees where they went. If their system is set to reduce motion, it jumps straight there instead.
- Button hover - the design swaps colors instantly. I added a 0.3s fade on hover and press so the change isn't abrupt. On the gradient buttons, both ends of the gradient fade to the solid hover color. The keyboard focus outline is excluded so it shows immediately.
- Font - the page doesn't use the design's font (Sequel Sans). It uses the font defined in the provided tokens file, `--font-family-base` (the system font stack).

## Assumptions & trade-offs

<!-- Anything you assumed, skipped, or simplified given the time box, and
     why you made that call. -->
- Tailwind vs. plain CSS modules.  I opted for Tailwind, as it is a standard tool that commonly pairs with Next.js.
  - It ships with the Next.js starter, and the team is moving toward Next.js + React, so it is the most likely tool on the job.  I also have ample experience developing using Tailwind, so it's second-nature to me.
  - It is a widely used standard, easy to learn and use with intuitive naming and great documentation, so another developer can pick up this code without any learning curve of a custom CSS structure.
  - Tailwind v4 is configured in CSS with `@theme`, which maps directly onto the provided custom properties, so the design tokens stay the source of truth (see "Design token usage").
  - Trade-off: utility classes are less self-describing than semantic class names, and one-off pixel values can turn into arbitrary values like `px-[112px]`. To limit this, the layout values from the design are added as named theme values, and section roots keep semantic class names.
- Images were not provided, only in the Figma file.  Zooming in on the Figma designs, the images looked high enough resolution to use for web.  These could be replaced with full-resolution versions, although I might discourage that just for the sake of file size bandwidth and page load times.
- The third feature card's screenshot (`contract-bid.png`) is cropped to match the visual treatment in Figma. I truncated the actual image file, rather than cropping it in CSS. The browser downloads less, and the image keeps the same simple fit rule as the other cards.
- Some of the colors in the Figma file did not have an exact match in the design system (dark gray `#192129`, error red `#e10600` and gradient purple `#9900e0`), so we picked the closest matches (`neutral-800` / `neutral-1000` for the dark gray), or defined new ones where absolutely necessary (the red and the purple).
- "Authority Needed?" in the form is treated as required (at least one option), even though `data/content.json` doesn't mark it that way. A request for authority isn't useful without knowing which kind.
- `data/content.json` is imported directly in a server-only module (`lib/content.ts`) and bundled at build time, so the browser never requests it and CORS can't occur. A real CMS would replace that import with a server-side fetch, the types and components stay the same.

## If I had more time

<!-- Anything you'd change, refactor, or add. -->
- Unit tests, to ensure any changes do not break existing functionality
- Clean up typing, break them out into separate types files
- Utilize Zod or similar validation library for authority form
- Decide on UX treatment for search bar
- Fade-in animations for loading images on slow devices
