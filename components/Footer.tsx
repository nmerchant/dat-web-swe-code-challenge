import Image from "next/image";
import type { Content } from "@/lib/content";
import { FacebookIcon, InstagramIcon, XIcon, YouTubeIcon } from "@/components/icons";
import appStore from "@/public/images/app-store-badge.svg";
import googlePlay from "@/public/images/google-play-badge.svg";
import capterraLoadBoard from "@/public/images/review-capterra-load-board.png";
import g2LoadBoard from "@/public/images/review-g2-load-board.png";
import g2DatIq from "@/public/images/review-g2-dat-iq.png";
import capterraDatIq from "@/public/images/review-capterra-dat-iq.png";

/*
  Footer from the Figma "Footer" component (the same at 960 and 1440; the
  phone frame has none, so the phone layout is ours). Rows are 12px apart
  with a 1px neutral-300 rule between them, content centered.

  From 960 the four link columns sit 128px wide and 48px apart, text
  centered in each column as drawn (the phone 2 x 2 grid centers too), with their
  headings in one row and a full-width rule between the headings and the
  lists, as drawn. Each column is still one heading plus its list in the
  markup (CSS subgrid lines them up), so screen readers get them grouped.
  On phone the columns are a 2 x 2 grid.

  The design's small gray text (neutral-500 on neutral-1000) is 3.7:1,
  below the 4.5:1 WCAG AA minimum, so it uses neutral-400 (5.3:1).
*/

const socialIcons: Record<string, typeof FacebookIcon> = {
  Facebook: FacebookIcon,
  X: XIcon,
  YouTube: YouTubeIcon,
  Instagram: InstagramIcon,
};

const reviews = [
  { src: capterraLoadBoard, alt: "Capterra: DAT Load Board rated 4.5 out of 5", width: 183 },
  { src: g2LoadBoard, alt: "G2: review DAT Load Board", width: 120 },
  { src: g2DatIq, alt: "G2: write a review of DAT iQ", width: 120 },
  { src: capterraDatIq, alt: "Capterra: DAT iQ rated 4.6 out of 5", width: 183 },
];

// Grid columns 2 to 5 from 960 up; 1 and 6 are the flexible margins that
// let the rule between headings and lists run full width.
const columnStart = [
  "tablet:col-start-2",
  "tablet:col-start-3",
  "tablet:col-start-4",
  "tablet:col-start-5",
];

const focus =
  "rounded-default focus-visible:outline-(length:--border-weight-focus) focus-visible:outline-primary-200";
const small = "text-100 leading-4 text-neutral-400";
const rule = "border-neutral-300";

export default function Footer({ footer }: { footer: Content["footer"] }) {
  return (
    <footer className="site-footer bg-neutral-1000 px-4 py-12 tablet:px-24">
      <div className="mx-auto flex max-w-[1248px] flex-col gap-3">
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-8 tablet:grid-cols-[1fr_repeat(4,128px)_1fr] tablet:grid-rows-[auto_1px_auto] tablet:gap-x-12 tablet:gap-y-3"
        >
          {footer.columns.map((column, i) => (
            <div
              key={column.heading}
              className={`text-center tablet:row-span-3 tablet:row-start-1 tablet:grid tablet:grid-rows-subgrid ${columnStart[i]}`}
            >
              <h2 className="text-050 leading-[14px] font-bold tracking-[0.2px] text-neutral-050">
                {column.heading}
              </h2>
              {/* 8px between links (the design has none), so each 16px link
                  sits 24px from the next: the WCAG 2.2 AA minimum (2.5.8). */}
              <ul className="mt-3 grid content-start gap-2 text-100 leading-4 tablet:row-start-3 tablet:mt-0">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={`${small} ${focus} hover:text-neutral-050`}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div aria-hidden="true" className="hidden bg-neutral-300 tablet:col-span-full tablet:row-start-2 tablet:block" />
        </nav>

        <hr className={rule} />

        <ul aria-label="Social media" className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-050 leading-[14px]">
          {footer.social.map((name) => {
            const Icon = socialIcons[name];
            return (
              <li key={name}>
                <a
                  href="#"
                  className={`group flex items-center gap-2 text-050 leading-[14px] tracking-[0.2px] text-neutral-050 uppercase ${focus}`}
                >
                  <span className="flex size-[21px] items-center justify-center rounded-rounded border border-neutral-100 transition-colors duration-300 group-hover:border-primary-300 group-hover:text-primary-300">
                    {Icon && <Icon className="size-2" />}
                  </span>
                  {name}
                </a>
              </li>
            );
          })}
        </ul>

        <hr className={rule} />

        <div className="flex flex-col items-center gap-4 py-6">
          <p className={small}>{footer.appDownload}</p>
          <div className="flex gap-3">
            <a href="#" className={`block ${focus}`}>
              <Image src={appStore} alt="Download on the App Store" className="h-10 w-auto" />
            </a>
            <a href="#" className={`block ${focus}`}>
              <Image src={googlePlay} alt="Get it on Google Play" className="h-10 w-auto" />
            </a>
          </div>
        </div>

        <hr className={rule} />

        <div className="flex flex-col items-center gap-4 py-6">
          <h2 className={small}>{footer.reviewHeading}</h2>
          {/* Never leaves one badge alone on a row: below 960 the row is
              capped to two badges wide (2 + 2, or 1 + 2 + 1 on narrow
              phones); from 960 the gap tightens to 48px so all four fit,
              back to the design's 64px at 1440. */}
          <ul className="mx-auto flex max-w-[367px] flex-wrap justify-center gap-x-16 gap-y-6 leading-none tablet:max-w-none tablet:gap-x-12 desktop:gap-x-16">
            {reviews.map((review) => (
              <li key={review.alt}>
                <a href="#" className={`block ${focus}`}>
                  <Image
                    src={review.src}
                    alt={review.alt}
                    style={{ width: review.width }}
                    className="h-[60px] object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <hr className={rule} />

        <ul aria-label="Legal" className="flex flex-wrap justify-center gap-x-12 gap-y-2 text-100 leading-4">
          {footer.legalLinks.map((link) => (
            <li key={link}>
              <a href="#" className={`${small} ${focus} hover:text-neutral-050`}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <p className={`${small} text-center`}>{footer.copyright}</p>
      </div>
    </footer>
  );
}
