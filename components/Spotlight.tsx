import Image, { type StaticImageData } from "next/image";
import type { Spotlight as SpotlightContent } from "@/lib/content";
import { CheckCircleIcon } from "@/components/icons";
import background from "@/public/images/spotlight-background.png";

/*
  Product spotlight from the Figma "A smarter way to run contract…" frames.
  Text and media side by side from 960 up, with the media on the side
  `mediaPosition` says (text 439 : media 705 at 1440, 351 : 449 at 960,
  72px apart). On phone the media always comes first, above the text.

  The media panel is the dark surface with the trucks photo at 20% opacity
  and the product screenshot centered on top. The text comes first in the
  markup either way, so screen readers hear the heading before the image.
*/
export default function Spotlight({
  spotlight,
  screenshot,
}: {
  spotlight: SpotlightContent;
  screenshot: { src: StaticImageData; alt: string };
}) {
  const mediaLeft = spotlight.mediaPosition === "left";
  const headingId = `spotlight-${spotlight.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={headingId} className="spotlight py-section">
      <div
        className={`page-container grid items-center gap-6 tablet:gap-18 ${
          mediaLeft
            ? "tablet:grid-cols-[449fr_351fr] desktop:grid-cols-[705fr_439fr]"
            : "tablet:grid-cols-[351fr_449fr] desktop:grid-cols-[439fr_705fr]"
        }`}
      >
        <div>
          <h2
            id={headingId}
            className="text-300 leading-[22px] font-black text-neutral-1000 tablet:text-500 tablet:leading-7"
          >
            {spotlight.title}
          </h2>
          <p className="mt-2 text-200 leading-5 text-neutral-1000 tablet:text-300 tablet:leading-[22px]">
            {spotlight.description}
          </p>
          <ul className="mt-4 space-y-4">
            {spotlight.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <CheckCircleIcon className="size-6 shrink-0 text-neutral-1000" />
                <span className="text-200 leading-5 font-bold text-neutral-1000 tablet:text-300 tablet:leading-[22px]">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`relative order-first flex aspect-[328/236] items-center justify-center overflow-hidden rounded-large bg-surface-dark tablet:aspect-[449/320] desktop:aspect-[705/461] ${
            mediaLeft ? "" : "tablet:order-none"
          }`}
        >
          <Image
            src={background}
            alt=""
            fill
            sizes="(min-width: 1440px) 705px, (min-width: 960px) 47vw, 100vw"
            className="object-cover opacity-20"
          />
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            sizes="(min-width: 1440px) 619px, (min-width: 960px) 42vw, 90vw"
            className="relative h-auto w-[87%] tablet:w-[89.5%] desktop:w-[87%]"
          />
        </div>
      </div>
    </section>
  );
}
