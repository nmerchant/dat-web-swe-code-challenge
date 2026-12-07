"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/*
  Phone-only swipe row with page dots, used by the features section.
  One card shows at a time and snaps into place; the dot under the row
  shows which card is in view, and tapping a dot scrolls to that card.
  From 960 up it turns into a plain three-column grid and the dots hide.
*/
export default function SwipeRow({
  labels,
  children,
}: {
  labels: string[];
  children: ReactNode;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  // While the row scrolls (phone), it is a tab stop so keyboard users can
  // scroll it with the arrow keys (WCAG 2.1.1). As a grid it isn't.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const check = () => setScrollable(list.scrollWidth > list.clientWidth + 1);
    const observer = new ResizeObserver(check);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  // Watch which card is mostly in view inside the row.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { root: list, threshold: 0.6 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Rubber band at both ends. Android only stretches at the edge, so the
  // pull is done here: past the first or last card the row follows the
  // finger more and more slowly, up to a limit, and springs back on release.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let horizontal: boolean | null = null;
    let pull = 0; // how far the finger has pulled past the edge, in px

    // The further the finger pulls, the less the row moves. It reaches its
    // limit (MAX_SHIFT) once the finger has pulled MAX_PULL, then stops.
    const MAX_PULL = 150;
    const MAX_SHIFT = 40;
    const resist = (distance: number) => {
      const t = Math.min(Math.abs(distance) / MAX_PULL, 1);
      return Math.sign(distance) * MAX_SHIFT * (1 - (1 - t) ** 2);
    };

    const setOffset = (px: number, animate: boolean) => {
      list.style.transition = animate
        ? "transform 400ms cubic-bezier(0.25, 1, 0.5, 1)"
        : "none";
      list.style.transform = px ? `translateX(${px}px)` : "";
    };

    const onStart = (e: TouchEvent) => {
      startX = lastX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      horizontal = null;
      pull = 0;
    };

    const onMove = (e: TouchEvent) => {
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      if (horizontal === null) {
        horizontal = Math.abs(x - startX) > Math.abs(y - startY);
      }
      const delta = x - lastX;
      lastX = x;
      if (!horizontal) return;

      const atStart = list.scrollLeft <= 0;
      const atEnd = list.scrollLeft >= list.scrollWidth - list.clientWidth - 1;
      // Start (or keep) pulling once the row can't scroll any further.
      if (pull > 0 || (atStart && delta > 0)) pull = Math.max(0, pull + delta);
      else if (pull < 0 || (atEnd && delta < 0)) pull = Math.min(0, pull + delta);
      else return;

      // The row itself shouldn't scroll while pulled. Once a native scroll
      // is under way the browser won't allow this, and the row is already
      // at its edge then anyway.
      if (e.cancelable) e.preventDefault();
      setOffset(resist(pull), false);
    };

    const onEnd = () => {
      if (pull !== 0) setOffset(0, true);
      pull = 0;
    };

    list.addEventListener("touchstart", onStart, { passive: true });
    list.addEventListener("touchmove", onMove, { passive: false });
    list.addEventListener("touchend", onEnd);
    list.addEventListener("touchcancel", onEnd);
    return () => {
      list.removeEventListener("touchstart", onStart);
      list.removeEventListener("touchmove", onMove);
      list.removeEventListener("touchend", onEnd);
      list.removeEventListener("touchcancel", onEnd);
    };
  }, []);

  function show(index: number) {
    const item = listRef.current?.children[index] as HTMLElement | undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    item?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "start",
    });
  }

  return (
    <>
      {/* The list is the scrolling element, so its end padding is kept and
          the last card lines up with the content column like the others.
          Native scrolling gives the smooth finger-following pan. The
          browser's own edge effect is turned off (overscroll-x-none) so the
          rubber band above is the only one, the same on Android and iOS, and
          an edge swipe can't trigger the browser's back gesture. */}
      <ul
        ref={listRef}
        tabIndex={scrollable ? 0 : undefined}
        aria-label={scrollable ? "Features, scroll sideways for more" : undefined}
        className="-mx-gutter flex focus-visible:outline-(length:--border-weight-focus) focus-visible:-outline-offset-2 focus-visible:outline-primary-200 snap-x snap-mandatory overscroll-x-none scroll-px-gutter gap-10 overflow-x-auto px-gutter [scrollbar-width:none] tablet:mx-0 tablet:grid tablet:grid-cols-3 tablet:gap-6 tablet:overflow-visible tablet:px-0"
      >
        {/* Each card is as wide as the content column (328px on a 360px
            screen, as designed), so the next card never peeks in on wider
            phones either. */}
        {Children.map(children, (child) => (
          <li className="w-full shrink-0 snap-start tablet:w-auto">{child}</li>
        ))}
      </ul>

      {/* Each dot sits in a 24px target, the minimum tap target size in
          WCAG 2.2 AA (2.5.8), so the dots are 16px apart. */}
      <div className="mt-4 flex justify-center tablet:hidden">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-label={`Show ${label}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => show(i)}
            className="group flex size-6 cursor-pointer items-center justify-center rounded-rounded focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200"
          >
            <span
              className={`size-2 rounded-rounded transition-colors duration-300 ${
                i === active ? "bg-primary-500" : "bg-neutral-200 group-hover:bg-neutral-400"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
