import React, { useState, useCallback, useRef, useEffect } from "react";

const SearchIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
  </svg>
);
const PlayIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" /></svg>
);
const PauseIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
);
const DownloadIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
);
const SettingsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="3" /><path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" />
  </svg>
);
const MoleculeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="7" cy="7" r="3" /><circle cx="17" cy="17" r="3" /><path d="m10 10 4 4" /></svg>
);
const ActivityIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
);
const TrendingUpIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18" /><polyline points="17,6 23,6 23,12" /></svg>
);
const CheckCircleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" /></svg>
);
const DBIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>
);
const BrainIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M8 12h8M12 8v8" /></svg>
);
const BeakerIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 2v6l-3 8a1 1 0 001 1h10a1 1 0 001-1l-3-8V2" /><path d="M9 2h6" /></svg>
);
const EyeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
);
const ScaleIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v18m0-18l-4 4m4-4l4 4M5 21h14" />
  </svg>
);
const ProteinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6c0-1.1.9-2 2-2h2a2 2 0 012 2v1a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6c0-1.1.9-2 2-2h2a2 2 0 012 2v1a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16c0-1.1.9-2 2-2h2a2 2 0 012 2v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1zM14 16c0-1.1.9-2 2-2h2a2 2 0 012 2v1a2 2 0 01-2 2h-2a2 2 0 01-2-2v-1z" />
    <path d="M8 8v6M16 8v6M10 12h4" />
  </svg>
);
const HistoryIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

interface LogEntry {
  timestamp: string;
  message: string;
  type: "info" | "success" | "error" | "warning";
  agent: string;
  id: number;
}

interface Config {
  aiasApiKey: string;
  aiasBaseUrl: string;
  primaryModel: string;
  primaryProvider: string;
  synthesisModel: string;
  synthesisProvider: string;
  maxRounds: number;
  confidenceThreshold: number;
}

interface Protein {
  uniprot_id: string;
  protein_name: string;
  genes: string[];
  organism: string;
  function: string;
  druggability: string;
  plddt: number | null;
  viewer_url: string | null;
}

interface Paper {
  title: string;
  url: string;
  content: string;
  pmid: string;
}

interface RoundAnalysis {
  round: number;
  scout: any;
  pharmacologist: any;
  chemist: any;
  papers: number;
  proteins: number;
  confidence: number;
  evaluation: any;
  finalReport?: any;
}

interface WorkspaceMessage {
  role: string;
  content: string;
  timestamp?: string;
}

const MODEL_PROVIDER_MAP: Record<string, string> = {
  "gpt-5.4": "openai",
  "claude-opus-4-6": "anthropic",
  "gemini-2.0-flash": "google",
};

const AGENT_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Scout: DBIcon,
  Pharmacologist: BrainIcon,
  Chemist: BeakerIcon,
  Evaluator: ScaleIcon,
  Visualizer: EyeIcon,
};

const STORAGE_KEY = "medscout_workspace_id";
const STORAGE_CONFIG_KEY = "medscout_config";

function extractJSON(raw: string): any {
  let depth = 0;
  let start = -1;
  let inString = false;
  let escape = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];

    if (escape) {
      escape = false;
      continue;
    }

    if (ch === "\\") {
      escape = true;
      continue;
    }

    if (ch === '"') {
      inString = !inString;
      continue;
    }

    if (inString) continue;

    if (ch === "{") {
      if (start === -1) start = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0 && start !== -1) {
        try {
          return JSON.parse(raw.slice(start, i + 1));
        } catch {
          start = -1;
        }
      }
    }
  }
  return { content: raw, raw: true };
}

async function withRetry<T>(
  fn: () => Promise<T>,
  retries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: any;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e: any) {
      lastError = e;
      if (e.name === "AbortError") throw e;
      if (i < retries) {
        await new Promise((r) => setTimeout(r, baseDelay * Math.pow(2, i)));
      }
    }
  }
  throw lastError;
}

