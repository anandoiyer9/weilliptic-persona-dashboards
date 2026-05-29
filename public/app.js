const PERSONAS = [
  {
    id: "engineer",
    name: "Engineer",
    role: "Individual contributor",
    title: "Engineer Workbench",
    outcome: "A focused view of verifiable work, code provenance, receipts, and the next actions that protect delivery flow.",
    accent: "#0f766e",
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
    accent: "#2457c5",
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
    accent: "#6b46c1",
    wedge: "Codensics to Control Plane",
    buyer: "VP Engineering / CTO",
    maturity: "Live POC + seeded",
    route: "Start with AI engineering accountability; expand to one record across tools and releases.",
    pilot: "Release evidence summary for one repo with proof drilldowns.",
    metrics: [
      ["Contracts", "contracts", "Smart contracts and applets available to the enterprise"],
      ["Nodes online", "nodes", "Senate and pod node footprint"],
      ["Coverage", "coverage", "Modeled provenance and receipt coverage"],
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
    accent: "#0e7490",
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
    accent: "#277c45",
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
      ["Roadmap control", "Turn missing integrations into a ranked adoption backlog."]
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
    accent: "#b42318",
    wedge: "Provenance / Receipts",
    buyer: "CISO + audit/risk",
    maturity: "Seeded replay",
    route: "Prove one high-risk decision can be reconstructed, then expand to continuous controls.",
    pilot: "One examiner replay anchored to receipts and transaction proof.",
    metrics: [
      ["Receipts", "receipts", "Audit-ready evidence captured by platform workflows"],
      ["Risk items", "exceptions", "Validation, identity, or provenance issues"],
      ["Protected apps", "applets", "Security-relevant applets and contracts under watch"],
      ["Policy coverage", "coverage", "Modeled enforcement and validation coverage"]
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
    accent: "#b7791f",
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

const FALLBACK_SNAPSHOT = {
  source: "demo",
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

const state = {
  personaId: "engineer",
  range: "30d",
  strictLive: false,
  snapshot: FALLBACK_SNAPSHOT,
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
        "A forensic walkthrough for one sensitive change, with clear separation between proof path and seeded context.",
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
        "A roadmap lens for identity, code, finance, and security system coverage without pretending it is live.",
      kpis: [
        ["Apps found", "4"],
        ["Identity", "Gated"],
        ["SIEM/GRC", "Roadmap"]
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
        "A roadmap lens for model/tool/agent accountability once Icarus and MCP execution history are queryable.",
      kpis: [
        ["Tools", "4"],
        ["Agent runs", "Roadmap"],
        ["Policy gates", "Roadmap"]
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
    detail: "Wallet-to-human and team context."
  },
  {
    label: "Tool / action",
    status: "seeded",
    source: "icarusWallet",
    detail: "Codex, Claude Code, Cursor, Copilot, or MCP workflow."
  },
  {
    label: "Accepted edit",
    status: "seeded",
    source: "codensicsWallet",
    detail: "Human acceptance event tied to repo and file."
  },
  {
    label: "Receipt / transaction",
    status: "real-empty",
    source: "sentinelTransactions",
    detail: "Proof anchor; live once transactions exist."
  },
  {
    label: "Commit / release",
    status: "seeded",
    source: "salesDeckSeed",
    detail: "Git and CI joins for release evidence."
  },
  {
    label: "Cost / allocation",
    status: "seeded",
    source: "auditorWallet",
    detail: "Usage, burn, and chargeback mapping."
  }
];

function app() {
  return document.querySelector("#app");
}

function persona() {
  return PERSONAS.find((item) => item.id === state.personaId) || PERSONAS[0];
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

  if (state.strictLive && !LIVE_METRIC_KINDS.includes(kind)) return "Gated";
  if (isRoadmapPersona() && !LIVE_METRIC_KINDS.includes(kind)) return "Roadmap";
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
  if (state.snapshot?.source === "live") return "Live API";
  return "Design data";
}

function statusState() {
  return state.snapshot?.source === "live" ? "live" : "demo";
}

function sourceTag(source) {
  const status = STATUS_META[source] ? source : "seeded";
  return `<span class="tag ${status}">${statusLabel(status)}</span>`;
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
  return STAGED_SCENARIO.personas[persona().id] || STAGED_SCENARIO.personas.engineer;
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
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Platform Health</h2>
          <p class="panel-kicker">Chain/platform primitives from the local POC. These are not adoption, productivity, or spend metrics.</p>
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
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
        ${sourceLink(meta)}
      </div>
    </section>
  `;
}

function scenarioPanel() {
  const item = scenario();
  const meta = panelWidgetMeta("seededScenario");
  return `
    <section class="panel scenario-panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Pilot Scenario</h2>
          <p class="panel-kicker">A coherent staged story over the live local POC base.</p>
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
      <ul class="scenario-trail">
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
      </ul>
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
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
          <h2 class="panel-title">Shared Evidence Spine</h2>
          <p class="panel-kicker">One truth model, many persona lenses. Seeded joins are visible until they become live.</p>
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
                <p>${escapeHtml(step.detail)}</p>
                <span>${escapeHtml(step.source.label)}</span>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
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
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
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
          <h2 class="panel-title">Signal Mix</h2>
          <p class="panel-kicker">Relative focus areas for this persona dashboard.</p>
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
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
    </section>
  `;
}

function sourcePanel() {
  const rows = [
    ...persona().metrics.map(([label, kind]) => ({
      label,
      meta: metricWidgetMeta(kind)
    })),
    ...[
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
    ].map((key) => {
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
          <h2 class="panel-title">Decision Queue</h2>
          <p class="panel-kicker">The questions this dashboard should answer first.</p>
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
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
    </section>
  `;
}

function contractsPanel() {
  const visibleContracts = contracts().slice(0, 5);
  const meta = panelWidgetMeta("appletInventory");
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Applet Inventory</h2>
          <p class="panel-kicker">Sanitized contract list from the local platform where available.</p>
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
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
        ${sourceLink(meta)}
      </div>
    </section>
  `;
}

function linksPanel() {
  const meta = panelWidgetMeta("localApps");
  const discovered = applets();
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
          <h2 class="panel-title">Local Apps</h2>
          <p class="panel-kicker">Open the source product view when raw evidence is needed.</p>
        </div>
        ${sourceTag(meta.status)}
      </div>
      <ul class="link-list">
        ${rows
          .map(
            ([key, title, detail]) => {
              const applet = discovered[key] || {};
              const url = applet.url || APP_LINKS[key === "pensieve" ? "insights" : key] || "";
              const appletStatus =
                state.snapshot?.source === "live" ? (applet.ok ? "live" : "gated") : "real-empty";
              const appletDetail = applet.ok
                ? `${detail}. Address: ${applet.address || "discovered"}`
                : `${detail}. ${applet.error || "Discovery pending."}`;
              return `
                <li class="link-row">
                  <div>
                    <div class="link-title">${escapeHtml(title)}</div>
                    <div class="link-detail">${escapeHtml(appletDetail)}</div>
                  </div>
                  <div class="link-actions">
                    ${sourceTag(appletStatus)}
                    <a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">Open</a>
                  </div>
                </li>
              `;
            }
          )
          .join("")}
      </ul>
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
        ${sourceLink(meta)}
      </div>
    </section>
  `;
}

function transactionPanel() {
  const rows = transactions();
  const meta = panelWidgetMeta("transactionProof");
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Transaction Proof</h2>
          <p class="panel-kicker">Raw receipt/transaction rows from the local chain API when present.</p>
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
          : `<div class="empty-state">ListTransactions is reachable, but this local POC currently has zero transaction rows.</div>`
      }
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
        ${sourceLink(meta)}
      </div>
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
          <h2 class="panel-title">Advisory Notes</h2>
          <p class="panel-kicker">External recommendations and review feedback for ${escapeHtml(persona().name)}.</p>
        </div>
        <div class="panel-actions">
          ${sourceTag(meta.status)}
          <button class="action-button" data-action="export">Export</button>
        </div>
      </div>
      <div class="notes-box">
        <textarea data-notes="${escapeHtml(state.personaId)}" placeholder="Paste customer, advisory, or stakeholder notes here.">${escapeHtml(noteValue)}</textarea>
      </div>
      <div class="panel-source">
        <span>${escapeHtml(widgetSourceLine(meta))}</span>
      </div>
    </section>
  `;
}

function errorsPanel() {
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

function renderSidebar() {
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">W</div>
        <div>
          <p class="brand-title">Weilliptic</p>
          <p class="brand-subtitle">Persona dashboards</p>
        </div>
      </div>
      <nav class="persona-list" aria-label="Personas">
        ${PERSONAS.map(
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

function render() {
  const p = persona();
  app().innerHTML = `
    <div class="app-layout" style="--accent: ${p.accent}">
      ${renderSidebar()}
      <main class="main">
        <div class="topbar">
          <div class="title-block">
            <p class="eyebrow">${escapeHtml(p.name)} dashboard</p>
            <h1 class="page-title">${escapeHtml(p.title)}</h1>
            <p class="page-subtitle">${escapeHtml(p.outcome)}</p>
            <div class="title-badges">
              ${sourceTag(maturitySource())}
              <span class="tag">${escapeHtml(p.maturity)}</span>
              <span class="tag">${escapeHtml(p.wedge)}</span>
              <span class="tag">${escapeHtml(p.buyer)}</span>
            </div>
          </div>
          <div class="actions">
            <div class="segments" aria-label="Time range">
              ${["7d", "30d", "90d"]
                .map(
                  (range) => `
                    <button class="segment-button ${state.range === range ? "is-active" : ""}" data-range="${range}">${range}</button>
                  `
                )
                .join("")}
            </div>
            <button class="action-button" data-action="toggle-live">${state.strictLive ? "Strict live" : "Live + staged"}</button>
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
            ${topologyPanel()}
            ${scenarioPanel()}
            ${evidenceSpinePanel()}
            ${insightPanel()}
            ${chartPanel()}
          </div>
          <div>
            ${salesMotionPanel()}
            ${sourcePanel()}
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
      render();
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

async function refresh() {
  state.loading = true;
  state.error = "";
  render();
  try {
    const response = await fetch("/api/weilliptic/snapshot", { cache: "no-store" });
    if (!response.ok) throw new Error(`Dashboard API returned ${response.status}`);
    state.snapshot = await response.json();
  } catch (error) {
    state.error = error.message;
    state.snapshot = FALLBACK_SNAPSHOT;
  } finally {
    state.loading = false;
    render();
  }
}

refresh();
