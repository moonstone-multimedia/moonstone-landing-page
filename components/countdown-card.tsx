"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/cta-button";
import { Icon } from "@/components/icon";
import { REGISTRATION_END, timeLeft, type TimeLeft } from "@/lib/launch";

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="font-display text-[112px] leading-[112px] font-extralight tracking-[-5.6px] text-white tabular-nums">
        {value}
      </span>
      <span className="font-mono text-xs leading-[14.4px] tracking-[1.2px] text-white/70 uppercase">
        {label}
      </span>
    </div>
  );
}

/** Registration countdown over the gradient photo, with the "Save my spot" pill. */
export function CountdownCard({ registered, onSave }: { registered?: boolean; onSave?: () => void }) {
  // null until mounted: the server cannot know "now", so show dashes instead of a mismatch
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(REGISTRATION_END, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section aria-labelledby="countdown-title" className="bg-page p-3 md:p-6">
      <div className="reveal relative mx-auto flex h-[756px] max-w-[976px] flex-col items-center justify-center gap-9 overflow-clip rounded-[32px] md:h-[592px] md:gap-11">
        <Image
          src="/img/countdown-bg.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 976px, 100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-black/22" />

        <h2
          id="countdown-title"
          className="relative text-[26px] leading-[31.2px] font-light tracking-[-0.6px] text-white/85"
        >
          Registration ends in
        </h2>

        <div
          role="timer"
          aria-label="Time left to register"
          className="relative grid w-[294px] grid-cols-2 justify-items-center gap-x-6 gap-y-6 md:flex md:w-auto md:items-start md:gap-4"
        >
          {UNITS.map(({ key, label }, i) => (
            <div key={key} className="contents md:flex md:gap-4">
              {i > 0 && (
                <span
                  aria-hidden
                  className="hidden w-[30px] text-center font-display text-[112px] leading-[112px] font-extralight tracking-[-5.6px] text-white/40 md:block"
                >
                  :
                </span>
              )}
              <Unit value={left ? pad(left[key]) : "--"} label={label} />
            </div>
          ))}
        </div>

        <div className="relative flex flex-col items-center gap-4">
          <CtaButton variant="light" registered={registered} onClick={onSave}>
            Save my spot
          </CtaButton>
          <div className="flex items-center gap-[18px] text-sm leading-[16.8px]">
            <p className="text-white/70">One message on launch day. Nothing else.</p>
            <ShareLink />
          </div>
        </div>
      </div>
    </section>
  );
}

function ShareLink() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const data = { title: document.title, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // dismissing the share sheet rejects; nothing to recover
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="hidden cursor-pointer items-center gap-1 font-medium text-white md:flex"
    >
      <span aria-live="polite">{copied ? "Link copied" : "Share & move up"}</span>
      <Icon name="share" size={16} />
    </button>
  );
}
