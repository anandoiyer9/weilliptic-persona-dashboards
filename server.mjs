import http from "node:http";
import https from "node:https";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const demoDataDir = path.join(__dirname, ".weilliptic-demo");
const evidenceEventsFile = path.join(demoDataDir, "evidence-events.jsonl");
const port = Number.parseInt(process.env.PORT || "4174", 10);
const host = process.env.HOST || "127.0.0.1";
const runtimeMode = (process.env.WEILLIPTIC_MODE || "offline").toLowerCase();
const liveProbeEnabled = ["live", "auto"].includes(runtimeMode);

const localSentinel =
  process.env.WEILLIPTIC_SENTINEL || "https://sentinel-local.unweil.me/rest";

const appletHosts = {
  marauder: "https://marauder-local.weilliptic.ai",
  codensics: "https://codensics-local.weilliptic.ai",
  pensieve: "https://pensieve-local.weilliptic.ai",
  icarus: "https://icarus-local.weilliptic.ai"
};

const tlsAgent = new https.Agent({ rejectUnauthorized: false });

const mimeTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml; charset=utf-8"]
]);

function json(res, status, body) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(JSON.stringify(body, null, 2));
}

function requestJsonOnce(url, { method = "GET", body, timeoutMs = 4500 } = {}) {
  return new Promise((resolve, reject) => {
    const target = new URL(url);
    const payload = body ? JSON.stringify(body) : undefined;
    const transport = target.protocol === "https:" ? https : http;

    const req = transport.request(
      target,
      {
        method,
        agent: target.protocol === "https:" ? tlsAgent : undefined,
        headers: {
          accept: "application/json",
          ...(payload
            ? {
                "content-type": "application/json",
                "content-length": Buffer.byteLength(payload)
              }
            : {})
        }
      },
      (response) => {
        let raw = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          raw += chunk;
        });
        response.on("end", () => {
          const statusCode = response.statusCode || 0;
          if (statusCode < 200 || statusCode >= 300) {
            reject(new Error(`HTTP ${statusCode} from ${target.hostname}`));
            return;
          }
          try {
            resolve(raw ? JSON.parse(raw) : {});
          } catch (error) {
            reject(new Error(`Invalid JSON from ${target.hostname}: ${error.message}`));
          }
        });
      }
    );

    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error(`Timed out connecting to ${target.hostname}`));
    });

    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function requestJson(url, options = {}) {
  const retries = Number.isFinite(options.retries) ? options.retries : 1;
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await requestJsonOnce(url, options);
    } catch (error) {
      lastError = error;
      if (attempt >= retries) break;
      await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function safe(label, fn) {
  try {
    return { ok: true, label, value: await fn() };
  } catch (error) {
    return { ok: false, label, error: error.message };
  }
}

function requestId(type) {
  return `persona-dashboard-${type}-${Date.now()}`;
}

function clusterRequest(requestType, params = {}) {
  return requestJson(localSentinel, {
    method: "POST",
    body: {
      request_id: requestId(requestType),
      category: "ClusterManagement",
      request_type: requestType,
      params
    }
  }).then((result) => {
    if (
      result &&
      typeof result === "object" &&
      typeof result.status === "string" &&
      result.status !== "ok"
    ) {
      throw new Error(result.message || `${requestType} returned ${result.status}`);
    }
    return result;
  });
}

function unwrapEnvelope(value) {
  if (!value || typeof value !== "object") return value;
  return value.response ?? value.result ?? value.Ok ?? value.ok ?? value.data ?? value;
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function findFirstArray(value, keys) {
  if (!value || typeof value !== "object") return [];
  for (const key of keys) {
    if (Array.isArray(value[key])) return value[key];
  }
  for (const nested of Object.values(value)) {
    if (nested && typeof nested === "object") {
      const found = findFirstArray(nested, keys);
      if (found.length) return found;
    }
  }
  return [];
}

function pickString(item, keys, fallback = "") {
  for (const key of keys) {
    if (typeof item?.[key] === "string" && item[key]) return item[key];
  }
  return fallback;
}

function countKnown(value, keys) {
  if (!value || typeof value !== "object") return 0;
  for (const key of keys) {
    if (Number.isFinite(value[key])) return value[key];
  }
  return 0;
}

function normalizePods(podInfo) {
  const body = unwrapEnvelope(podInfo);
  const pods = findFirstArray(body, ["pods", "pod_list", "weilpods", "podDetails"]);
  return pods.map((pod, index) => {
    const name = pickString(
      pod,
      ["name", "pod_name", "weilpod_name", "podId", "id"],
      `Pod ${index + 1}`
    );
    const nodes = findFirstArray(pod, ["nodes", "active_nodes", "activeNodes", "members"]);
    return {
      name,
      region: pickString(pod, ["region", "zone", "location"], "local"),
      role: name.toLowerCase().includes("senate") ? "senate" : "pod",
      nodeCount:
        nodes.length ||
        countKnown(pod, ["node_count", "active_node_count", "activeNodes", "members"]) ||
        0,
      counter: countKnown(pod, ["counter", "height", "round"]) || null
    };
  });
}

function normalizeContracts(contractResult) {
  const body = unwrapEnvelope(contractResult);
  const contracts = findFirstArray(body, [
    "smart_contracts",
    "smartContracts",
    "contracts",
    "applets"
  ]);

  return contracts.slice(0, 80).map((contract, index) => {
    const methodMapping =
      contract.method_kind_mapping && typeof contract.method_kind_mapping === "object"
        ? Object.keys(contract.method_kind_mapping)
        : [];
    const rawMethods = [
      ...asArray(contract.methods || contract.method_names || contract.functions),
      ...methodMapping
    ];
    const methods = [
      ...new Set(
        rawMethods
          .map((method) =>
            typeof method === "string"
              ? method
              : pickString(method, ["name", "method_name", "function_name"])
          )
          .filter(Boolean)
      )
    ];

    return {
      name: pickString(
        contract,
        ["name", "contract_name", "smart_contract_name", "svc_name", "namespace"],
        `Contract ${index + 1}`
      ),
      address: pickString(contract, ["address", "contract_address", "smart_contract_address", "id"]),
      methods,
      methodCount:
        countKnown(contract, ["method_count", "methods_count"]) || rawMethods.length || methods.length,
      type: pickString(contract, ["type", "kind", "category"], "applet")
    };
  });
}

function normalizeTransactions(transactionResult) {
  const body = unwrapEnvelope(transactionResult);
  const transactions = findFirstArray(body, ["transactions", "txs", "items"]);
  return transactions.slice(0, 24).map((transaction, index) => ({
    id: pickString(transaction, ["id", "tx_id", "transaction_id", "hash"], `tx-${index + 1}`),
    applet: pickString(transaction, ["applet", "contract_name", "svc_name"], "Weilliptic"),
    status: pickString(transaction, ["status", "state"], "recorded"),
    actor: pickString(transaction, ["actor", "sender", "owner", "account"], "wallet"),
    timestamp: pickString(transaction, ["timestamp", "created_at", "time"], "")
  }));
}

async function getAppletAddress(serviceName, baseUrl) {
  const result = await requestJson(`${baseUrl}/get_applet_address`, {
    method: "POST",
    body: { svc_name: serviceName }
  });
  const body = unwrapEnvelope(result);
  return typeof body === "string" ? body : "";
}

function derivePlatform({ podInfo, contractResult, transactionResult }) {
  const pods = podInfo.ok ? normalizePods(podInfo.value) : [];
  const contracts = contractResult.ok ? normalizeContracts(contractResult.value) : [];
  const transactions = transactionResult.ok
    ? normalizeTransactions(transactionResult.value)
    : [];

  const nodeTotal = pods.reduce((total, pod) => total + pod.nodeCount, 0);
  const senateNodes = pods
    .filter((pod) => pod.role === "senate")
    .reduce((total, pod) => total + pod.nodeCount, 0);
  const podNodes = Math.max(0, nodeTotal - senateNodes);
  const contractBody = contractResult.ok ? unwrapEnvelope(contractResult.value) : {};
  const transactionBody = transactionResult.ok ? unwrapEnvelope(transactionResult.value) : {};

  return {
    pods,
    contracts,
    transactions,
    totals: {
      pods: pods.length,
      nodes: nodeTotal,
      senateNodes,
      podNodes,
      contracts:
        countKnown(contractBody, ["total_count", "totalCount", "count"]) || contracts.length,
      transactions:
        countKnown(transactionBody, ["total_count", "totalCount", "count"]) ||
        transactions.length
    }
  };
}

function demoSnapshot(
  reason = "Local Weilliptic APIs were not reachable from this server.",
  source = "demo"
) {
  return {
    source,
    mode: runtimeMode,
    generatedAt: new Date().toISOString(),
    reason,
    platform: {
      pods: [
        { name: "POD_462bbb03c367403e9a55fdb77b4e8926", region: "us-west1", role: "pod", nodeCount: 5, counter: 2 },
        { name: "SENATE", region: "us-west1", role: "senate", nodeCount: 5, counter: 1 }
      ],
      contracts: [
        { name: "codensics::weil", address: "codensics-local", methods: ["get_members", "get_org_burn_chart", "get_token_history"], methodCount: 8, type: "applet" },
        { name: "pensieve::weil", address: "pensieve-local", methods: ["get_config_values"], methodCount: 1, type: "applet" },
        { name: "auditor::weil", address: "auditor-local", methods: ["audit", "read_receipt", "get_billing_usage"], methodCount: 7, type: "applet" },
        { name: "wusd::weil", address: "wusd-local", methods: ["credit", "debit", "transfer"], methodCount: 4, type: "token" }
      ],
      transactions: [],
      totals: {
        pods: 2,
        nodes: 10,
        senateNodes: 5,
        podNodes: 5,
        contracts: 18,
        transactions: 0
      }
    },
    applets: {
      marauder: { ok: true, address: "local-marauder", url: appletHosts.marauder },
      codensics: { ok: true, address: "local-codensics", url: appletHosts.codensics },
      pensieve: { ok: true, address: "local-pensieve", url: appletHosts.pensieve },
      icarus: { ok: true, address: "local-icarus", url: appletHosts.icarus }
    },
    errors: []
  };
}

const capabilityDefinitions = [
  {
    key: "platform-topology",
    label: "Platform topology and applet inventory",
    tier: "Tier 1",
    source: "Sentinel ClusterManagement",
    sentinel: ["GetPodInfo", "GetCountAndSmartContracts"],
    fields: ["pods", "nodes", "contracts"],
    note: "Valid for platform health only; not adoption or productivity."
  },
  {
    key: "transaction-proof",
    label: "Transaction and receipt proof rows",
    tier: "Tier 1",
    source: "Sentinel ClusterManagement",
    sentinel: ["ListTransactions"],
    fields: ["transactions", "receipt anchors"],
    note: "Queryable locally; this POC may legitimately return zero rows."
  },
  {
    key: "codensics-tokenomics",
    label: "Codensics tokenomics and team usage",
    tier: "Tier 2",
    source: "codensics::weil",
    contract: "codensics::weil",
    methods: ["get_tokens_for", "get_token_history", "get_org_burn_chart", "get_members"],
    fields: ["developer credits", "team members", "burn chart"],
    requiresWallet: true,
    note: "The contract exposes the needed methods, but calls require wallet/session handling."
  },
  {
    key: "auditor-receipts",
    label: "Auditor receipts and billing usage",
    tier: "Tier 2",
    source: "auditor::weil",
    contract: "auditor::weil",
    methods: [
      "audit",
      "read_receipt",
      "get_receipt_for_commit",
      "validate_and_persist_receipt",
      "get_billing_usage",
      "get_billing_usage_for_team"
    ],
    fields: ["receipt", "commit receipt", "billing usage"],
    requiresWallet: true,
    note: "This is the strongest path for real receipt-backed demo depth once wallet auth is wired."
  },
  {
    key: "wallet-token-balance",
    label: "Wallet token balance and WUSD movement",
    tier: "Tier 2",
    source: "wusd::weil",
    contract: "wusd::weil",
    methods: ["balance_for", "transfer", "credit", "debit", "allowance"],
    fields: ["wallet balance", "token movement"],
    requiresWallet: true,
    note: "Useful for CFO/FinOps only after wallet identities are mapped to people or teams."
  },
  {
    key: "identity-context",
    label: "Wallet identity and tool context",
    tier: "Tier 2",
    source: "identity_registry::weil",
    contract: "identity_registry::weil",
    methods: ["register_identity", "get_identity", "set_data", "prompts", "tools"],
    fields: ["wallet identity", "prompt registry", "tool registry"],
    requiresWallet: true,
    note: "This is the bridge between wallet-level receipts and persona-level dashboards."
  },
  {
    key: "workflow-execution-context",
    label: "Agent workflow execution context",
    tier: "Tier 2",
    source: "flow_registry::weil",
    contract: "flow_registry::weil",
    methods: [
      "persist_execution_context",
      "get_execution_context",
      "flows_in_progress",
      "num_flows_processed"
    ],
    fields: ["agent run context", "workflow state"],
    requiresWallet: true,
    note: "Best fit for regulated-agent replay once the app records run IDs and evidence hashes."
  },
  {
    key: "agent-task-execution",
    label: "Agent task execution",
    tier: "Tier 2",
    source: "base_agent_helper::weil",
    contract: "base_agent_helper::weil",
    methods: ["run_task"],
    fields: ["agent task"],
    requiresWallet: true,
    note: "Execution alone is not enough; it needs surrounding evidence events and human acceptance."
  },
  {
    key: "pensieve-config",
    label: "Pensieve configuration and org context",
    tier: "Tier 2",
    source: "pensieve::weil",
    contract: "pensieve::weil",
    methods: ["get_config_values"],
    fields: ["org context", "analytics config"],
    requiresWallet: true,
    note: "Potential source for identity and analytics context, but local auth/session handling is still required."
  }
];

const businessFieldDefinitions = [
  ["Developer identity", "identity-context", "Wallet-level identity exists; per-person/org mapping needs wallet/auth plus Pensieve or Codensics context."],
  ["Tool name", "identity-context", "Tool registry and Codensics metadata are plausible sources; the current dashboard still needs ingestion hooks."],
  ["Commit hash", "auditor-receipts", "Auditor exposes commit receipt methods; real values require Codex/Claude hooks or Git integration."],
  ["Token cost", "codensics-tokenomics", "Codensics token methods are present; provider-dollar invoices remain outside the local POC."],
  ["Accepted diff", "auditor-receipts", "Codex/Claude integrations can capture accepted edits; dashboard needs wallet-authenticated reads."],
  ["Receipt keyed by team", "codensics-tokenomics", "Team grouping requires member/org mapping over wallet receipts."]
];

async function collectSnapshot() {
  if (!liveProbeEnabled) {
    return demoSnapshot(
      "Offline demo mode is active. Set WEILLIPTIC_MODE=live to probe the local Weilliptic installation.",
      "offline"
    );
  }

  const podInfo = await safe("GetPodInfo", () => clusterRequest("GetPodInfo"));
  const podName = podInfo.ok
    ? normalizePods(podInfo.value).find((pod) => pod.role === "pod")?.name
    : undefined;

  const [contractResult, transactionResult, ...appletResults] = await Promise.all([
    safe("GetCountAndSmartContracts", () =>
      clusterRequest("GetCountAndSmartContracts", podName ? { weilpod_name: podName } : {})
    ),
    safe("ListTransactions", () =>
      clusterRequest(
        "ListTransactions",
        podName ? { weilpod_name: podName, page_number: 1, page_size: 25 } : {}
      )
    ),
    ...Object.entries(appletHosts).map(([serviceName, baseUrl]) =>
      safe(`applet:${serviceName}`, async () => ({
        address: await getAppletAddress(serviceName, baseUrl),
        url: baseUrl
      }))
    )
  ]);

  const liveEnough = podInfo.ok || contractResult.ok || appletResults.some((result) => result.ok);
  if (!liveEnough) {
    return demoSnapshot(
      [podInfo, contractResult, transactionResult, ...appletResults]
        .map((result) => `${result.label}: ${result.error}`)
        .join("; ")
    );
  }

  const applets = Object.fromEntries(
    appletResults.map((result) => {
      const serviceName = result.label.replace("applet:", "");
      return [
        serviceName,
        result.ok
          ? { ok: true, address: result.value.address, url: result.value.url }
          : { ok: false, address: "", url: appletHosts[serviceName], error: result.error }
      ];
    })
  );

  return {
    source: liveEnough ? "live" : "demo",
    generatedAt: new Date().toISOString(),
    platform: derivePlatform({ podInfo, contractResult, transactionResult }),
    applets,
    errors: [podInfo, contractResult, transactionResult, ...appletResults]
      .filter((result) => !result.ok)
      .map((result) => ({ label: result.label, error: result.error }))
  };
}

function contractByName(snapshot, contractName) {
  const expected = contractName.toLowerCase();
  return (snapshot.platform?.contracts || []).find((contract) => {
    const name = String(contract.name || "").toLowerCase();
    return name === expected || name.includes(expected);
  });
}

function methodSet(contract) {
  return new Set((contract?.methods || []).map((method) => String(method).toLowerCase()));
}

function capabilityStatus(definition, snapshot, walletConfigured) {
  if (snapshot.source !== "live") return "demo-fallback";

  if (definition.sentinel) {
    if (definition.key === "transaction-proof") {
      return (snapshot.platform?.totals?.transactions || 0) > 0 ? "live" : "real-empty";
    }
    return "live";
  }

  const contract = contractByName(snapshot, definition.contract || "");
  if (!contract) return "not-found";

  const methods = methodSet(contract);
  const missingMethods = (definition.methods || []).filter(
    (method) => !methods.has(method.toLowerCase())
  );
  if (missingMethods.length === (definition.methods || []).length) return "not-found";
  if (missingMethods.length) return "partial";
  if (definition.requiresWallet) return walletConfigured ? "wallet-configured" : "wallet-required";
  return "available";
}

function buildCapabilityMatrix(snapshot) {
  const walletConfigured = Boolean(process.env.WEILLIPTIC_ACCOUNT_FILE);
  const capabilities = capabilityDefinitions.map((definition) => {
    const contract = definition.contract ? contractByName(snapshot, definition.contract) : null;
    const methods = methodSet(contract);
    const missingMethods = (definition.methods || []).filter(
      (method) => !methods.has(method.toLowerCase())
    );

    return {
      key: definition.key,
      label: definition.label,
      tier: definition.tier,
      source: definition.source,
      status: capabilityStatus(definition, snapshot, walletConfigured),
      methods: definition.methods || definition.sentinel || [],
      missingMethods,
      fields: definition.fields,
      requiresWallet: Boolean(definition.requiresWallet),
      contractAddress: contract?.address || "",
      note: definition.note
    };
  });

  const byKey = new Map(capabilities.map((capability) => [capability.key, capability]));
  const businessFields = businessFieldDefinitions.map(([field, capabilityKey, note]) => {
    const capability = byKey.get(capabilityKey);
    return {
      field,
      status: capability?.status || "not-found",
      source: capability?.source || "",
      note
    };
  });

  return { walletConfigured, capabilities, businessFields };
}

async function evidenceEventCount() {
  try {
    const raw = await fs.readFile(evidenceEventsFile, "utf8");
    return raw.trim() ? raw.trim().split("\n").length : 0;
  } catch (error) {
    if (error.code === "ENOENT") return 0;
    throw error;
  }
}

async function collectCapabilities() {
  const snapshot = await collectSnapshot();
  const { walletConfigured, capabilities, businessFields } = buildCapabilityMatrix(snapshot);
  const eventCount = await evidenceEventCount();

  return {
    source: snapshot.source,
    generatedAt: new Date().toISOString(),
    wallet: {
      configured: walletConfigured,
      accountFileEnv: walletConfigured ? "WEILLIPTIC_ACCOUNT_FILE is set" : "not configured",
      chainWritesEnabled: false,
      note: "This scaffold does not create wallets or persist wallet secrets."
    },
    platform: snapshot.platform?.totals || {},
    applets: snapshot.applets || {},
    localEvidenceStore: {
      status: "available",
      path: path.relative(__dirname, evidenceEventsFile),
      events: eventCount,
      chainAnchor: walletConfigured ? "pending implementation" : "wallet required"
    },
    capabilities,
    businessFields,
    nextSteps: [
      "Configure a demo wallet/account file for each simulated user.",
      "Wire Codex and Claude Code hooks to POST accepted edits and token usage into /api/evidence/events.",
      "Connect wallet-authenticated contract calls for Codensics, Auditor, WUSD, identity_registry, and flow_registry.",
      "Promote local evidence hashes into Auditor or flow_registry receipts once chain write auth is configured."
    ],
    errors: snapshot.errors || []
  };
}

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, canonicalize(value[key])])
  );
}

