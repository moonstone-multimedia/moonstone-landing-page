# Moonstone landing page

Pre-launch page for **Moonstone Multimedia LLP**: an event poster ("HAPPENING 21.12.2026"), a live registration countdown and a sign-up that collects an email and phone number. It sits beside the main site (the `moonstone` project) and is built from the Moonstone Figma file.

> Tagline on the page: *"One message on launch day. Nothing else."*

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, Cache Components) with React 19 and TypeScript. **This Next.js has breaking changes against older versions**: read the guide in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
- Tailwind CSS 4. Design tokens (colours, fonts, radii, shadows) live in `@theme` in `app/globals.css`, taken from the Figma file.
- Geist and Geist Mono through `next/font`; headings and body use the Helvetica Neue stack, as in the Figma file.
- No animation or scroll libraries: motion is plain CSS.

## Getting started

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_WEB3FORMS_KEY (see "Sign-up form")
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server (Turbopack). Restart it after editing `.env.local`. |
| `npm run build` / `npm start` | Production build and server. The page is fully static. |
| `npm run lint` | ESLint. |

## The page

One route, `/`, built from the Figma file **Moonstone Website PVT** (`65TqBxtYS2sJ4o0E4ag7Ng`). Figma is the source of truth; never edit the Figma frames from code tools.

| Figma node | Frame |
| --- | --- |
| `31:898` / `31:1105` | Desktop (1024w) / mobile (390w) |
| `57:37` / `57:244` | Desktop / mobile, Registered state |
| `94:60` / `94:79` | Contact details dialog, desktop / mobile |
| `48:37` / `48:45` | Contact saved dialog, desktop / mobile |

Sections: nav with the event chip, hero poster with the "Notify me" pill, countdown card with "Save my spot", and the "Follow the making." footer.

## How the code is organised

```
app/             layout (fonts, favicon, screen scaling), global CSS and tokens, the single page
components/      hero, countdown-card, site-nav, site-footer, contact-dialog, saved-dialog, modal, cta-button, icon
lib/             launch.ts (countdown date), validate.ts, submit-contact.ts, links.ts
public/img/      poster, countdown photo, footer waves, logo and icons (all exported from Figma)
```

Things that are not obvious from the file names:

- **Sign-up state.** `components/landing.tsx` owns which dialog is open and whether this visit has registered. After a successful submit both buttons read "Registered ✓". That state is kept in memory only, so it resets on reload.
- **Countdown.** `lib/launch.ts` holds `REGISTRATION_END` (21 Dec 2026, 00:00 India time) and the maths. The countdown renders `--` until it mounts, because the server cannot know the visitor's clock.
- **Dialogs.** `components/modal.tsx` wraps a native `<dialog>`, which gives the focus trap, Esc to close and focus restore. Its children mount only while open, so each opening starts with an empty form.
- **Validation.** Errors show when a field is left (or on submit) and clear as soon as the value is valid. Rules are in `lib/validate.ts`.
- **Icons.** `components/icon.tsx` paints the Figma SVGs with the current text colour through a CSS mask, so one file serves every colour.
- **Scaling.** Layouts follow the Figma desktop frame at 1024px. Above that, a small inline script in `app/layout.tsx` zooms the page at 60% of the screen's growth (about 1.5× at 1920px). Change the `0.6` there to make it larger or smaller. Below 1024px the layout is fluid with a mobile variant under 768px.
- **Motion.** `app/globals.css` has the entrance (`.rise`), scroll-in (`.reveal`, CSS scroll timelines; browsers without them show the content as is), dialog and button animations. Only opacity and transform animate, and everything is off under `prefers-reduced-motion`.
- **Favicon.** `app/icon.svg` is the Moonstone mark from the main site; it switches to white in dark mode.

### Sign-up form

The dialog posts to [Web3Forms](https://web3forms.com). Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` to your access key. Without it the form shows "Sign-up isn't connected yet" and nothing is sent. The key is public by design (it is sent from the browser); restrict it to the site's domain in the Web3Forms dashboard.

## Working on it

Project rules for people and coding agents are in [`AGENTS.md`](AGENTS.md): small focused commits, no AI co-author lines, Figma wins over any UI/UX tool advice.

## Deployment

Set `NEXT_PUBLIC_WEB3FORMS_KEY` in the host's environment variables **before building**, since `NEXT_PUBLIC_*` values are read at build time. The intended address is a subdomain of `moonstonemultimedia.com` (for example `launch.`); no domain or hosting is connected yet.

## Open items

- The footer "Privacy" is plain text: there is no privacy page yet.
- The poster, countdown photo and footer waves are Figma exports; replace them in `public/img/` when the artwork changes.
- Registered state is not remembered across reloads (a deliberate choice for now).
