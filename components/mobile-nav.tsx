"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
  { label: "Demos",          href: "#demo" },
  { label: "Architecture",   href: "#architecture" },
  { label: "Firewall",       href: "#firewall" },
  { label: "Threat-RAG",     href: "#rag" },
  { label: "Breaker",        href: "#breaker" },
  { label: "MCP Hub",        href: "#mcp" },
  { label: "Dashboard",      href: "#dashboard" },
]

const NAV_STYLE = {
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  background: "rgba(245,244,240,0.45)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)",
} as const

export function MobileNav() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-5xl">

        {/* Main bar */}
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between px-5 py-2.5 rounded-2xl border border-black/[0.08]"
          style={NAV_STYLE}
        >
          <a href="#main-content" onClick={close} className="flex items-center gap-2.5 group">
            <img src="/icon.svg" alt="" className="w-5 h-5 rounded-md group-hover:scale-105 transition-transform" />
            <span className="font-pixel text-xs tracking-[0.25em] text-[#111] font-semibold group-hover:opacity-75 transition-opacity">
              AGENTGUARD
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-4" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-[11px] text-black/60 hover:text-black transition-colors duration-200 tracking-wide font-medium"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Sajibv1/AgentGuard"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] px-3.5 py-1.5 rounded-xl border border-black/10 text-black/70 hover:text-black hover:border-black/25 hover:bg-black/[0.04] transition-colors duration-200 tracking-wide hidden sm:inline-flex items-center gap-1.5"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              <span>GITHUB</span>
            </a>
            <a
              href="#quickstart"
              className="text-[11px] px-3.5 py-1.5 rounded-xl bg-[#111] text-white hover:bg-[#333] transition-colors duration-200 tracking-wide font-medium hidden lg:inline-block"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              INSTALL
            </a>

            {/* Burger — mobile only */}
            <button
              onClick={() => setOpen(v => !v)}
              className="lg:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] rounded-lg hover:bg-black/[0.04] transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          id="mobile-navigation"
          hidden={!open}
          className="lg:hidden mt-2 overflow-y-auto max-h-[calc(100dvh-100px)]"
        >
          <div
            className="rounded-2xl border border-black/[0.06] px-2 py-2 flex flex-col"
            style={NAV_STYLE}
          >
            {NAV_LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                onClick={close}
                className="px-4 py-3 text-sm text-black/60 hover:text-black hover:bg-black/[0.03] rounded-xl transition-colors tracking-wide"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-1 px-2 pb-1 flex flex-col gap-2">
              <a
                href="#quickstart"
                onClick={close}
                className="w-full text-center text-[11px] px-4 py-2.5 rounded-xl bg-[#111] text-white hover:bg-[#333] transition-colors duration-200 tracking-wide font-medium"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                INSTALL AGENTGUARD
              </a>
              <a
                href="https://github.com/Sajibv1/AgentGuard"
                target="_blank"
                rel="noreferrer"
                className="w-full text-center text-[11px] px-4 py-2 rounded-xl border border-black/10 text-black/70 hover:text-black transition-colors duration-200 tracking-wide"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                VIEW ON GITHUB
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
