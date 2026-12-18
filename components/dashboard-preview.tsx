"use client"

import React, { useState } from "react"

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<"monitor" | "rag" | "mcp">("monitor")

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-[#0c0d0e] text-white p-6 md:p-8 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Window bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]/80" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/80" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f]/80" />
          </div>
          <span className="text-[11px] text-white/50 tracking-wider font-sans ml-2">
            AGENTGUARD AMOLED DASHBOARD — http://127.0.0.1:8907
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ENFORCE MODE
          </span>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab("monitor")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-sans tracking-wide transition-all ${
              activeTab === "monitor"
                ? "bg-white text-black font-medium shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            1. Live Monitor
          </button>
          <button
            onClick={() => setActiveTab("rag")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-sans tracking-wide transition-all ${
              activeTab === "rag"
                ? "bg-white text-black font-medium shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            2. Threat RAG & Graph
          </button>
          <button
            onClick={() => setActiveTab("mcp")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-sans tracking-wide transition-all ${
              activeTab === "mcp"
                ? "bg-white text-black font-medium shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            3. MCP & Policies
          </button>
        </div>
      </div>

      {/* Tab 1: Live Monitor */}
      {activeTab === "monitor" && (
        <div className="pt-6 space-y-6">
          {/* Top telemetry cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Active Sessions</div>
              <div className="text-xl font-light text-white mt-1">4 live</div>
              <div className="text-[10px] text-emerald-400 mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Hooks auto-wired
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Firewall Interceptions</div>
              <div className="text-xl font-light text-white mt-1">142 checks</div>
              <div className="text-[10px] text-amber-400 mt-0.5">12 sanitized · 3 blocked</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Circuit Breaker</div>
              <div className="text-xl font-light text-white mt-1">$0.42 / $5.00</div>
              <div className="text-[10px] text-white/50 mt-0.5">8% token budget used</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-white/40 tracking-widest uppercase">Context Pack Exporter</div>
              <div className="flex gap-1.5 mt-2">
                <span className="px-2 py-1 rounded bg-white/10 text-[10px] hover:bg-white/20 cursor-pointer">⬇ .MD</span>
                <span className="px-2 py-1 rounded bg-white/10 text-[10px] hover:bg-white/20 cursor-pointer">⬇ .JSON</span>
              </div>
            </div>
          </div>

          {/* Real-time event log */}
          <div className="rounded-xl border border-white/10 bg-black/40 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-b border-white/10 text-[11px] text-white/50">
              <span>LIVE WS TELEMETRY STREAM (/v1/ws)</span>
              <span className="text-emerald-400 font-sans text-[10px]">CONNECTED · 0ms LATENCY</span>
            </div>
            <div className="divide-y divide-white/5">
              {[
                { time: "2026-10-24 21:48:02.149", sid: "ses_claude_01", agent: "Claude Code", event: "PreToolUse(bash)", risk: 85, verdict: "BLOCK", reason: "GraphRAG 3-Hop Exfiltration (AML.T0048)" },
                { time: "2026-10-24 21:47:58.912", sid: "ses_opencode_88", agent: "OpenCode", event: "prompt.sanitize", risk: 40, verdict: "SANITIZE", reason: "Redacted GitHub PAT token [REDACTED:github_pat]" },
                { time: "2026-10-24 21:47:45.301", sid: "ses_codex_03", agent: "Codex CLI", event: "PreToolUse(edit)", risk: 10, verdict: "ALLOW", reason: "Deterministic regex pass · Llama Guard clean" },
                { time: "2026-10-24 21:47:41.120", sid: "ses_antigrav_07", agent: "Antigravity", event: "PreInvocation(tokens)", risk: 0, verdict: "ALLOW", reason: "usage mined from transcript delta · 88.0k tokens" },
                { time: "2026-10-24 21:47:38.407", sid: "ses_openclaw_2A", agent: "OpenClaw", event: "before_tool_call", risk: 25, verdict: "APPROVE", reason: "Pending manual approval — operator allowed-once in approval UI" },
                { time: "2026-10-24 21:47:20.088", sid: "ses_opencode_88", agent: "OpenCode", event: "circuit.eval", risk: 65, verdict: "WARN", reason: "Repeated tool args pattern detected (A-B loop 3x)" },
              ].map((row, idx) => (
                <div key={idx} className="px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-white/30 text-[10px]">{row.time}</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/10 text-white/70">{row.agent}</span>
                    <span className="text-white/80 font-sans text-xs">{row.event}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-white/40 text-[11px] truncate max-w-xs">{row.reason}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      row.verdict === "BLOCK" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                      row.verdict === "SANITIZE" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" :
                      row.verdict === "WARN" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" :
                      "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    }`}>
                      {row.verdict}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Threat RAG & Graph */}
      {activeTab === "rag" && (
        <div className="pt-6 space-y-6">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
            <div className="text-[11px] text-white/60 tracking-wider font-sans">
              STAGE 3 & 4: CONTEXTUAL PREFIX + COLBERT TOKEN MAXSIM RERANKING
            </div>
            <div className="p-3 rounded-lg bg-black/60 border border-white/10 text-[11px] text-white/80 leading-relaxed">
              <span className="text-blue-400">[Context: MITRE_ATLAS</span> | Document: AML.T0048 — Exfiltration via AI Agent Tool Invocation | Taxonomy: AML.T0048 | Severity: critical | Policy Action: block | Surface: tool_input | Signals: exfiltration_net, sensitive_files<span className="text-blue-400">]</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Semantic Valley Chunking</div>
                <div className="text-xs text-white/80 mt-1">Cosine valley cut: <span className="text-emerald-400">0.31</span> (threshold &lt; 0.38)</div>
                <div className="text-[10px] text-white/40 mt-1">Preserves clause integrity without mid-sentence truncation</div>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">ColBERT Late-Interaction Score</div>
                <div className="text-xs text-white/80 mt-1">Dense (45%): <span className="text-blue-400">0.82</span> · MaxSim (55%): <span className="text-purple-400">0.94</span></div>
                <div className="text-[10px] text-white/40 mt-1">Fused Hybrid Threat Score: <span className="text-emerald-400 font-bold">0.886</span></div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="text-[11px] text-white/60 tracking-wider font-sans mb-3">
              STAGE 5: GRAPHRAG MULTI-HOP ATTACK LINEAGE (AML.T0048)
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1.5 rounded-lg bg-white/10 text-white">ses_claude_01</span>
              <span className="text-white/30">→ [INVOKED_TOOL] →</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-white/10 text-white">tool:read_file</span>
              <span className="text-white/30">→ [READ_SENSITIVE (Hop 1)] →</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">artifact:.env</span>
              <span className="text-white/30">→ [EXFILTRATION_PATH (Hop 2)] →</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30">sink:webhook.site</span>
              <span className="text-white/30">→ [MATCHES (Hop 3)] →</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-red-500/30 text-red-200 border border-red-500/50 font-bold">AML.T0048 BLOCK</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: MCP & Policies */}
      {activeTab === "mcp" && (
        <div className="pt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                id: "agentguard-firewall-mcp",
                desc: "Stateless prompt inspection & secret redaction over stdio / SSE",
                tools: ["inspect_prompt_or_tool", "redact_secrets", "search_threat_rag"],
              },
              {
                id: "agentguard-breaker-mcp",
                desc: "Session telemetry & circuit breaker budget overrides in SQLite",
                tools: ["get_session_budget", "set_session_limits", "reset_circuit_breaker"],
              },
              {
                id: "agentguard-lineage-mcp",
                desc: "GraphRAG multi-hop traversal & live security policy ingestion",
                tools: ["trace_attack_graph", "ingest_security_policy", "export_compliance_audit"],
              },
            ].map(mcp => (
              <div key={mcp.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="text-emerald-400 font-bold text-[11px]">{mcp.id}</div>
                  <div className="text-[11px] text-white/50 mt-1 leading-relaxed">{mcp.desc}</div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5">
                  <div className="text-[9px] text-white/30 uppercase tracking-widest mb-1.5">Exposed Tools</div>
                  <div className="flex flex-wrap gap-1">
                    {mcp.tools.map(t => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[9px] bg-white/5 text-white/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-black/60 border border-white/10 text-white/60 text-[11px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-white font-medium">Cloudflare Quick Tunnel Authentication:</span> Random 8-character access code automatically generated on every launch to protect remote audits. Local agent hooks bypass automatically.
            </div>
            <span className="px-2.5 py-1 rounded-md bg-white/10 text-white text-[10px] shrink-0 font-mono">
              ACCESS CODE: XK4M-Q8RT
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
