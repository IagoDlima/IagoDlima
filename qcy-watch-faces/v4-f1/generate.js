// Coleção v4 — temas nas cores das equipes de F1 (sem logotipos oficiais). 480x560 (2x de 240x280).
const { chromium } = require('playwright');
const fs = require('fs');
const W = 480, H = 560;
const teams = {
  ferrari:  { p: '#e80020', s: '#ffe600', d: '#7a0010', bg: '#0a0506', t: '#fff' },
  mercedes: { p: '#c9cdd0', s: '#00d2be', d: '#5b6166', bg: '#050707', t: '#00d2be' },
  mclaren:  { p: '#ff8000', s: '#47c7fc', d: '#8a4300', bg: '#0b0c0e', t: '#fff' },
};
const carbon = `<div style="position:absolute;inset:0;background:
  linear-gradient(27deg,#151515 5px,transparent 5px) 0 5px,linear-gradient(207deg,#151515 5px,transparent 5px) 10px 0,
  linear-gradient(27deg,#222 5px,transparent 5px) 0 10px,linear-gradient(207deg,#222 5px,transparent 5px) 10px 5px,
  linear-gradient(90deg,#1b1b1b 10px,transparent 10px),
  linear-gradient(#1d1d1d 25%,#1a1a1a 25%,#1a1a1a 50%,transparent 50%,transparent 75%,#242424 75%,#242424);
  background-color:#131313;background-size:20px 20px"></div>`;
