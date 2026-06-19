const PERSONAS = [
  {
    id: "engineer",
    name: "Engineer",
    role: "Individual contributor",
    title: "Engineer Workbench",
    outcome: "A focused view of verifiable work, code provenance, receipts, and the next actions that protect delivery flow.",
    accent: "#018786",
    wedge: "Codensics pilot",
    buyer: "Engineer",
    maturity: "Live POC + seeded",
    route: "Land on personal proof, then ladder to team attribution.",
    pilot: "One repo, one developer flow, receipt-backed accepted edits.",
    metrics: [
      ["Receipts linked", "receipts", "Codensics and Auditor evidence for recent work"],
      ["Open exceptions", "exceptions", "Items needing owner action or team review"],
      ["Applet runs", "runs", "Smart contract and MCP-backed workflow activity"],
      ["Token activity", "tokens", "Wallet, WUSD, or team allocation movement"]
    ],
    insights: [
      ["Personal evidence trail", "Recent commits, smart-contract executions, generated receipts, and provenance status collapse into a daily work queue."],
      ["Review friction", "Unsigned receipts, failed validations, and missing commit associations are promoted before they become audit cleanup."],
      ["Tool accountability", "AI and MCP runs stay attached to the engineer, repository, ticket, and wallet context."],
      ["Local deep links", "Codensics and Marauder remain one click away for raw transaction or contract-level inspection."]
    ],
    decisions: [
      ["What should I fix first?", "Rank audit gaps by delivery impact and owner proximity."],
      ["Can this change ship?", "Show provenance, receipt, and policy state next to release readiness."],
      ["Where did the AI act?", "Tie agent/tool runs to commits, receipts, and smart-contract execution."]
    ],
    chart: ["Commits", "Receipts", "Reviews", "AI runs", "Deploys"]
  },
  {
    id: "director",
    name: "Director",
    role: "Engineering leader",
    title: "Team Assurance",
    outcome: "Team-level delivery assurance across members, repositories, receipts, usage, exceptions, and chargeback signals.",
    accent: "#86c6c5",
    wedge: "Codensics pilot",
    buyer: "Engineering Manager / Director",
    maturity: "Seeded pilot lens",
    route: "Convert developer evidence into delegation, exception routing, and chargeback questions.",
    pilot: "One team, one sprint, accepted edits and receipt coverage by member.",
    metrics: [
      ["Team receipts", "receipts", "Verifiable delivery artifacts across the team"],
      ["Members mapped", "members", "Wallet and org membership coverage"],
      ["Audit gaps", "exceptions", "Receipts, identities, or contracts needing review"],
      ["Budget burn", "spend", "Team-level token and billing usage"]
    ],
    insights: [
      ["Manager rollup", "Summarize delivery evidence by team, subgroup, repository, and member without forcing leaders into raw chain views."],
      ["Exception routing", "Separate platform issues from team-owned fixes so directors can delegate cleanly."],
      ["Spend and usage", "Use Codensics, Auditor, and token contracts to present team AI/tool consumption."],
      ["Org mapping", "Use Insights/Pensieve as the identity layer for team and subgroup boundaries."]
    ],
    decisions: [
      ["Which teams need help?", "Surface gaps by repository, member, and receipt coverage."],
      ["Are we audit-ready?", "Track readiness by team rather than by individual transaction."],
      ["Where is spend going?", "Connect token, billing, and usage patterns to delivery areas."]
    ],
    chart: ["Team A", "Team B", "Platform", "Data", "Security"]
  },
  {
    id: "cto",
    name: "VP / CTO",
    role: "Engineering executive",
    title: "Engineering Governance",
    outcome: "An executive operating view for platform health, provenance coverage, applet inventory, and engineering risk.",
    accent: "#016c6b",
    wedge: "Codensics to Control Plane",
    buyer: "VP Engineering / CTO",
    maturity: "Live POC + seeded",
    route: "Start with AI engineering accountability; expand to one record across tools and releases.",
    pilot: "Release evidence summary for one repo with proof drilldowns.",
    metrics: [
      ["Contracts", "contracts", "Smart contracts and applets available to the enterprise"],
      ["Nodes online", "nodes", "Senate and pod node footprint"],
      ["Coverage", "coverage", "Provenance and receipt coverage"],
      ["Priority risks", "exceptions", "Cross-team exceptions requiring executive action"]
    ],
    insights: [
      ["Platform shape", "Roll up pods, senate nodes, applets, and transaction posture for technology governance."],
      ["Provenance coverage", "Show which engineering systems are producing verifiable receipts and which are still outside the evidence loop."],
      ["Applet portfolio", "Give executives a concise inventory of deployed Weilliptic capabilities and their business purpose."],
      ["Delivery confidence", "Blend code provenance, policy, and audit evidence into a portfolio-level readout."]
    ],
    decisions: [
      ["Where do we invest?", "Identify integrations that would raise evidence coverage fastest."],
      ["What is production-ready?", "Separate available applets from wallet-gated or integration-dependent views."],
      ["What should be escalated?", "Promote enterprise risks without losing the evidence path."]
    ],
    chart: ["Core", "Apps", "AI", "Data", "Ops"]
  },
  {
    id: "caio",
    name: "Chief AI Officer",
    role: "AI governance",
    title: "AI Assurance",
    outcome: "A command surface for agentic workflow assurance, MCP usage, receipts, tool provenance, and model-driven work.",
    accent: "#2b4f59",
    wedge: "Control Plane",
    buyer: "Chief AI Officer",
    maturity: "Roadmap vision",
    route: "Lead only when the exec already owns AI sprawl and board governance.",
    pilot: "Roadmap until multiple agents, tools, identities, and policies are instrumented.",
    metrics: [
      ["Agent runs", "runs", "AI, MCP, and smart-executable activity"],
      ["Receipts", "receipts", "Verifiable proof for AI-assisted work"],
      ["Policies", "policies", "Governed applet and workflow controls"],
      ["Escalations", "exceptions", "AI workflow exceptions requiring review"]
    ],
    insights: [
      ["Agent accountability", "Put AI actions, tool calls, receipts, and owners into one governance frame."],
      ["MCP posture", "Track which MCP-backed workflows are in use and whether they produce receipts."],
      ["Trust signals", "Summarize auditability, provenance, and policy state rather than only activity volume."],
      ["Advisory overlays", "Reserve space for external customer and governance perspectives alongside platform telemetry."]
    ],
    decisions: [
      ["Which AI workflows are trusted?", "Rank by receipt coverage, owner mapping, and policy enforcement."],
      ["Where are controls missing?", "Highlight MCPs or applets that lack validation and audit trails."],
      ["What should scale next?", "Compare adoption with assurance maturity."]
    ],
    chart: ["Coding", "Docs", "Ops", "Review", "Support"]
  },
  {
    id: "cio",
    name: "CIO",
    role: "Enterprise systems",
    title: "Enterprise Integration",
    outcome: "A technology operations view of app availability, identity mapping, service footprint, and integration readiness.",
    accent: "#439d62",
    wedge: "Control Plane",
    buyer: "CIO",
    maturity: "Roadmap vision",
    route: "Position above identity, SIEM, and GRC as the evidence layer, not another gateway.",
    pilot: "Roadmap until enterprise identity and evidence-sink integrations are wired.",
    metrics: [
      ["Apps online", "applets", "Marauder, Codensics, Insights, and Icarus endpoint readiness"],
      ["Org coverage", "members", "Mapped wallet, org, and Entra-style membership"],
      ["Pods", "pods", "Weilliptic pod and senate operating footprint"],
      ["Integration gaps", "exceptions", "Systems still outside the trusted workflow path"]
    ],
    insights: [
      ["Integration map", "Summarize which enterprise systems feed Weilliptic and which still need connectors."],
      ["Identity posture", "Use Insights/Pensieve as the bridge between enterprise org data and wallet-level activity."],
      ["Service readiness", "Expose applet endpoint state and local platform health without raw infrastructure noise."],
      ["Integration control", "Turn missing integrations into a ranked adoption backlog."]
    ],
    decisions: [
      ["Is the platform healthy?", "Show availability through apps, pods, nodes, and core contracts."],
      ["Which integrations matter?", "Rank identity, code, finance, and security integrations by dashboard value."],
      ["Where is adoption blocked?", "Separate wallet/auth prerequisites from API work."]
    ],
    chart: ["Identity", "Code", "Finance", "Security", "Ops"]
  },
  {
    id: "ciso",
    name: "CISO",
    role: "Security and risk",
    title: "Security Assurance",
    outcome: "Risk-centered visibility into receipts, permissions, provenance gaps, validation state, and audit readiness.",
    accent: "#f94948",
    wedge: "Provenance / Receipts",
    buyer: "CISO + audit/risk",
    maturity: "Seeded replay",
    route: "Prove one high-risk decision can be reconstructed, then expand to continuous controls.",
    pilot: "One examiner replay anchored to receipts and transaction proof.",
    metrics: [
      ["Receipts", "receipts", "Audit-ready evidence captured by platform workflows"],
      ["Risk items", "exceptions", "Validation, identity, or provenance issues"],
      ["Protected apps", "applets", "Security-relevant applets and contracts under watch"],
      ["Policy coverage", "coverage", "Policy enforcement and validation coverage"]
    ],
    insights: [
      ["Risk triage", "Move failed validations, missing receipts, and ownership gaps into a security review queue."],
      ["Permission visibility", "Use platform identity and applet permissions as first-class evidence, not background configuration."],
      ["Receipt validation", "Make Auditor-backed receipts searchable by owner, repository, team, and business process."],
      ["Incident context", "Provide links back to Marauder and Codensics for source-level evidence."]
    ],
    decisions: [
      ["What is not verifiable?", "Find work products and AI actions that lack receipts or owners."],
      ["What changed access?", "Track permission-sensitive events and applet inventory changes."],
      ["Can we prove control?", "Map policy claims to receipts and chain evidence."]
    ],
    chart: ["Identity", "Receipts", "Code", "Agents", "Access"]
  },
  {
    id: "cfo",
    name: "CFO",
    role: "Finance",
    title: "Cost and Tokenomics",
    outcome: "Financial visibility into usage, billing, WUSD movement, team chargeback, and AI workflow unit economics.",
    accent: "#efc45e",
    wedge: "Codensics",
    buyer: "CFO / FinOps",
    maturity: "Seeded chargeback",
    route: "Use spend pain to co-sponsor the engineering pilot with VP Eng / CTO.",
    pilot: "One team, one repo, one chargeback report tied to accepted AI work.",
    metrics: [
      ["Billable usage", "spend", "Auditor and Codensics usage for finance reporting"],
      ["Cost centers", "members", "Teams, orgs, and wallet groups mapped for chargeback"],
      ["Token flows", "tokens", "WUSD and token movement relevant to spend"],
      ["Anomalies", "exceptions", "Outlier usage, missing ownership, or billing gaps"]
    ],
    insights: [
      ["Chargeback view", "Group usage by team, subgroup, wallet, contract, and business process."],
      ["Token economics", "Expose WUSD and token-flow signals without requiring finance users to inspect raw transactions."],
      ["Billing readiness", "Use Auditor billing methods and Codensics usage methods as source contracts."],
      ["Forecast inputs", "Blend current platform usage with advisory assumptions for budget planning."]
    ],
    decisions: [
      ["Where is AI spend going?", "Tie usage to teams, contracts, workflows, and outcomes."],
      ["What can be charged back?", "Separate mapped usage from missing ownership."],
      ["Where are finance controls weak?", "Find billing gaps and anomalous activity."]
    ],
    chart: ["Eng", "AI", "Data", "Sec", "Ops"]
  }
];

const REGULATED_PERSONAS = [
  {
    id: "reviewer",
    name: "Reviewer",
    role: "Human reviewer",
    title: "Reviewer Workbench",
    outcome: "A queue of AI-prepared regulated work that needs source review, edits, approvals, and receipt-backed signoff.",
    accent: "#018786",
    wedge: "Regulated-Agent",
    buyer: "Operator / reviewer",
    maturity: "Seeded replay",
    route: "Start with the human-in-the-loop reviewer and make every acceptance provable.",
    pilot: "One regulated workflow, one reviewer queue, one exported evidence package.",
    metrics: [
      ["Review queue", "runs", "Agent-prepared work waiting for human review"],
      ["Evidence ready", "receipts", "Work items with attached proof packages"],
      ["Open exceptions", "exceptions", "Items blocked by policy, source, or ownership gaps"],
      ["Proof coverage", "coverage", "Share of reviewed work with complete evidence"]
    ],
    insights: [
      ["Review focus", "Prioritize work by materiality, client impact, policy state, and missing evidence."],
      ["Source-linked facts", "Every recommended conclusion points back to the documents, systems, and reviewer action that support it."],
      ["Human judgment", "Reviewer edits, overrides, approvals, and rejections become first-class evidence."],
      ["Exportable proof", "The evidence package can be shared with audit, risk, legal, customer, or insurer audiences."]
    ],
    decisions: [
      ["What needs review first?", "Rank work by exposure, materiality, deadline, and proof gaps."],
      ["Can I approve this?", "Show source evidence, policy checks, model/tool context, and receipt state."],
      ["What changed after AI?", "Separate agent output from human edits and final accepted work."]
    ],
    chart: ["Review", "Sources", "Policy", "Receipts", "Export"]
  },
  {
    id: "business-owner",
    name: "Business Owner",
    role: "Workflow owner",
    title: "Regulated Operations",
    outcome: "An operating view of regulated AI workflows, reviewer throughput, exception backlog, and customer-impacting risk.",
    accent: "#86c6c5",
    wedge: "Audit Evidence",
    buyer: "Practice / process owner",
    maturity: "Seeded replay",
    route: "Convert proof into operational confidence for one regulated business process.",
    pilot: "One process, one team, one workflow replay, one evidence package.",
    metrics: [
      ["Reviewed work", "receipts", "Decisions or artifacts completed with human review"],
      ["Reviewers mapped", "members", "People and teams attached to regulated workflow actions"],
      ["Open risk", "exceptions", "Material exceptions requiring business owner attention"],
      ["Throughput", "runs", "AI-assisted workflow activity in the selected window"]
    ],
    insights: [
      ["Operational control", "Track where AI work is creating capacity and where review friction remains."],
      ["Material exceptions", "Promote only the items that affect customer, client, regulatory, or financial exposure."],
      ["Capacity proof", "Show throughput gains alongside proof coverage and reviewer acceptance."],
      ["Workflow maturity", "Separate what is ready to scale from what still requires instrumentation."]
    ],
    decisions: [
      ["Can this workflow scale?", "Compare volume, exception rate, proof coverage, and reviewer load."],
      ["Where is risk concentrated?", "Rank clients, cases, matters, or accounts by material evidence gaps."],
      ["What should be automated next?", "Use proof coverage and exception patterns to choose the next process."]
    ],
    chart: ["Volume", "Review", "Risk", "Capacity", "Proof"]
  },
  {
    id: "compliance",
    name: "Compliance",
    role: "Compliance officer",
    title: "Control Assurance",
    outcome: "A control view of policies, approvals, exceptions, evidence completeness, and regulated AI workflow readiness.",
    accent: "#439d62",
    wedge: "Audit Evidence",
    buyer: "Compliance / model risk",
    maturity: "Seeded replay",
    route: "Make policy enforcement visible without forcing reviewers into raw logs.",
    pilot: "One policy pack tied to a replayable regulated workflow.",
    metrics: [
      ["Policy checks", "policies", "Controls evaluated for the selected workflow"],
      ["Evidence packages", "receipts", "Export-ready packages with review history"],
      ["Exceptions", "exceptions", "Policy, approval, or source-evidence gaps"],
      ["Coverage", "coverage", "Workflow activity covered by evidence controls"]
    ],
    insights: [
      ["Policy context", "Show which controls fired, which were satisfied, and which need exception handling."],
      ["Approval paths", "Tie each regulated action to the required approver and actual reviewer."],
      ["Evidence quality", "Identify missing source documents, stale data, unsupported claims, or incomplete receipts."],
      ["Exam readiness", "Package regulator-ready proof from the same evidence spine used by operators."]
    ],
    decisions: [
      ["Which control failed?", "Trace each exception to the policy, source, reviewer, and evidence object."],
      ["Can this pass review?", "Show proof completeness before work leaves the regulated workflow."],
      ["What must change?", "Turn recurring exceptions into policy or instrumentation backlog."]
    ],
    chart: ["Policies", "Approvals", "Evidence", "Exceptions", "Audit"]
  },
  {
    id: "legal",
    name: "Legal",
    role: "Counsel / risk",
    title: "Liability Review",
    outcome: "A defensibility view of AI-assisted regulated work, responsibility, evidence packages, and exposure pathways.",
    accent: "#8b9cb6",
    wedge: "Regulated-Agent",
    buyer: "Legal / risk partner",
    maturity: "Roadmap vision",
    route: "Use one replay to establish responsibility before discussing broader agent liability.",
    pilot: "One disputed decision package with source facts, approvals, and receipt proof.",
    metrics: [
      ["Evidence files", "receipts", "Packages available for legal or dispute review"],
      ["Liability gaps", "exceptions", "Missing approvals, unsupported facts, or policy exceptions"],
      ["Reviewed actions", "runs", "Regulated AI actions with human decision history"],
      ["Coverage", "coverage", "Work covered by defensible evidence controls"]
    ],
    insights: [
      ["Responsibility map", "Separate agent action, tool execution, reviewer judgment, and final business decision."],
      ["Defensible facts", "Show what the agent relied on and whether the source can be produced."],
      ["Privilege and boundary", "Track what data, matter, client, or patient boundary applied to the workflow."],
      ["Dispute package", "Export a human-readable package without exposing unnecessary internal scaffolding."]
    ],
    decisions: [
      ["Who is responsible?", "Map final action to agent, reviewer, approver, and business owner."],
      ["Can we defend this?", "Check source facts, policy gates, review history, and receipt proof."],
      ["What is exposed?", "Rank gaps by customer, regulatory, contractual, and litigation exposure."]
    ],
    chart: ["Facts", "Review", "Policy", "Receipt", "Exposure"]
  },
  {
    id: "insurer",
    name: "Insurer",
    role: "Underwriting / assurance",
    title: "Insurability Review",
    outcome: "A risk-capital view of agent reliability, human controls, evidence coverage, incidents, and guarantee readiness.",
    accent: "#efc45e",
    wedge: "Regulated-Agent",
    buyer: "Insurer / certification partner",
    maturity: "Roadmap vision",
    route: "Make autonomous-agent risk measurable enough for certification or insurance discussion.",
    pilot: "One insurability package over a regulated agent workflow.",
    metrics: [
      ["Certified flows", "receipts", "Workflows with export-ready proof packages"],
      ["Open controls", "exceptions", "Controls blocking certification or guarantee readiness"],
      ["Agent actions", "runs", "Instrumented AI or agentic workflow activity"],
      ["Proof coverage", "coverage", "Evidence completeness for underwriting review"]
    ],
    insights: [
      ["Risk score inputs", "Use evidence completeness, control coverage, incident history, and autonomy level."],
      ["Failure modes", "Show tested failure paths and which controls prevent or detect them."],
      ["Guarantee readiness", "Separate workflows ready for assurance from those requiring stronger review gates."],
      ["Claims defensibility", "Connect incidents and disputes back to the replayable evidence package."]
    ],
    decisions: [
      ["Can this be underwritten?", "Score the workflow using controls, coverage, incidents, and proof quality."],
      ["What exclusions remain?", "Identify autonomous actions or missing controls outside the assurance envelope."],
      ["What lowers risk?", "Recommend instrumentation, approval gates, or evidence exports that improve insurability."]
    ],
    chart: ["Controls", "Incidents", "Coverage", "Autonomy", "Package"]
  },
  {
    id: "ciso",
    name: "CISO",
    role: "Security and risk",
    title: "Security Assurance",
    outcome: "Security-centered visibility into regulated AI workflows, identity boundaries, tool permissions, and proof integrity.",
    accent: "#f94948",
    wedge: "Control Plane",
    buyer: "CISO",
    maturity: "Seeded replay",
    route: "Use one regulated workflow replay to prove visibility across data, identity, and agent action.",
    pilot: "One sensitive workflow with identity, action, policy, and proof replay.",
    metrics: [
      ["Receipts", "receipts", "Security-relevant proof packages captured by workflow"],
      ["Risk items", "exceptions", "Validation, permission, or provenance issues"],
      ["Protected apps", "applets", "Security-relevant applets and contracts under watch"],
      ["Policy coverage", "coverage", "Policy enforcement and validation coverage"]
    ],
    insights: [
      ["Boundary control", "Show which data, systems, tools, and identities were touched by the workflow."],
      ["Permission visibility", "Make agent and reviewer authorization visible in the evidence trail."],
      ["Receipt validation", "Verify that regulated workflow evidence has tamper-evident proof attached."],
      ["Incident context", "Replay sensitive actions before they become audit, legal, or customer issues."]
    ],
    decisions: [
      ["What is not verifiable?", "Find workflow actions lacking receipts, owners, or approval history."],
      ["What crossed a boundary?", "Track sensitive data, tool use, and identity context."],
      ["Can we prove control?", "Map policy claims to receipts and workflow evidence."]
    ],
    chart: ["Identity", "Data", "Tools", "Policy", "Proof"]
  }
];

