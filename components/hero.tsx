import Image from "next/image";
import { CtaButton } from "@/components/cta-button";
import { SiteNav } from "@/components/site-nav";

/** Event poster with the floating "Notify me" pill straddling its bottom edge. */
export function Hero({ registered, onNotify }: { registered?: boolean; onNotify?: () => void }) {
  return (
    <section className="relative h-[780px] overflow-clip bg-band md:h-[880px]">
      <SiteNav />
      <div style={{ "--d": "150ms" } as React.CSSProperties}
        className="rise absolute top-[159px] left-1/2 aspect-[360/449] w-[calc(100%-30px)] max-w-[360px] -translate-x-1/2 md:top-[113.5px] md:aspect-[449/561] md:w-[449px] md:max-w-none">
        <Image
          src="/img/portrait.jpg"
          alt="Event poster: Bidishah and Whysir live at Little Bit Indie, Little Bit Sober"
          fill
          priority
          sizes="(min-width: 768px) 449px, 360px"
          className="rounded-[28px] object-cover"
        />
        <div className="absolute inset-x-0 -bottom-12 flex justify-center">
          <CtaButton variant="dark" registered={registered} onClick={onNotify}>
            Notify me
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