const svg = (b, bg = 'none') => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;background:${bg}">${b}</svg>`;
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const arc = (cx, cy, r, a0, a1) => { const [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1); return `M${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
const vign = `<defs><linearGradient id="v" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".8"/><stop offset=".55" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#v)"/>`;

// 1) pintura (livery) — geometria diferente por equipe
const livery = {
  ferrari: c => carbon + svg(`<g transform="skewX(-26)">
      <rect x="560" y="0" width="400" height="${H}" fill="${c.p}"/>
      <rect x="528" y="0" width="14" height="${H}" fill="${c.s}"/><rect x="502" y="0" width="6" height="${H}" fill="#fff"/></g>
    <g transform="translate(330,450) skewX(-26)"><rect width="150" height="12" fill="${c.s}"/><rect y="22" width="110" height="12" fill="#fff"/><rect y="44" width="70" height="12" fill="#0a0506"/></g>${vign}
    <g transform="translate(34,490) skewX(-18)"><rect width="30" height="40" fill="${c.p}"/><rect x="38" width="12" height="40" fill="${c.s}"/></g>`),
  mercedes: c => carbon + svg(`<defs><linearGradient id="sv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".5" stop-color="#9aa0a5"/><stop offset="1" stop-color="#e3e6e8"/></linearGradient></defs>
    <path d="M-20,560 C120,520 300,430 500,210 L500,330 C330,480 180,545 60,580Z" fill="url(#sv)"/>
    <path d="M-20,600 C160,560 340,470 500,350" fill="none" stroke="${c.s}" stroke-width="9"/>
    <path d="M-20,628 C180,590 350,505 500,385" fill="none" stroke="${c.s}" stroke-width="3" opacity=".7"/>
    <path d="M-20,520 C110,490 290,400 500,180" fill="none" stroke="${c.s}" stroke-width="3" opacity=".7"/>${vign}
    <g transform="translate(34,490) skewX(-18)"><rect width="30" height="40" fill="${c.p}"/><rect x="38" width="12" height="40" fill="${c.s}"/></g>`),
  mclaren: c => carbon + svg(`<path d="M480,170 L480,560 L90,560Z" fill="${c.p}"/>
    <path d="M480,330 L480,560 L250,560Z" fill="#1e2226"/>
    <path d="M480,300 L220,560 L250,560 L480,330Z" fill="${c.s}"/>
    <path d="M480,150 L70,560 L90,560 L480,170Z" fill="#fff" opacity=".9"/>
    <g fill="${c.p}"><path d="M300,520 l22,-22 h18 l-22,22z"/><path d="M336,520 l22,-22 h18 l-22,22z"/><path d="M372,520 l22,-22 h18 l-22,22z"/></g>${vign}
    <g transform="translate(34,490) skewX(-18)"><rect width="30" height="40" fill="${c.p}"/><rect x="38" width="12" height="40" fill="${c.s}"/></g>`),
};

// 2) carro genérico visto de cima
const car = c => {
  const tyre = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0d0d0f" stroke="#2c2c30" stroke-width="2"/><rect x="${x + 4}" y="${y + 6}" width="${w - 8}" height="4" rx="2" fill="${c.s}" opacity=".9"/>`;
  let kerb = ''; for (let i = 0; i < 12; i++) kerb += `<rect x="0" y="${i * 46}" width="26" height="46" fill="${i % 2 ? '#fff' : c.p}"/>`;
  let streak = ''; [[-62, 330, 150], [62, 330, 190], [-30, 325, 110], [30, 325, 130], [0, 322, 220]].forEach(([x, y, l]) => streak += `<rect x="${x - 3}" y="${y}" width="6" height="${l}" fill="url(#st)"/>`);
  return svg(`<defs><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.p}" stop-opacity=".7"/><stop offset="1" stop-color="${c.p}" stop-opacity="0"/></linearGradient>
      <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c.d}"/><stop offset=".5" stop-color="${c.p}"/><stop offset="1" stop-color="${c.d}"/></linearGradient>
      <linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset=".22" stop-color="#101114"/><stop offset=".5" stop-color="#101114" stop-opacity="0"/></linearGradient></defs>
    <g transform="rotate(-14 240 280)"><g transform="translate(455,-100)">${kerb}${kerb.replace(/y="(\d+)"/g, (m, y) => `y="${+y + 552}"`)}</g>
      <line x1="150" y1="-100" x2="150" y2="800" stroke="#fff" stroke-opacity=".12" stroke-width="5" stroke-dasharray="40 34"/>
      <g transform="translate(275,262) scale(.82)">${streak}
        <line x1="-60" y1="76" x2="-14" y2="92" stroke="#222" stroke-width="5"/><line x1="60" y1="76" x2="14" y2="92" stroke="#222" stroke-width="5"/>
        <line x1="-62" y1="258" x2="-30" y2="250" stroke="#222" stroke-width="6"/><line x1="62" y1="258" x2="30" y2="250" stroke="#222" stroke-width="6"/>
        ${tyre(-78, 50, 30, 54)}${tyre(48, 50, 30, 54)}${tyre(-84, 228, 36, 62)}${tyre(48, 228, 36, 62)}
        <rect x="-72" y="0" width="144" height="16" rx="4" fill="${c.p}"/><rect x="-72" y="-4" width="8" height="26" rx="2" fill="${c.s}"/><rect x="64" y="-4" width="8" height="26" rx="2" fill="${c.s}"/>
        <path d="M-9,8 L-16,92 C-20,122 -46,132 -48,172 L-46,250 C-42,275 -20,285 -14,302 L14,302 C20,285 42,275 46,250 L48,172 C46,132 20,122 16,92 L9,8Z" fill="url(#bd)"/>
        <path d="M-3,10 L-4,120 L4,120 L3,10Z" fill="${c.s}"/><path d="M-5,190 L-7,300 L7,300 L5,190Z" fill="${c.s}"/>
        <ellipse cx="0" cy="152" rx="12" ry="26" fill="#08080a"/><path d="M-13,150 Q0,118 13,150" fill="none" stroke="#2a2a2e" stroke-width="5"/><circle cx="0" cy="156" r="8" fill="${c.s}"/>
        <rect x="-60" y="298" width="120" height="22" rx="3" fill="#0d0d0f"/><rect x="-60" y="298" width="120" height="7" fill="${c.p}"/><rect x="-60" y="294" width="8" height="30" fill="${c.s}"/><rect x="52" y="294" width="8" height="30" fill="${c.s}"/>
      </g></g><rect width="${W}" height="${H}" fill="url(#tf)"/>`, '#101114');
};

// 3) conta-giros nas cores da equipe
const tacho = c => {
  const cx = 262, cy = 432, R = 166, a0 = 150, a1 = 390; let t = '';
  for (let i = 0; i <= 60; i++) { const a = a0 + (a1 - a0) * i / 60, maj = i % 6 === 0, hot = i >= 48;
    const [x0, y0] = pol(cx, cy, R, a), [x1, y1] = pol(cx, cy, R - (maj ? 30 : 15), a);
    t += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${hot ? c.s : '#fff'}" stroke-opacity="${maj || hot ? 1 : .45}" stroke-width="${maj ? 5 : 2.5}"/>`; }
  const na = a0 + (a1 - a0) * .74, [nx, ny] = pol(cx, cy, R - 44, na), [bx, by] = pol(cx, cy, -34, na);
  let led = ''; for (let i = 0; i < 12; i++) led += `<rect x="${42 + i * 34}" y="532" width="24" height="10" rx="5" fill="${i < 5 ? c.p : i < 9 ? c.s : '#26272b'}"/>`;
  return svg(`<defs><radialGradient id="h"><stop offset="0" stop-color="${c.p}" stop-opacity=".38"/><stop offset="1" stop-color="${c.p}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="230" fill="url(#h)"/>
    <path d="${arc(cx, cy, R + 18, a0, a1)}" fill="none" stroke="#1d1d22" stroke-width="12" stroke-linecap="round"/>
    <path d="${arc(cx, cy, R + 18, a0, na)}" fill="none" stroke="${c.p}" stroke-width="12" stroke-linecap="round"/>${t}
    <line x1="${bx}" y1="${by}" x2="${nx}" y2="${ny}" stroke="${c.s}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="24" fill="#111" stroke="${c.p}" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="7" fill="${c.s}"/>${led}`, c.bg);
};

const faces = {};
for (const [n, c] of Object.entries(teams)) { faces[`${n}-1-pintura`] = livery[n](c); faces[`${n}-2-carro`] = car(c); faces[`${n}-3-giros`] = tacho(c); }

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [name, html] of Object.entries(faces)) {
    await page.setContent(`<body style="margin:0;background:#000"><div style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${html}</div></body>`);
    await page.screenshot({ path: `${__dirname}/${name}.png` });
  }
  const cards = Object.keys(faces).map(n => `<div class="c"><div class="w"><img src="data:image/png;base64,${fs.readFileSync(`${__dirname}/${n}.png`).toString('base64')}"><b>10:09</b><i>SÁB 28</i></div><span>${n}</span></div>`).join('');
  await page.setViewportSize({ width: 960, height: 1200 });
  await page.setContent(`<style>body{margin:0;background:#16171b;font-family:Helvetica,Arial,sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:30px;padding:40px}
    .c{text-align:center;color:#aaa;font-size:16px}.w{position:relative;width:240px;height:280px;margin:0 auto 12px;border-radius:44px;overflow:hidden;border:8px solid #2a2b31;background:#000;color:#fff}
    img{width:240px;height:280px;display:block}b{position:absolute;left:20px;top:22px;font-size:58px;font-weight:800;font-style:italic;letter-spacing:-2px}
    i{position:absolute;left:24px;top:90px;font-size:14px;font-weight:700;opacity:.75;letter-spacing:2px}</style>${cards}`);
  await page.screenshot({ path: `${__dirname}/previa-v4.png`, fullPage: true });
  await browser.close();
})();
