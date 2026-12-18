import { ArrowDown, ArrowUpRight } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { AgentGuardHero } from "@/components/agentguard-hero"
import { AgentGuardDemos, AgentGuardFeatureWalkthroughs } from "@/components/agentguard-demos"
import { AgentGuardSetup } from "@/components/agentguard-setup"
import demoStyles from "@/styles/agentguard-demos.module.css"
import styles from "@/styles/agentguard-page.module.css"

export default function AgentGuardPublicPage() {
  return (
    <div className={styles.page}>
      <MobileNav />
      <main id="main-content">
        <AgentGuardHero />

        <AgentGuardDemos />

        <section id="architecture" className={demoStyles.section} aria-labelledby="overview-heading">
          <div className={demoStyles.container}>
            <div className={demoStyles.sectionHeading}>
              <h2 id="overview-heading">What AgentGuard checks.</h2>
              <p>Connected agent hooks send prompts, tool arguments, and outputs to the local service. Coverage and enforcement depend on the integration and configured mode.</p>
            </div>
            <dl className={styles.overview}>
              <div id="firewall">
                <dt>Risky prompts and secrets</dt>
                <dd>Rules, secret scanning, and threat lookup inspect submitted content. Policies choose whether to allow, sanitize, request approval, or block it. Full AI Mode adds local Llama Guard checks.</dd>
              </div>
              <div>
                <dt>Session limits and loops</dt>
                <dd>The circuit breaker tracks reported usage and repeated tool activity against session limits. Configure alerts, approval pauses, or process termination. <a href="#breaker">See the budget workflow <ArrowDown size={16} aria-hidden="true" /></a></dd>
              </div>
              <div id="mcp">
                <dt>Your agent integrations</dt>
                <dd>Connect OpenCode, Claude Code, Codex CLI, Antigravity, OpenClaw, or LangGraph. MCP clients can call the firewall, budget, and lineage tools. See the docs for each integration’s setup and supported controls.</dd>
              </div>
            </dl>
            <div className={styles.overviewFooter}>
              <p>Inspection and event storage run locally. Optional remote dashboard access routes through Cloudflare; your agent’s own model and network connections are separate.</p>
              <a href="https://github.com/Sajibv1/AgentGuard#how-each-part-works" target="_blank" rel="noreferrer" className={demoStyles.textLink}>Read the technical docs <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <AgentGuardFeatureWalkthroughs />
        <AgentGuardSetup />

        <section className={`${demoStyles.section} ${styles.closing}`} aria-labelledby="closing-heading">
          <div className={`${demoStyles.container} ${styles.closingContent}`}>
            <div>
              <h2 id="closing-heading">Start with a local run.</h2>
              <p>Follow the recorded installation, connect your agent, and review its first security events in the dashboard.</p>
            </div>
            <div className={styles.closingActions}>
              <a href="#quickstart" className={styles.primaryAction}>Open the setup guide <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a href="https://github.com/Sajibv1/AgentGuard#quickstart" target="_blank" rel="noreferrer" className={styles.textLink}>Read the documentation <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${demoStyles.container} ${styles.footerContent}`}>
          <a href="#main-content" className={styles.wordmark}><img src="/icon.svg" alt="" width={24} height={24} />AgentGuard</a>
          <nav aria-label="Footer navigation">
            <a href="#demo">Demos</a>
            <a href="#architecture">How it works</a>
            <a href="#quickstart">Setup</a>
            <a href="#remote-access">Remote access</a>
            <a href="https://github.com/Sajibv1/AgentGuard" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
          <p>© 2026 AgentGuard. Local-first security for coding agents.</p>
        </div>
      </footer>
    </div>
  )
}
