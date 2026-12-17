// Coach Mic – Template-Bibliothek für alle Instagram-Grafiken.
// Jede Funktion liefert ein komplettes HTML-Dokument, das Playwright als Bild rendert.
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const REPO = path.resolve(ROOT, '..');
export const cfg = JSON.parse(readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
const C = cfg.colors;
const font = (f) => pathToFileURL(path.join(ROOT, 'assets/fonts', f)).href;

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// *Wort* → Akzentfarbe, Zeilenumbruch mit \n
export const fmt = (s = '') =>
  esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');

const baseCss = (w, h) => `
@font-face{font-family:Inter;src:url(${font('inter-var.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Archivo;src:url(${font('archivo-black-400.woff2')}) format('woff2')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{background:${C.bg};color:${C.text};font-family:Inter,sans-serif;position:relative;
  -webkit-font-smoothing:antialiased}
body:before{content:"";position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(105deg,transparent 0 46px,rgba(164,216,105,.035) 46px 48px)}
em{font-style:normal;color:${C.accent}}strong{font-weight:800}
.h{font-family:Archivo,Inter,sans-serif;text-transform:uppercase;letter-spacing:-.5px;line-height:1.02}
.top{position:absolute;left:90px;right:90px;top:70px;display:flex;justify-content:space-between;align-items:center;
  font-weight:800;font-size:26px;letter-spacing:4px}
.brand{padding-bottom:10px;border-bottom:4px solid ${C.accent}}
.count{color:${C.muted};font-weight:600;letter-spacing:2px}
.foot{position:absolute;left:90px;right:90px;bottom:64px;display:flex;justify-content:space-between;
  font-size:26px;color:${C.muted};font-weight:600}
.wrap{position:absolute;left:90px;right:90px;top:170px;bottom:150px;display:flex;flex-direction:column}
.kicker{display:inline-block;align-self:flex-start;background:${C.panel2};color:${C.accent};font-weight:800;
  letter-spacing:3px;text-transform:uppercase;font-size:26px;padding:12px 22px;border-radius:6px}
.box{background:${C.panel2};border-radius:14px;padding:34px 40px}
.num{font-family:Archivo;color:${C.accent};font-size:120px;line-height:1}
`;

const doc = (w, h, css, body) =>
  `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${baseCss(w, h)}${css}</style></head><body>${body}</body></html>`;

const chrome = (i, n, footRight = '') => `
<div class="top"><span class="brand">${esc(cfg.brand)}</span>${n > 1 ? `<span class="count">${i}/${n}</span>` : ''}</div>
<div class="foot"><span>${esc(cfg.handle)}</span><span>${footRight}</span></div>`;

/* ---------- Taktik-Diagramm (SVG) ---------- */
export function diagram(d, { width = 900 } = {}) {
  const W = 100, H = d.h || 70;
  const px = (v) => v; // Koordinaten direkt in viewBox-Einheiten
  const marker = (id, col) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${W + 4} ${H + 4}" width="${width}" height="${(width * (H + 4)) / (W + 4)}">
  <defs>${marker('ma', C.accent)}${marker('mw', '#ffffff')}${marker('mg', C.neutral)}</defs>
  <rect x="0" y="0" width="${W}" height="${H}" rx="1.5" fill="${C.panel}" stroke="${C.line}" stroke-width=".5"/>`;
  if (d.half) s += `<line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="${C.line}" stroke-width=".4"/><circle cx="${W / 2}" cy="${H / 2}" r="7" fill="none" stroke="${C.line}" stroke-width=".4"/>`;
  for (const e of d.items || []) {
    if (e.t === 'zone') s += `<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="${e.fill ? 'rgba(164,216,105,.08)' : 'none'}" stroke="${C.accent}" stroke-opacity=".6" stroke-width=".4" stroke-dasharray="1.5 1"/>`;
    if (e.t === 'goal') { const w = e.w || 8, dep = 2; s += e.v
      ? `<rect x="${e.x - dep / 2}" y="${e.y - w / 2}" width="${dep}" height="${w}" fill="none" stroke="#fff" stroke-width=".6"/>`
      : `<rect x="${e.x - w / 2}" y="${e.y - dep / 2}" width="${w}" height="${dep}" fill="none" stroke="#fff" stroke-width=".6"/>`; }
    if (e.t === 'cone') s += `<path d="M${e.x - 1.3},${e.y + 1.1} L${e.x},${e.y - 1.4} L${e.x + 1.3},${e.y + 1.1} z" fill="#ff8a3d"/>`;
  }
  for (const e of d.items || []) {
    if (['pass', 'run', 'dribble', 'shot'].includes(e.t)) {
      const [x1, y1] = e.from, [x2, y2] = e.to;
      const col = e.t === 'run' ? '#ffffff' : e.t === 'shot' ? C.neutral : C.accent;
      const m = e.t === 'run' ? 'mw' : e.t === 'shot' ? 'mg' : 'ma';
      let pathD = `M${x1},${y1} L${x2},${y2}`;
      if (e.t === 'dribble') { // Wellenlinie
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, k = Math.max(4, Math.round(len / 3));
        pathD = `M${x1},${y1}`;
        for (let i = 1; i <= k; i++) { const t = i / k, a = (i === k ? 0 : (i % 2 ? 1 : -1) * 0.9);
          pathD += ` L${x1 + dx * t + nx * a},${y1 + dy * t + ny * a}`; }
      }
      s += `<path d="${pathD}" fill="none" stroke="${col}" stroke-width=".55" ${e.t === 'pass' ? 'stroke-dasharray="1.6 1"' : ''} marker-end="url(#${m})" stroke-linejoin="round"/>`;
    }
  }
  for (const e of d.items || []) {
    if (e.t === 'p') {
      const fill = e.team === 'b' ? C.teamB : e.team === 'n' ? C.neutral : C.accent;
      s += `<circle cx="${px(e.x)}" cy="${px(e.y)}" r="2.6" fill="${fill}" stroke="${C.bg}" stroke-width=".5"/>`;
      if (e.label) s += `<text x="${e.x}" y="${e.y + 1.05}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="2.8" fill="${C.bg}">${esc(e.label)}</text>`;
    }
    if (e.t === 'ball') s += `<circle cx="${e.x}" cy="${e.y}" r="1.2" fill="#fff" stroke="${C.bg}" stroke-width=".35"/>`;
    if (e.t === 'txt') s += `<text x="${e.x}" y="${e.y}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${e.s || 2.6}" fill="${C.muted}">${esc(e.v)}</text>`;
  }
  return s + '</svg>';
}

