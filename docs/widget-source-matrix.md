# Widget Source Matrix

This dashboard is intentionally hybrid: use every real local POC signal that is defensible, then add seeded demo data only where the local product does not yet expose the business object.

## Status Taxonomy

| Status | Meaning |
| --- | --- |
| LIVE | Fetched from the installed local Weilliptic POC. |
| REAL_EMPTY | Queryable in the local POC, but the current install has no rows. |
| GATED | Source exists or is visible in contracts, but requires wallet/auth/session handling. |
| SEEDED | Demo data used because the local POC does not expose this business object yet. |
| ROADMAP | Visual placeholder for future instrumentation or integrations. |

## Current Live POC Snapshot

| Source | Current result |
| --- | --- |
| `GetPodInfo` | LIVE: 2 pods, 10 total nodes. |
| `GetCountAndSmartContracts` | LIVE: 18 smart contracts. |
| `ListTransactions` | REAL_EMPTY: endpoint is queryable, but returns 0 transactions. |
| `get_applet_address` | LIVE: Marauder, Codensics, Pensieve, and Icarus addresses are discovered. |

These platform primitives are valid for platform health, chain integrity, applet inventory, and proof-path scaffolding. They are not valid stand-ins for adoption, productivity, cost, policy enforcement, or release outcomes.

## Widget Matrix

| Widget | Status | Source | Notes |
| --- | --- | --- | --- |
| Platform Health | LIVE | Sentinel `GetPodInfo`, `GetCountAndSmartContracts` | Shows pods, nodes, contracts only. |
| Applet Inventory | LIVE | Sentinel contract inventory | Shows sanitized contract and method names. |
| Local Apps | LIVE | Local applet discovery | Shows app readiness, addresses, and deep links. |
| Transaction Proof | REAL_EMPTY | Sentinel `ListTransactions` | Becomes LIVE automatically when transactions exist. |
| Receipts linked | SEEDED | Auditor/Codensics wallet-gated methods | Needs wallet session and receipt queries. |
| Token activity / flows | SEEDED | Codensics token history | Needs wallet-authenticated applet calls. |
| Spend / billable usage | SEEDED | Auditor billing methods plus external cost data | Dollar spend is not exposed by the local POC. |
| Members / cost centers | SEEDED | Pensieve identity/org mapping | Needs wallet-to-identity/org mapping. |
| Applet runs / agent runs | SEEDED | Icarus/MCP workflow history | Needs queryable execution history. |
| Coverage / policy coverage | SEEDED | Repo/commit/receipt joins | Requires off-chain evidence graph. |
| Policies | ROADMAP | Policy engine history | Not exposed in the current local POC. |
| Persona View | SEEDED | Sales deck scenario | Buyer framing and story, not product telemetry. |
| Signal Mix | SEEDED | Sales deck scenario | Illustrative weighting only. |
| Demo Ladder | SEEDED | Sales deck scenario | Guides land-and-expand motion. |
| Decision Queue | SEEDED | Product requirements | Questions the future evidence graph should answer. |
| Advisory Notes | SEEDED | Browser localStorage | User review notes only. |

## Build Implication

The next real-data milestone is not more UI. It is wallet/session handling plus typed calls into Codensics, Auditor, Pensieve, and Icarus so the dashboard can promote receipt, identity, cost, and workflow widgets from SEEDED/GATED into LIVE.