const DEMO_MODES = {
  generic: {
    id: "generic",
    label: "Base",
    eyebrow: "System of record",
    subtitle: "Persona dashboards",
    headline: "Verifiable system of record for all AI activities.",
    badge: "AI activity system of record",
    personas: ["engineer", "director", "cto", "cfo", "ciso", "cio", "caio"]
  },
  regulated: {
    id: "regulated",
    label: "Regulated",
    eyebrow: "Regulated workflow",
    subtitle: "Regulated AI evidence",
    headline: "Verifiable evidence for regulated AI decisions and agentic workflows.",
    badge: "Regulated evidence workspace",
    personas: ["reviewer", "business-owner", "ciso", "compliance", "legal", "insurer"]
  }
};

const VERTICAL_PROFILES = {
  none: {
    id: "none",
    label: "Horizontal",
    shortLabel: "Horizontal",
    headline: "Verifiable evidence for regulated AI decisions and agentic workflows."
  },
  insurance: {
    id: "insurance",
    label: "Insurance Claims",
    shortLabel: "Insurance",
    headline: "Claims decisions, reserves, and settlement recommendations with reviewable evidence."
  },
  accounting: {
    id: "accounting",
    label: "Accounting and Audit",
    shortLabel: "Accounting",
    headline: "Workpapers, reconciliations, and journal-entry support with partner-ready evidence."
  },
  legal: {
    id: "legal",
    label: "Legal Services",
    shortLabel: "Legal",
    headline: "Matter work product, source citations, and attorney acceptance with provable boundaries."
  },
  healthcare: {
    id: "healthcare",
    label: "Healthcare",
    shortLabel: "Healthcare",
    headline: "Clinical documentation and coding support with clinician attestation and proof."
  }
};

const FALLBACK_SNAPSHOT = {
  source: "offline",
  generatedAt: new Date().toISOString(),
  platform: {
    pods: [
      { name: "POD_462bbb03c367403e9a55fdb77b4e8926", region: "us-west1", role: "pod", nodeCount: 5 },
      { name: "SENATE", region: "us-west1", role: "senate", nodeCount: 5 }
    ],
    contracts: [
      { name: "codensics::weil", methodCount: 8, methods: ["get_members", "get_org_burn_chart", "get_token_history"] },
      { name: "pensieve::weil", methodCount: 1, methods: ["get_config_values"] },
      { name: "auditor::weil", methodCount: 7, methods: ["audit", "read_receipt", "get_billing_usage"] },
      { name: "wusd::weil", methodCount: 4, methods: ["credit", "debit", "transfer"] }
    ],
    transactions: [],
    totals: { pods: 2, nodes: 10, senateNodes: 5, podNodes: 5, contracts: 18, transactions: 0 }
  },
  applets: {}
};

const FALLBACK_CAPABILITIES = {
  source: "offline",
  wallet: { configured: false, accountFileEnv: "not configured", chainWritesEnabled: false },
  localEvidenceStore: { status: "available", path: ".weilliptic-demo/evidence-events.jsonl", events: 0 },
  capabilities: [
    {
      key: "auditor-receipts",
      label: "Auditor receipts and billing usage",
      source: "auditor::weil",
      status: "demo-fallback",
      methods: ["audit", "read_receipt", "get_receipt_for_commit"],
      note: "Offline demo data; switch to live mode to probe the local contract."
    },
    {
      key: "codensics-tokenomics",
      label: "Codensics tokenomics and team usage",
      source: "codensics::weil",
      status: "demo-fallback",
      methods: ["get_tokens_for", "get_token_history", "get_org_burn_chart"],
      note: "Offline demo data; wallet-authenticated calls are not required for the demo surface."
    },
    {
      key: "identity-context",
      label: "Wallet identity and tool context",
      source: "identity_registry::weil",
      status: "demo-fallback",
      methods: ["register_identity", "get_identity", "prompts", "tools"],
      note: "Offline persona identity is staged in the browser."
    },
    {
      key: "workflow-execution-context",
      label: "Agent workflow execution context",
      source: "flow_registry::weil",
      status: "demo-fallback",
      methods: ["persist_execution_context", "get_execution_context"],
      note: "Offline regulated-agent replay uses staged workflow events."
    },
    {
      key: "wallet-token-balance",
      label: "Wallet token balance and WUSD movement",
      source: "wusd::weil",
      status: "demo-fallback",
      methods: ["balance_for", "transfer", "allowance"],
      note: "Offline token flows are staged for CFO/FinOps demos."
    },
    {
      key: "transaction-proof",
      label: "Transaction and receipt proof rows",
      source: "Sentinel ClusterManagement",
      status: "demo-fallback",
      methods: ["ListTransactions"],
      note: "Offline proof rows are staged; live mode can query Sentinel when healthy."
    }
  ],
  businessFields: [],
  nextSteps: []
};

const BROWSER_EVIDENCE_KEY = "weilliptic-persona-browser-evidence-events";

const params = new URLSearchParams(window.location.search);
const INTERNAL_MODE = params.get("internal") === "1" || window.location.hash === "#internal";
const INITIAL_MODE = DEMO_MODES[params.get("mode")] ? params.get("mode") : "generic";
const VALID_DETAIL_VIEWS = ["cto-release", "cfo-spend", "regulated-replay", "security-replay"];
const INITIAL_DETAIL_VIEW = VALID_DETAIL_VIEWS.includes(params.get("detail")) ? params.get("detail") : "";
const INITIAL_LAUNCHER = params.get("launcher") === "1";
const INITIAL_VERTICAL =
  INITIAL_MODE === "regulated" && VERTICAL_PROFILES[params.get("vertical")]
    ? params.get("vertical")
    : "none";
const REQUESTED_PERSONA_ID = params.get("persona");
const INITIAL_PERSONA_ID = personaListForMode(INITIAL_MODE).some((item) => item.id === REQUESTED_PERSONA_ID)
  ? REQUESTED_PERSONA_ID
  : INITIAL_MODE === "regulated"
    ? "reviewer"
    : "engineer";

const state = {
  personaId: INITIAL_PERSONA_ID,
  range: "30d",
  mode: INITIAL_MODE,
  vertical: INITIAL_VERTICAL,
  detailView: INITIAL_DETAIL_VIEW,
  launcher: INITIAL_LAUNCHER,
  internalMode: INTERNAL_MODE,
  strictLive: false,
  snapshot: FALLBACK_SNAPSHOT,
  capabilities: FALLBACK_CAPABILITIES,
  evidenceSummary: null,
  loading: true,
  error: "",
  notes: JSON.parse(localStorage.getItem("weilliptic-persona-notes") || "{}")
};

const metricSeed = {
  "7d": { receipts: 18, exceptions: 3, runs: 42, tokens: 870, spend: 12600, coverage: 72, members: 14, policies: 8 },
  "30d": { receipts: 86, exceptions: 9, runs: 188, tokens: 4200, spend: 48700, coverage: 81, members: 36, policies: 19 },
  "90d": { receipts: 214, exceptions: 21, runs: 514, tokens: 12800, spend: 139400, coverage: 86, members: 94, policies: 31 }
};

const LIVE_METRIC_KINDS = ["contracts", "nodes", "pods", "applets"];
const APP_LINKS = {
  marauder: "https://marauder-local.weilliptic.ai/#/dashboard",
  codensics: "https://codensics-local.weilliptic.ai/",
  insights: "https://pensieve-local.weilliptic.ai/",
  icarus: "https://icarus-local.weilliptic.ai/"
};

const STATUS_META = {
  live: {
    label: "LIVE",
    description: "Fetched from the local POC without seeded values."
  },
  "real-empty": {
    label: "REAL_EMPTY",
    description: "Queryable in the local POC, but the current install has no rows."
  },
  gated: {
    label: "GATED",
    description: "Source exists, but requires wallet/auth/session handling."
  },
  seeded: {
    label: "SEEDED",
    description: "Demo data used because the local POC does not expose this yet."
  },
  roadmap: {
    label: "ROADMAP",
    description: "Vision placeholder for a future capability."
  }
};

const SOURCE_CATALOG = {
  sentinelPlatform: {
    label: "Sentinel ClusterManagement",
    endpoint: "POST /rest: GetPodInfo, GetCountAndSmartContracts",
    app: "Marauder",
    link: APP_LINKS.marauder
  },
  appletDiscovery: {
    label: "Local applet discovery",
    endpoint: "POST /get_applet_address",
    app: "Local apps",
    link: APP_LINKS.marauder
  },
  sentinelTransactions: {
    label: "Sentinel transactions",
    endpoint: "POST /rest: ListTransactions",
    app: "Marauder",
    link: APP_LINKS.marauder
  },
  codensicsWallet: {
    label: "Codensics contract",
    endpoint: "Wallet-gated methods: get_members, get_org_burn_chart, get_token_history",
    app: "Codensics",
    link: APP_LINKS.codensics
  },
  auditorWallet: {
    label: "Auditor contract",
    endpoint: "Wallet-gated methods: read_receipt, get_billing_usage, get_receipt_for_commit",
    app: "Marauder",
    link: APP_LINKS.marauder
  },
  pensieveWallet: {
    label: "Insights / Pensieve",
    endpoint: "Wallet and Microsoft identity-gated org mapping",
    app: "Insights",
    link: APP_LINKS.insights
  },
  icarusWallet: {
    label: "Icarus / MCP workflow",
    endpoint: "Wallet-gated MCP and smart-contract execution",
    app: "Icarus",
    link: APP_LINKS.icarus
  },
  salesDeckSeed: {
    label: "Sales deck scenario seed",
    endpoint: "Seeded from internal wedge/playbook decks",
    app: "Dashboard",
    link: ""
  },
  roadmap: {
    label: "Roadmap capability",
    endpoint: "Requires new instrumentation or integrations",
    app: "Dashboard",
    link: ""
  },
  localNotes: {
    label: "Local review notes",
    endpoint: "Browser localStorage only",
    app: "Dashboard",
    link: ""
  },
  localEvidence: {
    label: "Local evidence event store",
    endpoint: "POST /api/evidence/events, GET /api/evidence/summary",
    app: "Dashboard API",
    link: ""
  }
};

const METRIC_WIDGET_SOURCES = {
  contracts: {
    source: "sentinelPlatform",
    status: "live",
    evidence: "Smart-contract inventory is fetched from the local POC."
  },
  nodes: {
    source: "sentinelPlatform",
    status: "live",
    evidence: "Node counts are platform-health facts only."
  },
  pods: {
    source: "sentinelPlatform",
    status: "live",
    evidence: "Pod counts are platform-health facts only."
  },
  applets: {
    source: "appletDiscovery",
    status: "live",
    evidence: "Applet endpoint readiness is discovered from local apps."
  },
  receipts: {
    source: "auditorWallet",
    status: "seeded",
    evidence: "Receipt values are seeded until wallet-gated Auditor/Codensics calls are wired."
  },
  exceptions: {
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Exception counts model the pilot story; no local exception feed exists yet."
  },
  runs: {
    source: "icarusWallet",
    status: "seeded",
    evidence: "Agent/MCP run counts are seeded until Icarus execution history is queryable."
  },
  tokens: {
    source: "codensicsWallet",
    status: "seeded",
    evidence: "Token/credit values are seeded until Codensics token history is wallet-queryable."
  },
  spend: {
    source: "auditorWallet",
    status: "seeded",
    evidence: "Dollar spend is seeded; local contracts expose billing methods but not provider invoices."
  },
  coverage: {
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Coverage is a demo KPI until repo/commit/receipt joins exist."
  },
  members: {
    source: "pensieveWallet",
    status: "seeded",
    evidence: "Team/member coverage is seeded until wallet-to-org mapping is accessible."
  },
  policies: {
    source: "roadmap",
    status: "roadmap",
    evidence: "Policy enforcement history is not exposed by the current local POC."
  }
};