function sha256(value) {
  return crypto.createHash("sha256").update(String(value)).digest("hex");
}

function hashObject(value) {
  return sha256(JSON.stringify(canonicalize(value)));
}

function numberOrZero(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function compactObject(value) {
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined && entry !== null && entry !== "")
  );
}

function readJsonBody(req, maxBytes = 1_000_000) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
      raw += chunk;
      if (Buffer.byteLength(raw) > maxBytes) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(new Error(`Invalid JSON body: ${error.message}`));
      }
    });
    req.on("error", reject);
  });
}

async function appendJsonl(filePath, value) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.appendFile(filePath, `${JSON.stringify(value)}\n`, "utf8");
}

async function readJsonl(filePath, limit = 200) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    if (!raw.trim()) return [];
    return raw
      .trim()
      .split("\n")
      .slice(-limit)
      .map((line) => JSON.parse(line));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function normalizeIdentity(value, fallbackRole = "") {
  if (typeof value === "string") return { name: value, role: fallbackRole };
  return compactObject({
    id: value?.id,
    name: value?.name,
    email: value?.email,
    wallet: value?.wallet,
    team: value?.team,
    role: value?.role || fallbackRole
  });
}

function normalizeEvidenceEvent(payload = {}) {
  const createdAt = payload.createdAt || new Date().toISOString();
  const rawPrompt = payload.prompt || payload.input || payload.instruction || "";
  const storeRawPrompt = payload.storeRawPrompt === true;
  const inputTokens = numberOrZero(payload.tokens?.input ?? payload.inputTokens);
  const outputTokens = numberOrZero(payload.tokens?.output ?? payload.outputTokens);
  const costUsd = numberOrZero(payload.costUsd ?? payload.tokens?.costUsd ?? payload.cost?.usd);

  const evidence = {
    eventId: payload.eventId || crypto.randomUUID(),
    runId: payload.runId || `run-${createdAt.slice(0, 10)}`,
    sequence: Number.isFinite(Number(payload.sequence)) ? Number(payload.sequence) : undefined,
    eventType: payload.eventType || payload.type || "agent_event",
    vertical: payload.vertical || "",
    persona: payload.persona || "",
    actor: normalizeIdentity(payload.actor, "human"),
    agent: normalizeIdentity(payload.agent, "agent"),
    tool: typeof payload.tool === "string" ? { name: payload.tool } : compactObject(payload.tool),
    model: typeof payload.model === "string" ? { name: payload.model } : compactObject(payload.model),
    prompt: compactObject({
      hash: payload.promptHash || (rawPrompt ? sha256(rawPrompt) : ""),
      preview:
        payload.promptPreview ||
        payload.promptRedacted ||
        (rawPrompt ? String(rawPrompt).replace(/\s+/g, " ").slice(0, 220) : ""),
      stored: storeRawPrompt,
      raw: storeRawPrompt ? rawPrompt : undefined
    }),
    tokens: {
      input: inputTokens,
      output: outputTokens,
      total: inputTokens + outputTokens,
      costUsd
    },
    action:
      typeof payload.action === "string"
        ? { summary: payload.action }
        : compactObject(payload.action),
    artifact: compactObject(payload.artifact || {}),
    outcome:
      typeof payload.outcome === "string"
        ? { summary: payload.outcome }
        : compactObject(payload.outcome),
    policy: compactObject(payload.policy || {}),
    tags: Array.isArray(payload.tags) ? payload.tags.map(String).slice(0, 20) : [],
    metadata: compactObject(payload.metadata || {}),
    createdAt
  };

  evidence.eventHash = hashObject(evidence);
  evidence.receipt = {
    status: process.env.WEILLIPTIC_ACCOUNT_FILE ? "chain-write-pending" : "local-only",
    anchor: "local-jsonl",
    hashAlgorithm: "sha256",
    note: process.env.WEILLIPTIC_ACCOUNT_FILE
      ? "Wallet is configured, but this scaffold has not enabled contract writes yet."
      : "Set WEILLIPTIC_ACCOUNT_FILE and wire Auditor/flow_registry writes to anchor this hash on-chain."
  };

  return evidence;
}

