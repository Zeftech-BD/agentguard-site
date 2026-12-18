"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { DemoPlayer } from "@/components/agentguard-demos"
import type { AgentGuardDemo } from "@/lib/agentguard-demos"
import demoStyles from "@/styles/agentguard-demos.module.css"
import styles from "@/styles/agentguard-setup.module.css"

const setupRecording: AgentGuardDemo = {
  id: "setup",
  label: "Installation",
  title: "From installer to running service.",
  duration: "1 min",
  description: "Watch a real Linux installation: hardware checks, package download, agent hooks, local startup, and a successful dashboard health check.",
  steps: [
    "Run the published installer with --lightweight --yes --no-start. It checks hardware, installs AgentGuard, prepares the dashboard, and configures the available agent hooks.",
    "Add ~/.local/bin to PATH, then run agentguard serve --daemon --no-tunnel to start the service locally.",
    "Run agentguard status and query /v1/healthz. This installation reports RUNNING in enforce mode and status ok.",
    "Request http://127.0.0.1:8907/. The dashboard responds with HTTP 200.",
  ],
}

const remoteAccessRecording: AgentGuardDemo = {
  id: "remote-access",
  label: "Remote access",
  title: "From public URL to live events.",
  duration: "33 sec",
  description: "Watch AgentGuard start a Cloudflare Tunnel, sign in through the public HTTPS address, and receive a live firewall verdict in the remote dashboard.",
  steps: [
    "Start AgentGuard with --daemon --tunnel, then run agentguard status to find the public URL and access code.",
    "Open the public trycloudflare.com address in a fresh browser. AgentGuard shows its remote login page.",
    "Enter the generated access code and select Unlock Dashboard to open the Live Monitor.", // taste-skill-ignore: exact label in the recorded product UI.
    "A sample instruction-override prompt is checked by the local firewall. Its real block verdict arrives in the remote dashboard; open the event to inspect it.",
  ],
}

const commands = {
  unix: {
    install: "curl -fsSL https://agentguard.sajib.tech/install.sh | bash -s -- --lightweight --yes --no-start",
    start: 'export PATH="$HOME/.local/bin:$PATH"\nagentguard serve --daemon --no-tunnel',
    full: "curl -fsSL https://agentguard.sajib.tech/install.sh | bash",
  },
  windows: {
    install: "& ([scriptblock]::Create((irm https://agentguard.sajib.tech/install.ps1))) -Lightweight -Yes -NoStart",
    start: "agentguard serve --daemon --no-tunnel",
    full: "irm https://agentguard.sajib.tech/install.ps1 | iex",
  },
} as const

