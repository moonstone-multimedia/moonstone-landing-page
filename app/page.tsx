import { CountdownCard } from "@/components/countdown-card";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <main id="top" className="flex-1">
        <Hero />
        <CountdownCard />
      </main>
      <SiteFooter />
    </>
  );
}