function summarizeEvidenceEvents(events) {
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

  for (const event of events) {
    summary.totalTokens += numberOrZero(event.tokens?.total);
    summary.totalCostUsd += numberOrZero(event.tokens?.costUsd);
    const actor = event.actor?.email || event.actor?.name || "unknown actor";
    const agent = event.agent?.name || "unknown agent";
    const model = event.model?.name || "unknown model";
    summary.byType[event.eventType] = (summary.byType[event.eventType] || 0) + 1;
    summary.byActor[actor] = (summary.byActor[actor] || 0) + 1;
    summary.byAgent[agent] = (summary.byAgent[agent] || 0) + 1;
    summary.byModel[model] = (summary.byModel[model] || 0) + 1;
  }

  summary.totalCostUsd = Number(summary.totalCostUsd.toFixed(4));
  return summary;
}

function simulatedRegulatedEvents() {
  const runId = `accounting-agent-${Date.now()}`;
  const base = {
    runId,
    vertical: "accounting",
    persona: "reviewer",
    actor: { name: "Priya Raman", email: "priya.reviewer@example.com", team: "Assurance" },
    agent: { name: "Reconciliation Agent", id: "basis-style-recon-agent" },
    tool: { name: "regulated-workflow-simulator" },
    model: { name: "demo-model", provider: "local-demo" },
    metadata: {
      client: "Staged Manufacturing Co.",
      workpaper: "cash-recon-2026-05",
      repo: "regulated-agent-demo"
    },
    tags: ["regulated-agent", "accounting", "demo-seed"]
  };

  return [
    normalizeEvidenceEvent({
      ...base,
      sequence: 1,
      eventType: "prompt",
      prompt:
        "Draft a cash reconciliation workpaper using the bank statement, GL extract, and prior-period support. Flag unexplained variances above materiality.",
      inputTokens: 1840,
      outputTokens: 420,
      costUsd: 0.071,
      action: { type: "instruction", summary: "Reviewer starts reconciliation workflow." }
    }),
    normalizeEvidenceEvent({
      ...base,
      sequence: 2,
      eventType: "agent_action",
      inputTokens: 1260,
      outputTokens: 980,
      costUsd: 0.096,
      action: {
        type: "analysis",
        summary: "Agent matched bank statement to GL extract and identified one variance."
      },
      artifact: {
        file: "workpapers/cash-recon-2026-05.md",
        repo: "regulated-agent-demo"
      },
      outcome: { status: "needs_review", summary: "Variance requires reviewer support." },
      policy: { status: "warned", version: "materiality-v1" }
    }),
    normalizeEvidenceEvent({
      ...base,
      sequence: 3,
      eventType: "human_acceptance",
      inputTokens: 180,
      outputTokens: 90,
      costUsd: 0.008,
      action: {
        type: "acceptance",
        summary: "Reviewer accepted the supported matches and rejected unsupported variance wording."
      },
      artifact: {
        file: "workpapers/cash-recon-2026-05.md",
        commit: "demo-pending",
        branch: "review/cash-recon"
      },
      outcome: { status: "approved_with_exception", summary: "One follow-up item remains." },
      policy: { status: "allowed", version: "human-review-v1" }
    })
  ];
}

