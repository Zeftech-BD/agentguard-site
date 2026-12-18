# Installation recording

The setup section at `/#quickstart` uses a **real terminal installation**, captured
on November 6, 2026. It downloads the public installer, clones the public AgentGuard
repository, installs the Python package, configures hooks, starts the service, and
checks the API and dashboard. No command output is scripted or substituted.

## Media and integration

- `public/demos/setup.mp4`: approximately 60 seconds, H.264, 1440 × 960.
- `public/demos/setup.gif`: the same session as a looping GIF.
- `public/demos/setup.webp`: captured installation-complete poster.
- `public/demos/setup.vtt`: descriptive English walkthrough, without narration.
- `components/agentguard-setup.tsx`: recording, written walkthrough, platform-specific
  copy controls, local startup/status, dashboard link, and optional Full AI command.
- `styles/agentguard-setup.module.css`: responsive setup/command layout, using the
  existing demo section's typography, spacing, and palette.

The shared `DemoPlayer` accepts the recording's dimensions and poster description.
Videos autoplay muted, inline, and looping, with native pause/seek/fullscreen controls.
The shared player has no GIF switch or download buttons; native download controls are
hidden with `controlsList="nodownload"`. A media error shows the poster and directs
visitors to the written walkthrough. Commands remain available alongside the recording.
The Install navigation and existing quickstart links now reach this section; deployment
cards have the `#deployment` anchor.

The visible `#remote-access` subsection explains Cloudflare Quick Tunnel, the public
HTTPS URL, remote access-code login, the temporary URL/code lifecycle, and support in
both Lightweight and Full AI modes. A hero link points directly to it. Copy controls
provide stop/start sequences for enabling a tunnel and returning to local-only access;
the stop is required because `serve --daemon` reuses an already-running service.
These instructions describe the feature separately from the local-only recording.
Defaults and commands were checked against `core/agentguard/config.py`, `cli.py`,
`tunnel.py`, the published installer, and the README's remote-access section.
The subsection now also embeds a real public-tunnel login and monitoring video;
see [`remote-access-media.md`](remote-access-media.md) for its evidence and reproduction.

## Provenance

The recorder creates a fresh Debian-based Docker container with Python 3.11, Node/npm,
Git, and curl. It has a separate `/home/demo`, no host mounts, and no published ports.
The normal host AgentGuard installation and agent configuration are not used.

The recorded command is:

```sh
curl -fsSL https://agentguard.sajib.tech/install.sh | bash -s -- --lightweight --yes --no-start
```

Subsequent commands add the wrapper to PATH, launch with
`agentguard serve --daemon --no-tunnel`, run `agentguard status`, query
`/v1/healthz`, and check the dashboard HTTP status. The capture checks each command's
exit code and independently checks health and dashboard status before accepting a take.

Recorded evidence:

- Core version: `0.1.0`.
- Downloaded repository commit: `b238a363f6a9437a5ab628547a46856c7f6cb074`.
- Installer SHA-256: `e945d9125a1004e7fb2d6dede0db19d2b6649099918e1dab5d2114f2c15813a0`.
- Service status: `RUNNING`, `mode: enforce`.
- API: `status: ok`, `observe_mode: false`, 16 RAG chunks, 3 MCP servers.
- Dashboard: HTTP `200`.
- Every recorded command exited `0`.
- Raw session: about 55 seconds; edited recording: about 60 seconds.

The Python recorder captures the actual Docker PTY output and timestamps as asciicast
v2. The renderer plays those bytes in xterm.js 5.5.0 and records the browser viewport
with Playwright. Idle gaps are capped at 2.2 seconds, output lines are paced, and
important milestones get a short reading hold. This makes the final clip slightly
longer than this fast local take; it is not an installation-speed benchmark.
All installer output, including upstream packaging warnings, is preserved. FFmpeg
encodes the MP4/GIF and extracts the poster. The renderer asserts that all terminal
rows fit above its caption.

This take exercises Lightweight Mode on Linux. It does not test a model download,
Windows/macOS execution, or OS boot persistence. The container has no running systemd
or cron service; the installer saves its boot script there. The installer's generic
"active" footer appears even with `--no-start`; actual startup and health verification
are shown afterward. The displayed access code belonged only to the disposable
container, which was destroyed after capture. No public tunnel was opened.

The PowerShell instructions are derived from `public/install.ps1` and are separately
labeled on the page; selecting them does not relabel the Linux recording.

## Reproduce

