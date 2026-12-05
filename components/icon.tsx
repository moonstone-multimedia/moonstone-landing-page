type IconName = "arrow" | "check" | "instagram" | "youtube" | "share" | "external";

/** Figma icons are black strokes; paint them with the current text colour through a CSS mask. */
export function Icon({ name, size }: { name: IconName; size: number }) {
  const url = `url(/img/icon-${name}.svg)`;
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 bg-current"
      style={{
        width: size,
        height: size,
        maskImage: url,
        WebkitMaskImage: url,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}
