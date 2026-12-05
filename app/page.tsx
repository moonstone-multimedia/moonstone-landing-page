import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative h-[780px] overflow-clip bg-band md:h-[880px]">
        <SiteNav />
      </section>
    </main>
  );
}