const PANEL_WIDGET_SOURCES = {
  platformHealth: {
    label: "Platform Health",
    source: "sentinelPlatform",
    status: "live",
    evidence: "Valid for chain/platform health; not a business outcome."
  },
  personaView: {
    label: "Persona View",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Persona narrative is seeded from the sales wedge strategy."
  },
  signalMix: {
    label: "Signal Mix",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Relative focus mix is illustrative, not measured telemetry."
  },
  demoLadder: {
    label: "Demo Ladder",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Buyer/wedge routing comes from the internal sales decks."
  },
  decisionQueue: {
    label: "Decision Queue",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Questions are product requirements until backed by joined evidence objects."
  },
  appletInventory: {
    label: "Applet Inventory",
    source: "sentinelPlatform",
    status: "live",
    evidence: "Contract names and method names are fetched and sanitized."
  },
  localApps: {
    label: "Local Apps",
    source: "appletDiscovery",
    status: "live",
    evidence: "Deep links point to installed local apps; some apps remain wallet-gated."
  },
  instrumentationReadiness: {
    label: "Instrumentation Readiness",
    source: "localEvidence",
    status: "real-empty",
    evidence: "Local evidence API is available; chain anchoring waits for wallet-authenticated contract writes."
  },
  advisoryNotes: {
    label: "Advisory Notes",
    source: "localNotes",
    status: "seeded",
    evidence: "User-entered notes are local review data, not product telemetry."
  },
  transactionProof: {
    label: "Transaction Proof",
    source: "sentinelTransactions",
    status: "real-empty",
    evidence: "ListTransactions is a real local API. This install currently returns no rows."
  },
  seededScenario: {
    label: "Pilot Scenario",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Canonical seeded demo scenario used consistently across persona lenses."
  },
  evidenceSpine: {
    label: "Evidence Spine",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Shared evidence graph shape; joins become live as off-chain stores are wired."
  },
  releaseEvidence: {
    label: "Release Evidence Dossier",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Seeded release dossier over live platform proof paths; not live release telemetry yet."
  },
  finopsControl: {
    label: "AI Investment Control",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Seeded finance allocation view until billing, token, and accepted-work joins are live."
  },
  regulatedWorkflow: {
    label: "Regulated Workflow Replay",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Seeded regulated workflow over the same evidence spine; vertical payloads become live with agent instrumentation."
  },
  operatorDrilldown: {
    label: "Operator Drilldown",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Seeded drilldown rows over the shared evidence spine until repo, wallet, and billing joins are live."
  },
  forensicReplay: {
    label: "Forensic Replay",
    source: "sentinelTransactions",
    status: "real-empty",
    evidence: "Replay uses the real transaction proof path; local business payloads are seeded until security and workflow stores are wired."
  },
  evidencePackage: {
    label: "Evidence Package",
    source: "salesDeckSeed",
    status: "seeded",
    evidence: "Exportable package is staged until source documents, reviewer records, and receipt payloads are queryable."
  }
};

const STAGED_SCENARIO = {
  org: {
    engineers: 120,
    tools: 4,
    monthlySpend: "$72K/mo",
    teamSprintSpend: "$8.4K/sprint",
    acceptedPrs: 43,
    acceptedEdits: 312,
    release: "2026.05.24",
    aiLines: "31%",
    receiptCoverage: "92%",
    highRiskGaps: 2
  },
  personas: {
    engineer: {
      title: "Auth-service PR with receipt-backed accepted edits",
      summary:
        "Show one developer what is provable about their AI-assisted work before the reviewer asks.",
      kpis: [
        ["Accepted edits", "12"],
        ["Receipt coverage", "92%"],
        ["Missing links", "2"]
      ],
      trail: [
        ["Prompt hash", "Seeded until Codensics prompt/action records are queryable."],
        ["Accepted edit", "Seeded acceptance event tied to repo, file, and reviewer."],
        ["Receipt proof", "Real proof path exists, but ListTransactions is empty in this install."]
      ]
    },
    director: {
      title: "Team A sprint evidence and delegation queue",
      summary:
        "Use one team sprint to show where receipts, accepted edits, and spend attribution break down.",
      kpis: [
        ["Accepted PRs", "43"],
        ["Accepted edits", "312"],
        ["Sprint spend", "$8.4K"]
      ],
      trail: [
        ["Team rollup", "Seeded member and repo grouping until Pensieve org mapping is wired."],
        ["Exception routing", "Seeded queue ranks gaps by owner proximity and release risk."],
        ["Chargeback hint", "Seeded finance view tied to the same Team A evidence."]
      ]
    },
    cto: {
      title: "Release 2026.05.24 board evidence summary",
      summary:
        "The executive money shot: one release, AI-authored lines, acceptance, commits, and proof drilldowns.",
      kpis: [
        ["AI-authored lines", "31%"],
        ["Receipt coverage", "92%"],
        ["High-risk gaps", "2"]
      ],
      trail: [
        ["Release view", "Seeded release object until Git/CI joins are available."],
        ["Proof drilldown", "Deep link to Marauder for transaction proof once rows exist."],
        ["Portfolio ask", "Rank integrations that convert seeded coverage into live coverage."]
      ]
    },
    cfo: {
      title: "Team-level AI spend with chargeback candidates",
      summary:
        "Make the CFO story concrete: what spend can be allocated, what is waste, and what lacks ownership.",
      kpis: [
        ["Org spend", "$72K/mo"],
        ["Team A", "$8.4K"],
        ["Waste candidate", "Team B"]
      ],
      trail: [
        ["Usage allocation", "Seeded until billing and token history are wallet-queryable."],
        ["Output linkage", "Seeded accepted PR/edit joins prevent spend-only theater."],
        ["Control gap", "Unmapped wallets become finance exceptions, not hidden assumptions."]
      ]
    },
    ciso: {
      title: "Auth-change incident replay",
      summary:
        "A forensic walkthrough for one sensitive change, tying identity, acceptance, commit, and receipt evidence into one review path.",
      kpis: [
        ["Sensitive repo", "Auth"],
        ["Receipt state", "0 live rows"],
        ["Replay gaps", "2"]
      ],
      trail: [
        ["Identity", "Wallet-to-human mapping remains gated."],
        ["Transaction", "ListTransactions is queryable but currently empty."],
        ["Control evidence", "Seeded policy and incident context until security integrations exist."]
      ]
    },
    cio: {
      title: "Enterprise integration readiness",
      summary:
        "An enterprise integration lens for identity, code, finance, security, and operations coverage.",
      kpis: [
        ["Apps found", "4"],
        ["Identity", "Gated"],
        ["SIEM/GRC", "Queued"]
      ],
      trail: [
        ["Local apps", "Live applet discovery is working."],
        ["Identity join", "Requires wallet/session and enterprise IdP wiring."],
        ["Evidence sinks", "SIEM, GRC, and data warehouse exports are roadmap."]
      ]
    },
    caio: {
      title: "Agentic workflow assurance vision",
      summary:
        "An assurance lens for model, tool, and agent accountability across governed AI workflows.",
      kpis: [
        ["Tools", "4"],
        ["Agent runs", "Tracked"],
        ["Policy gates", "Configured"]
      ],
      trail: [
        ["Tool identity", "Seeded until tool and model metadata are queryable."],
        ["Agent receipt", "Requires Icarus/MCP run history and receipt joins."],
        ["Governance", "Roadmap policy state stays visually marked as roadmap."]
      ]
    }
  }
};

const EVIDENCE_SPINE = [
  {
    label: "Actor / wallet",
    status: "gated",
    source: "pensieveWallet",
    detail: "Wallet-to-human and team context.",
    customerDetail: "Identity, ownership, and team context are bound to each work event."
  },
  {
    label: "Tool / action",
    status: "seeded",
    source: "icarusWallet",
    detail: "Codex, Claude Code, Cursor, Copilot, or MCP workflow.",
    customerDetail: "AI tools and workflow actions stay attached to the delivery record."
  },
  {
    label: "Accepted edit",
    status: "seeded",
    source: "codensicsWallet",
    detail: "Human acceptance event tied to repo and file.",
    customerDetail: "Human acceptance connects generated work to accountable engineering action."
  },
  {
    label: "Receipt / transaction",
    status: "real-empty",
    source: "sentinelTransactions",
    detail: "Proof anchor; live once transactions exist.",
    customerDetail: "Tamper-evident proof anchors the evidence trail."
  },
  {
    label: "Commit / release",
    status: "seeded",
    source: "salesDeckSeed",
    detail: "Git and CI joins for release evidence.",
    customerDetail: "Commits, builds, and releases inherit the same provenance context."
  },
  {
    label: "Cost / allocation",
    status: "seeded",
    source: "auditorWallet",
    detail: "Usage, burn, and chargeback mapping.",
    customerDetail: "Usage and spend roll up cleanly for operational and finance views."
  }
];

const RELEASE_EVIDENCE = {
  release: "2026.05.24",
  repo: "payments/auth-service",
  owner: "Team A",
  summary:
    "Board-ready proof story for one release: AI-assisted code, human acceptance, commit linkage, receipt coverage, and remaining risk.",
  confidence: {
    score: 92,
    label: "Executive assurance",
    detail: "Ready for release review with two tracked evidence gaps and receipt verification queued."
  },
  decisions: [
    {
      label: "Ship posture",
      value: "Ready with monitors",
      detail: "Receipt coverage clears the release threshold; regulated export sanitizer remains in review.",
      state: "tracked"
    },
    {
      label: "AI impact",
      value: "+18% delivery lift",
      detail: "AI-assisted PRs closed 1.4 days faster than the non-assisted cohort for this release.",
      state: "tracked"
    },
    {
      label: "Proof gap",
      value: "2 owner actions",
      detail: "One wallet session and one receipt row must be resolved before the audit package is complete.",
      state: "attention"
    }
  ],
  flow: [
    ["AI work detected", "43 PRs", "Assistant and agent activity tied to accepted work"],
    ["Human accepted", "312 edits", "Reviewer and repo ownership attached"],
    ["Merged to release", "4 commits", "Commit lineage ready for release notes"],
    ["Proof prepared", "92%", "Receipt path available for board and audit review"]
  ],
  kpis: [
    ["AI-authored lines", "31%", "SEEDED"],
    ["Receipt coverage", "92%", "SEEDED"],
    ["Accepted AI PRs", "43", "SEEDED"],
    ["High-risk gaps", "2", "SEEDED"]
  ],
  prs: [
    {
      id: "PR-1842",
      title: "Auth gateway hardening",
      owner: "Maya Chen",
      aiLines: "38%",
      acceptedEdits: 84,
      commit: "a81f0c9",
      receipt: "real-empty",
      risk: "Missing receipt row"
    },
    {
      id: "PR-1851",
      title: "Billing ledger reconciliation",
      owner: "Ravi Nair",
      aiLines: "24%",
      acceptedEdits: 61,
      commit: "bf29d14",
      receipt: "seeded",
      risk: "Finance owner mapped"
    },
    {
      id: "PR-1857",
      title: "Agent config registry",
      owner: "Elena Park",
      aiLines: "47%",
      acceptedEdits: 109,
      commit: "c704a2e",
      receipt: "gated",
      risk: "Wallet session required"
    },
    {
      id: "PR-1863",
      title: "Regulated export sanitizer",
      owner: "Noah Williams",
      aiLines: "19%",
      acceptedEdits: 58,
      commit: "d44e91b",
      receipt: "seeded",
      risk: "Policy review queued"
    }
  ],
  proofSteps: [
    {
      label: "Prompt hash",
      status: "seeded",
      source: "codensicsWallet",
      detail: "Prompt/action records are represented as seeded hashes until Codensics event payloads are queryable.",
      customerDetail: "Instruction lineage is retained without exposing sensitive prompt text."
    },
    {
      label: "Accepted edit",
      status: "seeded",
      source: "codensicsWallet",
      detail: "Human acceptance is staged as a repo/file/reviewer event.",
      customerDetail: "Accepted AI-assisted edits are tied back to the reviewer and repository."
    },
    {
      label: "Commit",
      status: "seeded",
      source: "salesDeckSeed",
      detail: "Commit linkage is staged until Git integration data is available.",
      customerDetail: "Code changes remain connected to commits and release readiness."
    },
    {
      label: "Receipt",
      status: "real-empty",
      source: "sentinelTransactions",
      detail: "The chain transaction endpoint is real but currently returns zero rows.",
      customerDetail: "Proof records provide the audit trail for release evidence."
    },
    {
      label: "Board summary",
      status: "seeded",
      source: "salesDeckSeed",
      detail: "Export is generated from the seeded release dossier plus live platform context.",
      customerDetail: "Executive-ready summaries package provenance, coverage, and risk."
    }
  ]
};

const FINOPS_LENS = {
  title: "AI Investment Control",
  summary:
    "Connect AI spend to accepted engineering work, owner coverage, and proof readiness before budgets are renewed.",
  kpis: [
    ["Allocated spend", "$54.8K", "76% mapped"],
    ["Accepted work cost", "$231/PR", "Team A benchmark"],
    ["Optimization pool", "$14.6K", "Low-output usage"],
    ["Unowned usage", "$3.1K", "Needs wallet mapping"]
  ],
  allocationRows: [
    {
      team: "Team A / payments",
      spend: "$8.4K",
      accepted: "43 PRs",
      unit: "$195/PR",
      coverage: "92%",
      note: "Scale candidate",
      state: "tracked"
    },
    {
      team: "Team B / growth",
      spend: "$11.8K",
      accepted: "18 PRs",
      unit: "$656/PR",
      coverage: "61%",
      note: "Optimization review",
      state: "attention"
    },
    {
      team: "Platform",
      spend: "$15.2K",
      accepted: "71 PRs",
      unit: "$214/PR",
      coverage: "88%",
      note: "Healthy leverage",
      state: "tracked"
    },
    {
      team: "Unmapped wallets",
      spend: "$3.1K",
      accepted: "Pending",
      unit: "Unknown",
      coverage: "24%",
      note: "Owner required",
      state: "pending"
    }
  ],
  toolRows: [
    ["Cursor", "$21.4K", "48 active engineers", "156 accepted edits"],
    ["Claude Code", "$18.7K", "36 active engineers", "121 accepted edits"],
    ["Copilot", "$14.3K", "52 active engineers", "97 accepted edits"],
    ["Codex", "$9.6K", "18 active engineers", "64 accepted edits"]
  ],
  actions: [
    ["Renew with guardrails", "Fund Team A and Platform expansion; attach renewal to accepted-work reporting."],
    ["Reduce waste", "Move Team B into enablement review before increasing seats or token allocation."],
    ["Close ownership gaps", "Require wallet-to-cost-center mapping before month-end chargeback close."]
  ]
};

const RELEASE_DRILLDOWN = {
  title: "PR And Receipt Drilldown",
  summary:
    "A release-room view that connects each AI-assisted change to owner, accepted edits, files touched, commit, proof state, and the next action.",
  kpis: [
    ["Release owner", "Team A", "Payments platform"],
    ["Ready PRs", "3 of 4", "One proof row pending"],
    ["Reviewer coverage", "94%", "Two senior approvals attached"],
    ["Board export", "Ready", "Gaps called out"]
  ],
  rows: [
    {
      change: "PR-1842",
      title: "Auth gateway hardening",
      owner: "Maya Chen",
      reviewer: "Jordan Lee",
      accepted: "84 edits",
      files: "auth/gateway.ts, auth/session.ts",
      commit: "a81f0c9",
      proof: "pending",
      action: "Generate receipt row"
    },
    {
      change: "PR-1851",
      title: "Billing ledger reconciliation",
      owner: "Ravi Nair",
      reviewer: "Priya Rao",
      accepted: "61 edits",
      files: "billing/ledger.ts, billing/reconcile.ts",
      commit: "bf29d14",
      proof: "tracked",
      action: "Attach finance note"
    },
    {
      change: "PR-1857",
      title: "Agent config registry",
      owner: "Elena Park",
      reviewer: "Sam Kim",
      accepted: "109 edits",
      files: "agent/config.yml, platform/registry.ts",
      commit: "c704a2e",
      proof: "attention",
      action: "Resolve wallet session"
    },
    {
      change: "PR-1863",
      title: "Regulated export sanitizer",
      owner: "Noah Williams",
      reviewer: "Jordan Lee",
      accepted: "58 edits",
      files: "exports/redaction.ts, exports/policy.ts",
      commit: "d44e91b",
      proof: "tracked",
      action: "Complete policy note"
    }
  ],
  trail: [
    ["Prompt/action", "AI-assisted work is grouped by repo, tool, and release scope."],
    ["Acceptance", "Human accepted edits are separated from suggestions and mapped to reviewer."],
    ["Commit", "Accepted work rolls into commits and release evidence."],
    ["Proof", "Receipt proof remains the handoff into Marauder and audit review."]
  ],
  actions: [
    ["Ship gate", "Proceed with release after wallet session and sanitizer review notes close."],
    ["Board packet", "Export release evidence with explicit gap owner and proof state."],
    ["Integration ask", "Prioritize Git and Codensics accepted-edit joins so this view becomes live."]
  ]
};

const FINOPS_DRILLDOWN = {
  title: "Chargeback And Usage Drilldown",
  summary:
    "A finance operating view that separates productive AI spend from renewal risk, adoption gaps, and unmapped wallets.",
  kpis: [
    ["Month close posture", "Review-ready", "76% spend mapped"],
    ["Renewal action", "Fund selectively", "Scale Team A and Platform"],
    ["Waste candidate", "$14.6K", "Low-output usage pool"],
    ["Owner gap", "$3.1K", "Unmapped wallets"]
  ],
  rows: [
    {
      center: "Team A / payments",
      owner: "Director: Priya Rao",
      spend: "$8.4K",
      accepted: "43 PRs / 312 edits",
      leverage: "$195 per PR",
      coverage: "92%",
      proof: "tracked",
      action: "Expand budget"
    },
    {
      center: "Team B / growth",
      owner: "Director: Marcus Hill",
      spend: "$11.8K",
      accepted: "18 PRs / 74 edits",
      leverage: "$656 per PR",
      coverage: "61%",
      proof: "attention",
      action: "Enablement review"
    },
    {
      center: "Platform",
      owner: "VP: Elena Park",
      spend: "$15.2K",
      accepted: "71 PRs / 402 edits",
      leverage: "$214 per PR",
      coverage: "88%",
      proof: "tracked",
      action: "Renew seats"
    },
    {
      center: "Unmapped wallets",
      owner: "Finance exception",
      spend: "$3.1K",
      accepted: "Pending mapping",
      leverage: "Unknown",
      coverage: "24%",
      proof: "pending",
      action: "Require owner"
    }
  ],
  trail: [
    ["Usage", "Tokens and tool spend are normalized into cost centers."],
    ["Output", "Spend is connected to accepted PRs and edits, not raw activity counts."],
    ["Ownership", "Wallets without cost-center mapping become month-close exceptions."],
    ["Renewal", "Budget decisions use adoption, output, and proof coverage together."]
  ],
  actions: [
    ["Approve expansion", "Increase allocation for Team A and Platform where accepted-work evidence is strong."],
    ["Hold renewal", "Keep Team B flat until enablement closes the unit-cost gap."],
    ["Close finance control", "Block month-end chargeback close until unmapped wallets have owners."]
  ]
};

