# Neil Merchant — Code Challenge Submission

## Overview

Built with Next.js 16, React 19, TypeScript and Tailwind CSS v4.  This frontend stack was chosen for two reasons:
1) it was mentioned that DAT was looking to migrate towards Next.js.  
2) it is the framework I personally have the most experience and comfort working in.

### Documentation

[`SPEC.md`](SPEC.md) are my answers to the questions and requirements of the coding challenge.  AI was used very lightly to help phrase and word some answers, but this document is primarily my human thoughts and responses to the challenge questions.

[`PLAN.md`](PLAN.md) functions as a planning tool and ledger for the AI assistant.  We started by prompting AI to analyze the design and existing code / markdown files, and break down the challenge with a series of user stories and deliverable tickets.  It would then continue to use the file to keep notes and track work as it was completed.

### AI Usage

As the [`CHALLENGE.md`](CHALLENGE.md) notes AI as a requirement, Claude Code was heavily utilized in this challenge.

For this exercise, Opus 5.5 was used across the board.  In my experience, it typically serves as the best all-around option that maximizes quality while reducing token usage significantly compared to Fable 5.2.  

Normally, I would start by utilizing Fable 5.2 to create a spec, followed by either Fable or Opus on the design phase, and Opus or Sonnet for coding work, depending on the complexity and time constraint.  I have found Sonnet typically works exceptionally well, but can take significantly longer to do the same work as Opus.

### Design & UX

The design is responsive at the three breakpoints: 360, 960 and 1440. 

Accessibility was considered across the board, including some judgement calls made in places where there was ambiguity, or accessibility was not being followed (i.e. line spacing in hero section and footer).

The header and footer are built out as well, even though the brief allowed static images.  We utilized some [shadcn/ui](https://ui.shadcn.com/) components rather than creating custom components, as shadcn/ui components are open source, have wide usage and community support, and have been thoroughly used and battle-tested.  While this may go slightly counter to the ethos of keeping this project simple, it is a very low effort way to get the functionality we want without wasting time reinventing the wheel, and do not compromise UX or accessibility.

Minor changes were intentionally made in a couple places, such as NOT bolding the hover state on navigation header links, to reduce jitter.

## Files

Notable files changed for reviewer's reference:

| File | Description |
|---|---|
| [`SPEC.md`](SPEC.md) | My notes. AI usage and prompts, design token decisions, interaction and UX decisions, assumptions and trade-offs. |
| [`PLAN.md`](PLAN.md) | The AI's working plan and ledger for it to reference. The design broken into tickets, with measurements and decisions recorded as each was built. |
| [`styles/tokens.css`](styles/tokens.css) | The design tokens, unchanged from the starter. |
| [`data/content.json`](data/content.json) | The page content, unchanged from the starter. |
| [`app/page.tsx`](app/page.tsx) | Assembles the page from the sections below, in design order. |
| [`app/globals.css`](app/globals.css) | Maps [`styles/tokens.css`](styles/tokens.css) into Tailwind (`@theme`), plus the breakpoints, layout values and animations. The few values the tokens don't cover are defined here once as well. |
| [`lib/content.ts`](lib/content.ts) | Loads and types [`data/content.json`](data/content.json) on the server at build time (stands in for the CMS response, so there is no client fetch and no CORS issue). |
| [`components/Header.tsx`](components/Header.tsx), [`DesktopNav.tsx`](components/DesktopNav.tsx), [`MobileMenu.tsx`](components/MobileMenu.tsx) | Pinned header: dropdown menus from 960 up, slide-out menu on phone. |
| [`components/Hero.tsx`](components/Hero.tsx) | Hero with the authority callout. |
| [`components/Features.tsx`](components/Features.tsx), [`SwipeRow.tsx`](components/SwipeRow.tsx) | "Broker freight with confidence" cards; a swipe row with page dots on phone. |
| [`components/Spotlight.tsx`](components/Spotlight.tsx) | The two product spotlights (one component, media left or right) |
| [`components/AuthorityForm.tsx`](components/AuthorityForm.tsx) | "Get Your Authority" form: validation, error states, simulated submit with a custom loader and thank-you message. |
| [`components/CtaBar.tsx`](components/CtaBar.tsx) | "Get started today" bar pinned to the bottom of the screen. |
| [`components/Footer.tsx`](components/Footer.tsx) | Footer built from [`content.json`](data/content.json). |
| [`components/Button.tsx`](components/Button.tsx), [`Divider.tsx`](components/Divider.tsx), [`icons.tsx`](components/icons.tsx) | Shared pieces: the design system's button variants, section divider, inline SVG icons. |
| [`components/ui/`](components/ui/) | shadcn components (Radix) for the menus, restyled with the tokens |

## Prerequisites

Node.js v20.9 or newer - suggested v24+

## How to run locally
1. Download or clone this repository
2. Run the following:
     ```
     $ npm install
     $ npm run dev
     ```
3. Open http://localhost:3000

To build and run an optimized package for production:
```
$ npm run build
$ npm start
```

## Linting and tests
```
$ npm run lint
```

Automated tests were not included in this pass (see "If I had more time" in [`SPEC.md`](SPEC.md#if-i-had-more-time)).
