export const agentGuardDemos = [
  {
    id: "firewall",
    label: "Firewall",
    title: "Inspect a firewall verdict.",
    duration: "10 sec",
    description: "An instruction override is blocked. A sample AWS key is sanitized. Open the event to inspect the decision, risk score, and matching rules.",
    steps: ["The live monitor shows an allowed request.", "An instruction-override request receives a block verdict.", "A sample credential receives a sanitize verdict; the blocked event is opened for inspection."],
  },
  {
    id: "threat-rag",
    label: "Threat lookup",
    title: "See the evidence behind a risk.",
    duration: "10 sec",
    description: "Search for credential exfiltration and inspect the matching MITRE ATLAS evidence, contextual chunks, token alignments, and related graph paths.",
    steps: ["Enter a query about exfiltrating .env credentials via curl.", "Search evidence returns ranked threat-intelligence matches.", "Inspect the source context, ColBERT token alignments, and related attack-lineage paths."],
  },
  {
    id: "circuit-breaker",
    label: "Circuit breaker",
    title: "Catch a run over budget.",
    duration: "10 sec",
    description: "Save a 10,000-token session limit. A sample usage event takes the session to 10,700 tokens, trips the breaker, and raises an approval that the operator denies.",
    steps: ["Save a 10,000-token limit and a 30-iteration limit for the demo session.", "A sample usage event exceeds the token budget; the monitor records the breaker trip.", "The operator reviews and denies the pending approval."],
  },
  {
    id: "token-usage",
    label: "Tokens & cost",
    title: "Know where the tokens go.",
    duration: "9 sec",
    description: "Explore input and output tokens alongside reported cost. Filter the sample traffic by model, then return to the complete session picture.",
    steps: ["The usage workspace displays sample token totals and reported USD cost.", "Select the sample review model to narrow the charts and totals.", "Return to all models and hover over a chart interval."],
  },
  {
    id: "mcp-tools",
    label: "MCP tools",
    title: "Run a security check through MCP.",
    duration: "9 sec",
    description: "Choose inspect_prompt_or_tool in the built-in tool runner, submit an instruction-override example, and inspect the engine’s structured block response.",
    steps: ["Browse the configured MCP servers and tools.", "Choose inspect_prompt_or_tool and enter the sample prompt as JSON.", "Execute the tool and inspect the block verdict returned by AgentGuard."],
  },
] as const

export type AgentGuardDemo = {
  id: string
  label: string
  title: string
  duration: string
  description: string
  steps: readonly string[]
}
