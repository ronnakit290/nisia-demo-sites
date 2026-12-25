# Nisia Studio demo websites (7 businesses, TH / EN / ZH)

All businesses, prices and listings are fictional. Forms send nothing (some keep sample history in localStorage).

## Run
    bun install
    bun run build && bun run start      # http://localhost:3000  (Ctrl+C to stop)
    bun run typecheck && bun run test

Routes: `/{th|en|zh}/{industrial|clinic|services|hotel|property|florist|restaurant}/`; restaurant also has `menu about gallery reserve contact`.

## Dashboards
`/{lang}/<business>/dashboard/` for each of the seven. Sample data is generated in the browser and kept in localStorage; "Reset demo" restores it.

## Deploy
Every push to `main` builds a static export and publishes it to GitHub Pages (`.github/workflows/pages.yml`).

## Not done
No database, server, sign-in or real LINE/email sending. Dashboards are front-end demos only.

Fonts: Noto Sans Thai, SIL Open Font License 1.1.