Requirements: Docker, Python 3, this site's npm dependencies, Playwright Chromium,
FFmpeg with H.264/GIF/WebP support, and network access. The render script downloads
the pinned xterm.js distribution into memory; it is not a website runtime dependency.

From the site directory:

```sh
docker build -t agentguard-setup-recording -f scripts/setup-recording/Dockerfile scripts/setup-recording
python3 scripts/setup-recording/capture.py
node scripts/setup-recording/render.mjs
```

Optional environment variables:

- `SETUP_RAW`: raw capture directory, default `/tmp/opencode/agentguard-setup`.
- `DEMO_OUTPUT`: rendered assets directory, default `public/demos`.
- `CHROME_PATH`: Chromium executable override.
- `FFMPEG_PATH`: FFmpeg executable override.

Raw files are `install.cast`, `terminal-output.txt`, `evidence.json`, the Playwright
WebM, and `render.json` (edited chapter timing). These remain outside the repository.
The container is removed in a `finally` block, including on a failed take. Re-recording
uses the then-current public repository; review the resulting evidence and instructions
before replacing the website media.

## Design rationale

The existing section direction is retained; no direction redraw or stock imagery was
needed. AgentGuard's actual installer output becomes the proof for the setup instructions.
The primary interaction is playing the installation, followed by choosing a platform
and copying the matching commands. A full-width terminal keeps the output as large as
possible; the written steps carry the details on small screens.

## Verification and visual review

The checks below describe the original manual-play player. The later autoplay update
passed playback checks for all seven recordings, poster/walkthrough error fallback,
and responsive remote-access layouts. See [autoplay verification](demo-media.md#autoplay-verification).

Verified November 6, 2026 against the production preview at
`http://127.0.0.1:3002/#quickstart`:

- `npm run build` passed. The project's existing configuration skips build-time type
  checking; a separate `npx tsc --noEmit` reports existing errors in
  `components/agent-interface.tsx`, `components/devex-section.tsx`, and
  `components/glitch-background.tsx`. It reported none in the added setup/player code.
- Design-source lint passed for the setup component, setup stylesheet, and shared
  player: zero failures and zero warnings.
- Production browser checks passed for MP4 playback/seeking, GIF play/pause, MP4/GIF
  downloads, walkthrough disclosure, both platforms' copy controls, clipboard-denial
  fallback, reduced motion, video-error recovery, and Install navigation.
- Both platform layouts passed horizontal-overflow checks at 320, 390, 768, 1024,
  and 1440 pixels. Existing dashboard playback retained its 1440 × 900 dimensions.
  No runtime page errors occurred.
- Final media: MP4 59.53 seconds at 1440 × 960 (about 10.96 MiB), GIF 1080 × 720
  (about 25.06 MiB), and WebP poster (about 0.17 MiB). Video uses `preload="none"`.

The final poster, opening/result frames, responsive setup screenshots, and all
whole-page inspector screenshot sheets were reviewed. The terminal provides a clear
visual focus, while dark command blocks make the next actions easy to find. The
desktop instructions pair explanations with commands; mobile stacks them in numbered
order. Terminal text is necessarily small in the inline mobile player, so the written
walkthrough, copyable commands, and downloadable recording carry those details.
Terminal-row clipping found in the first render was corrected before final verification.

The whole-site design audit remains at 20 failures and 7 warnings, primarily in
existing typography, decorative treatments, preloader/reveal behavior, and alignment.
This is not a clean whole-site design-audit result. The setup's functional and
responsive checks above passed independently.

Local verification artifacts are in `/tmp/opencode/agentguard-setup-verification/`
(`results.json`, responsive screenshots, and sampled clip frames); the whole-site
report is in `/tmp/opencode/agentguard-setup-inspect/`. The integration script is
`/tmp/opencode/verify-agentguard-setup.mjs`. Its successful run used
`SETUP_SITE_URL=http://127.0.0.1:3002`; the existing port-3001 development server had
HMR/hydration problems and was not the basis for the passing results.

The tunneling follow-up also passed a fresh production build and setup source lint.
Browser checks verified the hero's remote-access link, both tunnel-command copy
controls, clipboard-denial fallback, and overflow at all five widths listed above,
with no runtime page errors. Desktop, tablet, and mobile subsection screenshots were
reviewed after the existing intro animation completed. Results and screenshots are
in `/tmp/opencode/agentguard-tunnel-verification/`. This follow-up verified the website
instructions and interactions; it did not capture or launch a live public tunnel.
The subsequent remote-access video task captured and verified that public path,
as documented in `remote-access-media.md`.
