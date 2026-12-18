"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { agentGuardDemos, type AgentGuardDemo } from "@/lib/agentguard-demos"
import styles from "@/styles/agentguard-demos.module.css"

export function DemoPlayer({ demo, width = 1440, height = 900, posterAlt }: { demo: AgentGuardDemo; width?: number; height?: number; posterAlt?: string }) {
  const [failed, setFailed] = useState(false)
  const path = `/demos/${demo.id}`

  return (
    <>
      <div className={styles.screen} style={{ aspectRatio: `${width} / ${height}` }}>
        {!failed ? (
          <video
            ref={node => {
              // Preloaded media can fail before React attaches its error handler.
              if (node?.error) setFailed(true)
            }}
            className={styles.video}
            width={width}
            height={height}
            src={`${path}.mp4`}
            poster={`${path}.webp`}
            preload="auto"
            autoPlay
            controls
            controlsList="nodownload"
            muted
            playsInline
            loop
            aria-label={`${demo.label}: recorded AgentGuard demonstration`}
            aria-describedby={`demo-description-${demo.id}`}
            onError={() => setFailed(true)}
          >
            <track kind="descriptions" src={`${path}.vtt`} srcLang="en" label="English walkthrough" />
            Your browser does not support video. Read the walkthrough below.
          </video>
        ) : (
          <img
            className={styles.video}
            width={width}
            height={height}
            src={`${path}.webp`}
            alt={posterAlt ?? `${demo.label} in the AgentGuard dashboard, using sample traffic`}
          />
        )}
      </div>
      {failed && <p className={styles.mediaError} role="status">This recording couldn’t load. Read the walkthrough below.</p>}
      <div className={styles.demoDescription}>
        <div>
          <h3>{demo.title}</h3>
          <p id={`demo-description-${demo.id}`}>{demo.description}</p>
        </div>
        <details className={styles.walkthrough}>
          <summary>Read the walkthrough</summary>
          <ol>{demo.steps.map(step => <li key={step}>{step}</li>)}</ol>
        </details>
      </div>
    </>
  )
}

export function AgentGuardDemos() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const demo = agentGuardDemos[active]

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === "ArrowRight") next = (index + 1) % agentGuardDemos.length
    else if (event.key === "ArrowLeft") next = (index - 1 + agentGuardDemos.length) % agentGuardDemos.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = agentGuardDemos.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="demo" className={`${styles.section} ${styles.showcase}`} aria-labelledby="demo-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeading}>
          <h2 id="demo-heading">See AgentGuard work.</h2>
          <p>From a blocked prompt to the evidence behind it. Explore five short recordings of the real dashboard.</p>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="AgentGuard demonstrations">
          {agentGuardDemos.map((item, index) => (
            <button
              type="button"
              key={item.id}
              role="tab"
              id={`demo-tab-${item.id}`}
              aria-controls={`demo-panel-${item.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              ref={node => { tabs.current[index] = node }}
              onClick={() => setActive(index)}
              onKeyDown={event => onTabKey(event, index)}
            >
              <span>{item.label}</span><span>{item.duration}</span>
            </button>
          ))}
        </div>
        {agentGuardDemos.map(item => (
          <div key={item.id} role="tabpanel" id={`demo-panel-${item.id}`} aria-labelledby={`demo-tab-${item.id}`} tabIndex={0} hidden={item.id !== demo.id}>
            {item.id === demo.id && <DemoPlayer key={demo.id} demo={demo} />}
          </div>
        ))}
        <p className={styles.captureNote}>Recorded locally with sample traffic in Lightweight Mode. Firewall, retrieval, and breaker decisions are produced by AgentGuard. Llama Guard is disabled in these recordings.</p>
        <a className={styles.textLink} href="#dashboard">Explore the dashboard features <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function Screenshot({ src, alt, caption, width = 1440, height = 900 }: { src: string; alt: string; caption: string; width?: number; height?: number }) {
  return (
    <figure className={styles.screenshot}>
      <a href={`/demos/${src}.webp`} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${caption}`}>
        <img src={`/demos/${src}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption}<ArrowUpRight size={15} aria-hidden="true" /></figcaption>
    </figure>
  )
}

export function AgentGuardFeatureWalkthroughs() {
  return (
    <div id="dashboard" className={styles.features}>
      <section id="rag" className={styles.section} aria-labelledby="evidence-heading">
        <div className={`${styles.container} ${styles.featureSplit}`}>
          <div className={styles.featureCopy}>
            <h2 id="evidence-heading">Follow the evidence.</h2>
            <p>A verdict is the starting point. Threat RAG connects a suspicious action to MITRE ATLAS, OWASP, and your own security policies.</p>
            <dl className={styles.featureList}>
              <div><dt>Inspect the match</dt><dd>Read the source context, hybrid retrieval score, and token-level ColBERT alignments.</dd></div>
              <div><dt>Connect the actions</dt><dd>Explore graph paths between a session, sensitive files, tools, and external destinations.</dd></div>
              <div><dt>Add your own policy</dt><dd>Ingest workspace rules from the dashboard and make them available to threat retrieval.</dd></div>
            </dl>
            <a className={styles.textLink} href="/demos/threat-rag.mp4" target="_blank" rel="noreferrer">Watch the threat lookup <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <Screenshot src="threat-rag" alt="AgentGuard threat evidence showing an AML.T0048 match, token alignments, and graph traversal paths" caption="Threat evidence and related lineage · sample session" />
        </div>
      </section>

      <section id="breaker" className={`${styles.section} ${styles.budgetSection}`} aria-labelledby="budgets-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="budgets-heading">Set limits. Keep control.</h2>
            <p>Give each session a token, iteration, and cost budget. Choose how the circuit breaker responds when a run goes too far.</p>
          </div>
          <Screenshot src="session-budgets" alt="Session budget form with a saved 10,000-token limit, 30 iterations, and a five-dollar cost limit" caption="Saved session budgets persist across resets and restarts" width={1330} height={429} />
          <div className={styles.budgetDetails}>
            <div><h3>A response that fits the run.</h3><p>Configure alert, approval-pause, or process-termination behavior. The recordings show the approval workflow after a sample session exceeds its token limit.</p></div>
            <div><h3>Your decision, in the event log.</h3><p>Review pending approvals in the monitor. Approve or deny the request and keep the decision alongside the session’s events.</p></div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.usageSection}`} aria-labelledby="usage-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="usage-heading">Know where tokens go.</h2>
            <p>Track input, output, cache usage, and reported spend by model and session. Unpriced calls stay visible, so missing cost never looks like free usage.</p>
          </div>
          <Screenshot src="usage-overview" alt="Token flow dashboard with input and output totals, recorded cost charts, and model and session filters for sample traffic" caption="Token flow and reported cost · sample telemetry" />
          <div className={styles.usageFooter}>
            <p>Charts reflect the usage reported by connected integrations. Missing price information is marked explicitly.</p>
            <a className={styles.textLink} href="#quickstart">Set up AgentGuard <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  )
}
