# Weilliptic Persona Dashboards

This is a local prototype for persona-specific Weilliptic dashboards. It serves a static frontend and a tiny Node API adapter that tries to read from the local Weilliptic POC.

## Run

```sh
node server.mjs
```

Then open:

```text
http://localhost:4174
```

## What It Does

- Provides seven dashboard modes: Engineer, Director, VP/CTO, Chief AI Officer, CIO, CISO, and CFO.
- Defaults to a customer-facing dashboard surface with internal source/provenance scaffolding hidden.
- Supports an internal engineering view at `http://localhost:4174/?internal=1` with source labels, the source matrix, and demo ladder visible.
- Calls the local Sentinel API at `https://sentinel-local.unweil.me/rest`.
- Discovers local applet addresses through the installed Marauder, Codensics, Pensieve, and Icarus apps.
- Sanitizes contract data before sending it to the browser.
- Falls back to design data if some local Weilliptic services are not reachable.
- Stores advisory notes in browser `localStorage` and exports them as JSON.
- Adds sales-motion and maturity labels derived from the internal sales decks; see `docs/progressive-demo-ladder.md`.
- Adds a widget-level source matrix with `LIVE`, `REAL_EMPTY`, `GATED`, `SEEDED`, and `ROADMAP` labeling; see `docs/widget-source-matrix.md`.
- Adds a coherent staged scenario across personas, using one seeded evidence graph instead of disconnected mock dashboards; see `docs/staged-demo-scenario.md`.
- Adds a compact competitor-pattern matrix and applies the strongest patterns to the VP/CTO release dossier and CFO investment-control lens; see `docs/competitive-pattern-matrix.md`.

## Local API Inputs

The server currently uses these Weilliptic request types:

- `GetPodInfo`
- `GetCountAndSmartContracts`
- `ListTransactions`
- Local applet `get_applet_address`

The next useful integration layer is wallet-authenticated applet calls for Codensics, Pensieve, Auditor, and billing/token methods.
