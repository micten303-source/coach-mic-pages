#!/usr/bin/env node
// Rendert alle Coach-Mic-Grafiken.
//   node tools/render.mjs            → alles
//   node tools/render.mjs feed       → nur Feed-Posts
//   node tools/render.mjs reels      → nur Reels (braucht ffmpeg)
//   node tools/render.mjs profile    → Profilbild + Highlight-Cover
//   node tools/render.mjs feed 003   → nur Posts, deren ID mit 003 beginnt
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { ROOT, cfg, feedSlide, reelFrame, avatar, highlight } from './lib.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [what = 'all', only = ''] = process.argv.slice(2);
const OUT = path.join(ROOT, 'output');
const load = (f) => JSON.parse(readFileSync(path.join(ROOT, 'content', f), 'utf8'));
const tmp = path.join(os.tmpdir(), 'coachmic-render');
mkdirSync(tmp, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(html, w, h, file, type = 'jpeg') {
  const f = path.join(tmp, 'slide.html');
  writeFileSync(f, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + f);
  await page.evaluate(() => document.fonts.ready);
  // Auto-Fit: Überschrift verkleinern, bis nichts mehr über den Rand läuft (horizontal + vertikal)
  const res = await page.evaluate(() => {
    const w = document.querySelector('.wrap'), t = document.querySelector('.t');
    if (!w) return { over: false, steps: 0 };
    const over = () => w.scrollHeight > w.clientHeight + 2 || [...w.querySelectorAll('*')].some((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline');
    let steps = 0;
    while (t && over() && steps < 40) { t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) - 3 + 'px'; steps++; }
    return { over: over(), steps };
  });
  if (res.over) console.warn('  ⚠️  Text zu lang (Überlauf):', path.relative(ROOT, file));
  else if (res.steps > 6) console.warn(`  ℹ️  Headline um ${res.steps * 3}px verkleinert:`, path.relative(ROOT, file));
  await page.screenshot({ path: file, type, ...(type === 'jpeg' ? { quality: 92 } : {}) });
}

const tags = (h) => h.map((t) => '#' + t).join(' ');
const dateOf = (p) => p.date;
const fmtDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });

if (what === 'all' || what === 'feed') {
  const { posts } = load('posts.json');
  for (const p of posts.filter((p) => p.id.startsWith(only))) {
    const dir = path.join(OUT, 'feed', p.id);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const n = p.slides.length;
    for (let i = 0; i < n; i++)
      await shot(feedSlide(p.slides[i], i + 1, n), 1080, 1350, path.join(dir, `${String(i + 1).padStart(2, '0')}.jpg`));
    writeFileSync(path.join(dir, 'caption.txt'), `${p.caption.trim()}\n\n${tags(p.hashtags)}\n`);
    console.log('✓ feed', p.id, `(${n} Slides)`);
  }
}

