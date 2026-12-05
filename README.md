# Moonstone landing page

Single-page pre-launch site for Moonstone Multimedia ("HAPPENING 21.12.2026"): event poster with a "Notify me" pill, a registration countdown with "Save my spot", and a "Follow the making." footer. Sign-ups open a contact dialog and post to [Web3Forms](https://web3forms.com).

Built from the Figma file **Moonstone Website PVT** (`65TqBxtYS2sJ4o0E4ag7Ng`): desktop 1024w and mobile 390w, default and Registered states, plus the contact-details and contact-saved dialogs. Figma is the source of truth.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4. Read `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Run

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_WEB3FORMS_KEY
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server. Restart it after changing `.env.local`. |
| `npm run build` / `npm start` | Production build and server. |
| `npm run lint` | ESLint. |

Without `NEXT_PUBLIC_WEB3FORMS_KEY` the form shows "Sign-up isn't connected yet".

## Where things are

```
app/                 layout, global CSS (Figma tokens in @theme), the single page
components/          hero, countdown-card, site-footer, contact-dialog, saved-dialog, modal, cta-button, icon
lib/launch.ts        REGISTRATION_END (21 Dec 2026, 00:00 IST) and the countdown maths
lib/validate.ts      email and phone checks (blur-first, in the dialog)
lib/submit-contact.ts  Web3Forms request
lib/links.ts         social URLs, contact email, event date label
public/img/          assets downloaded from Figma (icons are masked so they take the text colour)
```

`components/landing.tsx` owns the sign-up state. The Registered state ("Registered" with a tick on both buttons) lasts for the session only and resets on reload.

## Open items

- The footer "Privacy" is plain text: there is no privacy page yet.
- The event poster, countdown photo and footer wavy lines are Figma exports; replace them in `public/img/` when the artwork changes.
