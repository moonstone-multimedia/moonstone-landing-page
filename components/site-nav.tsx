import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { EVENT_DATE_LABEL, SOCIAL } from "@/lib/links";

const glass =
  "bg-white/62 backdrop-blur-[12px] border border-ink/8 rounded-full";

/** Desktop: logo, centred event chip, socials. Mobile: logo pill and Instagram, chip on its own row. */
export function SiteNav() {
  return (
    <nav
      aria-label="Main"
      className="rise absolute inset-x-5 top-5 grid grid-cols-[1fr_auto] items-center md:inset-x-6 md:top-6 md:grid-cols-[1fr_auto_1fr]"
    >
      <Link
        href="/"
        aria-label="Moonstone Multimedia home"
        className={`${glass} flex h-9 w-[136px] items-center justify-center md:h-auto md:w-auto md:justify-start md:border-0 md:bg-transparent md:backdrop-blur-none`}
      >
        <Image
          src="/img/logo.png"
          alt="Moonstone Multimedia"
          width={132}
          height={26}
          priority
          className="h-[22px] w-[112px] object-contain md:h-[26px] md:w-[132px]"
        />
      </Link>

      <p
        className={`${glass} col-span-2 row-start-2 mt-[51px] flex items-center gap-2.5 justify-self-center py-[7px] pr-4 pl-3 font-chip text-xs tracking-[1px] md:col-span-1 md:col-start-2 md:row-start-1 md:mt-0 md:py-[9px] md:pl-3.5`}
      >
        <span aria-hidden className="size-[7px] rounded-full bg-live opacity-[0.84]" />
        HAPPENING {EVENT_DATE_LABEL}
      </p>

      <ul className="flex items-center justify-end gap-2 md:col-start-3">
        <li>
          <a
            href={SOCIAL.instagram}
            aria-label="Moonstone on Instagram"
            target="_blank"
            rel="noreferrer"
            className={`${glass} flex size-9 items-center justify-center md:size-10`}
          >
            <Icon name="instagram" size={18} />
          </a>
        </li>
        <li className="hidden md:block">
          <a
            href={SOCIAL.youtube}
            aria-label="Moonstone on YouTube"
            target="_blank"
            rel="noreferrer"
            className={`${glass} flex size-10 items-center justify-center`}
          >
            <Icon name="youtube" size={15} />
          </a>
        </li>
      </ul>
    </nav>
  );
}