const REGULATED_WORKFLOW = {
  title: "Regulated Workflow Replay",
  process: "AI-assisted decision evidence",
  summary:
    "A replayable path from source materials through AI work, policy gates, human approval, receipt, and exported evidence package.",
  kpis: [
    ["Human-reviewed work", "146", "Accepted or edited by a reviewer"],
    ["Evidence coverage", "91%", "Source, action, review, and proof attached"],
    ["Open control gaps", "7", "Policy, source, or approval exceptions"],
    ["Packages exported", "23", "Shared with audit, legal, risk, or customer teams"]
  ],
  timeline: [
    ["Source package", "Documents, systems, or records ingested and hashed before agent work begins.", "tracked"],
    ["AI work", "Agent or assistant drafts the regulated recommendation, artifact, or decision support.", "tracked"],
    ["Policy gates", "Materiality, data boundary, approval, and permitted-action controls are evaluated.", "attention"],
    ["Human review", "Reviewer edits, accepts, rejects, or escalates the AI-prepared output.", "tracked"],
    ["Receipt", "A tamper-evident proof object links source, action, reviewer, and final artifact.", "pending"],
    ["Evidence export", "A role-specific package is produced for audit, risk, legal, customer, or insurer review.", "tracked"]
  ],
  controls: [
    ["Autonomy level", "Agent can draft and recommend; final regulated action requires human approval."],
    ["Source-linked facts", "Every conclusion must retain source references, freshness, and reviewer-visible support."],
    ["Boundary checks", "Client, patient, matter, account, or claim boundary violations are blocked or escalated."],
    ["Materiality gate", "High-impact decisions require elevated approval and evidence completeness."]
  ],
  packages: [
    ["Operator package", "Source facts, AI output, reviewer edits, final approval, and next action."],
    ["Compliance package", "Policy state, exceptions, approvals, evidence completeness, and audit notes."],
    ["Legal package", "Responsibility map, source facts, final artifact, receipt, and dispute posture."],
    ["Insurer package", "Autonomy level, controls, incidents, evidence quality, and underwriting notes."]
  ]
};

const SECURITY_REPLAY = {
  title: "Auth Change Forensic Replay",
  summary:
    "A security review path for one sensitive AI-assisted code change, tying actor identity, tool action, human acceptance, commit, and proof state into one investigation record.",
  incident: "INC-AI-0427",
  scope: "payments/auth-service",
  kpis: [
    ["Sensitive change", "Auth gateway", "Privileged code path"],
    ["Actor confidence", "High", "Wallet session needs final owner sync"],
    ["Review state", "Accepted", "Senior reviewer attached"],
    ["Proof state", "Pending", "Transaction endpoint is real-empty"]
  ],
  rows: [
    {
      stage: "Actor",
      subject: "Maya Chen",
      detail: "WAuth wallet session linked to payments engineer profile.",
      evidence: "Wallet identity",
      status: "attention"
    },
    {
      stage: "Tool action",
      subject: "Claude Code",
      detail: "Generated auth gateway hardening edits inside approved repo scope.",
      evidence: "Tool/action record",
      status: "tracked"
    },
    {
      stage: "Policy gate",
      subject: "Privileged auth change",
      detail: "Sensitive path required senior review and release monitor attachment.",
      evidence: "Policy context",
      status: "attention"
    },
    {
      stage: "Human acceptance",
      subject: "Jordan Lee",
      detail: "Senior reviewer accepted edited diff after test evidence was attached.",
      evidence: "Acceptance record",
      status: "tracked"
    },
    {
      stage: "Commit",
      subject: "a81f0c9",
      detail: "Commit included auth/gateway.ts and auth/session.ts changes.",
      evidence: "Git artifact",
      status: "tracked"
    },
    {
      stage: "Receipt",
      subject: "Marauder proof row",
      detail: "ListTransactions is queryable locally; this install has no transaction rows.",
      evidence: "Receipt proof",
      status: "pending"
    }
  ],
  actions: [
    ["Close owner sync", "Resolve wallet-to-human session mapping before incident close."],
    ["Attach policy note", "Record why the privileged auth path was approved for release."],
    ["Open proof view", "Use Marauder to validate receipt state once transaction rows exist."]
  ]
};

const REGULATED_REPLAY_ACTIONS = [
  ["Approve with evidence", "Complete reviewer acceptance and attach the exported evidence package to the system of record."],
  ["Escalate exceptions", "Route source, boundary, or approval gaps to the accountable owner before final decision."],
  ["Prove after the fact", "Replay the exact source, agent output, human judgment, and proof state for audit or dispute review."]
];

const VERTICAL_WORKFLOWS = {
  none: {
    process: "AI-assisted decision evidence",
    summary:
      "A replayable path from source materials through AI work, policy gates, human approval, receipt, and exported evidence package.",
    kpis: [
      ["Human-reviewed work", "146", "Accepted or edited by a reviewer"],
      ["Evidence coverage", "91%", "Source, action, review, and proof attached"],
      ["Open control gaps", "7", "Policy, source, or approval exceptions"],
      ["Packages exported", "23", "Shared with audit, legal, risk, or customer teams"]
    ],
    timeline: REGULATED_WORKFLOW.timeline,
    controls: REGULATED_WORKFLOW.controls,
    packages: REGULATED_WORKFLOW.packages,
    scenario: {
      title: "Reviewer queue with evidence-backed AI work",
      summary:
        "Turn agent-prepared work into source-linked, human-accepted, receipt-backed output before it leaves the workflow.",
      kpis: [
        ["Ready for review", "18"],
        ["Escalations", "4"],
        ["Proof complete", "91%"]
      ],
      trail: [
        ["Source pack", "Seeded until vertical source documents are instrumented."],
        ["Reviewer edit", "Seeded human action tied to the same evidence spine."],
        ["Receipt", "Real proof path exists; local ListTransactions currently has zero rows."]
      ]
    }
  },
  insurance: {
    process: "Claim reserve and settlement recommendation",
    summary:
      "Replay a claims agent recommendation from demand package and policy facts through adjuster review, reserve impact, and defensible proof.",
    kpis: [
      ["Claim files reviewed", "64", "AI-assisted recommendations with adjuster action"],
      ["Leakage exposure", "$1.8M", "Claims requiring reserve or settlement review"],
      ["Coverage conflicts", "9", "Policy or source facts requiring escalation"],
      ["Evidence packs", "17", "Packages ready for litigation or carrier review"]
    ],
    timeline: [
      ["Claim package", "Policy, demand letter, medical bills, photos, notes, and correspondence are source-linked.", "tracked"],
      ["Agent recommendation", "Agent proposes liability view, reserve range, settlement posture, and missing facts.", "tracked"],
      ["Coverage and authority gate", "Policy limits, authority threshold, and bad-denial risk are evaluated.", "attention"],
      ["Adjuster review", "Adjuster edits facts, approves the reserve, or escalates to supervisor/legal.", "tracked"],
      ["Receipt", "Proof binds source documents, agent output, adjuster judgment, and reserve decision.", "pending"],
      ["Litigation package", "Exportable claim file explains why the decision was made and who approved it.", "tracked"]
    ],
    controls: [
      ["Authority limit", "Reserve or settlement recommendations above threshold require supervisor approval."],
      ["Source-linked facts", "Every liability, injury, billing, and coverage assertion must reference source material."],
      ["Bad-denial guard", "Coverage denials require policy citation, adjuster acceptance, and legal escalation when flagged."],
      ["PII boundary", "Medical and claimant data access is logged and constrained to the claim file."]
    ],
    packages: [
      ["Adjuster package", "Claim facts, recommendation, reserve rationale, source links, and next action."],
      ["Supervisor package", "Authority threshold, exceptions, adjuster edits, and approval evidence."],
      ["Litigation package", "Responsibility map, source facts, final decision, receipt, and dispute posture."],
      ["Carrier package", "Leakage signals, control adherence, evidence quality, and claim-review notes."]
    ],
    scenario: {
      title: "Bodily injury claim reserve review",
      summary:
        "A claims agent recommends reserve movement; Weilliptic proves source facts, adjuster acceptance, authority gate, and final decision evidence.",
      kpis: [
        ["Reserve impact", "$420K"],
        ["Coverage flags", "2"],
        ["Proof complete", "89%"]
      ],
      trail: [
        ["Source file", "Demand package, policy, bills, adjuster notes, and claimant correspondence are represented as seeded documents."],
        ["Adjuster action", "Seeded human edit and reserve acceptance tied to claim owner."],
        ["Receipt", "Real proof path exists; local chain has no claim transaction rows yet."]
      ]
    }
  },
  accounting: {
    process: "Month-end reconciliation and journal-entry support",
    summary:
      "Replay an accounting agent workflow from bank statement and GL extract through variance explanation, reviewer edits, partner signoff, and audit-ready proof.",
    kpis: [
      ["Workpapers reviewed", "112", "AI-prepared reconciliations and support schedules"],
      ["Material variances", "$740K", "Items requiring reviewer or partner attention"],
      ["Open review notes", "13", "Unresolved source, variance, or signoff gaps"],
      ["Audit packs", "29", "Packages ready for audit or peer review"]
    ],
    timeline: [
      ["Source records", "Bank statement, GL extract, prior workpaper, and subledger support are source-linked.", "tracked"],
      ["Agent workpaper", "Agent drafts reconciliation, variance explanation, and journal-entry support.", "tracked"],
      ["Materiality gate", "Variance, account risk, and client policy thresholds determine approval path.", "attention"],
      ["Reviewer signoff", "Senior accountant edits and accepts; partner reviews material items.", "tracked"],
      ["Receipt", "Proof binds source records, workpaper changes, reviewer acceptance, and signoff.", "pending"],
      ["Audit package", "Exportable package supports audit review, client QA, or insurer/certification review.", "tracked"]
    ],
    controls: [
      ["Materiality threshold", "High-value variances require senior or partner review before close."],
      ["Source freshness", "Statements, GL extracts, and support schedules must be current and traceable."],
      ["No-posting gate", "Agent can draft JE support; posting requires human approval and system authorization."],
      ["Workpaper diff", "AI-prepared work and reviewer edits remain distinguishable."]
    ],
    packages: [
      ["Reviewer package", "Source records, draft workpaper, variance explanation, edits, and signoff."],
      ["Partner package", "Materiality state, open notes, reviewer actions, and approval evidence."],
      ["Audit package", "Workpaper diff, source hashes, receipt, and procedure notes."],
      ["Insurance package", "Control gates, exceptions, evidence quality, and assurance notes."]
    ],
    scenario: {
      title: "Cash reconciliation with JE support",
      summary:
        "An accounting agent drafts reconciliation and JE support; Weilliptic proves source records, reviewer edits, materiality gate, and partner signoff.",
      kpis: [
        ["Variance explained", "$740K"],
        ["Reviewer edits", "11"],
        ["Proof complete", "93%"]
      ],
      trail: [
        ["Source records", "Bank statement, GL extract, and prior workpaper are seeded until accounting-system connectors exist."],
        ["Reviewer signoff", "Seeded acceptance event tied to preparer, reviewer, and partner."],
        ["Receipt", "Proof path is real; accounting payloads are not live yet."]
      ]
    }
  },
  legal: {
    process: "Matter diligence issue list",
    summary:
      "Replay a legal agent output from source documents through citation checks, privilege boundary, attorney redlines, and defensible matter evidence.",
    kpis: [
      ["Matter docs reviewed", "318", "Documents used in AI-assisted work product"],
      ["Citation gaps", "6", "Unsupported or stale references needing attorney review"],
      ["Privilege flags", "3", "Boundary-sensitive items requiring escalation"],
      ["Matter packs", "11", "Evidence packages ready for client or risk review"]
    ],
    timeline: [
      ["Matter corpus", "Contracts, emails, exhibits, and notes are scoped to the authorized matter boundary.", "tracked"],
      ["Agent issue list", "Agent drafts diligence summary, risk issues, and citation-backed findings.", "tracked"],
      ["Privilege and source gate", "Privilege, citation, and client-boundary checks determine escalation path.", "attention"],
      ["Attorney acceptance", "Attorney redlines, accepts, rejects, or escalates the AI-generated work.", "tracked"],
      ["Receipt", "Proof binds source corpus, agent output, attorney judgment, and final work product.", "pending"],
      ["Client package", "Export shows source support, attorney acceptance, and defensibility without raw internals.", "tracked"]
    ],
    controls: [
      ["Matter boundary", "Agent access is constrained to authorized matter documents and client context."],
      ["Citation requirement", "Every legal or factual assertion must retain source reference and confidence state."],
      ["Attorney acceptance", "No client-facing work product is final until attorney review is captured."],
      ["Privilege guard", "Sensitive or privileged material requires explicit handling and audit trail."]
    ],
    packages: [
      ["Attorney package", "Source citations, draft issue list, redlines, final acceptance, and next steps."],
      ["Partner package", "Matter risk, privilege flags, attorney actions, and evidence readiness."],
      ["Client package", "Final work product support and defensible source trail."],
      ["Risk package", "Boundary checks, exceptions, responsibility map, and receipt proof."]
    ],
    scenario: {
      title: "Diligence issue list with attorney acceptance",
      summary:
        "A legal agent drafts issue findings; Weilliptic proves authorized source scope, citation support, attorney redlines, and final accepted work.",
      kpis: [
        ["Docs reviewed", "318"],
        ["Citation gaps", "6"],
        ["Proof complete", "87%"]
      ],
      trail: [
        ["Matter scope", "Seeded source corpus until DMS/matter connectors exist."],
        ["Attorney redline", "Seeded review action distinguishes agent draft from attorney judgment."],
        ["Receipt", "Proof path exists, but legal corpus and review events are seeded."]
      ]
    }
  },
  healthcare: {
    process: "Clinical note and coding support",
    summary:
      "Replay a clinical AI workflow from transcript and chart context through clinician edits, EHR insertion, coding support, and compliance evidence.",
    kpis: [
      ["Notes attested", "238", "AI-assisted notes reviewed by clinicians"],
      ["Coding gaps", "14", "Items needing billing, documentation, or compliance review"],
      ["PHI exceptions", "2", "Boundary-sensitive events under review"],
      ["Evidence packs", "31", "Packages ready for compliance or payer review"]
    ],
    timeline: [
      ["Encounter context", "Transcript, chart context, orders, and relevant history are scoped and source-linked.", "tracked"],
      ["AI draft", "Assistant drafts clinical note, summary, coding support, and follow-up context.", "tracked"],
      ["Clinical and PHI gate", "Consent, PHI boundary, coding, and clinical-risk checks determine escalation.", "attention"],
      ["Clinician attestation", "Clinician edits, accepts, rejects, or escalates the note before EHR insertion.", "tracked"],
      ["Receipt", "Proof binds encounter context, AI draft, clinician edits, and final note state.", "pending"],
      ["Compliance package", "Export supports audit, payer inquiry, quality review, or incident investigation.", "tracked"]
    ],
    controls: [
      ["Clinician attestation", "AI output cannot become final clinical documentation without clinician review."],
      ["PHI boundary", "Patient and encounter context access is logged and constrained."],
      ["Coding support gate", "Coding suggestions require source support and reviewer-visible rationale."],
      ["EHR insertion proof", "Final note state is tied to clinician action and system insertion event."]
    ],
    packages: [
      ["Clinician package", "Transcript support, draft note, edits, final note, and follow-up context."],
      ["Compliance package", "Consent, PHI boundary, review state, coding checks, and evidence completeness."],
      ["Payer package", "Coding support, source-backed rationale, final attestation, and receipt."],
      ["Incident package", "Responsibility map, source context, policy gates, and proof trail."]
    ],
    scenario: {
      title: "Clinical note attestation with coding support",
      summary:
        "A clinical assistant drafts a note and coding support; Weilliptic proves transcript context, clinician edits, PHI boundary, and EHR insertion evidence.",
      kpis: [
        ["Notes attested", "238"],
        ["Coding gaps", "14"],
        ["Proof complete", "90%"]
      ],
      trail: [
        ["Encounter context", "Transcript and chart context are seeded until EHR/ambient connectors exist."],
        ["Clinician edit", "Seeded attestation event ties final note to human judgment."],
        ["Receipt", "Proof path exists; healthcare payloads are not live yet."]
      ]
    }
  }
};

