<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules (Moonstone landing page)

- **Commits:** small, focused commits (one concern each), short imperative subject. Never add a `Co-Authored-By` line or any Claude/AI attribution to commits or pull request descriptions.
- **No subagents:** do all the work directly in the session.
- **Figma is the source of truth.** Design file: "Moonstone Website PVT" (`65TqBxtYS2sJ4o0E4ag7Ng`). Never modify the Figma designs (read-only tools only). When a UI/UX plugin or skill disagrees with Figma, Figma wins.
- **Design system:** take type, colour and spacing from the Figma frames; reuse patterns (not the brand palette) from the sibling `../moonstone` project, e.g. Web3Forms submit, `next/font` setup, `@theme` tokens in `app/globals.css`.
- **Plugins to use:** `figma-implement-design` for each frame, then `ui-ux-pro-max`, `frontend-design` and `vectorlab-ux-skills` (run `ux-audit` before finishing UI work) for responsive, accessibility and form quality.
- **Next.js:** read the relevant guide in `node_modules/next/dist/docs/` before changing framework-level code.
- **Frames:** desktop 1024w and mobile 390w, each in default and Registered states, plus the contact-details and contact-saved dialogs (Figma nodes 31:898, 31:1105, 57:37, 57:244, 94:60, 94:79, 48:37, 48:45).