const DrugDiscoveryAgent: React.FC = () => {
  const savedConfig = (() => {
    try {
      const s = localStorage.getItem(STORAGE_CONFIG_KEY);
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  })();

  const [config, setConfig] = useState<Config>({
    aiasApiKey: savedConfig?.aiasApiKey || "",
    aiasBaseUrl: savedConfig?.aiasBaseUrl || "https://api.aiassist.net",
    primaryModel: savedConfig?.primaryModel || "gpt-5.4",
    primaryProvider: savedConfig?.primaryProvider || "openai",
    synthesisModel: savedConfig?.synthesisModel || "claude-opus-4-6",
    synthesisProvider: savedConfig?.synthesisProvider || "anthropic",
    maxRounds: savedConfig?.maxRounds || 5,
    confidenceThreshold: savedConfig?.confidenceThreshold || 0.7,
  });

  const [researchTopic, setResearchTopic] = useState("GLP-1 GIP intranasal delivery BBB neurodegeneration");
  const [isRunning, setIsRunning] = useState(false);
  const [currentAgent, setCurrentAgent] = useState("");
  const [discoveries, setDiscoveries] = useState<RoundAnalysis[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [papers, setPapers] = useState<Paper[]>([]);
  const [proteins, setProteins] = useState<Protein[]>([]);
  const [analysis, setAnalysis] = useState<RoundAnalysis | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(() => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  });
  const [wsMessages, setWsMessages] = useState<WorkspaceMessage[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {}
  }, [config]);

  useEffect(() => {
    if (workspaceId && config.aiasApiKey) loadWorkspaceMessages();
  }, [workspaceId]);

  const updateModel = (field: "primaryModel" | "synthesisModel", model: string) => {
    const providerField = field === "primaryModel" ? "primaryProvider" : "synthesisProvider";
    setConfig((prev) => ({
      ...prev,
      [field]: model,
      [providerField]: MODEL_PROVIDER_MAP[model] || prev[providerField],
    }));
  };

  const getHeaders = useCallback(() => ({
    Authorization: `Bearer ${config.aiasApiKey}`,
    "Content-Type": "application/json",
  }), [config.aiasApiKey]);

  const addLog = useCallback((message: string, type: LogEntry["type"] = "info", agent = "") => {
    setLogs((prev) => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type,
      agent,
      id: Date.now() + Math.random(),
    }]);
  }, []);

  const ensureWorkspace = async (signal: AbortSignal): Promise<string> => {
    if (workspaceId) {
      addLog(`Reusing workspace: ${workspaceId.slice(0, 12)}...`, "info");
      return workspaceId;
    }

    addLog("Creating AiAS workspace...", "info");

    const clientId = "med-scout-" + researchTopic.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60);

    const id = await withRetry(async () => {
      const resp = await fetch(`${config.aiasBaseUrl}/api/workspaces`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          initial_message: `Med Scout A2A initialized for: ${researchTopic}. This workspace receives discovery pipeline results and clinical briefings.`,
          client_id: clientId,
          system_prompt: `You are a medical research workspace tracking: ${researchTopic}. Provide evidence-based, clinician-friendly responses.`,
        }),
        signal,
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`Workspace creation failed (${resp.status}): ${errText.slice(0, 200)}`);
      }

      const data = await resp.json();
      const ws = data.workspace || {};
      const wsId = data.workspace_id || data.id || (typeof ws === "object" ? ws.id : null);
      if (!wsId) throw new Error(`No workspace_id in response: ${JSON.stringify(data).slice(0, 300)}`);
      return wsId;
    }, 3, 1500);

    try { localStorage.setItem(STORAGE_KEY, id); } catch {}
    setWorkspaceId(id);
    addLog(`Workspace created: ${id.slice(0, 12)}...`, "success");
    return id;
  };

  const workspacePost = async (wsId: string, path: string, payload: any, signal: AbortSignal): Promise<any> => {
    try {
      const resp = await fetch(`${config.aiasBaseUrl}/api/workspaces/${wsId}${path}`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
        signal,
      });
      if (!resp.ok) return null;
      try { return await resp.json(); } catch { return null; }
    } catch {
      return null;
    }
  };

  const loadWorkspaceMessages = async () => {
    if (!workspaceId || !config.aiasApiKey) return;
    try {
      const resp = await fetch(`${config.aiasBaseUrl}/api/workspaces/${workspaceId}/messages`, {
        headers: getHeaders(),
      });
      if (resp.ok) {
        const data = await resp.json();
        const msgs = data.messages || data || [];
        if (Array.isArray(msgs)) setWsMessages(msgs);
      }
    } catch {}
  };

  const streamChat = async (
    messages: { role: string; content: string }[],
    model: string,
    provider: string,
    signal: AbortSignal
  ): Promise<string> => {
    const resp = await fetch(`${config.aiasBaseUrl}/v1/chat/completions`, {
      method: "POST",
      headers: {
        ...getHeaders(),
        "X-AiAssist-Provider": provider,
      },
      body: JSON.stringify({ messages, model, max_tokens: 4096, stream: true }),
      signal,
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`AiAS ${resp.status}: ${errText.slice(0, 200)}`);
    }

    const reader = resp.body?.getReader();
    if (!reader) throw new Error("No response stream");

    const decoder = new TextDecoder();
    let content = "";
    let buffer = "";
    let streamDone = false;

    while (!streamDone) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data: ")) continue;
        const payload = trimmed.slice(6);
        if (payload === "[DONE]") {
          streamDone = true;
          break;
        }
        try {
          const chunk = JSON.parse(payload);
          const delta = chunk.choices?.[0]?.delta?.content;
          if (delta) content += delta;
        } catch {}
      }
    }
    return content;
  };

  const searchPubMed = async (query: string, signal: AbortSignal): Promise<Paper[]> => {
    addLog(`Searching PubMed: ${query.slice(0, 80)}...`, "info", "Scout");
    const resp = await fetch(`${config.aiasBaseUrl}/v1/search`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        query: `site:pubmed.ncbi.nlm.nih.gov ${query}`,
        search_depth: "advanced",
        max_results: 15,
      }),
      signal,
    });
    if (!resp.ok) throw new Error(`Search failed: ${resp.status}`);
    const data = await resp.json();
    const found: Paper[] = (data.results || []).map((r: any) => ({
      title: r.title || "",
      url: r.url || "",
      content: (r.content || "").slice(0, 600),
      pmid: r.url?.match(/\/(\d+)/)?.[1] || "",
    }));
    addLog(`Found ${found.length} papers`, "success", "Scout");
    return found;
  };

  const lookupProteins = async (topic: string, signal: AbortSignal): Promise<Protein[]> => {
    addLog("Looking up protein structures (UniProt + AlphaFold)...", "info", "Chemist");

    const keywords = topic.split(/\s+/).filter((w) => w.length > 2);
    const entries: Protein[] = [];
    const seenIds = new Set<string>();

    for (const kw of keywords.slice(0, 4)) {
      try {
        const uniResp = await fetch(
          `https://rest.uniprot.org/uniprotkb/search?query=${encodeURIComponent(kw)}+AND+organism_id:9606&fields=accession,protein_name,gene_names,organism_name,cc_function&size=3&format=json`,
          { signal }
        );
        if (!uniResp.ok) continue;
        const uniData = await uniResp.json();

        for (const entry of uniData.results || []) {
          const accession = entry.primaryAccession || "";
          if (!accession || seenIds.has(accession)) continue;
          seenIds.add(accession);

          const protName =
            entry.proteinDescription?.recommendedName?.fullName?.value ||
            entry.proteinDescription?.submissionNames?.[0]?.fullName?.value ||
            accession;
          const genes = (entry.genes || []).flatMap((g: any) =>
            [g.geneName?.value, ...(g.synonyms || []).map((s: any) => s.value)].filter(Boolean)
          );
          const organism = entry.organism?.scientificName || "Homo sapiens";
          const fnComment = (entry.comments || []).find((c: any) => c.commentType === "FUNCTION");
          const fnText = fnComment?.texts?.[0]?.value || "";

          let plddt: number | null = null;
          let viewerUrl: string | null = null;

          try {
            const afResp = await fetch(
              `https://alphafold.ebi.ac.uk/api/prediction/${accession}`,
              { signal }
            );
            if (afResp.ok) {
              const afData = await afResp.json();
              const first = Array.isArray(afData) ? afData[0] : afData;
              plddt = first?.globalMetricValue ?? first?.plddt ?? first?.confidenceAvgLocalScore ?? null;
              viewerUrl = `https://alphafold.ebi.ac.uk/entry/${accession}`;
            }
          } catch {}

          entries.push({
            uniprot_id: accession,
            protein_name: protName,
            genes,
            organism,
            function: fnText.slice(0, 300),
            druggability: plddt && plddt > 70 ? "high" : "medium",
            plddt,
            viewer_url: viewerUrl,
          });
        }
      } catch {}
    }

    addLog(`Found ${entries.length} protein targets, ${entries.filter((p) => p.viewer_url).length} with AlphaFold structures`, "success", "Chemist");
    setProteins((prev) => {
      const ids = new Set(prev.map((p) => p.uniprot_id));
      return [...prev, ...entries.filter((p) => !ids.has(p.uniprot_id))];
    });
    return entries;
  };

  const runAgent = async (
    role: string,
    systemPrompt: string,
    userContent: string,
    model: string,
    provider: string,
    signal: AbortSignal
  ): Promise<any> => {
    setCurrentAgent(role);
    addLog(`${role} agent starting...`, "info", role);

    const raw = await withRetry(
      () =>
        streamChat(
          [
            { role: "system", content: systemPrompt },
            { role: "user", content: userContent },
          ],
          model,
          provider,
          signal
        ),
      2,
      2000
    );

    addLog(`${role} complete (${raw.length} chars)`, "success", role);
    return extractJSON(raw);
  };

  const SCOUT_SYSTEM = `You are a medical literature scout specializing in novel drug discovery.
Focus on novel mechanisms NOT yet in clinical use, structural modifications, nasal delivery innovations, and druggable protein targets.
Return JSON: {"key_papers":["..."],"novel_mechanisms":["..."],"structural_insights":["..."],"protein_targets":["..."],"followup_queries":["..."]}`;

  const PHARM_SYSTEM = `You are a computational pharmacologist evaluating drug candidates for BBB penetration.
Evaluate molecular weight (<500 Da), lipophilicity (LogP 1-3), polar surface area (<90 A2), nasal delivery feasibility, receptor selectivity.
Do NOT list existing approved drugs. Propose NOVEL candidates.
Return JSON: {"bbb_candidates":[{"compound":"name","mechanism":"...","bbb_score":0.0-1.0,"rationale":"...","delivery_route":"nasal/other","innovation":"what makes this new"}],"design_opportunities":["..."],"safety_considerations":["..."]}`;

  const CHEMIST_SYSTEM = `You are a medicinal chemist designing NOVEL compounds — not listing existing drugs.
Propose specific structural modifications, scaffolds, and predicted properties.
Return JSON: {"lead_compounds":[{"name":"...","scaffold":"...","modifications":"BBB optimization details","target":"protein target","predicted_properties":{"mw":000,"logp":0.0,"psa":00,"bbb_score":0.0-1.0},"synthesis_feasibility":"high/medium/low","innovation":"what is new"}],"design_rationale":"...","next_experiments":["..."]}`;

  const EVAL_SYSTEM = `You evaluate whether a drug discovery analysis has a viable novel compound proposal.
Return JSON: {"discovery_viable":true/false,"confidence":0.0-1.0,"reason":"...","missing":["..."]}`;

  const VISUALIZER_SYSTEM = `You are a drug discovery strategist preparing a clinical briefing.
Write a concise markdown report: Verdict, Therapeutic Gaps, Novel Targets, Design Proposals, Predicted Risks, Next Steps, Clinical Bottom Line.
Under 600 words. Name specific targets and compounds. These must be NEW — not existing approved drugs.`;

  const runDiscoveryLoop = async () => {
    if (!config.aiasApiKey) {
      addLog("Please configure your AiAS API key first", "error");
      setShowConfig(true);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    const signal = controller.signal;

    setIsRunning(true);
    setCurrentRound(0);
    setDiscoveries([]);
    setLogs([]);
    setPapers([]);
    setProteins([]);
    setAnalysis(null);

    let completedRounds = 0;

    try {
      addLog("Starting drug discovery pipeline...", "info");

      const wsId = await ensureWorkspace(signal);

      await workspacePost(wsId, "/messages", {
        role: "agent",
        content: `**Med Scout A2A — Discovery Started** (${new Date().toLocaleString()})\n\nResearch target: ${researchTopic}\nMax rounds: ${config.maxRounds} | Confidence threshold: ${(config.confidenceThreshold * 100).toFixed(0)}%\nPrimary: ${config.primaryModel} (${config.primaryProvider}) | Synthesis: ${config.synthesisModel} (${config.synthesisProvider})`,
      }, signal);

      let allPapers: Paper[] = [];
      let allProteins: Protein[] = [];
      let lastAnalysis: RoundAnalysis | null = null;

      for (let round = 1; round <= config.maxRounds; round++) {
        if (signal.aborted) break;
        completedRounds = round;
        setCurrentRound(round);
        addLog(`\n=== DISCOVERY ROUND ${round}/${config.maxRounds} ===`, "info");

        await workspacePost(wsId, "/messages", {
          role: "agent",
          content: `**Discovery Loop — Round ${round}/${config.maxRounds}** (${new Date().toLocaleTimeString()})\n\nPapers so far: ${allPapers.length} | Proteins: ${allProteins.length}`,
        }, signal);

        let scoutResult: any = { followup_queries: [researchTopic] };
        try {
          scoutResult = await runAgent(
            "Scout",
            SCOUT_SYSTEM,
            `Research topic: ${researchTopic}\n\nPrevious papers found: ${allPapers.length}\nGenerate targeted search queries for PubMed to find novel drug design opportunities.`,
            config.primaryModel,
            config.primaryProvider,
            signal
          );
        } catch (e: any) {
          addLog(`Scout failed: ${e.message} — using topic as fallback query`, "warning", "Scout");
        }

        const searchQueries: string[] = scoutResult.followup_queries || [researchTopic];
        for (const query of searchQueries.slice(0, 3)) {
          if (signal.aborted) break;
          try {
            const found = await searchPubMed(query, signal);
            const existingPmids = new Set(allPapers.map((p) => p.pmid));
            const newPapers = found.filter((p) => p.pmid && !existingPmids.has(p.pmid));
            allPapers = [...allPapers, ...newPapers];
          } catch (e: any) {
            addLog(`Search failed: ${e.message}`, "warning", "Scout");
          }
        }
        setPapers([...allPapers]);

        if (signal.aborted) break;

        try {
          const newProteins = await lookupProteins(researchTopic, signal);
          const existingIds = new Set(allProteins.map((p) => p.uniprot_id));
          for (const p of newProteins) {
            if (!existingIds.has(p.uniprot_id)) {
              allProteins.push(p);
              existingIds.add(p.uniprot_id);
            }
          }
        } catch (e: any) {
          addLog(`Protein lookup failed: ${e.message}`, "warning", "Chemist");
        }

        if (signal.aborted) break;

        const paperSummary = allPapers
          .slice(-20)
          .map((p) => `- ${p.title}: ${p.content.slice(0, 200)}`)
          .join("\n");
        const proteinSummary = allProteins
          .map((p) =>
            `- ${p.protein_name} (${p.uniprot_id}) genes:${p.genes.join(",")} pLDDT:${p.plddt ?? "N/A"} druggability:${p.druggability}\n  Function: ${p.function.slice(0, 150)}`
          )
          .join("\n");

        let pharmResult: any = { bbb_candidates: [], raw: true };
        try {
          pharmResult = await runAgent(
            "Pharmacologist",
            PHARM_SYSTEM,
            `Topic: ${researchTopic}\n\nPapers (${allPapers.length} total, showing latest):\n${paperSummary}\n\nProtein targets:\n${proteinSummary}`,
            config.primaryModel,
            config.primaryProvider,
            signal
          );
        } catch (e: any) {
          addLog(`Pharmacologist failed: ${e.message}`, "warning", "Pharmacologist");
        }

        if (signal.aborted) break;

        let chemistResult: any = { lead_compounds: [], raw: true };
        try {
          chemistResult = await runAgent(
            "Chemist",
            CHEMIST_SYSTEM,
            `Topic: ${researchTopic}\n\nPharmacologist analysis:\n${JSON.stringify(pharmResult, null, 2).slice(0, 3000)}\n\nProtein structures:\n${proteinSummary}`,
            config.synthesisModel,
            config.synthesisProvider,
            signal
          );
        } catch (e: any) {
          addLog(`Chemist failed: ${e.message}`, "warning", "Chemist");
        }

        if (signal.aborted) break;

        addLog("Evaluating discovery viability...", "info", "Evaluator");
        let evaluation: any = { discovery_viable: false, confidence: 0, reason: "evaluation pending" };
        try {
          evaluation = await runAgent(
            "Evaluator",
            EVAL_SYSTEM,
            `Evaluate this drug discovery analysis:\n${JSON.stringify({ scout: scoutResult, pharmacologist: pharmResult, chemist: chemistResult }, null, 2).slice(0, 4000)}`,
            config.synthesisModel,
            config.synthesisProvider,
            signal
          );
        } catch (e: any) {
          addLog(`Evaluation failed: ${e.message}`, "warning", "Evaluator");
        }

        const confidence = typeof evaluation.confidence === "number" ? evaluation.confidence : 0;
        const viable = !!evaluation.discovery_viable;

        const roundAnalysis: RoundAnalysis = {
          round,
          scout: scoutResult,
          pharmacologist: pharmResult,
          chemist: chemistResult,
          papers: allPapers.length,
          proteins: allProteins.length,
          confidence,
          evaluation,
        };

        lastAnalysis = roundAnalysis;
        setAnalysis(roundAnalysis);
        setDiscoveries((prev) => [...prev, roundAnalysis]);

        const leadNames = (chemistResult.lead_compounds || [])
          .slice(0, 3)
          .map((c: any) => c.name || c.compound || "unnamed")
          .join(", ");

        await workspacePost(wsId, "/messages", {
          role: "agent",
          content:
            `**Discovery Round ${round} Complete** (${new Date().toLocaleTimeString()})\n\n` +
            `Papers: ${allPapers.length} | Proteins: ${allProteins.length}\n` +
            `Confidence: ${(confidence * 100).toFixed(0)}% | Viable: ${viable ? "YES" : "not yet"}\n` +
            (leadNames ? `Lead compounds: ${leadNames}\n` : "") +
            (evaluation.reason ? `Evaluation: ${evaluation.reason}\n` : ""),
        }, signal);

        addLog(
          `Round ${round} complete. Confidence: ${(confidence * 100).toFixed(0)}% | Viable: ${viable ? "YES" : "not yet"}`,
          viable && confidence >= config.confidenceThreshold ? "success" : "info"
        );

        if (viable && confidence >= config.confidenceThreshold) {
          addLog(`Discovery threshold reached at round ${round}!`, "success");
          break;
        }

        if (round < config.maxRounds && !signal.aborted) {
          await new Promise((r) => setTimeout(r, 500));
        }
      }

      if (!signal.aborted && lastAnalysis) {
        addLog("Generating final clinical briefing...", "info", "Visualizer");
        try {
          const finalReport = await runAgent(
            "Visualizer",
            VISUALIZER_SYSTEM,
            `Topic: ${researchTopic}\nRounds completed: ${completedRounds}\nTotal papers: ${allPapers.length}\nProtein targets: ${allProteins.length}\n\nFinal analysis:\n${JSON.stringify(lastAnalysis, null, 2).slice(0, 5000)}`,
            config.synthesisModel,
            config.synthesisProvider,
            signal
          );
          setAnalysis((prev) => (prev ? { ...prev, finalReport } : null));

          const reportText = typeof finalReport === "string" ? finalReport : finalReport?.content || JSON.stringify(finalReport, null, 2);
          await workspacePost(wsId, "/messages", {
            role: "agent",
            content: `**Clinical Briefing — Final Report** (${new Date().toLocaleString()})\n\n${reportText.slice(0, 3000)}`,
          }, signal);
        } catch (e: any) {
          addLog(`Visualizer failed: ${e.message}`, "warning", "Visualizer");
        }
      }

      await workspacePost(wsId, "/messages", {
        role: "agent",
        content:
          `**Med Scout A2A — Discovery Complete** (${new Date().toLocaleString()})\n\n` +
          `Rounds: ${completedRounds} | Papers: ${allPapers.length} | Proteins: ${allProteins.length}\n` +
          `Final confidence: ${lastAnalysis ? (lastAnalysis.confidence * 100).toFixed(0) + "%" : "N/A"}\n` +
          `Viable: ${lastAnalysis?.evaluation?.discovery_viable ? "YES" : "not yet"}`,
      }, signal);

      await loadWorkspaceMessages();
      addLog("Discovery pipeline complete!", "success");
    } catch (e: any) {
      if (e.name !== "AbortError") {
        addLog(`Pipeline error: ${e.message}`, "error");
      }
    } finally {
      setIsRunning(false);
      setCurrentAgent("");
      abortRef.current = null;
    }
  };

  const stopPipeline = () => {
    abortRef.current?.abort();
    setIsRunning(false);
    setCurrentAgent("");
    addLog("Pipeline stopped by user", "warning");
  };

  const resetWorkspace = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setWorkspaceId(null);
    setWsMessages([]);
    addLog("Workspace detached — a new one will be created on next run", "info");
  };

  const downloadResults = () => {
    const payload = {
      researchTopic,
      workspaceId,
      timestamp: new Date().toISOString(),
      config: { primaryModel: config.primaryModel, synthesisModel: config.synthesisModel, maxRounds: config.maxRounds },
      discoveries,
      paperCount: papers.length,
      proteins,
      finalAnalysis: analysis,
      logs: logs.map((l) => ({ t: l.timestamp, msg: l.message, type: l.type, agent: l.agent })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medscout-discovery-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderMarkdown = (text: string) => {
    if (!text) return null;
    return text.split("\n").map((line, i) => {
      if (line.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-purple-300 mt-3 mb-1">{line.slice(4)}</h3>;
      if (line.startsWith("## ")) return <h2 key={i} className="text-lg font-bold text-purple-300 mt-4 mb-2">{line.slice(3)}</h2>;
      if (line.startsWith("# ")) return <h1 key={i} className="text-xl font-bold text-purple-200 mt-4 mb-2">{line.slice(2)}</h1>;
      if (line.startsWith("- **") && line.includes("**:")) {
        const boldEnd = line.indexOf("**:", 4);
        return (
          <li key={i} className="ml-4 text-slate-300">
            <span className="font-bold text-white">{line.slice(4, boldEnd)}</span>: {line.slice(boldEnd + 3)}
          </li>
        );
      }
      if (line.startsWith("- ")) return <li key={i} className="ml-4 text-slate-300">{line.slice(2)}</li>;
      if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-bold text-white mt-2">{line.slice(2, -2)}</p>;
      if (!line.trim()) return <br key={i} />;
      return <p key={i} className="text-slate-300">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white font-mono">
      <div className="border-b border-purple-500/30 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <MoleculeIcon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  MedScout A2A
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  Agent-to-Agent Drug Discovery
                  {workspaceId && (
                    <span className="ml-2 text-purple-400/60 text-xs">ws:{workspaceId.slice(0, 8)}</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {isRunning && currentAgent && (
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-purple-500/20 rounded-full">
                  <ActivityIcon className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span className="text-sm">{currentAgent}</span>
                </div>
              )}
              {wsMessages.length > 0 && (
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors relative"
                  data-testid="button-history"
                >
                  <HistoryIcon className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 bg-purple-500 text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {wsMessages.length}
                  </span>
                </button>
              )}
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                data-testid="button-settings"
              >
                <SettingsIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showConfig && (
        <div className="bg-black/40 backdrop-blur border-b border-purple-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">AiAS API Key</label>
                <input
                  type="password"
                  value={config.aiasApiKey}
                  onChange={(e) => setConfig((prev) => ({ ...prev, aiasApiKey: e.target.value }))}
                  placeholder="aai_xxxxx"
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-none text-sm"
                  data-testid="input-api-key"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">AiAS Base URL</label>
                <input
                  type="text"
                  value={config.aiasBaseUrl}
                  onChange={(e) => setConfig((prev) => ({ ...prev, aiasBaseUrl: e.target.value }))}
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 outline-none text-sm"
                  data-testid="input-base-url"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Primary Model</label>
                <select
                  value={config.primaryModel}
                  onChange={(e) => updateModel("primaryModel", e.target.value)}
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 outline-none text-sm"
                  data-testid="select-primary-model"
                >
                  <option value="gpt-5.4">GPT-5.4 (OpenAI)</option>
                  <option value="claude-opus-4-6">Claude Opus 4 (Anthropic)</option>
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash (Google)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Synthesis Model</label>
                <select
                  value={config.synthesisModel}
                  onChange={(e) => updateModel("synthesisModel", e.target.value)}
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 outline-none text-sm"
                  data-testid="select-synthesis-model"
                >
                  <option value="claude-opus-4-6">Claude Opus 4 (Anthropic)</option>
                  <option value="gpt-5.4">GPT-5.4 (OpenAI)</option>
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash (Google)</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
              <div>
                <label className="block text-sm font-medium mb-1">Max Rounds</label>
                <input
                  type="number"
                  value={config.maxRounds}
                  onChange={(e) => setConfig((prev) => ({ ...prev, maxRounds: Math.max(1, Math.min(10, parseInt(e.target.value) || 5)) }))}
                  min="1"
                  max="10"
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 outline-none text-sm"
                  data-testid="input-max-rounds"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Confidence Threshold</label>
                <input
                  type="number"
                  value={(config.confidenceThreshold * 100).toFixed(0)}
                  onChange={(e) => setConfig((prev) => ({ ...prev, confidenceThreshold: Math.max(0.1, Math.min(1, (parseInt(e.target.value) || 70) / 100)) }))}
                  min="10"
                  max="100"
                  step="5"
                  className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 outline-none text-sm"
                  data-testid="input-confidence"
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-xs text-slate-500">
                Config saved to localStorage. Workspace: {workspaceId ? workspaceId.slice(0, 12) + "..." : "none yet"}
              </p>
              {workspaceId && (
                <button
                  onClick={resetWorkspace}
                  className="text-xs text-red-400/70 hover:text-red-400 transition-colors"
                  data-testid="button-reset-workspace"
                >
                  Detach workspace
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showHistory && wsMessages.length > 0 && (
        <div className="bg-black/40 backdrop-blur border-b border-purple-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold flex items-center">
                <HistoryIcon className="w-4 h-4 mr-2 text-purple-400" />
                Workspace History ({wsMessages.length} messages)
              </h3>
              <button
                onClick={loadWorkspaceMessages}
                className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
              >
                Refresh
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {wsMessages.map((msg, i) => (
                <div key={i} className="text-xs bg-black/30 rounded p-2 border-l-2 border-purple-500/30">
                  <span className="text-purple-400 font-medium">[{msg.role}]</span>
                  <span className="text-slate-400 ml-2">{msg.content?.slice(0, 300)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <SearchIcon className="w-5 h-5 mr-2 text-purple-400" />
                Research Target
              </h3>
              <textarea
                value={researchTopic}
                onChange={(e) => setResearchTopic(e.target.value)}
                placeholder="e.g., GLP-1 nasal delivery BBB neurodegeneration"
                className="w-full h-24 px-3 py-2 bg-black/30 border border-purple-500/30 rounded-lg focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-none resize-none text-sm"
                data-testid="input-research-topic"
              />
              <div className="flex space-x-3 mt-4">
                <button
                  onClick={isRunning ? stopPipeline : runDiscoveryLoop}
                  disabled={!researchTopic.trim()}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg font-medium transition-all ${
                    isRunning
                      ? "bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30"
                      : "bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 shadow-lg hover:shadow-xl"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                  data-testid="button-start-stop"
                >
                  {isRunning ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                  <span>{isRunning ? "Stop" : "Start Discovery"}</span>
                </button>
                {discoveries.length > 0 && (
                  <button
                    onClick={downloadResults}
                    className="p-3 bg-slate-700/50 border border-slate-600/30 rounded-lg hover:bg-slate-700/70 transition-colors"
                    data-testid="button-download"
                    title="Download results as JSON"
                  >
                    <DownloadIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
              <h3 className="text-lg font-semibold mb-3">Agent Pipeline</h3>
              <div className="space-y-3">
                {["Scout", "Pharmacologist", "Chemist", "Evaluator", "Visualizer"].map((agent) => {
                  const Icon = AGENT_ICONS[agent] || ActivityIcon;
                  const isActive = currentAgent === agent;
                  const isDone = logs.some((l) => l.agent === agent && l.type === "success");
                  const hasFailed = logs.some((l) => l.agent === agent && l.type === "error");
                  return (
                    <div key={agent} className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          isActive ? "bg-purple-400 animate-pulse" :
                          hasFailed ? "bg-red-400" :
                          isDone ? "bg-green-400" : "bg-slate-600"
                        }`}
                      />
                      <span className={isActive ? "text-purple-400" : isDone ? "text-slate-300" : "text-slate-500"}>{agent}</span>
                      <Icon className="w-4 h-4 text-slate-400" />
                    </div>
                  );
                })}
              </div>
              {currentRound > 0 && (
                <div className="mt-4 pt-4 border-t border-purple-500/20 text-sm">
                  <div className="text-slate-400">
                    Round {currentRound}/{config.maxRounds}
                  </div>
                  <div>
                    Papers: {papers.length} | Proteins: {proteins.length}
                  </div>
                  {analysis && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Confidence</span>
                        <span className={analysis.confidence >= config.confidenceThreshold ? "text-green-400" : "text-yellow-400"}>
                          {(analysis.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="h-2 bg-black/40 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${Math.min(analysis.confidence * 100, 100)}%`,
                            background:
                              analysis.confidence >= config.confidenceThreshold
                                ? "linear-gradient(90deg, #34d399, #10b981)"
                                : "linear-gradient(90deg, #a78bfa, #06b6d4)",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {proteins.length > 0 && (
              <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <ProteinIcon className="w-5 h-5 mr-2 text-cyan-400" />
                  Protein Targets ({proteins.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {proteins.map((p) => (
                    <div key={p.uniprot_id} className="text-xs bg-black/30 rounded p-2">
                      <div className="flex justify-between items-start">
                        <span className="text-purple-400 font-medium">{p.protein_name.slice(0, 40)}</span>
                        {p.viewer_url && (
                          <a href={p.viewer_url} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline ml-1 whitespace-nowrap">
                            3D View
                          </a>
                        )}
                      </div>
                      <div className="text-slate-500 mt-0.5">
                        {p.genes.slice(0, 3).join(", ")} {p.plddt ? `| pLDDT: ${p.plddt.toFixed(0)}` : ""}
                        {p.druggability === "high" && <span className="text-green-400 ml-1">[druggable]</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {analysis?.chemist?.lead_compounds && (
              <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <TrendingUpIcon className="w-5 h-5 mr-2 text-cyan-400" />
                  Lead Compounds
                </h3>
                <div className="space-y-2">
                  {analysis.chemist.lead_compounds.slice(0, 3).map((c: any, i: number) => (
                    <div key={i} className="text-xs bg-black/30 rounded p-2">
                      <div className="text-purple-400 font-medium">{c.name}</div>
                      {c.scaffold && <div className="text-slate-400 mt-0.5">{c.scaffold}</div>}
                      {c.target && <div className="text-slate-500 mt-0.5">Target: {c.target}</div>}
                      {c.predicted_properties && (
                        <div className="flex flex-wrap gap-2 mt-1 text-slate-500">
                          {c.predicted_properties.mw && <span>MW:{c.predicted_properties.mw}</span>}
                          {c.predicted_properties.logp != null && <span>LogP:{c.predicted_properties.logp}</span>}
                          {c.predicted_properties.psa != null && <span>PSA:{c.predicted_properties.psa}</span>}
                          {c.predicted_properties.bbb_score != null && (
                            <span className="text-cyan-400 font-medium">BBB:{(c.predicted_properties.bbb_score * 100).toFixed(0)}%</span>
                          )}
                        </div>
                      )}
                      {c.synthesis_feasibility && (
                        <div className={`mt-1 text-xs ${c.synthesis_feasibility === "high" ? "text-green-400" : c.synthesis_feasibility === "medium" ? "text-yellow-400" : "text-red-400"}`}>
                          Synthesis: {c.synthesis_feasibility}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
              <h3 className="text-lg font-semibold mb-3">Discovery Log</h3>
              <div
                ref={logRef}
                className="h-72 sm:h-80 overflow-y-auto bg-black/40 rounded-lg p-3 font-mono text-xs sm:text-sm space-y-1"
                data-testid="text-discovery-log"
              >
                {logs.length === 0 ? (
                  <div className="text-slate-500 italic">Waiting for discovery pipeline to start...</div>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="flex items-start space-x-2">
                      <span className="text-slate-500 text-xs shrink-0">{log.timestamp}</span>
                      {log.agent && <span className="text-purple-400 text-xs shrink-0">[{log.agent}]</span>}
                      <span
                        className={`flex-1 ${
                          log.type === "error"
                            ? "text-red-400"
                            : log.type === "success"
                            ? "text-green-400"
                            : log.type === "warning"
                            ? "text-yellow-400"
                            : "text-slate-300"
                        }`}
                      >
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {analysis?.finalReport && (
              <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <CheckCircleIcon className="w-5 h-5 mr-2 text-green-400" />
                  Clinical Briefing
                </h3>
                <div className="bg-black/30 rounded-lg p-4 text-sm leading-relaxed">
                  {typeof analysis.finalReport === "string"
                    ? renderMarkdown(analysis.finalReport)
                    : analysis.finalReport.content
                    ? renderMarkdown(analysis.finalReport.content)
                    : <pre className="whitespace-pre-wrap text-xs text-slate-300">{JSON.stringify(analysis.finalReport, null, 2)}</pre>}
                </div>
              </div>
            )}

            {discoveries.length > 0 && (
              <div className="bg-black/20 backdrop-blur rounded-xl border border-purple-500/30 p-5">
                <h3 className="text-lg font-semibold mb-3">Discovery Rounds</h3>
                <div className="space-y-3">
                  {discoveries.map((d, idx) => (
                    <div key={idx} className="border border-purple-500/20 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium">Round {d.round}</h4>
                        <span
                          className={`text-sm px-2 py-0.5 rounded ${
                            d.confidence >= config.confidenceThreshold
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {(d.confidence * 100).toFixed(0)}% confidence
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div>
                          <span className="text-slate-400">Papers:</span> {d.papers}
                        </div>
                        <div>
                          <span className="text-slate-400">Proteins:</span> {d.proteins}
                        </div>
                        <div>
                          <span className="text-slate-400">Viable:</span>{" "}
                          <span className={d.evaluation?.discovery_viable ? "text-green-400" : "text-yellow-400"}>
                            {d.evaluation?.discovery_viable ? "Yes" : "No"}
                          </span>
                        </div>
                      </div>
                      {d.evaluation?.reason && (
                        <div className="mt-2 text-xs text-slate-500 italic">{d.evaluation.reason.slice(0, 200)}</div>
                      )}
                      {d.chemist?.lead_compounds && (
                        <div className="mt-3">
                          <div className="text-sm text-slate-400 mb-1">Lead Compounds:</div>
                          <div className="text-xs space-y-1">
                            {d.chemist.lead_compounds.slice(0, 2).map((c: any, ci: number) => (
                              <div key={ci} className="bg-black/30 rounded p-2 flex justify-between">
                                <span className="text-purple-400">{c.name}</span>
                                <div className="flex gap-2">
                                  {c.predicted_properties?.mw && <span className="text-slate-500">MW:{c.predicted_properties.mw}</span>}
                                  {c.predicted_properties?.bbb_score != null && (
                                    <span className="text-cyan-400">BBB: {(c.predicted_properties.bbb_score * 100).toFixed(0)}%</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
      </div>
    </div>
  );
};

export default DrugDiscoveryAgent;
