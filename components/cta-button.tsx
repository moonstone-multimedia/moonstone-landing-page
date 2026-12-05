"use client";

import { Icon } from "@/components/icon";

type Variant = "dark" | "light";

const shell: Record<Variant, string> = {
  // hero: dark button on a light glass pill
  dark: "bg-white/62 border-ink/8 shadow-float",
  // countdown card: light button on a dark glass pill
  light: "bg-white/8 border-white/16",
};

const button: Record<Variant, string> = {
  dark: "bg-ink text-pampas w-[132px] md:w-[144px]",
  light: "bg-pampas text-ink w-[132px] md:w-[148px]",
};

/** Pill button inside a glass ring: "Notify me" (hero) and "Save my spot" (countdown card). */
export function CtaButton({
  variant,
  children,
  onClick,
}: {
  variant: Variant;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div
      className={`inline-flex rounded-full border p-1.5 backdrop-blur-[12px] ${shell[variant]}`}
    >
      <button
        type="button"
        onClick={onClick}
        className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-[15px] leading-[18px] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:h-[52px] ${button[variant]}`}
      >
        {children}
        <Icon name="arrow" size={18} />
      </button>
    </div>
  );
}
