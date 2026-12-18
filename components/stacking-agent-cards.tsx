"use client"

import { useEffect, useRef, useState } from "react"

const AGENTS = [
  {
    label: "TIER 1 - 5 FIREWALL",
    title: "Deterministic regex to local Llama Guard 3",
    desc: "Evaluates every inbound prompt, tool argument, and untrusted output across 21 high-confidence regex rules, structural heuristics, recursive Base64 decoding, in-place secret redaction, and local MLCommons hazard classification (S1-S15).",
    stats: [{ v: "21", l: "regex rules" }, { v: "< 2ms", l: "deterministic latency" }, { v: "100%", l: "local execution" }],
    img: "/images/firewall-layers.jpg",
  },
  {
    label: "THREAT-RAG & GRAPHRAG",
    title: "Contextual retrieval & 3-hop attack lineage",
    desc: "Cuts policies at semantic valleys (< 0.38 cosine), injects Anthropic-style contextual prefixes, and reranks with ColBERT Late-Interaction MaxSim. Correlates multi-turn tool traces to catch credential exfiltration chains (MITRE AML.T0048).",
    stats: [{ v: "55%", l: "ColBERT weight" }, { v: "3-Hop", l: "attack graph traversal" }, { v: "SQLite", l: "dual dense+token index" }],
    img: "/images/graphrag-nodes.jpg",
  },
  {
    label: "CIRCUIT BREAKER",
    title: "Behavioral loop detection & budget shields",
    desc: "Enforces hard ceilings on tokens, iterations, USD cost, and consecutive tool errors. Actively detects infinite A-B-A-B tool oscillation, repeat argument cycling, and sliding-window entropy collapse with automatic SIGTERM termination.",
    stats: [{ v: "6", l: "tracked budgets" }, { v: "0", l: "runaway loop drain" }, { v: "SIGTERM", l: "process kill switch" }],
    img: "/images/breaker-switch.jpg",
  },
  {
    label: "MODEL CONTEXT PROTOCOL (MCP)",
    title: "Standardized MCP host & permission gateway",
    desc: "Exposes 3 built-in MCP servers (firewall, breaker, lineage) over stdio, SSE, and Streamable HTTP JSON-RPC 2.0. Enforces strict least-privilege boundaries across external connectors (read-only Postgres, scoped GitHub, allowlisted Fetch).",
    stats: [{ v: "6", l: "MCP servers" }, { v: "10", l: "governed tools" }, { v: "3", l: "transports (stdio/SSE/RPC)" }],
    img: "/images/mcp-hub.jpg",
  },
]

const STICKY_TOP   = 80   // matches top: 80px on first card
const STICKY_STEP  = 16   // each card stacks 16px lower
const SCALE_STEP   = 0.04 // scale reduction per card stacked on top
const OFFSET_STEP  = 8    // px pushed down per card stacked on top

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04]">
      {children}
    </span>
  )
}

export function StackingAgentCards() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  // depth[i] = 0..N how many cards are currently stacked on top of card i
  const [depth, setDepth] = useState<number[]>(AGENTS.map(() => 0))

  useEffect(() => {
    function onScroll() {
      const nextDepth = AGENTS.map((_, i) => {
        // Count how many cards j > i are currently in sticky position (i.e. have scrolled past card i)
        let count = 0
        for (let j = i + 1; j < AGENTS.length; j++) {
          const el = cardRefs.current[j]
          if (!el) continue
          const rect = el.getBoundingClientRect()
          const stickyTopJ = STICKY_TOP + j * STICKY_STEP
          // Card j is "on top of" card i when it has reached its sticky position
          if (rect.top <= stickyTopJ + 2) count++
        }
        return count
      })
      setDepth(nextDepth)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="flex flex-col" style={{ perspective: "1400px", perspectiveOrigin: "50% 0%" }}>
      {AGENTS.map((agent, i) => {
        const d         = depth[i]
        const scale     = 1 - d * SCALE_STEP
        const translateY = d * OFFSET_STEP

        return (
          <div
            key={agent.label}
            ref={el => { cardRefs.current[i] = el }}
            className="sticky mb-4"
            style={{ top: `${STICKY_TOP + i * STICKY_STEP}px`, zIndex: 10 + i }}
          >
            <div
              style={{
                transform:      `scale(${scale}) translateY(${translateY}px)`,
                transformOrigin: "top center",
                transition:     "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
                willChange:     "transform",
              }}
            >
              <div className="group relative bg-[#faf9f7] rounded-2xl border border-black/[0.07] overflow-hidden cursor-pointer">

                {/* ── MOBILE: image top, fades out at bottom ── */}
                {agent.img && (
                  <div className="relative w-full h-52 pointer-events-none md:hidden">
                    <img
                      src={agent.img}
                      alt={agent.label}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      style={{
                        maskImage: "linear-gradient(to bottom, black 0%, black 35%, transparent 85%)",
                        WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 35%, transparent 85%)",
                      }}
                    />
                  </div>
                )}

                {/* ── DESKTOP: image right, fades out at left (absolute) ── */}
                {agent.img && (
                  <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 pointer-events-none">
                    <img
                      src={agent.img}
                      alt={agent.label}
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(to right, #faf9f7 0%, transparent 55%)",
                      }}
                    />
                  </div>
                )}

                {/* Text content */}
                <div
                  className="relative z-10 p-8"
                  style={{ maxWidth: agent.img ? undefined : "100%" }}
                  // On desktop limit to left 60% so text doesn't overlap image
                >
                  <div className="md:max-w-[60%]">
                    <div className="flex items-start justify-between mb-6">
                      <Tag>{agent.label}</Tag>
                    </div>
                    <h3 className="text-xl font-light mb-3">{agent.title}</h3>
                    <p className="text-sm text-black/45 leading-relaxed mb-8">{agent.desc}</p>
                  </div>
                  <div className="flex gap-8 pt-6 border-t border-black/[0.06]">
                    {agent.stats.map(s => (
                      <div key={s.l}>
                        <div className="text-2xl font-light">{s.v}</div>
                        <div className="text-[11px] text-black/35 tracking-widest mt-0.5">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
