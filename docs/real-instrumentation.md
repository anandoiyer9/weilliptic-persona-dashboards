# Real Instrumentation Checkpoint

This checkpoint starts turning the persona dashboards from a staged demo into a real evidence workbench. It does not create wallets, persist wallet secrets, or write to chain yet. It adds the API seams needed to connect Codex, Claude Code, Git, and regulated-agent runtimes safely.

## What Is Real Now

- `GET /api/weilliptic/capabilities` probes the local Weilliptic POC and reports which Sentinel primitives and applet contract methods are present.
- `POST /api/evidence/events` stores a local off-chain evidence event, computes a SHA-256 event hash, and returns a proof path.
- `GET /api/evidence/events` returns recent local evidence events.
- `GET /api/evidence/summary` aggregates local events by type, actor, agent, model, tokens, and cost.
- `POST /api/evidence/simulate` inserts a small regulated accounting-agent workflow so internal reviewers can test the end-to-end evidence shape.
- The browser shows this readiness only in `internal=1` mode.

The local store is `.weilliptic-demo/evidence-events.jsonl`, which is gitignored.

## Capability Findings To Exploit

The local POC exposes contract methods that are directly relevant to real dashboards:

- `auditor::weil`: `audit`, `read_receipt`, `get_receipt_for_commit`, `validate_and_persist_receipt`, `get_billing_usage`, `get_billing_usage_for_team`
- `codensics::weil`: `get_tokens_for`, `get_token_history`, `get_org_burn_chart`, `get_members`
- `wusd::weil`: `balance_for`, `transfer`, `credit`, `debit`, `allowance`
- `identity_registry::weil`: `register_identity`, `get_identity`, `set_data`, `prompts`, `tools`
- `flow_registry::weil`: `persist_execution_context`, `get_execution_context`, `flows_in_progress`, `num_flows_processed`
- `base_agent_helper::weil`: `run_task`

These are not enough by themselves. They need wallet/session handling and an off-chain evidence store that preserves prompt/action/artifact detail while anchoring hashes.

## Evidence Event Shape

Example event:

```json
{
  "runId": "claim-agent-001",
  "eventType": "agent_action",
  "vertical": "insurance",
  "actor": {
    "name": "Reviewer One",
    "email": "reviewer@example.com",
    "team": "Claims"
  },
  "agent": {
    "name": "Claims Coverage Agent"
  },
  "tool": {
    "name": "regulated-agent-demo"
  },
  "model": {
    "name": "demo-model",
    "provider": "local-demo"
  },
  "prompt": "Summarize coverage issues and flag reserve impact.",
  "inputTokens": 1200,
  "outputTokens": 620,
  "costUsd": 0.084,
  "action": {
    "type": "analysis",
    "summary": "Agent identified a coverage exclusion requiring human review."
  },
  "artifact": {
    "repo": "regulated-agent-demo",
    "file": "claims/CLM-1042.md",
    "commit": "pending"
  },
  "outcome": {
    "status": "needs_review",
    "summary": "Human adjuster must approve before customer action."
  },
  "policy": {
    "status": "warned",
    "version": "claims-authority-v1"
  }
}
```

By default, the API stores a prompt hash and short preview. Full raw prompt storage requires `"storeRawPrompt": true`.

## How To Make It A Real Demo

1. Create two demo wallets/accounts, one for each simulated developer or reviewer identity. Do not commit account files.
2. Configure Codex and Claude Code hooks to send accepted edits, token counts, model, prompt hash, files changed, commit SHA, and wallet identity to `POST /api/evidence/events`.
3. Configure Git identities for the two demo users and make small commits from each identity in one demo repo.
4. Feed regulated-agent runtime events into the same endpoint: prompt, agent action, tool call, human acceptance, final outcome, and token/cost data.
5. Wire wallet-authenticated calls to `auditor::weil` and `flow_registry::weil` so local evidence hashes become receipts.
6. Wire Codensics token and member methods so CFO/CTO dashboards show real credit usage, burn, and team attribution.

## What Remains Fake Until Wired

- Dollar spend remains staged unless provider invoices or token price data are imported.
- Per-person dashboards remain staged until wallet identity maps to human identity and team membership.
- Commit and accepted-diff claims remain staged until Codex/Claude/Git hooks are enabled.
- Regulated workflow outcomes remain staged until the actual workflow runtime posts events.
- On-chain receipt validation remains pending until wallet-authenticated contract writes and reads are enabled.