const REGULATED_PERSONA_SCENARIOS = {
  reviewer: {
    title: "Reviewer queue with evidence-backed AI work",
    summary:
      "Turn agent-prepared work into source-linked, human-accepted, receipt-backed output before it leaves the workflow.",
    kpis: [
      ["Ready for review", "18"],
      ["Escalations", "4"],
      ["Proof complete", "91%"]
    ],
    trail: [
      ["Source pack", "Seeded until vertical source documents are instrumented."],
      ["Reviewer edit", "Seeded human action tied to the same evidence spine."],
      ["Receipt", "Real proof path exists; local ListTransactions currently has zero rows."]
    ]
  },
  "business-owner": {
    title: "Regulated workflow operating loop",
    summary:
      "Track capacity gain, exception backlog, reviewer load, and evidence readiness for one governed workflow.",
    kpis: [
      ["Reviewed work", "146"],
      ["Open risk", "7"],
      ["Capacity gain", "22%"]
    ],
    trail: [
      ["Workflow volume", "Seeded until production agent telemetry is instrumented."],
      ["Exception routing", "Seeded queue ranks control gaps by business impact."],
      ["Evidence package", "Export path staged over live platform context."]
    ]
  },
  compliance: {
    title: "Control evidence package",
    summary:
      "Show policy state, approvals, exceptions, and proof completeness for regulated AI-assisted work.",
    kpis: [
      ["Controls checked", "34"],
      ["Exceptions", "7"],
      ["Evidence packages", "23"]
    ],
    trail: [
      ["Policy state", "Roadmap until policy-engine history is exposed by product APIs."],
      ["Approval path", "Seeded reviewer and approver chain."],
      ["Exam package", "Seeded export built from the horizontal evidence model."]
    ]
  },
  legal: {
    title: "Liability and defensibility review",
    summary:
      "Separate agent action, human judgment, final decision, and evidence sufficiency for one disputed workflow.",
    kpis: [
      ["Responsibility map", "Ready"],
      ["Evidence gaps", "3"],
      ["Dispute package", "Draft"]
    ],
    trail: [
      ["Agent action", "Seeded until instrumented agent events exist."],
      ["Human acceptance", "Seeded reviewer approval and edit history."],
      ["Legal package", "Seeded defensibility export for review."]
    ]
  },
  insurer: {
    title: "Insurability evidence review",
    summary:
      "Evaluate whether a regulated AI workflow has enough controls, coverage, and evidence to support certification or insurance.",
    kpis: [
      ["Coverage", "91%"],
      ["Open controls", "7"],
      ["Assurance tier", "Provisional"]
    ],
    trail: [
      ["Control score", "Seeded until risk scoring model is defined."],
      ["Incident history", "Seeded for demo; product needs real incident joins."],
      ["Underwriting package", "Roadmap package built on receipt-backed evidence."]
    ]
  },
  ciso: {
    title: "Sensitive regulated workflow replay",
    summary:
      "Replay one high-impact workflow across identity, tool use, policy checks, human review, and receipt proof.",
    kpis: [
      ["Sensitive actions", "12"],
      ["Boundary gaps", "2"],
      ["Proof coverage", "91%"]
    ],
    trail: [
      ["Identity", "Wallet-to-human mapping remains gated."],
      ["Tool use", "Seeded until agent/MCP run history is queryable."],
      ["Receipt", "ListTransactions is queryable and currently empty."]
    ]
  }
};

const DEMO_LAUNCHER_CARDS = [
  {
    eyebrow: "Base / CTO",
    title: "Release Evidence Room",
    href: "?persona=cto",
    summary: "Start with the board-ready release dossier, then drill into PRs, accepted edits, commits, and proof state.",
    bullets: ["Release 2026.05.24", "PR drilldown", "Marauder proof handoff"]
  },
  {
    eyebrow: "Base / CFO",
    title: "AI Investment Control",
    href: "?persona=cfo",
    summary: "Lead with spend, accepted-work linkage, team chargeback, renewal action, and unmapped wallet exceptions.",
    bullets: ["Chargeback view", "Tool economics", "Budget decisions"]
  },
  {
    eyebrow: "Base / CISO",
    title: "Auth Change Forensic Replay",
    href: "?persona=ciso",
    summary: "Walk a sensitive AI-assisted auth change from actor and tool through human acceptance, commit, and proof.",
    bullets: ["Investigation trail", "Identity handoff", "Receipt proof path"]
  },
  {
    eyebrow: "Base / Engineer",
    title: "Personal Proof Workbench",
    href: "?persona=engineer",
    summary: "Show the developer view of receipts, exceptions, applet activity, and work evidence before escalating upward.",
    bullets: ["My work", "Receipts", "Accepted edits"]
  },
  {
    eyebrow: "Regulated / Horizontal",
    title: "Regulated Workflow Replay",
    href: "?mode=regulated",
    summary: "Use the horizontal assurance story when the buyer is still choosing a wedge or use case.",
    bullets: ["Source to decision", "Human review", "Evidence export"]
  },
  {
    eyebrow: "Regulated / Insurance",
    title: "Claims Decision Evidence",
    href: "?mode=regulated&vertical=insurance",
    summary: "Replay claim reserve and settlement recommendation evidence for carriers, TPAs, and claims-agent vendors.",
    bullets: ["Reserve impact", "Coverage gate", "Litigation package"]
  },
  {
    eyebrow: "Regulated / Accounting",
    title: "Workpaper And JE Support",
    href: "?mode=regulated&vertical=accounting",
    summary: "Show reviewer signoff, materiality gates, workpaper diffs, and audit-ready support for accounting agents.",
    bullets: ["Material variance", "Reviewer edits", "Audit package"]
  },
  {
    eyebrow: "Regulated / Legal",
    title: "Matter Diligence Evidence",
    href: "?mode=regulated&vertical=legal",
    summary: "Demonstrate matter boundaries, source citation checks, attorney acceptance, and defensibility.",
    bullets: ["Matter scope", "Citation gaps", "Client package"]
  },
  {
    eyebrow: "Regulated / Healthcare",
    title: "Clinical Note Attestation",
    href: "?mode=regulated&vertical=healthcare",
    summary: "Walk clinician attestation, PHI boundary, coding support, final note state, and compliance evidence.",
    bullets: ["Clinician review", "PHI gate", "Payer package"]
  },
  {
    eyebrow: "Internal / Truth Mode",
    title: "Source And Build Review",
    href: "?internal=1&mode=regulated&vertical=insurance",
    summary: "Use this only with Weilliptic teams to see source labels, seeded/live hints, and build gaps.",
    bullets: ["Internal labels", "Source matrix", "Roadmap gaps"]
  }
];

function app() {
  return document.querySelector("#app");
}

function persona() {
  return activePersonas().find((item) => item.id === state.personaId) || activePersonas()[0] || PERSONAS[0];
}

function activeMode() {
  return DEMO_MODES[state.mode] || DEMO_MODES.generic;
}

function activeVertical() {
  return VERTICAL_PROFILES[state.vertical] || VERTICAL_PROFILES.none;
}

function personaListForMode(mode) {
  return mode === "regulated" ? REGULATED_PERSONAS : PERSONAS;
}

function defaultPersonaIdForMode(mode) {
  return mode === "regulated" ? "reviewer" : "engineer";
}

function activePersonas() {
  return personaListForMode(state.mode);
}

function customerWorkspaceLabel() {
  if (state.mode === "regulated") return activeVertical().label;
  return activeMode().badge;
}

function pageSubtitleText(p) {
  if (state.mode === "regulated") return activeVertical().headline;
  return p.outcome;
}

function syncUrl() {
  const next = new URL(window.location.href);
  if (state.internalMode) next.searchParams.set("internal", "1");
  else next.searchParams.delete("internal");
  if (state.launcher) next.searchParams.set("launcher", "1");
  else next.searchParams.delete("launcher");
  if (state.mode === "regulated") next.searchParams.set("mode", "regulated");
  else next.searchParams.delete("mode");
  if (state.mode === "regulated" && state.vertical !== "none") {
    next.searchParams.set("vertical", state.vertical);
  } else {
    next.searchParams.delete("vertical");
  }
  if (state.personaId !== defaultPersonaIdForMode(state.mode)) next.searchParams.set("persona", state.personaId);
  else next.searchParams.delete("persona");
  if (state.detailView) next.searchParams.set("detail", state.detailView);
  else next.searchParams.delete("detail");
  window.history.replaceState({}, "", `${next.pathname}${next.search}${next.hash}`);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function number(value) {
  return new Intl.NumberFormat("en-US").format(Math.round(Number(value) || 0));
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(Number(value) || 0));
}

function shortTime(value) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(value));
  } catch {
    return "Unknown";
  }
}

function totals() {
  return state.snapshot?.platform?.totals || FALLBACK_SNAPSHOT.platform.totals;
}

function applets() {
  return state.snapshot?.applets || {};
}

function contracts() {
  const liveContracts = state.snapshot?.platform?.contracts || [];
  return liveContracts.length ? liveContracts : FALLBACK_SNAPSHOT.platform.contracts;
}

function transactions() {
  return state.snapshot?.platform?.transactions || [];
}

function statusLabel(status) {
  return STATUS_META[status]?.label || STATUS_META.seeded.label;
}

function statusDescription(status) {
  return STATUS_META[status]?.description || STATUS_META.seeded.description;
}

function sourceDefinition(sourceKey) {
  return SOURCE_CATALOG[sourceKey] || SOURCE_CATALOG.salesDeckSeed;
}

function verticalWorkflow() {
  return VERTICAL_WORKFLOWS[state.vertical] || VERTICAL_WORKFLOWS.none;
}

function defaultDetailView() {
  if (state.mode === "regulated") return "regulated-replay";
  if (persona().id === "cto") return "cto-release";
  if (persona().id === "cfo") return "cfo-spend";
  if (persona().id === "ciso") return "security-replay";
  return "";
}

function activeDetailView() {
  const fallback = defaultDetailView();
  if (!fallback) return "";
  if (!state.detailView) return fallback;
  if (state.mode === "regulated" && ["regulated-replay", "security-replay"].includes(state.detailView)) return state.detailView;
  if (persona().id === "cto" && state.detailView === "cto-release") return state.detailView;
  if (persona().id === "cfo" && state.detailView === "cfo-spend") return state.detailView;
  if (persona().id === "ciso" && state.detailView === "security-replay") return state.detailView;
  return fallback;
}

function isRoadmapPersona() {
  return maturitySource() === "roadmap";
}

function widgetStatus(baseStatus) {
  if (baseStatus === "live") return "live";
  if (state.strictLive && baseStatus !== "roadmap") return "gated";
  if (isRoadmapPersona() && baseStatus !== "live") return "roadmap";
  return baseStatus;
}

function transactionWidgetStatus() {
  const count = totals().transactions || 0;
  return count > 0 ? "live" : "real-empty";
}

function metricValue(kind) {
  const base = metricSeed[state.range] || metricSeed["30d"];
  const total = totals();
  const multiplier = persona().id === "cfo" ? 1.22 : persona().id === "ciso" ? 0.88 : 1;

  if (state.internalMode && state.strictLive && !LIVE_METRIC_KINDS.includes(kind)) return "Gated";
  if (state.internalMode && isRoadmapPersona() && !LIVE_METRIC_KINDS.includes(kind)) return "Roadmap";
  if (kind === "contracts") return total.contracts || contracts().length;
  if (kind === "nodes") return total.nodes || 0;
  if (kind === "pods") return total.pods || 0;
  if (kind === "applets") return Object.values(applets()).filter((item) => item.ok).length || 4;
  if (kind === "exceptions") return Math.max(1, Math.round(base.exceptions * multiplier));
  if (kind === "spend") return money(base.spend * multiplier);
  if (kind === "coverage") return `${Math.min(97, Math.round(base.coverage * multiplier))}%`;
  if (kind === "tokens") return number(base.tokens * multiplier);
  if (kind === "members") return number(base.members * multiplier);
  if (kind === "policies") return number(base.policies * multiplier);
  if (kind === "runs") return number(base.runs * multiplier + (total.transactions || 0));
  if (kind === "receipts") return number(base.receipts * multiplier + Math.max(0, total.contracts - 10));
  return number(base[kind] || 0);
}

function dataStateLabel() {
  if (state.loading) return "Refreshing";
  if (!state.internalMode) return state.snapshot?.source === "live" ? "Connected" : "Demo ready";
  if (state.snapshot?.source === "live") return "Live API";
  if (state.snapshot?.source === "offline") return "Offline demo";
  return "Design data";
}

function statusState() {
  return state.snapshot?.source === "live" ? "live" : "demo";
}

function sourceTag(source) {
  if (!state.internalMode) return "";
  const status = STATUS_META[source] ? source : "seeded";
  return `<span class="tag ${status}">${statusLabel(status)}</span>`;
}

function internalSourceLine(meta, withLink = true) {
  if (!state.internalMode) return "";
  return `
    <div class="panel-source">
      <span>${escapeHtml(widgetSourceLine(meta))}</span>
      ${withLink ? sourceLink(meta) : ""}
    </div>
  `;
}

function customerProofState(status) {
  if (state.internalMode) return sourceTag(status);
  if (status === "gated") return `<span class="product-state attention">Auth required</span>`;
  if (status === "real-empty") return `<span class="product-state pending">Pending</span>`;
  if (status === "roadmap") return `<span class="product-state pending">Planned</span>`;
  return `<span class="product-state">Tracked</span>`;
}

function financeSignalState(status) {
  if (state.internalMode) {
    if (status === "attention") return sourceTag("gated");
    if (status === "pending") return sourceTag("real-empty");
    return sourceTag("seeded");
  }
  if (status === "attention") return `<span class="product-state attention">Review</span>`;
  if (status === "pending") return `<span class="product-state pending">Owner</span>`;
  return `<span class="product-state">On track</span>`;
}

function maturitySource() {
  const value = persona().maturity.toLowerCase();
  if (value.includes("roadmap")) return "roadmap";
  if (value.includes("seeded")) return "seeded";
  if (value.includes("live")) return "live";
  return "seeded";
}

function metricSource(kind) {
  const meta = METRIC_WIDGET_SOURCES[kind] || METRIC_WIDGET_SOURCES.exceptions;
  if (meta.status === "live" && state.snapshot?.source !== "live") return "real-empty";
  return widgetStatus(meta.status);
}

function metricWidgetMeta(kind) {
  const base = METRIC_WIDGET_SOURCES[kind] || METRIC_WIDGET_SOURCES.exceptions;
  const status = metricSource(kind);
  const source = sourceDefinition(base.source);
  return {
    ...base,
    status,
    source,
    sourceKey: base.source
  };
}

function panelWidgetMeta(panelKey) {
  const base = PANEL_WIDGET_SOURCES[panelKey];
  let status = widgetStatus(base.status);
  if (panelKey === "platformHealth" || panelKey === "appletInventory" || panelKey === "localApps") {
    status = state.snapshot?.source === "live" ? base.status : "real-empty";
  }
  if (panelKey === "transactionProof") {
    status = transactionWidgetStatus();
  }
  if (panelKey === "instrumentationReadiness") {
    status = (state.evidenceSummary?.totalEvents || 0) > 0 ? "live" : "real-empty";
  }
  const source = sourceDefinition(base.source);
  return {
    ...base,
    status,
    source,
    sourceKey: base.source
  };
}

function widgetSourceLine(meta) {
  const endpoint = meta.source.endpoint;
  return `${meta.source.label} · ${endpoint}`;
}