if (what === 'all' || what === 'reels') {
  const { reels } = load('reels.json');
  for (const r of reels.filter((r) => r.id.startsWith(only))) {
    const dir = path.join(OUT, 'reels', r.id);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const n = r.beats.length, frames = [];
    for (let i = 0; i < n; i++) {
      const f = path.join(dir, `frame-${String(i + 1).padStart(2, '0')}.png`);
      await shot(reelFrame(r.beats[i], i + 1, n), 1080, 1920, f, 'png');
      frames.push(f);
    }
    // Video: jeder Beat X Sekunden, harte Schnitte + leichter Zoom, stille Tonspur (Musik in der App drauflegen)
    const durs = r.beats.map((b) => b.sec || 2.6);
    const inputs = frames.flatMap((f) => ['-i', f]); // Einzelbild → zoompan erzeugt d Frames
    const fps = 30;
    const parts = frames.map((_, i) =>
      `[${i}:v]scale=1188:2112,zoompan=z='min(1+0.0009*on,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${Math.round(durs[i] * fps)}:s=1080x1920:fps=${fps},setsar=1[v${i}]`);
    const filter = parts.join(';') + ';' + frames.map((_, i) => `[v${i}]`).join('') + `concat=n=${frames.length}:v=1:a=0[v]`;
    const total = durs.reduce((a, b) => a + b, 0);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-f', 'lavfi', '-t', String(total), '-i', 'anullsrc=r=44100:cl=stereo',
      '-filter_complex', filter, '-map', '[v]', '-map', `${frames.length}:a`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
      '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', path.join(dir, `${r.id}.mp4`)]);
    // Cover = erster Frame als JPG
    await shot(reelFrame(r.beats[0], 1, n), 1080, 1920, path.join(dir, 'cover.jpg'));
    frames.forEach((f) => rmSync(f));
    writeFileSync(path.join(dir, 'caption.txt'), `${r.caption.trim()}\n\n${tags(r.hashtags)}\n`);
    writeFileSync(path.join(dir, 'skript.md'),
      `# ${r.title}\n\n**Datum:** ${fmtDate(r.date)} · **Länge:** ca. ${Math.round(total)} s · **Audio:** ${r.audio}\n\n` +
      `| # | Text auf dem Screen | Sek. |\n|---|---|---|\n` +
      r.beats.map((b, i) => `| ${i + 1} | ${[b.kicker, b.n, b.title, b.text].filter(Boolean).join(' · ').replace(/\*/g, '').replace(/\n/g, ' ')}${b.diagram ? ' [Diagramm]' : ''} | ${durs[i]} |`).join('\n') +
      (r.voiceover ? `\n\n## Optionales Voiceover\n\n${r.voiceover}\n` : '\n'));
    console.log('✓ reel', r.id, `(${Math.round(total)} s)`);
  }
}

if (what === 'all' || what === 'profile') {
  const dir = path.join(OUT, 'profile');
  mkdirSync(path.join(dir, 'highlights'), { recursive: true });
  await shot(avatar(), 1080, 1080, path.join(dir, 'profilbild.png'), 'png');
  const hl = [['⚽', 'Übungen'], ['🧠', 'Coaching'], ['👨‍👩‍👦', 'Eltern'], ['📚', 'Bücher'], ['🏆', 'Start hier']];
  for (const [ic, l] of hl) await shot(highlight(ic, l), 1080, 1920, path.join(dir, 'highlights', `${l.toLowerCase().replace(/\s+/g, '-').replace('ü', 'ue')}.png`), 'png');
  console.log('✓ profile');
}

// Kalender aus allen Inhalten erzeugen
{ // Kalender wird bei jedem Lauf neu erzeugt
  const { posts } = load('posts.json');
  const { reels } = load('reels.json');
  const all = [
    ...posts.map((p) => ({ d: p.date, t: p.time || '18:30', typ: p.slides.length > 1 ? 'Karussell' : 'Einzelbild', id: p.id, title: p.title, pillar: p.pillar, path: `output/feed/${p.id}/` })),
    ...reels.map((r) => ({ d: r.date, t: r.time || '12:15', typ: 'Reel', id: r.id, title: r.title, pillar: r.pillar, path: `output/reels/${r.id}/` })),
  ].sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
  const md = `# Posting-Kalender (automatisch erzeugt)\n\nStart: ${fmtDate(cfg.startDate)} · ${posts.length} Feed-Posts + ${reels.length} Reels\n\n` +
    `| Datum | Uhrzeit | Format | Säule | Thema | Dateien |\n|---|---|---|---|---|---|\n` +
    all.map((x) => `| ${fmtDate(x.d)} | ${x.t} | ${x.typ} | ${x.pillar} | ${x.title} | [${x.id}](${x.path}) |`).join('\n') + '\n';
  writeFileSync(path.join(ROOT, 'KALENDER.md'), md);
  console.log('✓ KALENDER.md');
}

await browser.close();