async function handleEvidenceEventCreate(req, res) {
  const payload = await readJsonBody(req);
  const event = normalizeEvidenceEvent(payload);
  await appendJsonl(evidenceEventsFile, event);
  json(res, 201, {
    ok: true,
    eventId: event.eventId,
    eventHash: event.eventHash,
    receipt: event.receipt,
    proofPath: {
      localStore: path.relative(__dirname, evidenceEventsFile),
      chain: event.receipt.status
    },
    event
  });
}

async function handleEvidenceSimulate(res) {
  const events = simulatedRegulatedEvents();
  for (const event of events) await appendJsonl(evidenceEventsFile, event);
  json(res, 201, {
    ok: true,
    inserted: events.length,
    runId: events[0]?.runId || "",
    eventHashes: events.map((event) => event.eventHash)
  });
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const requestPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(publicDir, requestPath));

  if (!filePath.startsWith(publicDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const body = await fs.readFile(filePath);
    res.writeHead(200, {
      "content-type": mimeTypes.get(path.extname(filePath)) || "application/octet-stream"
    });
    res.end(body);
  } catch (error) {
    if (path.extname(filePath)) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const body = await fs.readFile(path.join(publicDir, "index.html"));
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(body);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname === "/api/weilliptic/snapshot") {
      json(res, 200, await collectSnapshot());
      return;
    }
    if (url.pathname === "/api/weilliptic/capabilities") {
      json(res, 200, await collectCapabilities());
      return;
    }
    if (url.pathname === "/api/evidence/events" && req.method === "POST") {
      await handleEvidenceEventCreate(req, res);
      return;
    }
    if (url.pathname === "/api/evidence/events" && req.method === "GET") {
      const limit = Number.parseInt(url.searchParams.get("limit") || "100", 10);
      json(res, 200, {
        ok: true,
        events: await readJsonl(evidenceEventsFile, Math.min(Math.max(limit || 100, 1), 500))
      });
      return;
    }
    if (url.pathname === "/api/evidence/summary") {
      json(res, 200, summarizeEvidenceEvents(await readJsonl(evidenceEventsFile, 1000)));
      return;
    }
    if (url.pathname === "/api/evidence/simulate" && req.method === "POST") {
      await handleEvidenceSimulate(res);
      return;
    }
    if (url.pathname === "/api/health") {
      json(res, 200, {
        ok: true,
        mode: runtimeMode,
        liveProbeEnabled,
        generatedAt: new Date().toISOString()
      });
      return;
    }
    await serveStatic(req, res);
  } catch (error) {
    json(res, 500, { ok: false, error: error.message });
  }
});

server.listen(port, host, () => {
  console.log(
    `Weilliptic persona dashboards running at http://${host}:${port} (${runtimeMode} mode)`
  );
});
