# Remote-access recording

The video is embedded in the visible remote-access section at `/#remote-access`,
above the tunnel instructions. It uses the shared autoplaying, muted, looping video
player, with native pause/seek/fullscreen controls, a poster fallback, and a written
walkthrough. GIF selection and download buttons have been removed from the website.

## Captured result

Recorded November 6, 2026:

- AgentGuard core `0.1.0`, repository commit
  `b238a363f6a9437a5ab628547a46856c7f6cb074`.
- Cloudflared `2026.10.7`, default access-code authentication enabled.
- Both recorded CLI commands exited `0`; service health returned `status: ok`.
- Public dashboard redirected to `/login`; unauthenticated `/v1/sessions` returned
  HTTP `401`. Login through the public URL returned HTTP `200` and authenticated status.
- The authenticated dashboard opened a `wss://…trycloudflare.com/v1/ws` connection.
  A real `override.ignore_previous` block verdict appeared in its event stream.
- No runtime errors occurred during the capture.
- Container and tunnel were removed after capture; the recorded URL/code are inactive.

Assets in `public/demos/`:

| File | Contents |
| --- | --- |
| `remote-access.mp4` | About 33 seconds, H.264, 1440 × 900, about 0.61 MiB |
| `remote-access.gif` | Same session, 960 × 600, about 1.55 MiB |
| `remote-access.webp` | Actual remote login-page poster, about 0.03 MiB |
| `remote-access.vtt` | Descriptive English walkthrough |

Timeline: tunnel launch/status at 0–14.5s; public login at 14.5–22.5s;
authenticated remote monitoring and event inspection at 22.5–33.3s.

## Capture workflow

`scripts/remote-recording/record.mjs` creates a disposable Docker container, installs
the published AgentGuard release in Lightweight Mode, and records a real tunnel launch.
It uses the same base image as the installation recording, with no host mounts or
published container ports. The service's default access-code authentication stays on.

`terminal.py` captures actual PTY output for:

```sh
agentguard serve --daemon --tunnel
agentguard status
```

The renderer replays those bytes in xterm.js, capping idle gaps at 1.6 seconds. It then
records a fresh Chromium context opening the real `https://<id>.trycloudflare.com`
address, entering the generated access code, and opening the dashboard. Browser
interactions are recorded at their original speed. The terminal and browser clips
are joined into one MP4; GIF, WebP poster, and descriptive WebVTT exports accompany it.

The browser runs on the recording workstation, outside the container, and reaches the
service through Cloudflare's public HTTPS route. This is a real remote-access path;
it is not footage of a second physical device. The URL caption is an editorial overlay
derived from the actual browser origin. A cursor overlay makes clicks visible.

A sample OpenCode session is submitted through the local events API. Once logged in,
the recorder submits an instruction-override sample to the actual local firewall;
the resulting block event appears in the remote monitor. No coding agent or model is
run. The recording must pass checks for unauthenticated API rejection, successful
public login, authenticated status, a public WebSocket connection, and the real block
verdict before media is accepted. No application pages or API responses are mocked.

The container is destroyed in the recorder's `finally` block. Its tunnel URL, code,
database, and browser session are disposable. The URL shown in the finished recording
is historical, not a public demo endpoint.

## Reproduce

Requirements: Docker, Python 3, this site's npm dependencies, Playwright Chromium,
FFmpeg with H.264/GIF/WebP support, and internet access to GitHub, jsDelivr, and
Cloudflare Quick Tunnels.

```sh
docker build -t agentguard-setup-recording -f scripts/setup-recording/Dockerfile scripts/setup-recording
npm run record:remote
```

Overrides:

- `REMOTE_RAW`: capture/evidence folder, default `/tmp/opencode/agentguard-remote`.
- `DEMO_OUTPUT`: finished media folder, default `public/demos`.
- `CHROME_PATH`: Chromium executable.
- `FFMPEG_PATH`: FFmpeg executable.

Raw PTY output, WebM takes, screenshots, installer output, and an evidence manifest
remain in `REMOTE_RAW`. The manifest records the installed commit, Cloudflared version,
actual public URL, command exit codes, authentication checks, verdict, and cleanup.
The public download endpoints can change, so review a new capture before publishing.

## Website verification

The checks below describe the original manual-play player. The later autoplay update
passed muted inline playback, reduced-motion playback, poster/walkthrough error
fallback, and responsive layout checks without GIF requests or download links.
See [autoplay verification](demo-media.md#autoplay-verification) for current results.

The production build passed after integration. Browser checks at
`http://127.0.0.1:3002/#remote-access` verified:

- Hero-link navigation to the embedded video and static initial playback state.
- MP4 decoding at 1440 × 900, its approximately 33-second duration, native controls,
  and seeking through the terminal, login, and remote event-inspection portions.
- GIF playback/pause, both downloads, descriptive VTT, and the written walkthrough.
- Layouts at 320, 390, 768, 1024, and 1440 pixels, without horizontal overflow.
- Reduced-motion initial state and recovery from a failed MP4 request to GIF.
- Independent installation-player state and no runtime page errors.

The finished video's sampled frames and desktop/tablet/mobile section screenshots
were reviewed. The login form remains the actual application's desktop layout;
fullscreen/downloads and the written steps provide detail on small screens.
Source design lint reported zero failures and one warning for the word "Unlock";
the walkthrough retains it because "Unlock Dashboard" is the actual login button.

Browser results and reviewed screenshots are in
`/tmp/opencode/agentguard-remote-verification/`. Raw recording evidence is in
`/tmp/opencode/agentguard-remote/evidence.json`. The existing whole-site TypeScript
and design-audit findings documented in `setup-media.md` are separate from these checks.
