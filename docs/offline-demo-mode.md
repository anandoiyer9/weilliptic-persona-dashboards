# Offline Demo Mode

The dashboard is designed to survive a broken or unavailable local Weilliptic installation.

## Default Behavior

`npm start` runs with `WEILLIPTIC_MODE=offline` by default. In this mode:

- The server does not call Sentinel.
- The server does not call Marauder, Codensics, Pensieve, or Icarus.
- `/api/weilliptic/snapshot` returns the staged demo snapshot immediately.
- `/api/weilliptic/capabilities` returns an offline capability matrix.
- Evidence simulation works through the local dashboard API.
- Customer-facing screens hide connection errors and broken local app links.

## Direct HTML Fallback

`public/index.html` can be opened directly without the Node server. The browser will:

- Load `styles.css` and `app.js` through relative paths.
- Render the staged dashboard if `/api/weilliptic/snapshot` is unavailable.
- Store internal notes and offline evidence events in `localStorage`.
- Keep customer-facing routes polished even without a backend.

## Live Mode

Use live mode only when the local Weilliptic install is healthy:

```sh
npm run start:live
```

Live mode probes:

- Sentinel `GetPodInfo`
- Sentinel `GetCountAndSmartContracts`
- Sentinel `ListTransactions`
- Local applet `get_applet_address`

If live probing fails, the dashboard still falls back to the staged demo snapshot.

## Git Hygiene

The following local instrumentation folders are intentionally ignored:

- `.weilliptic/`
- `.weilliptic-demo/`

They may contain local receipts, prompts, or browser/API-generated evidence events and should not be committed to the demo source repo.
