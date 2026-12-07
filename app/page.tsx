import { content } from "@/lib/content";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main>
      <Hero hero={content.hero} />
      <Features features={content.features} />
    </main>
  );
}
