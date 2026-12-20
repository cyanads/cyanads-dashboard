# CyanAds Dashboard

Next.js dashboard for CyanAds revenue monitoring (PLL / Attekmi / IScream),
deployed on Vercel at dashboard.cyanads.com.

## How it works
- Data comes from Google Sheets via a Google Apps Script JSON endpoint.
- `pages/api/data.js` proxies it server-side: requires a NextAuth session
  (Google login, email allowlist in `pages/api/auth/[...nextauth].js`) and
  reads `APPS_SCRIPT_URL` / `APPS_SCRIPT_KEY` from Vercel env vars.
  The Apps Script key also lives in Script Properties — never in code/chat.
- The monitor that fills the sheets is the `cyanads-monitor` repo;
  see its `docs/` for architecture, checklist and decisions.

## Develop
```bash
npm install
npm run dev
```
Env vars needed locally/in Vercel: `GOOGLE_CLIENT_ID`,
`GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `APPS_SCRIPT_URL`,
`APPS_SCRIPT_KEY`.

## Notes
- Ask AI and Margin Optimizer tabs were removed 2026-12-20 (broken/mock).
- Next 14 / React 18 — major upgrade pending (checklist item 15).
