# SightSaver — Smart Helmet Monitoring

UI/UX prototype for an IoT-enabled construction safety helmet monitoring system. **Demo only** — no real IoT hardware integration. Sensor data is simulated locally with a 3-second update interval so the dashboards feel live.

## Tech

- Vite + React 18 + Tailwind
- Appwrite shim (mock-mode by default; real Appwrite when `VITE_APPWRITE_*` env vars are set)
- Vercel for hosting (SPA rewrite configured)

## Routes

| Path | View |
| --- | --- |
| `/` | Role-picker login |
| `/dashboard` | Web — Supervisor Dashboard (dark, dense) |
| `/emergency` | Web — Emergency Contact Dashboard |
| `/m` | Mobile — Supervisor Dashboard |
| `/m/emergency` | Mobile — Emergency Contact view |

Viewport auto-detection redirects `/dashboard` → `/m` on small screens. On desktop, mobile routes render inside a phone-frame mockup.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Demo data

5 workers (Juan / Mark / Pedro / Eric / James) seeded in `src/lib/demoData.js`. Sensor values jitter every 3 seconds via `useLiveSensors`. No backend required.

## Deploying to Vercel

```bash
npx vercel --prod
```

Leave `VITE_APPWRITE_*` env vars **unset** for demo mode.

## Upgrading to a real backend

Set the three env vars in Vercel and the app switches automatically to Appwrite-backed auth + persistence. The shim shape (`account`, `databases`, `dbId`) is intentionally small so swapping providers stays a one-file change in `src/lib/appwrite.js`.
