# Nisia Studio demo websites (7 businesses, TH / EN / ZH)

All businesses, prices and listings are fictional. Forms send nothing (some keep sample history in localStorage).

## Run
    bun install
    bun run build && bun run start      # http://localhost:3000  (Ctrl+C to stop)
    bun run typecheck && bun run test

Routes: `/{th|en|zh}/{industrial|clinic|services|hotel|property|florist|restaurant}/`; restaurant also has `menu about gallery reserve contact`.

## Dashboards
`/{lang}/<business>/dashboard/` for each of the seven. Sample data is generated in the browser and kept in localStorage; "Reset demo" restores it.

Each has a grouped menu (core system, add-ons that can be turned on and off, role permissions) driven by `lib/dash/biz/<business>.ts`. The "Workboard" screen is the trade-specific board from `sites/<business>/dashboard` and keeps its own sample data.

## Deploy
Every push to `main` builds a static export and publishes it to GitHub Pages (`.github/workflows/pages.yml`).

## Not done
No database, server, sign-in or real LINE/email sending. Dashboards are front-end demos only: role permissions only hide menus, records cannot be edited or deleted, and external services (booking channels, couriers, delivery platforms, messaging) are not connected.

Fonts: Noto Sans Thai, SIL Open Font License 1.1.
