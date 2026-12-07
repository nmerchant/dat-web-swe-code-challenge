import { Fragment } from "react";
import { content } from "@/lib/content";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Divider from "@/components/Divider";
import Spotlight from "@/components/Spotlight";
import AuthorityForm from "@/components/AuthorityForm";
import CtaBar from "@/components/CtaBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import loadBoard from "@/public/images/load-board.png";
import rateview from "@/public/images/rateview.png";

// content.json has no images, so the spotlight screenshots are matched to
// the spotlights by order, as in the Figma frames.
const spotlightScreenshots = [
  { src: loadBoard, alt: "DAT One load board search results" },
  { src: rateview, alt: "DAT RateView lane rate analytics" },
];

export default function Home() {
  return (
    <>
      <Header nav={content.nav} footerColumns={content.footer.columns} />
      <main>
        <Hero hero={content.hero} />
        <Features features={content.features} />
        {content.spotlights.map((spotlight, i) => (
          <Fragment key={spotlight.title}>
            <Divider />
            <Spotlight spotlight={spotlight} screenshot={spotlightScreenshots[i]} />
          </Fragment>
        ))}
        <Divider />
        <AuthorityForm form={content.authorityForm} />
        <CtaBar cta={content.cta} />
      </main>
      <Footer footer={content.footer} />
    </>
  );
}