function Command({ command, label }: { command: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className={styles.command}>
      <pre tabIndex={0} aria-label={label}><code>{command}</code></pre>
      <button type="button" onClick={() => void copy()} aria-label={`Copy ${label}`}>
        {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span className={status === "failed" ? styles.copyError : "sr-only"} role="status">
        {status === "copied" ? `${label} copied.` : status === "failed" ? "Copy unavailable. Select and copy the command above." : ""}
      </span>
    </div>
  )
}

export function AgentGuardSetup() {
  const [platform, setPlatform] = useState<keyof typeof commands>("unix")
  const selected = commands[platform]

  return (
    <section id="quickstart" className={`${demoStyles.section} ${styles.setup}`} aria-labelledby="setup-heading">
      <div className={demoStyles.container}>
        <div className={demoStyles.sectionHeading}>
          <h2 id="setup-heading">Set up AgentGuard.</h2>
          <p>Follow the recorded installation, then run the commands for your platform. This guide starts in Lightweight Mode with local dashboard access.</p>
        </div>

        <DemoPlayer demo={setupRecording} height={960} posterAlt="Recorded AgentGuard terminal installation showing configured agent hooks, Lightweight Mode, and the local dashboard address" />
        <p className={demoStyles.captureNote}>Recorded in a clean Linux container. Download waits are shortened and output is paced for readability. This installation skips Ollama and starts with the tunnel disabled.</p>

        <div className={styles.instructions}>
          <section id="deployment" className={styles.modes} aria-labelledby="modes-heading">
            <h3 id="modes-heading">Choose your inspection mode.</h3>
            <table>
              <thead><tr><th scope="col">Mode</th><th scope="col">Local safety model</th></tr></thead>
              <tbody>
                <tr><th scope="row">Lightweight</th><td>Rules, heuristics, secret scanning, and threat lookup. No Ollama or Llama Guard required. Used in this guide.</td></tr>
                <tr><th scope="row">Full AI</th><td>Adds local Llama Guard through Ollama. The installer checks hardware and offers model setup. Requires additional memory and disk space.</td></tr>
              </tbody>
            </table>
            <p>Both modes include agent hooks, MCP tools, the dashboard, session budgets, threat lookup, and optional Cloudflare remote access. For hardware checks on your machine, run <code>agentguard hwcheck</code> after installation.</p>
          </section>
          <div className={styles.instructionsHeading}>
            <h3>Run it on your machine.</h3>
            <div className={styles.platforms} role="group" aria-label="Installation platform">
              <button type="button" aria-pressed={platform === "unix"} onClick={() => setPlatform("unix")}>Linux / macOS</button>
              <button type="button" aria-pressed={platform === "windows"} onClick={() => setPlatform("windows")}>Windows</button>
            </div>
          </div>
          <p className={styles.requirements}>Have Python 3.11+ and Git installed. Linux/macOS also needs curl; npm is needed if the downloaded release has no dashboard bundle. On Windows, use PowerShell.</p>

          <ol className={styles.steps}>
            <li>
              <div><h3>Install the runtime</h3><p>The installer downloads AgentGuard and configures agent hooks. <code>{platform === "unix" ? "--yes" : "-Yes"}</code> accepts its prompts; <code>{platform === "unix" ? "--no-start" : "-NoStart"}</code> leaves startup to the next command.</p></div>
              <Command key={`${platform}-install`} command={selected.install} label="install command" />
            </li>
            <li>
              <div><h3>Start locally</h3><p>Run the service in the background. <code>--no-tunnel</code> keeps this launch local.{platform === "windows" ? " Open a new PowerShell window first so the updated PATH is available." : " The PATH export makes the CLI available in this terminal."}</p></div>
              <Command key={`${platform}-start`} command={selected.start} label="start command" />
            </li>
            <li>
              <div><h3>Check and open</h3><p>Look for <code>RUNNING</code>, then open the dashboard to see your agent sessions and security events.</p><a className={demoStyles.textLink} href="http://127.0.0.1:8907/" target="_blank" rel="noreferrer">Open local dashboard <ArrowUpRight size={16} aria-hidden="true" /></a></div>
              <div className={styles.verify}>
                <Command command="agentguard status" label="status command" />
                <p>Dashboard: <code>http://127.0.0.1:8907/</code><br />Need diagnostics? Run <code>agentguard doctor</code>.</p>
              </div>
            </li>
          </ol>
          <details className={styles.fullMode}>
            <summary>Install Full AI Mode instead</summary>
            <p>Use the default installer for local Llama Guard checks. It checks your hardware and asks before installing Ollama and the model. This flow starts AgentGuard and can create a Cloudflare dashboard tunnel when <code>cloudflared</code> is available.</p>
            <Command key={`${platform}-full`} command={selected.full} label="Full AI install command" />
          </details>
          <a className={demoStyles.textLink} href="https://github.com/Sajibv1/AgentGuard#quickstart" target="_blank" rel="noreferrer">Read the installation docs <ArrowUpRight size={16} aria-hidden="true" /></a>
          <section id="remote-access" className={styles.remoteAccess} aria-labelledby="remote-access-heading">
            <h3 id="remote-access-heading">Access your dashboard remotely.</h3>
            <p className={styles.remoteIntro}>AgentGuard creates a public HTTPS URL through Cloudflare Quick Tunnel, so you can check sessions and security events from another device. No Cloudflare account required.</p>
            <div className={styles.remoteRecording}>
              <DemoPlayer demo={remoteAccessRecording} posterAlt="Recorded AgentGuard remote login page reached through a real public Cloudflare Tunnel URL" />
              <p className={demoStyles.captureNote}>Recorded through a real public Cloudflare Tunnel in Lightweight Mode with a sample session and a real firewall verdict. The tunnel and access code shown belonged to a disposable instance, closed after capture. Connection waits in the terminal are shortened.</p>
            </div>
            <div className={styles.remoteGrid}>
              <div>
                <dl className={demoStyles.featureList}>
                  <div><dt>A public dashboard URL</dt><dd>Run <code>agentguard status</code> and open the <code>https://&lt;id&gt;.trycloudflare.com</code> address shown as <code>public URL</code> on your phone or another computer.</dd></div>
                  <div><dt>An access code for remote login</dt><dd>With the default authentication enabled, enter the <code>access code</code> from startup output or <code>agentguard status</code>. Local hooks and the CLI keep working without a login.</dd></div>
                  <div><dt>A temporary connection</dt><dd>The URL lasts while the tunnel is running. A restart creates a new URL and access code. AgentGuard still runs on your machine; remote dashboard traffic passes through Cloudflare.</dd></div>
                </dl>
                <p className={styles.tunnelNote}>Tunneling is enabled by default when <code>cloudflared</code> is available. The installer attempts to install it automatically. If no public URL appears, check <code>agentguard status</code> and <code>~/.agentguard/agentguard.log</code>.</p>
                <a className={demoStyles.textLink} href="https://github.com/Sajibv1/AgentGuard#remote-access--cloudflare-quick-tunnel--access-code-auth" target="_blank" rel="noreferrer">Read the remote access docs <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <div className={styles.tunnelCommands}>
                <div>
                  <h4>Restart with a tunnel</h4>
                  <p>The installation recording starts locally with <code>--no-tunnel</code>. Stop that service first, then restart with <code>--tunnel</code> and retrieve your URL and code. These commands work on all three platforms.</p>
                  <Command command={"agentguard stop\nagentguard serve --daemon --tunnel\nagentguard status"} label="enable tunnel commands" />
                </div>
                <div>
                  <h4>Return to local-only access</h4>
                  <p>Stop the tunnel-backed service and restart with <code>--no-tunnel</code>. Your dashboard stays available at <code>http://127.0.0.1:8907/</code>.</p>
                  <Command command={"agentguard stop\nagentguard serve --daemon --no-tunnel"} label="disable tunnel commands" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
