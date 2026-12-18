# Landing-page content cleanup

Applied November 6, 2026 after approval of the eight content-review findings.

The user subsequently requested restoration of the original entry animation, hero
presentation, and one-click installer. That restoration is now applied; the factual
content corrections and genuine recordings remain.

## Changes

- Removed the rendered synthetic audit feed and counter, scripted DevEx presentation,
  capability marquees, stacking feature cards, and separate inspection-pipeline section.
- Replaced overlapping architecture explanations with one overview of inspected content,
  session controls, and supported integrations. Coverage is scoped to connected hooks
  and the configured mode; implementation details link to the technical documentation.
- Replaced absolute privacy claims with local inspection/storage language and an explicit
  Cloudflare transport disclosure. The agent's own network/model traffic is separate.
- Replaced pricing-like deployment cards with a two-row Lightweight/Full AI comparison
  next to setup. Hooks, MCP, budgets, the dashboard, threat lookup, and optional remote
  access are shared. Full AI adds local Llama Guard through Ollama.
- Removed unsupported memory/latency/prevention figures, unsupported social proof,
  and the stale version badge. The hero and metadata describe practical benefits.
- Restored the hero's copyable default installer commands for Linux/macOS and Windows,
  platform selector, automatic Windows detection, and GitHub action. The Full AI label
  links to the Lightweight setup guide; detailed setup and tunnel commands remain there.
- Evidence navigation targets `#rag`; budgets target `#breaker`. Footer links target
  the retained sections. The legacy `#deployment` anchor points to the mode comparison.
- Restored the original letter/curtain entry animation, multi-line headline, staged
  shield and text reveal, hero artwork treatment, and floating glass navigation.
  Reduced-motion visitors skip the intro and receive the settled hero. The former
  unsupported hero metrics are now factual Inspect/Redact/Budget/Audit labels.
- All seven real recordings retain muted inline autoplay, looping, native controls,
  `controlsList="nodownload"`, posters, error fallbacks, and written walkthroughs.

## Content argument

| Section | Claim and proof |
| --- | --- |
| Hero | Runtime security and governance; copyable installers and entry points to demos and setup |
| Demos | Real allow/block/sanitize, retrieval, budget, usage, and MCP results; labeled sample inputs |
| Overview | Inspection and enforcement scope; integration and implementation documentation |
| Evidence | Inspect source matches and graph paths; actual threat-retrieval screenshot |
| Budgets | Configure limits and review decisions; saved-budget screenshot and breaker recording |
| Usage | Inspect reported tokens and costs; actual dashboard with labeled sample telemetry |
| Setup | Install, start, and check the service; Linux recording and platform-specific commands |
| Remote access | Use authenticated public dashboard access; genuine tunnel/login/event recording |

## Verification

- Production build and `git diff --check`: passed after restoration.
- Animated intro and settled shield/title: passed. The original intro component is
  reused; the headline again reads “Runtime security & governance for autonomous agents.”
- Both hero installer commands copy exactly; Windows detection, copy confirmation,
  and clipboard-error fallback passed.
- All seven recordings autoplay and decode with muted, looping, inline playback and
  native download controls suppressed.
- Every internal link has a target. Mobile navigation closes after choosing Threat-RAG.
- No horizontal overflow at 1440, 1024, 768, 390, or 320 px; no runtime page errors.
- Reduced-motion mode skips the intro and displays the hero.
- Reviewed the intro and desktop/tablet/mobile screenshots against the original
  settled hero reference. The original headline, shield treatment, and installer
  presentation are restored with the corrected copy.

Current artifacts: `/tmp/opencode/agentguard-hero-restored/` (`results.json`,
`entry-animation.png`, `1440-hero.png`, `768-hero.png`, and `390-hero.png`).
Production preview: `http://127.0.0.1:3002/`.

## Historical verification: initial cleanup before restoration

The following checks, measurements, and critique describe the superseded simplified
hero/navigation. Their design scores, page lengths, immediate-render/no-JavaScript
claims, and screenshots are not verification of the restored page.

- Production build: passed. Existing Next.js configuration skips full TypeScript checking;
  the pre-existing full-site type errors are documented in `demo-media.md`.
- Changed page/component/style design-source lint: **0 failures, 0 warnings**.
- Initial-cleanup browser design inspection: **0 failures, 2 warnings** at 1440, 768, and 390 px.
- Browser interactions: all seven recordings autoplay and decode; five demo walkthroughs
  and keyboard tabs work. Native download controls are suppressed; no GIF requests or
  download links were found.
- Unix and Windows install/start/Full AI commands, status, and both tunnel sequences
  copy exactly. The browser checks do not execute installers on the host.
- Every internal link has a target. Mobile navigation closes after choosing Evidence.
- No horizontal overflow at 1440, 1024, 768, 390, or 320 px; no runtime page errors.
- Reduced-motion mode keeps the hero readable and the remote video autoplaying.
- A failed initial MP4 load shows its poster and readable walkthrough.
- The headline remains visible without JavaScript.
- `git diff --check`: passed.

Historical artifacts: `/tmp/opencode/agentguard-content-edits/` (`results.json`,
`verify.mjs`, focused screenshots, and `final-inspection/`).

### Before / initial cleanup

| Inspector measurement | Before | Initial cleanup |
| --- | ---: | ---: |
| Visible words | 1,962 | 1,126 |
| Desktop screen lengths | 18.2 | 12 |
| Body text size | 14 px | 16 px |
| Design failures | 20 | 0 |
| Design warnings | 8 | 2 |

Warnings retained: the cream palette is the existing brand ground; the still-page warning
counts DOM movement and does not reflect the autoplay product footage. Reading is immediate
and the recordings supply motion without a preloader.

### Historical visual critique

ROUND 2

Seen in one second: the shield and “Guard your AI agents.”

Idea (one sentence): AgentGuard's recorded verdicts, saved limits, and actual command output
provide the evidence for its security and setup claims.

Live thing: choose a recording, read its walkthrough, select a platform, and copy commands.

Layout words by section: hero=illustration / demos=player / overview=definition-list /
evidence=split / budgets=wide-detail / usage=dark-field / setup=player+comparison+steps /
remote=player+instructions / close=split.

Scores: design 7.5 · usability 8 · creativity 7 · content 9 → overall 7.7.

Caps applied: none. All final inspector-listed desktop, tablet, and mobile images were read.
The work follows the existing page's shield, palette, type, and real media; no direction
redraw, new stock imagery, new generated artwork, or new recording was introduced.

Top three observations, most visible first:

1. `mobile-page-01.jpg`: the mode comparison was too wordy for its narrow description
   column. Shortened both descriptions; the shared capabilities remain in one paragraph.
2. `desktop-page-03.jpg`: notes under setup stretched too far. Capped explanatory notes
   at 65ch; the final inspection no longer reports long paragraph measures.
3. `mobile-page-01.jpg` and `mobile-page-02.jpg`: desktop dashboard labels and terminal
   output remain small inside phone-width media. Native fullscreen, full-size screenshot
   links, and written walkthroughs supply the detail.

Media provenance and sample-telemetry scope remain documented in `demo-media.md`,
`setup-media.md`, and the remote recording documentation. Nothing is presented as customer
telemetry or a measured performance benchmark.