const legend = `<div class="legend"><span><i style="background:${C.accent}"></i>Team A</span><span><i style="background:#fff"></i>Team B</span><span><i style="background:${C.neutral}"></i>Joker</span><span class="ln"><b style="border-top:3px dashed ${C.accent}"></b>Pass</span><span class="ln"><b style="border-top:3px solid #fff"></b>Laufweg</span></div>`;

/* ---------- Feed-Slides 1080×1350 ---------- */
export function feedSlide(s, i, n) {
  const W = 1080, H = 1350;
  const swipe = i === 1 && n > 1 ? 'Wischen →' : '';
  let css = '', body = '';
  switch (s.kind) {
    case 'cover':
      css = `.wrap{justify-content:center;gap:40px}.t{font-size:${s.size || 104}px}.sub{font-size:38px;color:${C.muted};line-height:1.35;font-weight:500;max-width:860px}
      .bar{width:140px;height:10px;background:${C.accent}}`;
      body = `<div class="wrap">${s.kicker ? `<span class="kicker">${esc(s.kicker)}</span>` : ''}<div class="t h">${fmt(s.title)}</div><div class="bar"></div>${s.sub ? `<div class="sub">${fmt(s.sub)}</div>` : ''}</div>`;
      break;
    case 'text':
      css = `.wrap{gap:34px;justify-content:center}.t{font-size:${s.size || 72}px}.b p{font-size:40px;line-height:1.42;font-weight:500;margin-bottom:24px;color:#e8efe9}
      .b p strong{color:${C.accent};font-weight:800}`;
      body = `<div class="wrap">${s.n ? `<div class="num">${esc(s.n)}</div>` : ''}<div class="t h">${fmt(s.title)}</div><div class="b">${[].concat(s.body || []).map((p) => `<p>${fmt(p)}</p>`).join('')}</div></div>`;
      break;
    case 'list':
      css = `.wrap{gap:36px;justify-content:center}.t{font-size:${s.size || 68}px}ul{list-style:none;display:flex;flex-direction:column;gap:22px}
      li{display:flex;gap:26px;align-items:flex-start;font-size:${s.fs || 38}px;line-height:1.32;font-weight:600;background:${C.panel};border-left:8px solid ${C.accent};padding:24px 30px;border-radius:8px}
      li b{font-family:Archivo;color:${C.accent};min-width:44px}`;
      body = `<div class="wrap"><div class="t h">${fmt(s.title)}</div><ul>${s.items.map((it, k) => `<li>${s.numbered === false ? '' : `<b>${k + 1}</b>`}<span>${fmt(it)}</span></li>`).join('')}</ul></div>`;
      break;
    case 'compare':
      css = `.wrap{gap:30px;justify-content:center}.t{font-size:${s.size || 66}px}.c{border-radius:14px;padding:34px 40px;font-size:42px;line-height:1.35;font-weight:600}
      .c small{display:block;font-size:24px;letter-spacing:3px;text-transform:uppercase;font-weight:800;margin-bottom:14px}
      .bad{background:#1a1212;border:2px solid #5a2a2a;color:#d9c3c3}.bad small{color:#ff7b7b}
      .good{background:${C.panel2};border:2px solid ${C.accent}}.good small{color:${C.accent}}.why{font-size:34px;color:${C.muted};line-height:1.4;font-weight:500}`;
      body = `<div class="wrap"><div class="t h">${fmt(s.title)}</div><div class="c bad"><small>${esc(s.badLabel || 'Statt')}</small>${fmt(s.bad)}</div><div class="c good"><small>${esc(s.goodLabel || 'Besser')}</small>${fmt(s.good)}</div>${s.why ? `<div class="why">${fmt(s.why)}</div>` : ''}</div>`;
      break;
    case 'drill':
      css = `.wrap{gap:26px;top:160px}.t{font-size:${s.size || 58}px}.meta{display:flex;gap:14px;flex-wrap:wrap}.meta span{background:${C.panel2};color:${C.accent};font-weight:700;font-size:24px;padding:8px 16px;border-radius:6px}
      .legend{display:flex;gap:26px;font-size:22px;color:${C.muted};font-weight:600;flex-wrap:wrap}.legend i{display:inline-block;width:20px;height:20px;border-radius:50%;margin-right:8px;vertical-align:-3px}
      .legend .ln b{display:inline-block;width:34px;margin-right:8px;vertical-align:5px}
      ul{list-style:none;display:flex;flex-direction:column;gap:12px}li{font-size:31px;line-height:1.32;font-weight:500;padding-left:34px;position:relative}
      li:before{content:"";position:absolute;left:0;top:12px;width:16px;height:16px;background:${C.accent};border-radius:3px}`;
      body = `<div class="wrap"><div class="t h">${fmt(s.title)}</div>${s.meta ? `<div class="meta">${s.meta.map((m) => `<span>${esc(m)}</span>`).join('')}</div>` : ''}${diagram(s.diagram)}${legend}${s.points ? `<ul>${s.points.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul>` : ''}</div>`;
      break;
    case 'statement':
      css = `.wrap{justify-content:center;gap:44px}.q{width:140px;height:12px;background:${C.accent}}.t{font-size:${s.size || 92}px}.sub{font-size:36px;color:${C.muted};font-weight:600;line-height:1.4}`;
      body = `<div class="wrap"><div class="q"></div><div class="t h">${fmt(s.text)}</div>${s.sub ? `<div class="sub">${fmt(s.sub)}</div>` : ''}</div>`;
      break;
    case 'cta': {
      const book = s.book ? pathToFileURL(path.join(REPO, 'covers', `book${s.book}_cover.png`)).href : null;
      css = `.wrap{justify-content:center;gap:36px}.t{font-size:${s.size || 76}px}.txt{font-size:38px;line-height:1.4;color:#e8efe9;font-weight:500}
      .acts{display:flex;flex-direction:column;gap:18px}.acts div{font-size:34px;font-weight:700;background:${C.panel};padding:20px 28px;border-radius:10px;border-left:8px solid ${C.accent}}
      .bk{display:flex;gap:34px;align-items:center;background:${C.panel2};border-radius:14px;padding:26px}.bk img{width:170px;border-radius:4px;box-shadow:0 10px 30px rgba(0,0,0,.6)}
      .bk p{font-size:30px;line-height:1.4;font-weight:600}.bk p small{display:block;color:${C.accent};letter-spacing:3px;font-size:22px;font-weight:800;margin-bottom:8px}`;
      body = `<div class="wrap"><div class="t h">${fmt(s.title || 'Hat dir das geholfen?')}</div>${s.text ? `<div class="txt">${fmt(s.text)}</div>` : ''}
      <div class="acts"><div>🔖 Speichern fürs nächste Training</div><div>📤 Schick’s deinem Co-Trainer</div><div>➕ Folge ${esc(cfg.handle)}</div></div>
      ${book ? `<div class="bk"><img src="${book}"><p><small>Mehr dazu im Buch</small>${fmt(s.bookText || '')}<br><span style="color:${C.muted};font-size:26px">Link in Bio</span></p></div>` : ''}</div>`;
      break;
    }
    default:
      throw new Error('Unbekannter Slide-Typ: ' + s.kind);
  }
  return doc(W, H, css, chrome(i, n, swipe) + body);
}

/* ---------- Reel-Frames 1080×1920 ---------- */
// Safe-Zone: oben 250px, unten 420px frei lassen (Instagram-UI).
export function reelFrame(b, i, n) {
  const W = 1080, H = 1920;
  const css = `.wrap{top:280px;bottom:440px;justify-content:center;gap:40px}
  .t{font-size:${b.size || (b.hook ? 112 : 84)}px}.s{font-size:44px;line-height:1.38;color:#e8efe9;font-weight:600}
  .top{top:150px}.foot{display:none}.prog{position:absolute;left:90px;right:90px;top:250px;height:6px;background:${C.panel2};border-radius:3px}
  .prog i{display:block;height:100%;width:${(i / n) * 100}%;background:${C.accent};border-radius:3px}
  .tag{position:absolute;left:90px;bottom:460px;font-size:30px;color:${C.muted};font-weight:700}`;
  const body = `<div class="top"><span class="brand">${esc(cfg.brand)}</span></div><div class="prog"><i></i></div>
  <div class="wrap">${b.kicker ? `<span class="kicker">${esc(b.kicker)}</span>` : ''}${b.n ? `<div class="num">${esc(b.n)}</div>` : ''}
  ${b.title ? `<div class="t h">${fmt(b.title)}</div>` : ''}${b.text ? `<div class="s">${fmt(b.text)}</div>` : ''}
  ${b.diagram ? diagram(b.diagram) : ''}</div><div class="tag">${esc(cfg.handle)}</div>`;
  return doc(W, H, css, body);
}

/* ---------- Profilbild & Highlight-Cover ---------- */
export function avatar() {
  const css = `body:before{display:none}.c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column}
  .m{font-family:Archivo;font-size:470px;line-height:.8;letter-spacing:-20px;color:#fff}.m em{color:${C.accent}}
  .ring{position:absolute;inset:60px;border:14px solid ${C.accent};border-radius:50%}.line{position:absolute;left:50%;top:60px;bottom:60px;width:6px;background:${C.line};transform:translateX(-50%)}`;
  return doc(1080, 1080, css, `<div class="line"></div><div class="ring"></div><div class="c"><div class="m">C<em>M</em></div></div>`);
}

export function highlight(icon, label) {
  const css = `body:before{display:none}.c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:40px}
  .o{width:620px;height:620px;border-radius:50%;background:${C.panel2};border:10px solid ${C.accent};display:flex;align-items:center;justify-content:center;font-size:260px}
  .l{font-family:Archivo;font-size:70px;text-transform:uppercase;color:#fff}`;
  return doc(1080, 1920, css, `<div class="c"><div class="o">${icon}</div><div class="l">${esc(label)}</div></div>`);
}
