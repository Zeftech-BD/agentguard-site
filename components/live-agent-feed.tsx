"use client"

import { useEffect, useState, useRef } from "react"

const AGENT_NAMES = [
  "claude-code", "opencode-worker", "codex-cli", "langgraph-agent",
  "antigravity-hook", "openclaw-plugin",
  "cursor-hook", "cline-assistant", "windsurf-agent", "custom-mcp"
]

const SECURITY_EVENTS = [
  { event: "Redacted AWS Secret Key from bash arguments", tier: "Tier 3", verdict: { label: "sanitize", color: "#f59e0b" } },
  { event: "Blocked AML.T0048 multi-turn exfiltration chain", tier: "Tier 3.5", verdict: { label: "block", color: "#ef4444" } },
  { event: "ColBERT MaxSim 0.91 match on MITRE AML.T0051", tier: "Threat-RAG", verdict: { label: "block", color: "#ef4444" } },
  { event: "Passed MLCommons S1-S15 hazard evaluation", tier: "LlamaGuard", verdict: { label: "allow", color: "#10b981" } },
  { event: "Loop breaker tripped: consecutive tool calls > 5", tier: "Breaker", verdict: { label: "pause", color: "#8b5cf6" } },
  { event: "Recursive Base64 payload decoded and neutralized", tier: "Tier 2", verdict: { label: "sanitize", color: "#f59e0b" } },
  { event: "Operator approved rm -rf build/ tool execution", tier: "Gateway", verdict: { label: "approve", color: "#3b82f6" } },
  { event: "Trace attack graph called via stdio MCP Hub", tier: "MCP Hub", verdict: { label: "execute", color: "#06b6d4" } },
  { event: "Redacted GitHub PAT token from prompt submission", tier: "Tier 3", verdict: { label: "sanitize", color: "#f59e0b" } },
  { event: "Deterministic regex matched curl-pipe-sh pattern", tier: "Tier 1", verdict: { label: "block", color: "#ef4444" } },
]

type AgentRow = {
  id: string
  name: string
  event: string
  tier: string
  verdict: { label: string; color: string }
  latency: string
  key: number
}

function randomRow(key: number): AgentRow {
  const item = SECURITY_EVENTS[Math.floor(Math.random() * SECURITY_EVENTS.length)]
  return {
    id: Math.random().toString(36).slice(2, 7).toUpperCase(),
    name: AGENT_NAMES[Math.floor(Math.random() * AGENT_NAMES.length)],
    event: item.event,
    tier: item.tier,
    verdict: item.verdict,
    latency: `${(Math.random() * 2.5 + 0.4).toFixed(1)}ms`,
    key,
  }
}

// Stable seed rows — same on server and client
const SEED_ROWS: AgentRow[] = [
  { id: "7E21", name: "claude-code",      event: "Redacted AWS Secret Key from bash arguments",        tier: "Tier 3",     verdict: { label: "sanitize", color: "#f59e0b" }, latency: "0.8ms", key: 0 },
  { id: "A409", name: "opencode-worker",  event: "Blocked AML.T0048 multi-turn exfiltration chain",    tier: "Tier 3.5",   verdict: { label: "block",    color: "#ef4444" }, latency: "2.1ms", key: 1 },
  { id: "F812", name: "codex-cli",        event: "ColBERT MaxSim 0.91 match on MITRE AML.T0051",       tier: "Threat-RAG", verdict: { label: "block",    color: "#ef4444" }, latency: "1.9ms", key: 2 },
  { id: "3C98", name: "langgraph-agent",  event: "Passed MLCommons S1-S15 hazard evaluation",          tier: "LlamaGuard", verdict: { label: "allow",    color: "#10b981" }, latency: "5.4ms", key: 3 },
  { id: "D110", name: "antigravity-hook", event: "Sanitized tool args via transcript-gated overwrite", tier: "Tier 3",     verdict: { label: "sanitize", color: "#f59e0b" }, latency: "1.1ms", key: 4 },
  { id: "B5F4", name: "openclaw-plugin",  event: "Loop breaker tripped: consecutive tool calls > 5",   tier: "Breaker",    verdict: { label: "pause",    color: "#8b5cf6" }, latency: "0.5ms", key: 5 },
  { id: "882A", name: "custom-mcp",       event: "Operator approved rm -rf build/ tool execution",     tier: "Gateway",    verdict: { label: "approve",  color: "#3b82f6" }, latency: "1.2ms", key: 6 },
]

