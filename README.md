# Weilliptic Persona Dashboards

This is a local prototype for persona-specific Weilliptic dashboards. It is offline-first so the demo keeps working even when the local Weilliptic POC, Multipass VM, Sentinel, or applet hosts are unavailable.

## Run

```sh
./scripts/start-offline-demo.sh
```

Then open:

```text
http://localhost:4174
```

By default, the launcher runs in offline demo mode and does not probe the local Weilliptic installation. It uses your shell `node` if available, otherwise it falls back to the bundled Codex Node runtime.

If `npm` is available, this also works:

```sh
npm start
```

To try live local Weilliptic data when the installation is healthy:

```sh
WEILLIPTIC_MODE=live ./scripts/start-offline-demo.sh
```

For a zero-server fallback, open:

```text
public/index.html
```

The direct HTML path renders the staged dashboard from browser-local data.

## Demo Routes

Customer-facing routes:

- Demo launcher: `http://localhost:4174/?launcher=1`
- Base persona demo: `http://localhost:4174/`
- CTO release room: `http://localhost:4174/?persona=cto`
- CFO investment control: `http://localhost:4174/?persona=cfo`
- CISO forensic replay: `http://localhost:4174/?persona=ciso`
- Regulated horizontal demo: `http://localhost:4174/?mode=regulated`
- Insurance claims demo: `http://localhost:4174/?mode=regulated&vertical=insurance`
- Accounting and audit demo: `http://localhost:4174/?mode=regulated&vertical=accounting`
- Legal services demo: `http://localhost:4174/?mode=regulated&vertical=legal`
- Healthcare demo: `http://localhost:4174/?mode=regulated&vertical=healthcare`

Internal source-truth mode:

- Add `internal=1` to any route, for example `http://localhost:4174/?internal=1&mode=regulated&vertical=insurance`.
- Internal mode now includes a real-instrumentation readiness panel that shows wallet status, local evidence-event count, and contract-method readiness.

## What It Does

- Provides seven dashboard modes: Engineer, Director, VP/CTO, Chief AI Officer, CIO, CISO, and CFO.
- Provides regulated demo personas: Reviewer, Business Owner, Compliance, Legal, Insurer, and CISO.
- Defaults to a customer-facing dashboard surface with internal source/provenance scaffolding hidden.
- Supports an internal engineering view at `http://localhost:4174/?internal=1` with source labels, the source matrix, and demo ladder visible.
- Supports shareable demo profiles through `persona=cto|cfo|ciso`, `mode=regulated`, and `vertical=insurance|accounting|legal|healthcare`.
- Runs independently of the local Weilliptic install by default.
- Can optionally call the local Sentinel API at `https://sentinel-local.unweil.me/rest` with `WEILLIPTIC_MODE=live`.
- Can optionally discover local applet addresses through the installed Marauder, Codensics, Pensieve, and Icarus apps.
- Sanitizes contract data before sending it to the browser.
- Falls back to design data if some local Weilliptic services are not reachable.
- Stores advisory notes in browser `localStorage` and exports them as JSON.
- Adds sales-motion and maturity labels derived from the internal sales decks; see `docs/progressive-demo-ladder.md`.
- Adds a widget-level source matrix with `LIVE`, `REAL_EMPTY`, `GATED`, `SEEDED`, and `ROADMAP` labeling; see `docs/widget-source-matrix.md`.
- Adds a coherent staged scenario across personas, using one seeded evidence graph instead of disconnected mock dashboards; see `docs/staged-demo-scenario.md`.
- Adds a compact competitor-pattern matrix and applies the strongest patterns to the VP/CTO release dossier and CFO investment-control lens; see `docs/competitive-pattern-matrix.md`.

## Local API Inputs

The server exposes these local endpoints in offline mode:

- `GET /api/health`
- `GET /api/weilliptic/snapshot`
- `GET /api/weilliptic/capabilities`
- `POST /api/evidence/events`
- `GET /api/evidence/events`
- `GET /api/evidence/summary`
- `POST /api/evidence/simulate`

Only `npm run start:live` probes these Weilliptic request types:

- `GetPodInfo`
- `GetCountAndSmartContracts`
- `ListTransactions`
- Local applet `get_applet_address`

The next useful integration layer is wallet-authenticated applet calls for Codensics, Pensieve, Auditor, identity, flow registry, and billing/token methods. See `docs/real-instrumentation.md`.
