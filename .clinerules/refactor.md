# React Site Refactor Rules

 

## Core Constraint

- Preserve all visual styling, layout, animations, and responsive breakpoints exactly as they currently render. Do not alter CSS classes or visual appearance unless explicitly asked.

 

## Architecture & Refactoring

- Break monolithic page files into small, reusable components under `src/components/`.

- Extract hardcoded text, links, and repetitive lists into clean data/config files (e.g., `src/data/`).

- Keep component props cleanly typed (or clearly documented with PropTypes/JSDoc if using plain JS).

- Do not install new UI libraries or CSS frameworks.

 

## Verification

- After every change, run the build/lint script (`npm run build` / `npm run lint`) to verify there are no broken imports or compile errors.