import { CountdownCard } from "@/components/countdown-card";
import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <CountdownCard />
    </main>
  );
}
