import { Fragment } from "react";
import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/lib/content";
import SwipeRow from "@/components/SwipeRow";
import loadBoard from "@/public/images/load-board.png";
import rateview from "@/public/images/rateview.png";
import contractBid from "@/public/images/contract-bid.png";

/*
  "Broker freight with confidence" from the Figma "How it works" frames.
  Three columns from 960 up. On phone the cards sit in one row wider than the
  screen (328px cards, 40px apart), so the row swipes sideways one card at a
  time, with page dots underneath (see SwipeRow).

  content.json has no images, so the screenshots are matched to the cards
  by order. contract-bid.png is cropped to the part the Figma layer shows.
*/
const screenshots: { src: StaticImageData; alt: string }[] = [
  { src: loadBoard, alt: "DAT load board search results" },
  { src: rateview, alt: "DAT RateView lane rate analytics" },
  { src: contractBid, alt: "DAT Contract Bid screen comparing carrier bids on a lane" },
];

export default function Features({
  features,
}: {
  features: Content["features"];
}) {
  return (
    <section aria-labelledby="features-heading" className="features overflow-x-clip py-14 tablet:py-section">
      <div className="page-container">
        <h2
          id="features-heading"
          className="text-400 leading-6 font-black text-neutral-1000 tablet:text-center tablet:text-600 tablet:leading-9 tablet:font-bold"
        >
          {features.heading}
        </h2>

        <div className="mt-8 tablet:mt-[37px]">
          <SwipeRow labels={features.items.map((item) => item.title)}>
            {features.items.map((item, i) => (
              <Fragment key={item.title}>
                <div className="flex aspect-[328/205] items-center justify-center rounded-large bg-neutral-050 px-[18px] py-5 tablet:aspect-[275/182] tablet:px-4 tablet:py-[21px] desktop:aspect-[390/238] desktop:px-3.5 desktop:py-[19px]">
                  <Image
                    src={screenshots[i].src}
                    alt={screenshots[i].alt}
                    sizes="(min-width: 1440px) 362px, (min-width: 960px) 28vw, 90vw"
                    className="size-full object-contain"
                  />
                </div>
                <h3 className="mt-6 text-300 leading-[22px] font-black text-neutral-1000 tablet:text-400 tablet:leading-6">
                  {item.title}
                </h3>
                <p className="mt-2 text-200 leading-5 text-neutral-1000 tablet:mt-4 tablet:text-300 tablet:leading-[22px]">
                  {item.description}
                </p>
              </Fragment>
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  );
}
