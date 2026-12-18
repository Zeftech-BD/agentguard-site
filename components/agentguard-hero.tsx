"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { IntroAnimation, HERO_REVEAL_MS } from "@/components/intro-animation"

const INSTALL_COMMANDS = {
  linux: "curl -fsSL https://agentguard.sajib.tech/install.sh | bash",
  windows: "irm https://agentguard.sajib.tech/install.ps1 | iex",
} as const

export function AgentGuardHero() {
  const [installOs, setInstallOs] = useState<keyof typeof INSTALL_COMMANDS>("linux")
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")
  const [heroReady, setHeroReady] = useState(false)
  const [visualReady, setVisualReady] = useState(false)
  const [skipIntro, setSkipIntro] = useState(false)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleIntroDone = useCallback(() => setHeroReady(true), [])

  useEffect(() => {
    if (navigator.userAgent.toLowerCase().includes("win")) setInstallOs("windows")
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSkipIntro(true)
      setHeroReady(true)
      setVisualReady(true)
      return
    }
    const timer = setTimeout(() => setVisualReady(true), HERO_REVEAL_MS)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current)
  }, [])

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMANDS[installOs])
      setCopyStatus("copied")
      if (copyTimer.current) clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2500)
    } catch {
      setCopyStatus("failed")
    }
  }

  return (
    <>
      {!skipIntro && <IntroAnimation onDone={handleIntroDone} />}
      <section id="hero" className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden pb-16 pt-32" aria-labelledby="hero-heading">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="/images/hero-shield.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="w-full h-full object-cover object-center md:object-[center_35%]"
            style={{
              transform: visualReady ? "scale(1.02)" : "scale(0.92)",
              opacity: visualReady ? 0.95 : 0,
              filter: visualReady ? "blur(0px)" : "blur(16px)",
              transition: "transform 2.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease, filter 1.8s ease",
            }}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "70%", background: "linear-gradient(to top, #F5F4F0 0%, #F5F4F0 25%, rgba(245,244,240,0.85) 45%, rgba(245,244,240,0.45) 65%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "25%", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none" style={{ height: "45%", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", maskImage: "linear-gradient(to top, black 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)" }} />

        <div className="relative z-30 flex flex-col px-6 md:px-12 lg:px-20 max-w-5xl">
          <div
            className="mb-6 flex items-center gap-2"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans font-medium text-emerald-800 bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LOCAL-FIRST RUNTIME SECURITY &amp; MCP HUB
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#111] leading-[1.02] tracking-tight mb-8"
            style={{
              fontFamily: '"IBM Plex Sans", sans-serif',
              opacity: heroReady ? 1 : 0,
              filter: heroReady ? "blur(0px)" : "blur(20px)",
              transform: heroReady ? "translateY(0px)" : "translateY(28px)",
              transition: "opacity 1s cubic-bezier(0.16,1,0.3,1), filter 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            Runtime security &amp;<br />governance for<br />autonomous agents.
          </h1>

          <p
            className="text-base sm:text-lg text-black/60 max-w-2xl font-light leading-relaxed mb-8"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 80ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) 80ms",
            }}
          >
            A local service that helps block risky prompts, redact secrets, and control agent spend. Connect OpenCode, Claude Code, Codex CLI, Antigravity, OpenClaw, or an MCP client, and review decisions in the dashboard.
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-2 mb-6">
            <a href="#demo" className="inline-flex items-center gap-2 min-h-11 text-base font-medium hover:text-emerald-800 transition-colors">
              Watch AgentGuard in action <span aria-hidden="true">↗</span>
            </a>
            <a href="#remote-access" className="inline-flex items-center gap-2 min-h-11 text-base font-medium hover:text-emerald-800 transition-colors">
              Remote dashboard via Cloudflare Tunnel <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div
            className="flex flex-col gap-2.5 mb-10 max-w-xl"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 140ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) 140ms",
            }}
          >
            <div className="flex items-center gap-1.5 self-start" role="group" aria-label="Quick install platform">
              {(["linux", "windows"] as const).map(os => (
                <button
                  key={os}
                  type="button"
                  onClick={() => { setInstallOs(os); setCopyStatus("idle") }}
                  aria-pressed={installOs === os}
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono tracking-wider transition-colors ${installOs === os ? "bg-[#111] text-white shadow-xs font-medium" : "bg-black/[0.04] text-black/60 hover:text-black hover:bg-black/[0.08]"}`}
                >
                  {os === "linux" ? "Linux / macOS" : "Windows (PowerShell)"}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl bg-white/90 border border-black/10 shadow-sm backdrop-blur-md font-mono text-xs text-[#111] overflow-x-auto min-w-0">
                <span className="text-black/35 select-none mr-2 font-mono shrink-0" aria-hidden="true">{installOs === "windows" ? "PS>" : "$"}</span>
                <code className="truncate selection:bg-black selection:text-white" title={INSTALL_COMMANDS[installOs]}>{INSTALL_COMMANDS[installOs]}</code>
                <button
                  type="button"
                  onClick={() => void copyCommand()}
                  aria-label="Copy quick install command"
                  className="ml-3 px-2.5 py-1 rounded-md text-[10px] tracking-wider font-sans uppercase font-medium bg-black/[0.05] hover:bg-black/[0.1] text-black/70 hover:text-black transition-colors shrink-0"
                >
                  {copyStatus === "copied" ? "COPIED" : "COPY"}
                </button>
              </div>
              <a href="https://github.com/Sajibv1/AgentGuard" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-[#111] text-white hover:bg-[#333] transition-colors text-xs font-medium tracking-widest text-center shrink-0 flex items-center justify-center gap-2">
                <span>EXPLORE GITHUB</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
              </a>
            </div>
            <span role="status" className={copyStatus === "failed" ? "text-sm text-black/70 break-all" : "sr-only"}>
              {copyStatus === "copied" ? "Install command copied." : copyStatus === "failed" ? `Copy unavailable. Select this command: ${INSTALL_COMMANDS[installOs]}` : ""}
            </span>
            <p className="text-xs text-black/50">Full AI installer · <a href="#quickstart" className="underline underline-offset-4 hover:text-black">Lightweight setup guide</a></p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 pt-4 border-t border-black/[0.06]">
            {[
              { value: "Inspect", label: "Risky content" },
              { value: "Redact", label: "Exposed secrets" },
              { value: "Budget", label: "Session limits" },
              { value: "Audit", label: "Recorded decisions" },
            ].map((item, i) => (
              <div key={item.value} style={{
                opacity: heroReady ? 1 : 0,
                filter: heroReady ? "blur(0px)" : "blur(14px)",
                transform: heroReady ? "translateY(0px)" : "translateY(16px)",
                transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${160 + i * 70}ms`,
              }}>
                <div className="text-2xl sm:text-3xl text-[#111] font-light tracking-tight" style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}>{item.value}</div>
                <div className="text-[11px] text-black/45 tracking-widest uppercase mt-1 font-mono">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
