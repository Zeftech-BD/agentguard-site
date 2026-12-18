// Render the captured PTY bytes in xterm.js, then record that terminal with Playwright.
// No installer output is invented or replaced. Only timing is edited for readability.
import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const raw = resolve(process.env.SETUP_RAW || '/tmp/opencode/agentguard-setup');
const output = resolve(process.env.DEMO_OUTPUT || 'public/demos');
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const [header, ...events] = (await readFile(join(raw, 'install.cast'), 'utf8')).trim().split('\n').map(JSON.parse);
const evidence = JSON.parse(await readFile(join(raw, 'evidence.json'), 'utf8'));
assert.equal(evidence.health.status, 'ok');
assert.equal(evidence.dashboardStatus, '200');
assert.ok(evidence.commands.every(command => command.exitCode === 0));
await mkdir(output, { recursive: true });

async function asset(name) {
  const response = await fetch(`https://cdn.jsdelivr.net/npm/@xterm/xterm@5.5.0/${name}`);
  if (!response.ok) throw new Error(`xterm.js: HTTP ${response.status}`);
  return response.text();
}
const [js, css] = await Promise.all([asset('lib/xterm.js'), asset('css/xterm.css')]);
let editedTime = 1.5, previousTime = 0;
const edited = [];
const mapping = [];
for (const [time, type, text] of events) {
  if (type !== 'o') continue;
  editedTime += Math.min(time - previousTime, 2.2);
  previousTime = time;
  mapping.push({ source: time, edited: editedTime });
  // Pace complete output lines so installation milestones don't disappear in a burst.
  const lines = text.match(/[^\n]*\n|[^\n]+$/g) || [];
  for (const line of lines) {
    edited.push({ time: editedTime, text: line });
    if (line.endsWith('\n')) editedTime += 0.055;
    if (/COMPATIBILITY RESULT: PASSED|Skipping Ollama and|core installed|Agent hooks wired|Setup Complete!/.test(line)) editedTime += 1.3;
  }
}
const duration = editedTime + 4;
const mapped = source => mapping.find(item => item.source >= source)?.edited ?? editedTime;
const chapters = evidence.commands.map(command => ({ title: command.title, start: mapped(command.start), end: mapped(command.end) }));

const viewport = { width: 1440, height: 960 };
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
try {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, recordVideo: { dir: raw, size: viewport } });
  const page = await context.newPage();
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AgentGuard installation recording</title><style>${css}
    *{box-sizing:border-box} body{margin:0;background:#111716;color:#e9efeb;font-family:Arial,sans-serif}
    header{height:68px;padding:22px 36px;display:flex;justify-content:space-between;font-size:18px;background:#1d2723}
    header span:last-child{color:#b6cbc0} #terminal{padding:16px 36px} .xterm-viewport{overflow:hidden!important}
    footer{position:absolute;bottom:14px;left:36px;right:36px;font-size:16px;color:#b6cbc0;display:flex;justify-content:space-between}
    #stage{color:#91e6bc}
  </style></head><body><header><span>AgentGuard / installation</span><span>Linux · Lightweight Mode</span></header><div id="terminal"></div><footer><span id="stage">Install in Lightweight Mode</span><span>Recorded terminal session · waits shortened</span></footer></body></html>`);
  await page.addScriptTag({ content: js });
  await page.evaluate(({ cols, rows }) => {
    window.term = new window.Terminal({ cols, rows, fontFamily: '"DejaVu Sans Mono", monospace', fontSize: 18, lineHeight: 1, cursorBlink: false, scrollback: 3000, theme: { background: '#111716', foreground: '#e9efeb', cursor: '#91e6bc', green: '#91e6bc', cyan: '#82d9db', yellow: '#e5cd87', red: '#ff9d9d', brightBlack: '#b6cbc0' } });
    window.term.open(document.getElementById('terminal'));
  }, { cols: header.width, rows: header.height });
  assert.equal(await page.evaluate(() => document.querySelector('.xterm-screen').getBoundingClientRect().bottom < document.querySelector('footer').getBoundingClientRect().top), true, 'The whole terminal must fit above the caption');
  await page.waitForTimeout(700);
  // Monotonic recording offsets are saved alongside the source-to-edited mapping.
  const videoStart = await page.evaluate(() => performance.now() / 1000);
  await page.evaluate(({ events, duration, chapters }) => new Promise(resolve => {
    const start = performance.now();
    let index = 0;
    function frame() {
      const now = (performance.now() - start) / 1000;
      let chunk = '';
      while (index < events.length && events[index].time <= now) chunk += events[index++].text;
      if (chunk) window.term.write(chunk);
      const chapter = chapters.findLast(item => item.start <= now);
      if (chapter) document.getElementById('stage').textContent = chapter.title;
      if (now < duration) requestAnimationFrame(frame); else resolve();
    }
    frame();
  }), { events: edited, duration, chapters });
  await page.screenshot({ path: join(raw, 'setup-final.png') });
  const video = page.video();
  await context.close();
  const videoPath = await video.path();
  // Playwright video starts at page creation; the load offset is measured in-page.
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(videoStart), '-i', videoPath, '-t', String(duration), '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', join(output, 'setup.mp4')]);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', join(output, 'setup.mp4'), '-filter_complex', 'fps=10,scale=1080:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', join(output, 'setup.gif')]);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(chapters[1].start - 1), '-i', join(output, 'setup.mp4'), '-frames:v', '1', '-quality', '90', join(output, 'setup.webp')]);
  const stamp = sec => new Date(Math.round(sec * 1000)).toISOString().slice(11, 23);
  const descriptions = [
    'Download and run the AgentGuard installer with --lightweight --yes --no-start. The installer checks hardware, skips Ollama, installs the core and dashboard, and configures agent hooks.',
    'Add the installed CLI directory to PATH for this terminal.',
    'Start AgentGuard in the background with --no-tunnel for local-only access.',
    'Run agentguard status. The service reports RUNNING in enforce mode.',
    'Query /v1/healthz. The API reports status ok and observe_mode false; the local LLM guard is skipped in this installation.',
    'Request the local dashboard. The server returns HTTP 200.',
  ];
  await writeFile(join(output, 'setup.vtt'), 'WEBVTT\n\n' + chapters.map((chapter, i) => `${stamp(i ? chapter.start : 0)} --> ${stamp(chapters[i + 1]?.start ?? duration)}\n${descriptions[i]}\n`).join('\n'));
  await writeFile(join(raw, 'render.json'), JSON.stringify({ duration, chapters, viewport, videoStart, editing: 'All PTY output preserved; idle gaps capped at 2.2 seconds, output lines paced, milestone holds added.' }, null, 2));
  console.log(JSON.stringify({ duration, chapters, output }, null, 2));
} finally {
  await browser.close();
}
