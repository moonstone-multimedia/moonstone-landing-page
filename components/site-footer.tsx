import Image from "next/image";
import { Icon } from "@/components/icon";
import { CONTACT_EMAIL, SOCIAL } from "@/lib/links";

const socials = [
  { name: "Instagram", href: SOCIAL.instagram, icon: "instagram", size: 18 },
  { name: "YouTube", href: SOCIAL.youtube, icon: "youtube", size: 15 },
] as const;

const caption = "text-xs leading-[14.4px] tracking-[0.36px] text-ink/55";

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-12 overflow-clip bg-page px-[15px] pt-7 pb-8 md:px-6 md:pt-[100px]">
      <div className="reveal mx-auto flex w-full max-w-[976px] flex-col gap-7">
        <h2 className="text-[40px] leading-[48px] font-light tracking-[-1.44px]">
          Follow the making.
        </h2>
        <ul className="grid grid-cols-2 gap-2.5 md:flex md:flex-wrap">
          {socials.map(({ name, href, icon, size }) => (
            <li key={name} className="contents">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-full border border-ink/8 bg-white py-3.5 pr-5 pl-[18px] text-[15px] leading-[18px] font-light"
              >
                <Icon name={icon} size={size} />
                <span className="flex-1 md:flex-none">{name}</span>
                <span className="text-ink/45">
                  <Icon name="external" size={14} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Image
        src="/img/footer-waves.png"
        alt=""
        width={828}
        height={284}
        className="reveal mx-auto h-auto w-full max-w-[828px]"
      />

      <div className="mx-auto flex w-full max-w-[976px] flex-col gap-2.5 border-t border-ink/12 pt-[21px] md:flex-row md:justify-between">
        <p className={caption}>© 2026 Moonstone Multimedia</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className={caption}>
          {CONTACT_EMAIL}
        </a>
        <p className={caption}>Privacy</p>
        <a href="#top" className={caption}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
