# Project Spec & Notes

## AI usage

<!-- Which tools did you use, and for what? Include representative prompts
     (not a full transcript) — enough for us to see how you direct AI and
     evaluate what it gives you. -->
### Tools Used
- Claude Code
-- Claude Code is ideal for general use, and can consume the entirety of the folder's contents and output in a variety of ways, including code.
- Cursor
-- Cursor is useful for seeing individual code changes and visual diffs for a full understanding of what is happening in the code.

### Example Prompts
1. "Run an analysis of this folder and the instructions in CHALLENGE.md"
- This general agent run provided useful context, gaps and risks.  It highlighted the main requirements for the challenge, and important items from this SPEC.md, including uncommitted changes to CHALLENGE.md, notably that 

## Design token usage

<!-- How did you use the tokens in styles/tokens.css? Any places you had to
     make a judgment call because a token didn't quite fit? -->

## Interaction & UX decisions

<!-- The design doesn't spell out every interaction. What did you decide,
     and why? -->
- Search - what happens when you click the search icon?  Does it show a search bar on top of the nav?  Does it appear anchored to the bottom of the navbar?  Should we use an animation?
- Navigation dropdowns - what kind of UI treatment?  We can keep it simple and use the same font and container styling, but slightly smaller size for the dropdown items to maintain visual hierarchy of elements.
- Mobile

## Assumptions & trade-offs

<!-- Anything you assumed, skipped, or simplified given the time box, and
     why you made that call. -->
- Images were not provided, only in the Figma file.  Zooming in on the Figma designs, the images looked high enough resolution to use for web.  These could be replaced with full-resolution versions, although I might discourage that just for the sake of file size bandwidth and page load times.

## If I had more time

<!-- Anything you'd change, refactor, or add. -->
