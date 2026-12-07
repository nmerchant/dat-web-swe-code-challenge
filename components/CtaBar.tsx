import type { Content } from "@/lib/content";
import Button from "@/components/Button";

/*
  "Get started today" bar from the Figma "Get started today Content"
  frames. It is the last thing in <main> and uses position: sticky with
  bottom: 0, so it stays pinned to the bottom of the screen while the page
  scrolls, then settles in place above the footer instead of covering it.

  1440: one row, 56/32 padding, 24/28 heading, buttons on the right.
  960: same row, 20/24 heading, the text wraps to two lines.
  Phone: stacked, 24px padding, full-width buttons with the primary first.
  Buttons stay in content order in the markup (ghost, then primary), so
  keyboard order matches the desktop reading order.
*/
export default function CtaBar({ cta }: { cta: Content["cta"] }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="cta-bar sticky bottom-0 z-10 bg-surface-dark text-neutral-050"
    >
      <div className="flex flex-col gap-4 p-6 tablet:flex-row tablet:items-center tablet:gap-6 tablet:px-14 tablet:py-8">
        <div className="flex-1">
          <h2
            id="cta-heading"
            className="text-400 leading-6 font-bold desktop:text-500 desktop:leading-7"
          >
            {cta.heading}
          </h2>
          <p className="mt-2 text-200 leading-5">{cta.text}</p>
        </div>
        <div className="flex flex-col-reverse gap-2 tablet:shrink-0 tablet:flex-row tablet:gap-6">
          {cta.actions.map((action) => (
            <Button
              key={action.label}
              href={action.href}
              variant={action.variant}
              className="w-full tablet:w-auto"
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