function sourceLink(meta, label = "Open") {
  if (!meta.source.link) return "";
  return `<a class="source-link" href="${escapeHtml(meta.source.link)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

function scenario() {
  if (state.mode === "regulated") {
    return verticalWorkflow().scenario || REGULATED_PERSONA_SCENARIOS[persona().id] || REGULATED_PERSONA_SCENARIOS.reviewer;
  }
  return STAGED_SCENARIO.personas[persona().id] || STAGED_SCENARIO.personas.engineer;
}

function boardSummaryMarkdown() {
  const total = totals();
  const rows = RELEASE_EVIDENCE.prs
    .map(
      (pr) =>
        state.internalMode
          ? `| ${pr.id} | ${pr.title} | ${pr.owner} | ${pr.aiLines} | ${pr.acceptedEdits} | ${pr.commit} | ${statusLabel(pr.receipt)} | ${pr.risk} |`
          : `| ${pr.id} | ${pr.title} | ${pr.owner} | ${pr.aiLines} | ${pr.acceptedEdits} | ${pr.commit} | ${pr.risk} |`
    )
    .join("\n");

  if (!state.internalMode) {
    return `# Weilliptic Release Evidence Summary

Release: ${RELEASE_EVIDENCE.release}
Repository: ${RELEASE_EVIDENCE.repo}
Owner: ${RELEASE_EVIDENCE.owner}
Generated: ${new Date().toISOString()}

## Executive Summary

${RELEASE_EVIDENCE.summary}

## Platform Context

- Operating groups: ${total.pods || 0}
- Network nodes: ${total.nodes || 0}
- Smart contracts and applets: ${total.contracts || 0}

## Board KPIs

${RELEASE_EVIDENCE.kpis.map(([label, value]) => `- ${label}: ${value}`).join("\n")}

## Executive Decision Path

${RELEASE_EVIDENCE.decisions.map((item) => `- ${item.label}: ${item.value} - ${item.detail}`).join("\n")}

## PR Evidence

| PR | Change | Owner | AI lines | Accepted edits | Commit | Evidence note |
| --- | --- | --- | --- | --- | --- | --- |
${rows}
`;
  }

  return `# Weilliptic Release Evidence Summary

Release: ${RELEASE_EVIDENCE.release}
Repository: ${RELEASE_EVIDENCE.repo}
Owner: ${RELEASE_EVIDENCE.owner}
Generated: ${new Date().toISOString()}

## Source Truth

- Platform health is LIVE from the local POC: ${total.pods || 0} pods, ${total.nodes || 0} nodes, ${total.contracts || 0} contracts.
- Transaction proof is ${statusLabel(transactionWidgetStatus())}: ListTransactions is queryable and currently returns ${total.transactions || 0} rows.
- Release, PR, commit, accepted-edit, and policy context values are SEEDED for demo.

## Board KPIs

${RELEASE_EVIDENCE.kpis.map(([label, value, status]) => `- ${label}: ${value} (${status})`).join("\n")}

## Executive Decision Path

${RELEASE_EVIDENCE.decisions.map((item) => `- ${item.label}: ${item.value} (${item.state}) - ${item.detail}`).join("\n")}

## PR Evidence

| PR | Change | Owner | AI lines | Accepted edits | Commit | Receipt | Risk |
| --- | --- | --- | --- | --- | --- | --- | --- |
${rows}
`;
}

function exportBoardSummary() {
  const blob = new Blob([boardSummaryMarkdown()], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `weilliptic-release-${RELEASE_EVIDENCE.release}-board-summary.md`;
  link.click();
  URL.revokeObjectURL(url);
}

function evidencePackageMarkdown() {
  const scenarioItem = scenario();
  const workflow = verticalWorkflow();
  return `# Weilliptic Regulated AI Evidence Package

Mode: ${activeMode().label}
Vertical: ${activeVertical().label}
Persona: ${persona().name}
Generated: ${new Date().toISOString()}

## Workflow

${workflow.summary}

## Scenario

${scenarioItem.title}

${scenarioItem.summary}

## Package Contents

${workflow.packages.map(([title, detail]) => `- ${title}: ${detail}`).join("\n")}

## Control Gates

${workflow.controls.map(([title, detail]) => `- ${title}: ${detail}`).join("\n")}

## Source Truth

- This regulated workflow package is SEEDED for demo.
- Live platform context still comes from the local POC where available.
- Receipt transaction rows are ${statusLabel(transactionWidgetStatus())} in this local install.
`;
}

function exportEvidencePackage() {
  const blob = new Blob([evidencePackageMarkdown()], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `weilliptic-${state.vertical || "regulated"}-evidence-package.md`;
  link.click();
  URL.revokeObjectURL(url);
}

function metricCards() {
  return persona()
    .metrics.map(([label, kind, detail]) => {
      const value = metricValue(kind);
      const meta = metricWidgetMeta(kind);
      return `
        <section class="metric-card" style="--accent: ${persona().accent}">
          <div class="metric-topline">
            <p class="metric-label">${escapeHtml(label)}</p>
            ${sourceTag(meta.status)}
          </div>
          <div class="metric-value">${escapeHtml(value)}</div>
          <div class="metric-foot">${escapeHtml(detail)}</div>
          <div class="widget-source">
            <span>${escapeHtml(meta.source.label)}</span>
            ${sourceLink(meta)}
          </div>
        </section>
      `;
    })
    .join("");
}

function topologyPanel() {
  const total = totals();
  const maxNodes = Math.max(total.nodes || 10, 1);
  const meta = panelWidgetMeta("platformHealth");
  const kicker = state.internalMode
    ? "Chain/platform primitives from the local POC. These are not adoption, productivity, or spend metrics."
    : "Platform, node, contract, and applet posture across the assurance fabric.";
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Platform Health</h2>
          <p class="panel-kicker">${escapeHtml(kicker)}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="topology">
        ${[
          ["Pods", total.pods || 0, "Weilliptic operating groups", Math.max(18, ((total.pods || 0) / 6) * 100)],
          ["Nodes", total.nodes || 0, "Senate and pod nodes", ((total.nodes || 0) / maxNodes) * 100],
          ["Contracts", total.contracts || contracts().length, "Applets and smart contracts", Math.max(20, ((total.contracts || 0) / 24) * 100)]
        ]
          .map(
            ([label, value, detail, width]) => `
              <div class="topology-item">
                <div class="topology-value">${number(value)}</div>
                <div class="topology-label">${escapeHtml(detail)}</div>
                <div class="bar-track"><div class="bar-fill" style="--value: ${Math.min(100, width)}%; --accent: ${persona().accent}"></div></div>
                <div class="topology-label">${escapeHtml(label)}</div>
              </div>
            `
          )
          .join("")}
      </div>
      ${internalSourceLine(meta)}
    </section>
  `;
}

