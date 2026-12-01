# Triad Muslim Women Alliance (TMWA)

Landing site for the Triad Muslim Women Alliance, built with **Preact**, **Vite**, **TypeScript**, and **Bootstrap 5**. The design/animations originally come from the BootstrapMade "Avilon" template.

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the Vite dev server
npm run build   # type-check (tsc -b) + production build to dist/
npm run preview # preview the production build
```

## Project structure

```
src/
  main.tsx                    # App entry: loads Bootstrap + main.css
  app.tsx                     # Root component; assembles page sections
  main.css                    # Custom Avilon-based styling (single CSS source)
  data/                       # Centralized config & content
    siteConfig.ts             # Brand, nav links, contact email, form/social URLs
    heroData.ts               # Hero carousel slides
    teamData.ts               # Leadership team & committee chairpersons
    (events data lives in components/events/eventData.ts)
  hooks/                      # Shared behavior hooks
    useAOS.ts                 # Initializes AOS on-scroll animations
    useScrolledBody.ts        # Toggles body.scrolled for the scrolled header
  components/
    header/  hero/  about/  events/  call-to-action/
    team/  scholarship/  contact/  footer/
    scroll-top/ScrollTop.tsx  # Floating back-to-top button (React)
    shared/SectionTitle.tsx   # Reusable section heading block
    _archive/                 # Deactivated template sections kept for later use
```

## Legacy runtime

The original template's `public/js/main.js` has been **retired**. All behavior it
provided for the current site now lives in Preact:

| Behavior          | Where                                |
|-------------------|--------------------------------------|
| AOS animations    | `useAOS` hook (`src/hooks/useAOS.ts`) |
| Scrolled header   | `useScrolledBody` hook                |
| Scroll-top button | `ScrollTop` component                  |
| Mobile nav toggle | `src/app.tsx` (`useEffect`)           |

AOS is still loaded as a global via `public/vendor/aos/aos.js`; the other legacy
vendor scripts (swiper, php-email-form, glightbox.js) and `public/js/main.js`
were removed from `index.html`/the repo since nothing uses them.

## Archived template sections

`src/components/_archive/` holds sections from the original template that aren't
currently rendered (`clients`, `faq`, `features`, `gallery`, `pricing`). They are
**excluded from the TypeScript build** via `tsconfig.app.json` and not imported by
`app.tsx`, so they don't affect the bundle. To re-enable one:

1. Move the folder out of `_archive/` (e.g. back under `src/components/`).
2. Remove its path from the `exclude` array in `tsconfig.app.json`.
3. Import and render it in `src/app.tsx` (replace the lorem-ipsum placeholder text with real content).

## Backups

A full snapshot of the pre-refactor state is preserved as:

- Git tag `backup/pre-cleanup` → restore with `git checkout backup/pre-cleanup`
- `../TMWA-backups/TMWA-pre-cleanup.tar.gz` (outside the repo)