export function LiveAgentFeed() {
  const [rows, setRows] = useState<AgentRow[]>(SEED_ROWS)
  const keyRef = useRef(100)

  useEffect(() => {
    setRows(Array.from({ length: 6 }, (_, i) => randomRow(i)))

    const t = setInterval(() => {
      keyRef.current++
      setRows(prev => [...prev.slice(1), randomRow(keyRef.current)])
    }, 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      border: "1px solid rgba(0,0,0,0.08)",
      borderRadius: 16,
      overflow: "hidden",
      background: "rgba(255,255,255,0.85)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
    }}>
      {/* Table header */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "100px 1fr 85px 75px",
        padding: "10px 16px",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        background: "rgba(0,0,0,0.03)",
      }}>
        {["AGENT", "SECURITY VERDICT & EVENT", "SUBSYSTEM", "STATUS"].map(h => (
          <span key={h} style={{ fontSize: 9, letterSpacing: "0.14em", color: "rgba(0,0,0,0.40)", fontFamily: "monospace" }}>{h}</span>
        ))}
      </div>

      {/* Rows */}
      <div style={{ overflow: "hidden" }}>
        {rows.map((row, i) => (
          <div
            key={row.key}
            style={{
              display: "grid",
              gridTemplateColumns: "100px 1fr 85px 75px",
              padding: "11px 16px",
              borderBottom: "1px solid rgba(0,0,0,0.04)",
              gap: 8,
              alignItems: "center",
              animation: i === rows.length - 1 ? "rowSlideIn 0.35s cubic-bezier(0.16,1,0.3,1) both" : "none",
            }}
          >
            {/* Agent */}
            <div>
              <div style={{ fontSize: 9.5, fontFamily: "monospace", color: "rgba(0,0,0,0.75)", fontWeight: 500, marginBottom: 1 }}>{row.name}</div>
              <div style={{ fontSize: 8, fontFamily: "monospace", color: "rgba(0,0,0,0.30)" }}>#{row.id} · {row.latency}</div>
            </div>

            {/* Event Description */}
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontSize: 10, color: "rgba(0,0,0,0.70)", lineHeight: 1.35,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                fontFamily: "system-ui, -apple-system, sans-serif"
              }}>{row.event}</div>
            </div>

            {/* Subsystem / Tier */}
            <div style={{ fontSize: 8.5, fontFamily: "monospace", color: "rgba(0,0,0,0.45)" }}>
              <span className="px-1.5 py-0.5 rounded bg-black/[0.04] border border-black/[0.04]">
                {row.tier}
              </span>
            </div>

            {/* Verdict Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: row.verdict.color,
                boxShadow: `0 0 6px ${row.verdict.color}66`,
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: 8.5,
                fontFamily: "monospace",
                color: row.verdict.color,
                fontWeight: 600,
                textTransform: "uppercase"
              }}>
                {row.verdict.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes rowSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes statusPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}

export function LiveAgentCounter() {
  const [count, setCount] = useState(3847)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const t = setInterval(() => {
      setCount(v => v + Math.floor(Math.random() * 3 - 1))
    }, 1200)
    return () => clearInterval(t)
  }, [])

  return (
    <span style={{
      fontFamily: "monospace",
      fontSize: "clamp(3rem, 6vw, 5rem)",
      fontWeight: 300,
      color: "rgba(0,0,0,0.85)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      transition: "color 0.3s ease",
    }}>
      {mounted ? count.toLocaleString("en-US") : "3,847"}
    </span>
  )
}
