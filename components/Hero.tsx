import Image from "next/image";
import type { Content } from "@/lib/content";
import Button from "@/components/Button";
import { BankIcon } from "@/components/icons";
import heroImage from "@/public/images/hero.png";

/*
  Hero from the Figma "Hero" frames. Text and image sit side by side from
  960 up, in the same proportions as the frames (435 : 405 at 960, 624 : 544
  at 1440), and stack on phone with the image last.

  Text sizes follow the text styles linked in the file (Headline Large /
  Display Small / Display Medium for the heading, Body Large for the
  paragraph), not the stale sizes cached on some layers.

  The two soft blue shapes are primary-100 ellipses with a heavy blur, sized
  and placed as in each frame. The right one is pinned to the bottom right
  corner, so it stays in place when the text wraps to more lines.
*/
export default function Hero({ hero }: { hero: Content["hero"] }) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero relative overflow-hidden bg-neutral-000"
    >
      <div aria-hidden="true">
        <div className="absolute -top-[178px] -left-[468px] h-[480px] w-[669px] rounded-full bg-primary-100 blur-[175px] tablet:-top-[184px] tablet:-left-[425px] desktop:-top-[188px] desktop:-left-[369px]" />
        <div className="absolute -right-[612px] -bottom-[187px] h-[572px] w-[709px] rounded-full bg-primary-100 blur-[175px] tablet:-right-[500px] tablet:-bottom-[364px] desktop:-right-[404px] desktop:-bottom-[286px]" />
      </div>

      <div className="page-container relative grid gap-12 py-18 tablet:grid-cols-[435fr_405fr] tablet:items-center tablet:gap-8 tablet:py-14 desktop:grid-cols-[624fr_544fr] desktop:gap-12 desktop:py-22">
        <div className="flex flex-col gap-6">
          <h1
            id="hero-heading"
            className="text-600 leading-9 font-black text-neutral-1000 tablet:text-700 tablet:leading-14 desktop:text-900 desktop:leading-18"
          >
            {hero.heading}
          </h1>
          <p className="text-300 leading-[22px] text-neutral-1000">
            {hero.subheading}
          </p>

          <div className="flex flex-col gap-4 rounded-default bg-primary-050 px-4 py-6 tablet:flex-row tablet:items-center">
            <div className="flex flex-1 items-center gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100">
                <BankIcon className="size-6 text-primary-500" />
              </span>
              <p className="text-300 leading-[22px] text-primary-700">
                <strong className="block font-bold">
                  {hero.callout.heading}
                </strong>
                {hero.callout.text}
              </p>
            </div>
            <Button
              href={hero.callout.cta.href}
              className="w-full shrink-0 tablet:w-auto"
            >
              {hero.callout.cta.label}
            </Button>
          </div>
        </div>

        <Image
          src={heroImage}
          alt="DAT RateView on a laptop showing lane rates from Charleston to Atlanta, next to a load search in the DAT mobile app"
          sizes="(min-width: 1440px) 544px, (min-width: 960px) 45vw, 100vw"
          preload
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
