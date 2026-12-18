# AgentGuard website recordings

The installation recording and setup section are documented separately in
[`setup-media.md`](setup-media.md).
The latest landing-page content changes and whole-page verification are in
[`content-cleanup.md`](content-cleanup.md).

Captured November 6, 2026 from the actual React dashboard served by a dedicated local
AgentGuard service at `127.0.0.1:8917`. The dashboard was built from the parent checkout.
The service used its own temporary SQLite database, Lightweight Mode (Llama Guard off),
and the circuit breaker's approval-pause mode. No coding agents or real model calls were
run for these demos: session and usage telemetry is explicitly sample data submitted
through the events API. Firewall, MCP, retrieval, redaction, and breaker results are
computed by the real backend. The site labels this beside the player.

## Assets

All media lives in `public/demos/` and is owned by this project. There is no stock footage.
Each chapter has an H.264 MP4, looping GIF, WebP poster, and descriptive WebVTT track.

| Chapter | Length | Demonstration |
| --- | --- | --- |
| `firewall` | 9.9 s | Allow → instruction override blocked → example AWS key sanitized → inspect event |
| `threat-rag` | 9.7 s | Search credential exfiltration; inspect MITRE evidence and related graph paths |
| `circuit-breaker` | 10.0 s | Save 10,000-token limit; submit 10,700 sample tokens; deny the raised approval |
| `token-usage` | 8.6 s | Read sample usage/cost charts; filter by model; return to all models |
| `mcp-tools` | 8.4 s | Run `inspect_prompt_or_tool`; inspect the returned block verdict |

The query is scoped to all sessions, so the threat recording demonstrates related
lineage paths, not a selected-session exfiltration-chain finding. The budget recording
demonstrates the recorded breach and approval decision, not termination of an actual
agent process. Costs and model names are sample telemetry, not performance claims.

`usage-overview.webp`, `session-budgets.webp`, and `threat-rag.webp` illustrate the
feature sections. Other WebP files are captured detail views for future use.
Recordings contain no narration. Each player includes a readable walkthrough and a
descriptive text track. All videos now autoplay muted, inline, and looping, with native
pause/seek/fullscreen controls. GIF selection, the play overlay, and download buttons
have been removed. The native download control is hidden with `controlsList="nodownload"`.
The earlier capture/verification results below describe the previous player UI.

## Re-record

Prerequisites: the parent AgentGuard checkout and its installed Python environment,
the built dashboard, Playwright Chromium, and an FFmpeg build with H.264/GIF/WebP support.

From this site's directory:

```sh
npm ci --legacy-peer-deps
npx playwright install chromium
npm --prefix ../dashboard run build
../.venv/bin/python scripts/demo-server.py
```

In another terminal:

```sh
npm run record:demos
```

The server creates a new temporary database on each launch. It does not modify the
normal `~/.agentguard` instance. Capture is browser-viewport video using Playwright;
a recording-only pointer follows the actual scripted mouse actions. The desktop
OpenScreen test capture included its toolbar over the content, so it is not shipped.

Optional environment variables:

- `CHROME_PATH`: existing Chromium executable instead of Playwright's installed browser.
- `FFMPEG_PATH`: full FFmpeg executable path.
- `AGENTGUARD_DEMO_URL`: dedicated demo server URL (default `http://127.0.0.1:8917`).
- `DEMO_OUTPUT`: output asset directory (default `public/demos`).
- `DEMO_RAW`: temporary raw capture directory (default `/tmp/opencode/agentguard-captures`).
- `DEMO_RESUME=1`: reuse that directory's evidence manifest and skip finished chapters.

The capture script asserts the expected verdicts, redaction, breaker breach, and MCP
response, and writes a detailed `evidence.json` alongside its raw videos. Review timing,
posters, and WebVTT descriptions after re-recording. Content is in
`lib/agentguard-demos.ts`; rendering and styles are in `components/agentguard-demos.tsx`
and `styles/agentguard-demos.module.css`.

## Autoplay verification

Verified November 6, 2026 against the production preview at `http://127.0.0.1:3002/`:

- All five dashboard recordings, installation, and remote access autoplay muted,
  inline, and looping, with native playback controls and `controlsList="nodownload"`.
- No GIF requests, format selectors, custom play overlays, or download links.
- Remote access also autoplays with reduced motion enabled, as requested.
- MP4 failures before and after React hydration show the poster and written walkthrough.
- Remote-access layouts fit at 1440, 768, and 390 pixels; screenshots were reviewed.
- Production build passed; shared player/CSS source lint had no findings. Browser checks
  reported no runtime page errors.

Results and screenshots: `/tmp/opencode/agentguard-autoplay-verification/`.

## Original integration verification

Verified against the production build on November 6, 2026:

- `npm run build` and `git diff --check` pass. Runtime dependency versions are
  preserved, including React/React DOM 19.3.1; Playwright is the added dev dependency.
- Chromium decoded all five MP4s. All five GIFs played and returned to their posters
  on pause. All ten downloads completed with the expected filenames.
- Tabs support arrow keys, wrapping, Home/End, and visible keyboard focus. Walkthroughs,
  full-size screenshot links, mobile navigation, and both media-error fallbacks work.
- New sections have no horizontal overflow at 320, 390, 768, 1024, or 1440 pixels.
  Screenshot dimensions match their files. Tablet evidence uses a full-width image;
  the graph panel remains visible at every size.
- Reduced-motion checks confirm static initial media, disabled transitions, and explicit
  GIF play/pause. No runtime page errors occurred during these integration checks.
- New component/CSS design-source lint: **0 failures, 0 warnings**.
- Full-site TypeScript checking still reports existing errors in
  `components/agent-interface.tsx` (`REVIEW_LINES` and indexing),
  `components/devex-section.tsx` (inferred line-object properties), and
  `components/glitch-background.tsx` (`three` declarations). The existing Next config
  skips type validation during builds.
- Full-page design inspection: baseline **21 failures / 6 warnings**, final
  **20 failures / 8 warnings**. Existing typography, reveal/preloader behavior,
  decorative UI, and page-wide alignment prevent a clean whole-page design gate.
  Browser interaction checks above passed independently of this visual-style audit.

Local inspection artifacts are in `/tmp/opencode/agentguard-site-final/`; focused
screenshots and interaction results are in `/tmp/opencode/agentguard-verification/`.

### Final visual review

ROUND 2

Seen in one second: the real black AgentGuard monitor against the site's light surface.

Idea (one sentence): AgentGuard's actual verdicts, evidence, and budget decisions become
the proof alongside each feature description.

Live thing: choose one of five recordings, switch video/GIF, play, pause, or download.

Layout words by section: demos=player / evidence=split / budgets=wide-detail / usage=dark-field.

Scores: design 7 · usability 8 · creativity 7 · content 9 → new sections 7.5.

Caps applied: the whole page is capped at 6.0 by the remaining full-site audit failures.
The existing palette and type are retained; no direction draw or stock-media sourcing
was needed for these added sections.

Top three problems (most visible first), each with the screenshot it shows in and the fix:

1. The evidence graph was cropped on desktop (`1440-evidence.jpg`): fixed by displaying
   the full source frame, including both evidence and graph panels.
2. The tablet evidence image was squeezed beside a long text column (`768-evidence.jpg`):
   fixed by stacking the layout below 1024px. Final screenshots confirm the wider image.
3. Dense dashboard labels are small on phones (`final-390-budgets.jpg`): full-size image
   links and written walkthroughs provide the details. This remains a limitation of
   embedding desktop recordings in a phone-width page.
