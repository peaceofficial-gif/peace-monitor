

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Realtime (SSE)

- Streaming endpoint: `GET /api/stream` (Server-Sent Events)
- Client subscribes via `EventSource` in `src/lib/useSse.ts`
- Payload shape lives in `src/lib/dashboard/payload.ts`

### Pulling from your API

By default the stream falls back to a built-in simulator.

To pull realtime data from your API, set env vars (e.g. in `.env.local`):

```bash
DASHBOARD_API_URL="https://your-api.example.com/dashboard"

# Optional polling interval (ms) for third-party rate limits
# DASHBOARD_POLL_MS=5000

# Optional auth
DASHBOARD_API_TOKEN="..."
# Optional customization
# DASHBOARD_API_AUTH_HEADER="Authorization"
# DASHBOARD_API_AUTH_SCHEME="Bearer"
```

Your API is expected to return JSON matching the `DashboardPayload` shape.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run start` – run production server
- `npm run lint` – lint