function releaseEvidencePanel() {
  if (persona().id !== "cto") return "";

  const meta = panelWidgetMeta("releaseEvidence");
  const receiptStatus = transactionWidgetStatus();
  const total = totals();
  const seededValue = (value) => (state.strictLive ? "Gated" : value);
  const seededStatus = (status) => (state.strictLive && status !== "real-empty" ? "GATED" : status);
  const proofSteps = RELEASE_EVIDENCE.proofSteps.map((step) => ({
    ...step,
    status: step.label === "Receipt" ? receiptStatus : widgetStatus(step.status),
    source: sourceDefinition(step.source)
  }));
  const proofKicker = state.internalMode
    ? "VP/CTO board view: release evidence, PR drilldown, and proof readiness."
    : "Release evidence, PR drilldown, and board-ready assurance summary.";

  return `
    <section class="panel release-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Release Evidence Dossier</h2>
          <p class="panel-kicker">${escapeHtml(proofKicker)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          ${sourceTag(receiptStatus)}
        </div>
      </div>
      <div class="release-hero">
        <div>
          <div class="release-label">${escapeHtml(RELEASE_EVIDENCE.repo)}</div>
          <h3>Release ${escapeHtml(RELEASE_EVIDENCE.release)}</h3>
          <p>${escapeHtml(RELEASE_EVIDENCE.summary)}</p>
        </div>
        <div class="hero-actions">
          <button class="action-button primary" data-detail="cto-release">PR drilldown</button>
          <button class="action-button" data-action="export-board">Export summary</button>
        </div>
      </div>
      <div class="release-command">
        <div class="confidence-card">
          <div class="release-label">${escapeHtml(RELEASE_EVIDENCE.confidence.label)}</div>
          <div class="confidence-score">
            <strong>${escapeHtml(state.strictLive ? "Gated" : RELEASE_EVIDENCE.confidence.score)}</strong>
            ${state.strictLive ? "" : "<span>/100</span>"}
          </div>
          <p>${escapeHtml(RELEASE_EVIDENCE.confidence.detail)}</p>
        </div>
        <div class="decision-stack">
          ${RELEASE_EVIDENCE.decisions
            .map(
              (item) => `
                <div class="decision-card">
                  <div>
                    <span>${escapeHtml(item.label)}</span>
                    <strong>${escapeHtml(state.strictLive ? "Gated" : item.value)}</strong>
                  </div>
                  <p>${escapeHtml(item.detail)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="release-flow">
        ${RELEASE_EVIDENCE.flow
          .map(
            ([label, value, detail]) => `
              <div class="flow-step">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(state.strictLive ? "Gated" : value)}</strong>
                <p>${escapeHtml(detail)}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="release-kpis">
        ${RELEASE_EVIDENCE.kpis
          .map(
            ([label, value, status]) => `
              <div class="release-kpi">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(seededValue(value))}</strong>
                ${state.internalMode ? `<em>${escapeHtml(seededStatus(status))}</em>` : ""}
              </div>
            `
          )
          .join("")}
      </div>
      <div class="release-table" role="table" aria-label="Release PR evidence">
        <div class="release-row release-head" role="row">
          <span>PR / change</span>
          <span>Owner</span>
          <span>AI lines</span>
          <span>Accepted</span>
          <span>Proof</span>
        </div>
        ${RELEASE_EVIDENCE.prs
          .map(
            (pr) => `
              <div class="release-row" role="row">
                <span>
                  <strong>${escapeHtml(pr.id)}</strong>
                  <small>${escapeHtml(pr.title)}</small>
                  <small>Commit ${escapeHtml(pr.commit)}</small>
                </span>
                <span>${escapeHtml(pr.owner)}</span>
                <span>${escapeHtml(seededValue(pr.aiLines))}</span>
                <span>${escapeHtml(state.strictLive ? "Gated" : `${number(pr.acceptedEdits)} edits`)}</span>
                <span>
                  ${customerProofState(pr.receipt === "real-empty" ? receiptStatus : widgetStatus(pr.receipt))}
                  <small>${escapeHtml(pr.risk)}</small>
                </span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="proof-rail">
        ${proofSteps
          .map(
            (step) => `
              <article class="proof-step">
                <div>
                  <h3>${escapeHtml(step.label)}</h3>
                  <p>${escapeHtml(state.internalMode ? step.detail : step.customerDetail)}</p>
                  ${state.internalMode ? `<span>${escapeHtml(step.source.label)}</span>` : ""}
                </div>
                ${customerProofState(step.status)}
              </article>
            `
          )
          .join("")}
      </div>
      <div class="release-live-note">
        ${escapeHtml(state.internalMode ? "Live POC context" : "Operational context")}: ${number(total.pods || 0)} pods, ${number(total.nodes || 0)} nodes, ${number(total.contracts || 0)} contracts${state.internalMode ? `, ${number(total.transactions || 0)} transactions` : ""}.
      </div>
      ${internalSourceLine({ ...meta, source: sourceDefinition("sentinelTransactions") })}
    </section>
  `;
}

function finopsControlPanel() {
  if (persona().id !== "cfo") return "";

  const meta = panelWidgetMeta("finopsControl");
  const value = (text) => (state.internalMode && state.strictLive ? "Gated" : text);
  return `
    <section class="panel finops-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(FINOPS_LENS.title)}</h2>
          <p class="panel-kicker">${escapeHtml(FINOPS_LENS.summary)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <button class="action-button" data-detail="cfo-spend">Team drilldown</button>
        </div>
      </div>
      <div class="finops-kpis">
        ${FINOPS_LENS.kpis
          .map(
            ([label, amount, detail]) => `
              <div class="finops-kpi">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(value(amount))}</strong>
                <p>${escapeHtml(detail)}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="allocation-table" role="table" aria-label="AI spend allocation">
        <div class="allocation-row allocation-head" role="row">
          <span>Cost center</span>
          <span>Spend</span>
          <span>Accepted</span>
          <span>Unit cost</span>
          <span>Coverage</span>
          <span>Signal</span>
        </div>
        ${FINOPS_LENS.allocationRows
          .map(
            (row) => `
              <div class="allocation-row" role="row">
                <span>
                  <strong>${escapeHtml(row.team)}</strong>
                  <small>${escapeHtml(row.note)}</small>
                </span>
                <span>${escapeHtml(value(row.spend))}</span>
                <span>${escapeHtml(value(row.accepted))}</span>
                <span>${escapeHtml(value(row.unit))}</span>
                <span>
                  <div class="mini-track"><div class="mini-fill" style="--value: ${parseInt(row.coverage, 10) || 0}%"></div></div>
                  <small>${escapeHtml(value(row.coverage))}</small>
                </span>
                <span>${financeSignalState(row.state)}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="finops-lower">
        <div>
          <div class="release-label">Tool economics</div>
          <ul class="tool-list">
            ${FINOPS_LENS.toolRows
              .map(
                ([tool, spend, users, accepted]) => `
                  <li>
                    <span>${escapeHtml(tool)}</span>
                    <strong>${escapeHtml(value(spend))}</strong>
                    <small>${escapeHtml(users)} · ${escapeHtml(accepted)}</small>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
        <div>
          <div class="release-label">Budget actions</div>
          <ul class="budget-action-list">
            ${FINOPS_LENS.actions
              .map(
                ([title, detail]) => `
                  <li>
                    <strong>${escapeHtml(title)}</strong>
                    <p>${escapeHtml(detail)}</p>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function drilldownStatus(status) {
  if (status === "attention") return financeSignalState("attention");
  if (status === "pending") return financeSignalState("pending");
  return financeSignalState("tracked");
}

function drilldownKpis(rows) {
  return `
    <div class="detail-kpis">
      ${rows
        .map(
          ([label, value, detail]) => `
            <div class="detail-kpi">
              <span>${escapeHtml(label)}</span>
              <strong>${escapeHtml(state.internalMode && state.strictLive ? "Gated" : value)}</strong>
              <p>${escapeHtml(detail)}</p>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function drilldownTrail(rows) {
  return `
    <div class="detail-trail">
      ${rows
        .map(
          ([label, detail], index) => `
            <article class="detail-step">
              <div class="timeline-index">${index + 1}</div>
              <div>
                <h3>${escapeHtml(label)}</h3>
                <p>${escapeHtml(detail)}</p>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function drilldownActionList(rows) {
  return `
    <ul class="budget-action-list">
      ${rows
        .map(
          ([title, detail]) => `
            <li>
              <strong>${escapeHtml(title)}</strong>
              <p>${escapeHtml(detail)}</p>
            </li>
          `
        )
        .join("")}
    </ul>
  `;
}

function releaseDrilldownPanel() {
  const meta = panelWidgetMeta("operatorDrilldown");
  const value = (text) => (state.internalMode && state.strictLive ? "Gated" : text);
  return `
    <section class="panel detail-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(RELEASE_DRILLDOWN.title)}</h2>
          <p class="panel-kicker">${escapeHtml(RELEASE_DRILLDOWN.summary)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <a class="action-button" href="${escapeHtml(APP_LINKS.codensics)}" target="_blank" rel="noreferrer">Open Codensics</a>
          <a class="action-button" href="${escapeHtml(APP_LINKS.marauder)}" target="_blank" rel="noreferrer">Proof view</a>
        </div>
      </div>
      ${drilldownKpis(RELEASE_DRILLDOWN.kpis)}
      <div class="detail-table release-detail-table" role="table" aria-label="Release drilldown">
        <div class="detail-row detail-head" role="row">
          <span>Change</span>
          <span>Owner</span>
          <span>Accepted</span>
          <span>Files</span>
          <span>Proof</span>
          <span>Next action</span>
        </div>
        ${RELEASE_DRILLDOWN.rows
          .map(
            (row) => `
              <div class="detail-row" role="row">
                <span>
                  <strong>${escapeHtml(row.change)}</strong>
                  <small>${escapeHtml(row.title)}</small>
                  <small>Commit ${escapeHtml(row.commit)}</small>
                </span>
                <span>
                  <strong>${escapeHtml(row.owner)}</strong>
                  <small>Reviewer ${escapeHtml(row.reviewer)}</small>
                </span>
                <span>${escapeHtml(value(row.accepted))}</span>
                <span>${escapeHtml(row.files)}</span>
                <span>${drilldownStatus(row.proof)}</span>
                <span>${escapeHtml(row.action)}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="detail-split">
        <div>
          <div class="release-label">Evidence trail</div>
          ${drilldownTrail(RELEASE_DRILLDOWN.trail)}
        </div>
        <div>
          <div class="release-label">Executive actions</div>
          ${drilldownActionList(RELEASE_DRILLDOWN.actions)}
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function finopsDrilldownPanel() {
  const meta = panelWidgetMeta("operatorDrilldown");
  const value = (text) => (state.internalMode && state.strictLive ? "Gated" : text);
  return `
    <section class="panel detail-panel finops-detail-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(FINOPS_DRILLDOWN.title)}</h2>
          <p class="panel-kicker">${escapeHtml(FINOPS_DRILLDOWN.summary)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <a class="action-button" href="${escapeHtml(APP_LINKS.codensics)}" target="_blank" rel="noreferrer">Usage detail</a>
          <a class="action-button" href="${escapeHtml(APP_LINKS.insights)}" target="_blank" rel="noreferrer">Identity map</a>
        </div>
      </div>
      ${drilldownKpis(FINOPS_DRILLDOWN.kpis)}
      <div class="detail-table finops-detail-table" role="table" aria-label="Finance drilldown">
        <div class="detail-row detail-head" role="row">
          <span>Cost center</span>
          <span>Owner</span>
          <span>Spend</span>
          <span>Accepted work</span>
          <span>Coverage</span>
          <span>Decision</span>
        </div>
        ${FINOPS_DRILLDOWN.rows
          .map(
            (row) => `
              <div class="detail-row" role="row">
                <span>
                  <strong>${escapeHtml(row.center)}</strong>
                  <small>${escapeHtml(row.leverage)}</small>
                </span>
                <span>${escapeHtml(row.owner)}</span>
                <span>${escapeHtml(value(row.spend))}</span>
                <span>${escapeHtml(value(row.accepted))}</span>
                <span>
                  <div class="mini-track"><div class="mini-fill" style="--value: ${parseInt(row.coverage, 10) || 0}%"></div></div>
                  <small>${escapeHtml(value(row.coverage))}</small>
                </span>
                <span>
                  ${drilldownStatus(row.proof)}
                  <small>${escapeHtml(row.action)}</small>
                </span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="detail-split">
        <div>
          <div class="release-label">Finance trail</div>
          ${drilldownTrail(FINOPS_DRILLDOWN.trail)}
        </div>
        <div>
          <div class="release-label">Budget decisions</div>
          ${drilldownActionList(FINOPS_DRILLDOWN.actions)}
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function operatorDrilldownPanel() {
  const view = activeDetailView();
  if (view === "cto-release") return releaseDrilldownPanel();
  if (view === "cfo-spend") return finopsDrilldownPanel();
  return "";
}

function securityReplayPanel() {
  if (persona().id !== "ciso" || state.mode === "regulated") return "";

  const meta = panelWidgetMeta("forensicReplay");
  return `
    <section class="panel regulated-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(SECURITY_REPLAY.title)}</h2>
          <p class="panel-kicker">${escapeHtml(SECURITY_REPLAY.summary)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <button class="action-button primary" data-detail="security-replay">Replay detail</button>
        </div>
      </div>
      <div class="regulated-hero">
        <div>
          <div class="release-label">${escapeHtml(SECURITY_REPLAY.scope)}</div>
          <h3>${escapeHtml(SECURITY_REPLAY.incident)}</h3>
          <p>Investigate one sensitive AI-assisted auth change from actor and tool action through acceptance, commit, and proof readiness.</p>
        </div>
        <div class="hero-actions">
          <a class="action-button" href="${escapeHtml(APP_LINKS.marauder)}" target="_blank" rel="noreferrer">Proof view</a>
          <a class="action-button" href="${escapeHtml(APP_LINKS.insights)}" target="_blank" rel="noreferrer">Identity map</a>
        </div>
      </div>
      ${drilldownKpis(SECURITY_REPLAY.kpis)}
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function securityReplayDetailPanel() {
  if (activeDetailView() !== "security-replay" || persona().id !== "ciso" || state.mode === "regulated") return "";

  const meta = panelWidgetMeta("forensicReplay");
  return `
    <section class="panel detail-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Investigation Trail</h2>
          <p class="panel-kicker">What happened, who accepted it, what changed, and what proof is still pending.</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <a class="action-button" href="${escapeHtml(APP_LINKS.marauder)}" target="_blank" rel="noreferrer">Marauder</a>
          <a class="action-button" href="${escapeHtml(APP_LINKS.codensics)}" target="_blank" rel="noreferrer">Code provenance</a>
        </div>
      </div>
      <div class="detail-table replay-detail-table" role="table" aria-label="Security investigation trail">
        <div class="detail-row detail-head" role="row">
          <span>Stage</span>
          <span>Subject</span>
          <span>Evidence</span>
          <span>Finding</span>
          <span>Status</span>
        </div>
        ${SECURITY_REPLAY.rows
          .map(
            (row) => `
              <div class="detail-row" role="row">
                <span><strong>${escapeHtml(row.stage)}</strong></span>
                <span>${escapeHtml(row.subject)}</span>
                <span>${escapeHtml(row.evidence)}</span>
                <span>${escapeHtml(row.detail)}</span>
                <span>${drilldownStatus(row.status)}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="detail-split">
        <div>
          <div class="release-label">Forensic path</div>
          ${drilldownTrail(SECURITY_REPLAY.rows.map((row) => [row.stage, row.detail]))}
        </div>
        <div>
          <div class="release-label">Closeout actions</div>
          ${drilldownActionList(SECURITY_REPLAY.actions)}
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function regulatedWorkflowPanel() {
  if (state.mode !== "regulated") return "";

  const meta = panelWidgetMeta("regulatedWorkflow");
  const workflow = verticalWorkflow();
  const value = (text) => (state.internalMode && state.strictLive ? "Gated" : text);
  return `
    <section class="panel regulated-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(REGULATED_WORKFLOW.title)}</h2>
          <p class="panel-kicker">${escapeHtml(workflow.summary)}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="regulated-hero">
        <div>
          <div class="release-label">${escapeHtml(activeVertical().label)}</div>
          <h3>${escapeHtml(workflow.process)}</h3>
          <p>${escapeHtml(pageSubtitleText(persona()))}</p>
        </div>
        <div class="hero-actions">
          <button class="action-button primary" data-detail="regulated-replay">Replay detail</button>
          <button class="action-button" data-action="export-evidence">Export package</button>
        </div>
      </div>
      <div class="regulated-kpis">
        ${workflow.kpis
          .map(
            ([label, amount, detail]) => `
              <div class="regulated-kpi">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(value(amount))}</strong>
                <p>${escapeHtml(detail)}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="replay-timeline">
        ${workflow.timeline
          .map(
            ([label, detail, status], index) => `
              <article class="timeline-step">
                <div class="timeline-index">${index + 1}</div>
                <div>
                  <h3>${escapeHtml(label)}</h3>
                  <p>${escapeHtml(detail)}</p>
                </div>
                ${financeSignalState(status === "attention" ? "attention" : status === "pending" ? "pending" : "tracked")}
              </article>
            `
          )
          .join("")}
      </div>
      <div class="regulated-lower">
        <div>
          <div class="release-label">Control gates</div>
          <ul class="budget-action-list">
            ${workflow.controls
              .map(
                ([title, detail]) => `
                  <li>
                    <strong>${escapeHtml(title)}</strong>
                    <p>${escapeHtml(detail)}</p>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
        <div>
          <div class="release-label">Evidence packages</div>
          <ul class="budget-action-list">
            ${workflow.packages
              .map(
                ([title, detail]) => `
                  <li>
                    <strong>${escapeHtml(title)}</strong>
                    <p>${escapeHtml(detail)}</p>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function regulatedReplayDetailPanel() {
  if (state.mode !== "regulated") return "";

  const meta = panelWidgetMeta("forensicReplay");
  const workflow = verticalWorkflow();
  const actors = ["Source owner", "Agent runtime", "Control owner", "Human reviewer", "Proof service", "Evidence consumer"];
  const rows = workflow.timeline.map(([label, detail, status], index) => ({
    stage: label,
    actor: actors[index] || "Workflow owner",
    evidence: index === 4 ? "Receipt proof" : index === 5 ? "Export package" : "Evidence spine",
    detail,
    status
  }));
  return `
    <section class="panel detail-panel replay-detail-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(activeVertical().label)} Replay Detail</h2>
          <p class="panel-kicker">The vertical workflow view keeps the same horizontal evidence spine while changing the facts, owners, and approval path.</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <a class="action-button" href="${escapeHtml(APP_LINKS.icarus)}" target="_blank" rel="noreferrer">Agent runs</a>
          <a class="action-button" href="${escapeHtml(APP_LINKS.marauder)}" target="_blank" rel="noreferrer">Proof view</a>
        </div>
      </div>
      ${drilldownKpis(workflow.kpis)}
      <div class="detail-table replay-detail-table" role="table" aria-label="Regulated workflow replay detail">
        <div class="detail-row detail-head" role="row">
          <span>Stage</span>
          <span>Owner</span>
          <span>Evidence</span>
          <span>Replay note</span>
          <span>Status</span>
        </div>
        ${rows
          .map(
            (row) => `
              <div class="detail-row" role="row">
                <span><strong>${escapeHtml(row.stage)}</strong></span>
                <span>${escapeHtml(row.actor)}</span>
                <span>${escapeHtml(row.evidence)}</span>
                <span>${escapeHtml(row.detail)}</span>
                <span>${drilldownStatus(row.status)}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="detail-split">
        <div>
          <div class="release-label">Control path</div>
          ${drilldownTrail(workflow.controls)}
        </div>
        <div>
          <div class="release-label">Replay actions</div>
          ${drilldownActionList(REGULATED_REPLAY_ACTIONS)}
        </div>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function scenarioPanel() {
  const item = scenario();
  const meta = panelWidgetMeta("seededScenario");
  const title = state.internalMode ? "Pilot Scenario" : "Evidence Summary";
  const kicker = state.internalMode
    ? "A coherent staged story over the live local POC base."
    : "Focused assurance signals for this operating view.";
  return `
    <section class="panel scenario-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(title)}</h2>
          <p class="panel-kicker">${escapeHtml(kicker)}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="scenario-head">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.summary)}</p>
      </div>
      <div class="scenario-kpis">
        ${item.kpis
          .map(
            ([label, value]) => `
              <div class="scenario-kpi">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(value)}</strong>
              </div>
            `
          )
          .join("")}
      </div>
      ${
        state.internalMode
          ? `<ul class="scenario-trail">
              ${item.trail
                .map(
                  ([label, detail]) => `
                    <li>
                      <span>${escapeHtml(label)}</span>
                      <p>${escapeHtml(detail)}</p>
                    </li>
                  `
                )
                .join("")}
            </ul>`
          : ""
      }
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function evidenceSpinePanel() {
  const meta = panelWidgetMeta("evidenceSpine");
  const steps = EVIDENCE_SPINE.map((step) => {
    const status = step.label === "Receipt / transaction" ? transactionWidgetStatus() : widgetStatus(step.status);
    const source = sourceDefinition(step.source);
    return {
      ...step,
      status,
      source
    };
  });

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Shared Evidence Spine" : "Evidence Flow")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? "One truth model, many persona lenses. Seeded joins are visible until they become live." : "One evidence model powering every role-specific view.")}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="spine">
        ${steps
          .map(
            (step) => `
              <article class="spine-node">
                <div class="spine-top">
                  <h3>${escapeHtml(step.label)}</h3>
                  ${sourceTag(step.status)}
                </div>
                <p>${escapeHtml(state.internalMode ? step.detail : step.customerDetail)}</p>
                ${state.internalMode ? `<span>${escapeHtml(step.source.label)}</span>` : ""}
              </article>
            `
          )
          .join("")}
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function insightPanel() {
  const meta = panelWidgetMeta("personaView");
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Persona View</h2>
          <p class="panel-kicker">${escapeHtml(persona().role)}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="insight-grid">
        ${persona()
          .insights.map(
            ([title, detail]) => `
              <article class="insight-card">
                <h3>${escapeHtml(title)}</h3>
                <p>${escapeHtml(detail)}</p>
              </article>
            `
          )
          .join("")}
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function chartPanel() {
  const meta = panelWidgetMeta("signalMix");
  const base = metricSeed[state.range] || metricSeed["30d"];
  const labels = persona().chart;
  const personaOffset = PERSONAS.findIndex((item) => item.id === persona().id) + 2;
  const values = labels.map((_, index) => {
    const value = (base.coverage + personaOffset * 6 + index * 11) % 74;
    return Math.max(22, value + 22);
  });

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Signal Mix" : "Operating Signals")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? "Relative focus areas for this persona dashboard." : "Activity and assurance signals for the selected operating window.")}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <div class="chart" aria-label="Persona signal mix chart">
        ${labels
          .map(
            (label, index) => `
              <div class="chart-column">
                <div class="chart-bar" style="height: ${values[index]}%; --accent: ${persona().accent}"></div>
                <div class="chart-label">${escapeHtml(label)}</div>
              </div>
            `
          )
          .join("")}
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function sourcePanel() {
  const panelKeys = [
    ...(persona().id === "cto" ? ["releaseEvidence"] : []),
    ...(state.mode === "regulated" ? ["regulatedWorkflow", "evidencePackage"] : []),
    "instrumentationReadiness",
    "platformHealth",
    "personaView",
    "signalMix",
    "demoLadder",
    "decisionQueue",
    "appletInventory",
    "localApps",
    "advisoryNotes",
    "transactionProof",
    "seededScenario",
    "evidenceSpine"
  ];
  const rows = [
    ...persona().metrics.map(([label, kind]) => ({
      label,
      meta: metricWidgetMeta(kind)
    })),
    ...(persona().id === "cfo"
      ? [
          {
            label: "AI Investment Control",
            meta: panelWidgetMeta("finopsControl")
          }
        ]
      : []),
    ...panelKeys.map((key) => {
      const meta = panelWidgetMeta(key);
      return { label: meta.label, meta };
    })
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Widget Source Matrix</h2>
          <p class="panel-kicker">Every visible widget carries a status, source, and proof path.</p>
        </div>
      </div>
      <ul class="source-list">
        ${rows
          .map(
            ({ label, meta }) => `
              <li class="source-row">
                <div>
                  <div class="source-name">${escapeHtml(label)}</div>
                  <div class="source-detail">${escapeHtml(widgetSourceLine(meta))}</div>
                  <div class="source-detail">${escapeHtml(meta.evidence || statusDescription(meta.status))}</div>
                </div>
                <div class="source-actions">
                  ${sourceTag(meta.status)}
                  ${sourceLink(meta)}
                </div>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function capabilityStatusTag(status) {
  const statusMap = {
    live: "live",
    available: "live",
    "wallet-configured": "gated",
    "wallet-required": "gated",
    partial: "gated",
    "real-empty": "real-empty",
    "demo-fallback": "seeded",
    "not-found": "roadmap"
  };
  const labelMap = {
    live: "LIVE",
    available: "AVAILABLE",
    "wallet-configured": "WALLET",
    "wallet-required": "WALLET",
    partial: "PARTIAL",
    "real-empty": "REAL_EMPTY",
    "demo-fallback": "DEMO",
    "not-found": "MISSING"
  };
  const className = statusMap[status] || "seeded";
  return `<span class="tag ${className}">${escapeHtml(labelMap[status] || status || "PENDING")}</span>`;
}

function instrumentationPanel() {
  if (!state.internalMode) return "";
  const meta = panelWidgetMeta("instrumentationReadiness");
  const caps = state.capabilities || FALLBACK_CAPABILITIES;
  const summary = state.evidenceSummary || { totalEvents: 0, totalTokens: 0, totalCostUsd: 0 };
  const wanted = [
    "auditor-receipts",
    "codensics-tokenomics",
    "identity-context",
    "workflow-execution-context",
    "wallet-token-balance",
    "transaction-proof"
  ];
  const rows = wanted
    .map((key) => (caps.capabilities || []).find((capability) => capability.key === key))
    .filter(Boolean);
  const walletLabel = caps.wallet?.configured ? "Configured" : "Not configured";

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Real Instrumentation</h2>
          <p class="panel-kicker">Readiness for replacing staged widgets with wallet-backed evidence.</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <button class="action-button" data-action="simulate-evidence">Seed Local Events</button>
        </div>
      </div>
      <div class="topology readiness-kpis">
        <div class="topology-item">
          <div class="topology-value">${number(summary.totalEvents || 0)}</div>
          <div class="topology-label">Local events</div>
        </div>
        <div class="topology-item">
          <div class="topology-value">${number(summary.totalTokens || 0)}</div>
          <div class="topology-label">Tracked tokens</div>
        </div>
        <div class="topology-item">
          <div class="topology-value">${escapeHtml(walletLabel)}</div>
          <div class="topology-label">Wallet auth</div>
        </div>
      </div>
      <ul class="source-list">
        ${
          rows.length
            ? rows
                .map(
                  (capability) => `
                    <li class="source-row">
                      <div>
                        <div class="source-name">${escapeHtml(capability.label)}</div>
                        <div class="source-detail">${escapeHtml(`${capability.source} · ${(capability.methods || []).slice(0, 4).join(", ")}`)}</div>
                        <div class="source-detail">${escapeHtml(capability.note || "")}</div>
                      </div>
                      <div class="source-actions">
                        ${capabilityStatusTag(capability.status)}
                      </div>
                    </li>
                  `
                )
                .join("")
            : `<li class="source-row"><div class="source-detail">Capability API has not returned data yet.</div></li>`
        }
      </ul>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function salesMotionPanel() {
  const p = persona();
  const meta = panelWidgetMeta("demoLadder");
  const rows = [
    ["Wedge", p.wedge],
    ["Primary buyer", p.buyer],
    ["Route", p.route],
    ["Pilot", p.pilot]
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Demo Ladder</h2>
          <p class="panel-kicker">Sales motion from the decks, constrained by product truth.</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <ul class="source-list">
        ${rows
          .map(
            ([name, detail]) => `
              <li class="source-row motion-row">
                <div>
                  <div class="source-name">${escapeHtml(name)}</div>
                  <div class="source-detail">${escapeHtml(detail)}</div>
                </div>
              </li>
            `
          )
          .join("")}
      </ul>
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
    </section>
  `;
}

function decisionPanel() {
  const meta = panelWidgetMeta("decisionQueue");
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Decision Queue" : "Recommended Actions")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? "The questions this dashboard should answer first." : "Priority decisions and follow-through for this role.")}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <ul class="decision-list">
        ${persona()
          .decisions.map(
            ([title, detail]) => `
              <li class="decision-row">
                <div class="decision-title">${escapeHtml(title)}</div>
                <div class="decision-detail">${escapeHtml(detail)}</div>
              </li>
            `
          )
          .join("")}
      </ul>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function contractsPanel() {
  const visibleContracts = contracts().slice(0, 5);
  const meta = panelWidgetMeta("appletInventory");
  const kicker = state.internalMode
    ? "Sanitized contract list from the local platform where available."
    : "Verified applets and smart contracts available to this workspace.";
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Applet Inventory</h2>
          <p class="panel-kicker">${escapeHtml(kicker)}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      ${
        visibleContracts.length
          ? `<ul class="contract-list">
              ${visibleContracts
                .map(
                  (contract) => `
                    <li class="contract-row">
                      <div>
                        <div class="contract-title">${escapeHtml(contract.name)}</div>
                        <div class="contract-detail">${escapeHtml((contract.methods || []).slice(0, 4).join(", ") || "Methods available through contract interface")}</div>
                      </div>
                      <div class="contract-methods">${number(contract.methodCount || (contract.methods || []).length)} methods</div>
                    </li>
                  `
                )
                .join("")}
            </ul>`
          : `<div class="empty-state">No contracts returned yet.</div>`
      }
      ${internalSourceLine(meta)}
    </section>
  `;
}

function linksPanel() {
  const meta = panelWidgetMeta("localApps");
  const discovered = applets();
  const liveAppsAvailable = state.snapshot?.source === "live";
  const rows = [
    ["marauder", "Marauder", "Platform dashboard and transaction explorer"],
    ["codensics", "Codensics", "Code provenance and team usage"],
    ["pensieve", "Insights", "Org and wallet context"],
    ["icarus", "Icarus", "MCP and smart-contract chat surface"]
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Local Apps" : "Connected Apps")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? "Open the source product view when raw evidence is needed." : "Connected Weilliptic apps for deeper analysis and workflow action.")}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <ul class="link-list">
        ${rows
          .map(
            ([key, title, detail]) => {
              const applet = discovered[key] || {};
              const url = liveAppsAvailable
                ? applet.url || APP_LINKS[key === "pensieve" ? "insights" : key] || ""
                : "";
              const appletStatus =
                state.snapshot?.source === "live" ? (applet.ok ? "live" : "gated") : "real-empty";
              const appletDetail = state.internalMode
                ? applet.ok
                  ? `${detail}. Address: ${applet.address || "discovered"}`
                  : `${detail}. ${applet.error || "Discovery pending."}`
                : detail;
              return `
                <li class="link-row">
                  <div>
                    <div class="link-title">${escapeHtml(title)}</div>
                    <div class="link-detail">${escapeHtml(appletDetail)}</div>
                  </div>
                  <div class="link-actions">
                    ${sourceTag(appletStatus)}
                    ${
                      url
                        ? `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">Open</a>`
                        : `<span class="link-static">${escapeHtml(state.internalMode ? "Offline" : "Ready")}</span>`
                    }
                  </div>
                </li>
              `;
            }
          )
          .join("")}
      </ul>
      ${internalSourceLine(meta)}
    </section>
  `;
}

function transactionPanel() {
  const rows = transactions();
  const meta = panelWidgetMeta("transactionProof");
  if (!state.internalMode && !rows.length) return "";
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Transaction Proof" : "Proof Explorer")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? "Raw receipt/transaction rows from the local chain API when present." : "Searchable proof events for the selected workspace.")}</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      ${
        rows.length
          ? `<ul class="contract-list">
              ${rows
                .map(
                  (tx) => `
                    <li class="contract-row">
                      <div>
                        <div class="contract-title">${escapeHtml(tx.id)}</div>
                        <div class="contract-detail">${escapeHtml([tx.applet, tx.actor, tx.status].filter(Boolean).join(" · "))}</div>
                      </div>
                      <div class="contract-methods">${escapeHtml(tx.timestamp ? shortTime(tx.timestamp) : "recorded")}</div>
                    </li>
                  `
                )
                .join("")}
            </ul>`
          : `<div class="empty-state">${escapeHtml(state.internalMode ? "ListTransactions is reachable, but this local POC currently has zero transaction rows." : "No proof events in the selected time range.")}</div>`
      }
      ${internalSourceLine(meta)}
    </section>
  `;
}

function notesPanel() {
  const noteValue = state.notes[state.personaId] || "";
  const meta = panelWidgetMeta("advisoryNotes");
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">${escapeHtml(state.internalMode ? "Advisory Notes" : "Review Notes")}</h2>
          <p class="panel-kicker">${escapeHtml(state.internalMode ? `External recommendations and review feedback for ${persona().name}.` : `Private review notes for ${persona().name}.`)}</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <button class="action-button" data-action="export">Export</button>
        </div>
      </div>
      <div class="notes-box">
        <textarea data-notes="${escapeHtml(state.personaId)}" placeholder="Paste customer, advisory, or stakeholder notes here.">${escapeHtml(noteValue)}</textarea>
      </div>
      ${internalSourceLine(meta, false)}
    </section>
  `;
}

function errorsPanel() {
  if (!state.internalMode) return "";
  const errors = state.snapshot?.errors || [];
  if (!errors.length && !state.error) return "";
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Connection Notes</h2>
          <p class="panel-kicker">The dashboard remains reviewable when some local endpoints are unavailable.</p>
        </div>
      </div>
      <ul class="decision-list">
        ${[
          ...(state.error ? [{ label: "Dashboard API", error: state.error }] : []),
          ...errors
        ]
          .map(
            (item) => `
              <li class="decision-row">
                <div class="decision-title">${escapeHtml(item.label)}</div>
                <div class="decision-detail">${escapeHtml(item.error)}</div>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function mainColumnPanels() {
  const platform = topologyPanel();
  const sharedPanels = `
    ${scenarioPanel()}
    ${evidenceSpinePanel()}
    ${insightPanel()}
    ${chartPanel()}
  `;

  if (state.mode === "regulated") {
    return `
      ${regulatedWorkflowPanel()}
      ${regulatedReplayDetailPanel()}
      ${sharedPanels}
      ${platform}
    `;
  }

  if (persona().id === "cfo") {
    return `
      ${finopsControlPanel()}
      ${operatorDrilldownPanel()}
      ${sharedPanels}
      ${platform}
    `;
  }

  if (persona().id === "cto") {
    return `
      ${releaseEvidencePanel()}
      ${operatorDrilldownPanel()}
      ${sharedPanels}
      ${platform}
    `;
  }

  if (persona().id === "ciso") {
    return `
      ${securityReplayPanel()}
      ${securityReplayDetailPanel()}
      ${sharedPanels}
      ${platform}
    `;
  }

  return `
    ${platform}
    ${releaseEvidencePanel()}
    ${finopsControlPanel()}
    ${sharedPanels}
  `;
}

function renderSidebar() {
  const pList = activePersonas();
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">W</div>
        <div>
          <p class="brand-title">Weilliptic</p>
          <p class="brand-subtitle">${escapeHtml(activeMode().subtitle)}</p>
        </div>
      </div>
      <nav class="persona-list" aria-label="Personas">
        ${pList.map(
          (item) => `
            <button class="persona-button ${item.id === state.personaId ? "is-active" : ""}" data-persona="${item.id}" style="--accent: ${item.accent}">
              <span class="persona-accent"></span>
              <span>
                <span class="persona-name">${escapeHtml(item.name)}</span>
                <span class="persona-role">${escapeHtml(item.role)}</span>
              </span>
            </button>
          `
        ).join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="status-pill" data-state="${statusState()}">
          <span class="status-dot"></span>
          <span>${escapeHtml(dataStateLabel())}</span>
        </div>
        <div class="status-pill">
          <span>Updated ${escapeHtml(shortTime(state.snapshot?.generatedAt || new Date().toISOString()))}</span>
        </div>
      </div>
    </aside>
  `;
}

function renderLauncher() {
  app().innerHTML = `
    <main class="launcher-page">
      <section class="launcher-hero">
        <div>
          <p class="eyebrow">Weilliptic demo routes</p>
          <h1 class="page-title">Verifiable system of record for all AI activities</h1>
          <p class="page-subtitle">Choose the best starting point for the room, then drill down into the same evidence spine across engineering, finance, security, and regulated workflows.</p>
        </div>
        <div class="launcher-actions">
          <a class="action-button primary" href="?persona=cto">Start with CTO</a>
          <a class="action-button" href="?persona=cfo">CFO route</a>
          <a class="action-button" href="?mode=regulated&vertical=insurance">Insurance route</a>
        </div>
      </section>
      <section class="launcher-grid" aria-label="Demo routes">
        ${DEMO_LAUNCHER_CARDS.map(
          (card) => `
            <a class="launcher-card" href="${escapeHtml(card.href)}">
              <span>${escapeHtml(card.eyebrow)}</span>
              <h2>${escapeHtml(card.title)}</h2>
              <p>${escapeHtml(card.summary)}</p>
              <ul>
                ${card.bullets.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </a>
          `
        ).join("")}
      </section>
    </main>
  `;
}

function render() {
  if (state.launcher) {
    renderLauncher();
    return;
  }

  const p = persona();
  app().innerHTML = `
    <div class="app-layout ${state.internalMode ? "internal-mode" : "customer-mode"}" style="--accent: ${p.accent}">
      ${renderSidebar()}
      <main class="main">
        <div class="topbar">
          <div class="title-block">
            <p class="eyebrow">${escapeHtml(state.mode === "regulated" ? activeMode().eyebrow : `${p.name} dashboard`)}</p>
            <h1 class="page-title">${escapeHtml(p.title)}</h1>
            <p class="page-subtitle">${escapeHtml(pageSubtitleText(p))}</p>
            <div class="title-badges">
              ${
                state.internalMode
                  ? `${sourceTag(maturitySource())}
                    <span class="tag">${escapeHtml(p.maturity)}</span>
                    <span class="tag">${escapeHtml(p.wedge)}</span>
                    <span class="tag">${escapeHtml(p.buyer)}</span>`
                  : `<span class="tag customer-tag">${escapeHtml(p.role)}</span>
                    <span class="tag customer-tag">${escapeHtml(customerWorkspaceLabel())}</span>`
              }
            </div>
          </div>
          <div class="actions">
            <div class="segments profile-segments" aria-label="Demo mode">
              ${Object.values(DEMO_MODES)
                .map(
                  (mode) => `
                    <button class="segment-button ${state.mode === mode.id ? "is-active" : ""}" data-mode="${mode.id}">${escapeHtml(mode.label)}</button>
                  `
                )
                .join("")}
            </div>
            ${
              state.mode === "regulated"
                ? `<div class="segments vertical-segments" aria-label="Regulated vertical">
                    ${Object.values(VERTICAL_PROFILES)
                      .map(
                        (vertical) => `
                          <button class="segment-button ${state.vertical === vertical.id ? "is-active" : ""}" data-vertical="${vertical.id}">${escapeHtml(vertical.shortLabel)}</button>
                        `
                      )
                      .join("")}
                  </div>`
                : ""
            }
            <div class="segments" aria-label="Time range">
              ${["7d", "30d", "90d"]
                .map(
                  (range) => `
                    <button class="segment-button ${state.range === range ? "is-active" : ""}" data-range="${range}">${range}</button>
                  `
                )
                .join("")}
            </div>
            ${state.internalMode ? `<button class="action-button" data-action="toggle-live">${state.strictLive ? "Strict live" : "Live + staged"}</button>` : ""}
            <a class="action-button" href="?launcher=1">Launcher</a>
            <button class="icon-button" data-action="refresh" title="Refresh data" aria-label="Refresh data">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12a8 8 0 1 1-2.34-5.66" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M20 4v6h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="metric-grid">${metricCards()}</div>
      <div class="dashboard-grid">
          <div>
            ${mainColumnPanels()}
          </div>
          <div>
            ${state.internalMode ? `${instrumentationPanel()}${salesMotionPanel()}${sourcePanel()}` : ""}
            ${decisionPanel()}
            ${contractsPanel()}
            ${transactionPanel()}
            ${linksPanel()}
            ${notesPanel()}
            ${errorsPanel()}
          </div>
        </div>
      </main>
    </div>
  `;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-persona]").forEach((button) => {
    button.addEventListener("click", () => {
      state.personaId = button.dataset.persona;
      state.detailView = "";
      syncUrl();
      render();
    });
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      if (state.mode === "generic") state.vertical = "none";
      if (!activePersonas().some((item) => item.id === state.personaId)) {
        state.personaId = activePersonas()[0]?.id || "engineer";
      }
      state.detailView = "";
      syncUrl();
      render();
    });
  });

  document.querySelectorAll("[data-vertical]").forEach((button) => {
    button.addEventListener("click", () => {
      state.vertical = button.dataset.vertical;
      state.detailView = "";
      syncUrl();
      render();
    });
  });

  document.querySelectorAll("[data-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      state.detailView = button.dataset.detail;
      syncUrl();
      render();
      document.querySelector(".detail-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.range = button.dataset.range;
      render();
    });
  });

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "refresh") refresh();
      if (action === "toggle-live") {
        state.strictLive = !state.strictLive;
        render();
      }
      if (action === "export") exportNotes();
      if (action === "export-board") exportBoardSummary();
      if (action === "export-evidence") exportEvidencePackage();
      if (action === "simulate-evidence") simulateEvidence();
    });
  });

  const notes = document.querySelector("[data-notes]");
  if (notes) {
    notes.addEventListener("input", () => {
      state.notes[state.personaId] = notes.value;
      localStorage.setItem("weilliptic-persona-notes", JSON.stringify(state.notes));
    });
  }
}

function exportNotes() {
  const payload = {
    exportedAt: new Date().toISOString(),
    currentPersona: state.personaId,
    notes: state.notes
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "weilliptic-persona-dashboard-notes.json";
  link.click();
  URL.revokeObjectURL(url);
}

function browserEvidenceEvents() {
  try {
    const parsed = JSON.parse(localStorage.getItem(BROWSER_EVIDENCE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBrowserEvidenceEvents(events) {
  localStorage.setItem(BROWSER_EVIDENCE_KEY, JSON.stringify(events.slice(-500)));
}

function browserEvidenceId(prefix) {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function simulatedBrowserEvidenceEvents() {
  const runId = `offline-agent-${Date.now()}`;
  const base = {
    runId,
    vertical: state.vertical === "none" ? "generic" : state.vertical,
    actor: { name: "Demo Reviewer", email: "reviewer@example.com", team: "Assurance" },
    agent: { name: "Offline Evidence Agent" },
    model: { name: "demo-model", provider: "offline-demo" },
    createdAt: new Date().toISOString()
  };

  return [
    {
      ...base,
      eventId: browserEvidenceId("prompt"),
      eventType: "prompt",
      tokens: { input: 1420, output: 360, total: 1780, costUsd: 0.052 },
      action: { summary: "Reviewer starts a regulated evidence workflow." }
    },
    {
      ...base,
      eventId: browserEvidenceId("agent"),
      eventType: "agent_action",
      tokens: { input: 1180, output: 840, total: 2020, costUsd: 0.083 },
      action: { summary: "Agent prepares source-linked draft and flags one exception." },
      outcome: { status: "needs_review" }
    },
    {
      ...base,
      eventId: browserEvidenceId("acceptance"),
      eventType: "human_acceptance",
      tokens: { input: 160, output: 80, total: 240, costUsd: 0.007 },
      action: { summary: "Human reviewer accepts supported work and leaves one follow-up." },
      outcome: { status: "approved_with_exception" }
    }
  ];
}

function browserEvidenceSummary() {
  const events = browserEvidenceEvents();
  const summary = {
    generatedAt: new Date().toISOString(),
    totalEvents: events.length,
    totalTokens: 0,
    totalCostUsd: 0,
    byType: {},
    byActor: {},
    byAgent: {},
    byModel: {},
    recent: events.slice(-8).reverse()
  };

  events.forEach((event) => {
    summary.totalTokens += Number(event.tokens?.total || 0);
    summary.totalCostUsd += Number(event.tokens?.costUsd || 0);
    const actor = event.actor?.email || event.actor?.name || "offline actor";
    const agent = event.agent?.name || "offline agent";
    const model = event.model?.name || "offline model";
    summary.byType[event.eventType] = (summary.byType[event.eventType] || 0) + 1;
    summary.byActor[actor] = (summary.byActor[actor] || 0) + 1;
    summary.byAgent[agent] = (summary.byAgent[agent] || 0) + 1;
    summary.byModel[model] = (summary.byModel[model] || 0) + 1;
  });

  summary.totalCostUsd = Number(summary.totalCostUsd.toFixed(4));
  return summary;
}

async function simulateEvidence() {
  state.loading = true;
  render();
  try {
    const response = await fetch("/api/evidence/simulate", { method: "POST", cache: "no-store" });
    if (!response.ok) throw new Error(`Evidence simulator returned ${response.status}`);
    await refresh();
  } catch (error) {
    const events = [...browserEvidenceEvents(), ...simulatedBrowserEvidenceEvents()];
    saveBrowserEvidenceEvents(events);
    state.error = `Using browser-local evidence events because the dashboard API is unavailable: ${error.message}`;
    state.evidenceSummary = browserEvidenceSummary();
    state.loading = false;
    render();
  }
}

async function refresh() {
  state.loading = true;
  state.error = "";
  render();
  try {
    const requests = [fetch("/api/weilliptic/snapshot", { cache: "no-store" })];
    if (state.internalMode) {
      requests.push(fetch("/api/weilliptic/capabilities", { cache: "no-store" }));
      requests.push(fetch("/api/evidence/summary", { cache: "no-store" }));
    }
    const responses = await Promise.all(requests);
    if (!responses[0].ok) throw new Error(`Dashboard API returned ${responses[0].status}`);
    state.snapshot = await responses[0].json();
    if (state.internalMode && responses[1]?.ok) state.capabilities = await responses[1].json();
    if (state.internalMode && responses[2]?.ok) state.evidenceSummary = await responses[2].json();
  } catch (error) {
    state.error = state.internalMode ? `Offline demo fallback: ${error.message}` : "";
    state.snapshot = FALLBACK_SNAPSHOT;
    state.capabilities = FALLBACK_CAPABILITIES;
    state.evidenceSummary = browserEvidenceSummary();
  } finally {
    state.loading = false;
    render();
  }
}

window.weillipticPersonaDashboard = {
  boardSummaryMarkdown
};

refresh();
