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

function metricValue(kind) {
  const base = metricSeed[state.range] || metricSeed["30d"];
  const total = totals();
  const multiplier = persona().id === "cfo" ? 1.22 : persona().id === "ciso" ? 0.88 : 1;

  if (state.strictLive && !LIVE_METRIC_KINDS.includes(kind)) return "Gated";
  if (maturitySource() === "roadmap" && !LIVE_METRIC_KINDS.includes(kind)) return "Roadmap";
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
  if (source === "live") return `<span class="tag live">LIVE</span>`;
  if (source === "gated") return `<span class="tag gated">GATED</span>`;
  if (source === "roadmap") return `<span class="tag roadmap">ROADMAP</span>`;
  return `<span class="tag seeded">SEEDED</span>`;
}

function maturitySource() {
  const value = persona().maturity.toLowerCase();
  if (value.includes("roadmap")) return "roadmap";
  if (value.includes("live")) return "live";
  return "seeded";
}

function metricSource(kind) {
  if (LIVE_METRIC_KINDS.includes(kind) && state.snapshot?.source === "live") return "live";
  if (state.strictLive) return "gated";
  if (maturitySource() === "roadmap") return "roadmap";
  return "seeded";
}

function metricCards() {
  return persona()
    .metrics.map(([label, kind, detail]) => {
      const value = metricValue(kind);
      const source = metricSource(kind);
      return `
        <section class="metric-card" style="--accent: ${persona().accent}">
          <div class="metric-topline">
            <p class="metric-label">${escapeHtml(label)}</p>
            ${sourceTag(source)}
          </div>
          <div class="metric-value">${escapeHtml(value)}</div>
          <div class="metric-foot">${escapeHtml(detail)}</div>
        </section>
      `;
    })
    .join("");
}

function topologyPanel() {
  const total = totals();
  const maxNodes = Math.max(total.nodes || 10, 1);
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Platform Health</h2>
          <p class="panel-kicker">Chain/platform primitives from the local POC. These are not adoption, productivity, or spend metrics.</p>
        </div>
        ${sourceTag(state.snapshot?.source === "live" ? "live" : "seeded")}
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
    </section>
  `;
}

function insightPanel() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Persona View</h2>
          <p class="panel-kicker">${escapeHtml(persona().role)}</p>
        </div>
        <span class="tag" style="--accent: ${persona().accent}">${escapeHtml(state.range)}</span>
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
    </section>
  `;
}

function chartPanel() {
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
        ${sourceTag(maturitySource() === "roadmap" ? "roadmap" : "seeded")}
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
    </section>
  `;
}

function sourcePanel() {
  const sources = [
    [
      "Cluster, pods, nodes, contracts",
      "ClusterManagement requests through Sentinel",
      state.snapshot?.source === "live" ? "live" : "model"
    ],
    ["Marauder", "Platform/block explorer views and local applet address", applets().marauder?.ok ? "live" : "model"],
    ["Codensics", "Code provenance, members, token history, team burn charts", "gated"],
    ["Insights / Pensieve", "Org hierarchy, wallet mapping, enterprise identity context", "gated"],
    ["Icarus", "MCP and smart-contract execution through the chat surface", "gated"],
    ["ERP, SIEM, external advisory inputs", "Customer-specific overlays for finance, risk, and governance", "model"]
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Data Map</h2>
          <p class="panel-kicker">Sources behind this persona dashboard.</p>
        </div>
      </div>
      <ul class="source-list">
        ${sources
          .map(
            ([name, detail, source]) => `
              <li class="source-row">
                <div>
                  <div class="source-name">${escapeHtml(name)}</div>
                  <div class="source-detail">${escapeHtml(detail)}</div>
                </div>
                ${sourceTag(source)}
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
        ${sourceTag(maturitySource())}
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
    </section>
  `;
}

function decisionPanel() {
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Decision Queue</h2>
          <p class="panel-kicker">The questions this dashboard should answer first.</p>
        </div>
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
    </section>
  `;
}

function contractsPanel() {
  const visibleContracts = contracts().slice(0, 5);
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Applet Inventory</h2>
          <p class="panel-kicker">Sanitized contract list from the local platform where available.</p>
        </div>
        ${sourceTag(state.snapshot?.source === "live" ? "live" : "model")}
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
    </section>
  `;
}

function linksPanel() {
  const rows = [
    ["Marauder", "Platform dashboard and transaction explorer", "https://marauder-local.weilliptic.ai/#/dashboard"],
    ["Codensics", "Code provenance and team usage", "https://codensics-local.weilliptic.ai/"],
    ["Insights", "Org and wallet context", "https://pensieve-local.weilliptic.ai/"],
    ["Icarus", "MCP and smart-contract chat surface", "https://icarus-local.weilliptic.ai/"]
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Local Apps</h2>
          <p class="panel-kicker">Open the source product view when raw evidence is needed.</p>
        </div>
      </div>
      <ul class="link-list">
        ${rows
          .map(
            ([title, detail, url]) => `
              <li class="link-row">
                <div>
                  <div class="link-title">${escapeHtml(title)}</div>
                  <div class="link-detail">${escapeHtml(detail)}</div>
                </div>
                <a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">Open</a>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

function notesPanel() {
  const noteValue = state.notes[state.personaId] || "";
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2 class="panel-title">Advisory Notes</h2>
          <p class="panel-kicker">External recommendations and review feedback for ${escapeHtml(persona().name)}.</p>
        </div>
        <button class="action-button" data-action="export">Export</button>
      </div>
      <div class="notes-box">
        <textarea data-notes="${escapeHtml(state.personaId)}" placeholder="Paste customer, advisory, or stakeholder notes here.">${escapeHtml(noteValue)}</textarea>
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
            <button class="action-button" data-action="toggle-live">${state.strictLive ? "Strict live" : "Live + model"}</button>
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
            ${insightPanel()}
            ${chartPanel()}
          </div>
          <div>
            ${salesMotionPanel()}
            ${sourcePanel()}
            ${decisionPanel()}
            ${contractsPanel()}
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
