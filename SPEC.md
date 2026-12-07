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
     - Claude recommended CSS Modules instead, arguing that `var(--token)` in plain CSS makes token usage easier for a reviewer to see, and that the design's one-off pixel values would become arbitrary Tailwind values. I overrode this and kept Tailwind, but adopted its suggestions for implementing into Tailwind cleanly by using `@theme` mappings.
4. "Do not make any changes to SPEC.md without approval."
     - This file is meant specifically for me to explain my thought process, not to be used by the AI models as their ledger or a place to dump slop.  Any AI changes to this file should be minimal, and must at least be filtered by my brain and align with what I'm actually thinking.
5. "Make note of any specific decisions related to performance, etc at the bottom of PLAN.md."
     - PLAN.md is meant to be the AI's primary reference for its own work, so this is a fine place for it to take notes on any decisions that we can then reference later on.
6. "Verify the visual accuracy by comparing to this screenshot. <insert screenshot>"
     - AI did a pretty good job of translating the Figma file to working code, but was not able to get every single detail correctly.  It misread some button border radius data, couldn't tell there was a gradient on a button, and misread some text weight and sizing.  One example was that a font size was set on a parent layer that contained text (18px), but did not get passed down correctly, and Claude read that layer instead of the actual text's font size (16px).  Providing screenshots allowed it to recognize these gaps and apply appropriate fixes.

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

## Interaction & UX decisions

<!-- The design doesn't spell out every interaction. What did you decide,
     and why? -->
- Search - what happens when you click the search icon?  Does it show a search bar on top of the nav?  Does it appear anchored to the bottom of the navbar?  Should we use an animation?
- Navigation dropdowns - what kind of UI treatment?  We can keep it simple and use the same font and container styling, but slightly smaller size for the dropdown items to maintain visual hierarchy of elements.
- Mobile - triple-feature section.  What kind of UX treatment should that get?  Assuming something simple works like swipe to pan, and rubber band at the edges.
- Feature row dots (phone) - each dot has a 24px tap target, following the WCAG 2.2 AA target size guideline (2.5.8), so they're easy to tap without hitting the wrong one.
- Authority form - what happens the form gets submitted?  Slowly shrink the section and show a 'Thanks for your submission!' message.
- Ghost button hover ("Learn more" in the sticky bar) - the Figma button component turns the text `neutral-100`, while the prototype frame turns it `primary-300`. I went with `primary-300`, since the near-white barely differs from the default text on the dark bar, and the blue clearly shows it's interactive.
- "Get started" in the hero - scrolls smoothly down to the authority form, so the visitor sees where they went. If their system is set to reduce motion, it jumps straight there instead.
- Button hover - the design swaps colors instantly. I added a 0.3s fade on hover and press so the change isn't abrupt. On the gradient buttons, both ends of the gradient fade to the solid hover color. The keyboard focus outline is excluded so it shows immediately.
- Font - the page doesn't use the design's font (Sequel Sans). It uses the font defined in the provided tokens file, `--font-family-base` (the system font stack).

## Assumptions & trade-offs

<!-- Anything you assumed, skipped, or simplified given the time box, and
     why you made that call. -->
- Tailwind vs. plain CSS modules.  I opted for Tailwind, as it is a standard tool that commonly pairs with Next.js.
  - It ships with the Next.js starter, and the team is moving toward Next.js + React, so it is the most likely tool on the job.  I also have ample experience developing using Tailwind, so it's second-nature to me.
  - It is a widely used standard, easy to learn and use, so another developer can pick up this code without learning a custom CSS structure.
  - Tailwind v4 is configured in CSS with `@theme`, which maps directly onto the provided custom properties, so the design tokens stay the source of truth (see "Design token usage").
  - Trade-off: utility classes are less self-describing than semantic class names, and one-off pixel values can turn into arbitrary values like `px-[112px]`. To limit this, the layout values from the design are added as named theme values, and section roots keep semantic class names.
- Images were not provided, only in the Figma file.  Zooming in on the Figma designs, the images looked high enough resolution to use for web.  These could be replaced with full-resolution versions, although I might discourage that just for the sake of file size bandwidth and page load times.
- The third feature card's screenshot (`contract-bid.png`) is cropped to match the visual treatment in Figma. I truncated the actual image file, rather than cropping it in CSS. The browser downloads less, and the image keeps the same simple fit rule as the other cards.
- Some of the colors in the Figma file did not have an exact match in the design system, so we picked the closest matches, or defined new ones where absolutely necessary.
- `data/content.json` is imported directly in a server-only module (`lib/content.ts`) and bundled at build time, so the browser never requests it and CORS can't occur. A real CMS would replace that import with a server-side fetch; the types and components stay the same.

## If I had more time

<!-- Anything you'd change, refactor, or add. -->
