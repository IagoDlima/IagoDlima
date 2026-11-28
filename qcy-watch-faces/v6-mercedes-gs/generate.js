// v6 — novos temas Mercedes (cores da equipe, sem logotipos) para o QCY Watch GS.
// Saída 640x770 (proporção 320x385); canto superior direito livre para dia/hora.
const { chromium } = require('playwright');
const fs = require('fs');
const W = 480, H = 578, TEAL = '#00d2be', SIL = '#c9cdd0';
const svg = (b, bg) => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;background:${bg}">${b}</svg>`;
const topFade = (c, a = .34, b = .52) => `<defs><linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset="${a}" stop-color="${c}"/><stop offset="${b}" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#tf)"/>`;

const faces = {
  // 1. Flecha de prata: metal escovado com setas turquesa
  'mercedes-4-flecha-prata': (() => {
    let br = ''; for (let y = 0; y < H; y += 3) br += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-opacity="${(0.02 + 0.05 * Math.abs(Math.sin(y * 12.9898) % 1)).toFixed(3)}"/>`;
    let ar = ''; for (let i = 0; i < 4; i++) ar += `<path d="M${40 + i * 70},380 l60,60 l-60,60 h-34 l60,-60 l-60,-60z" fill="${TEAL}" opacity="${0.35 + i * 0.22}"/>`;
    return svg(`<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f44"/><stop offset=".35" stop-color="#c9cdd0"/><stop offset=".5" stop-color="#f2f4f5"/><stop offset=".65" stop-color="#9aa0a5"/><stop offset="1" stop-color="#2a2e32"/></linearGradient></defs>
      <path d="M0,300 L${W},250 L${W},${H} L0,${H}Z" fill="url(#m)"/>${br}
      <path d="M0,300 L${W},250" stroke="${TEAL}" stroke-width="6"/>
      <rect x="0" y="0" width="${W}" height="${H}" fill="none"/>
      <g>${ar}</g>
      <path d="M330,440 h120" stroke="#0a0c0d" stroke-width="10" stroke-linecap="round"/><path d="M360,468 h90" stroke="#0a0c0d" stroke-width="10" stroke-linecap="round" opacity=".5"/>
      ${topFade('#07090a', .3, .44)}`, '#07090a'); })(),

  // 2. Telemetria: traços de velocidade e acelerador
  'mercedes-5-telemetria': (() => {
    let g = ''; for (let x = 0; x <= W; x += 40) g += `<line x1="${x}" y1="230" x2="${x}" y2="${H}"/>`; for (let y = 250; y <= H; y += 40) g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    const sp = [], th = [];
    for (let x = 0; x <= W; x += 6) {
      const s = 380 - 70 * Math.sin(x / 70) - 30 * Math.sin(x / 23 + 1);
      sp.push(`${x},${s.toFixed(1)}`);
      th.push(`${x},${(Math.sin(x / 70) > -.2 ? 470 : 540)}`);
    }
    return svg(`<g stroke="${TEAL}" stroke-opacity=".1">${g}</g>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TEAL}" stop-opacity=".35"/><stop offset="1" stop-color="${TEAL}" stop-opacity="0"/></linearGradient>
      <filter id="gl" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <polygon points="0,${H} ${sp.join(' ')} ${W},${H}" fill="url(#a)"/>
      <polyline points="${sp.join(' ')}" fill="none" stroke="${TEAL}" stroke-width="10" filter="url(#gl)" opacity=".6"/>
      <polyline points="${sp.join(' ')}" fill="none" stroke="${TEAL}" stroke-width="4"/>
      <polyline points="${th.join(' ')}" fill="none" stroke="${SIL}" stroke-width="3" opacity=".8"/>
      <line x1="300" y1="240" x2="300" y2="${H}" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>
      <circle cx="300" cy="${sp[50].split(',')[1]}" r="9" fill="#07090a" stroke="#fff" stroke-width="4"/>
      <rect x="24" y="548" width="56" height="10" rx="5" fill="${TEAL}"/><rect x="88" y="548" width="56" height="10" rx="5" fill="${SIL}" opacity=".8"/>
      ${topFade('#06080a', .34, .5)}`, '#06080a'); })(),

  // 3. Volante: display de volante de F1 visto de frente
  'mercedes-6-volante': (() => {
    let led = ''; for (let i = 0; i < 15; i++) led += `<circle cx="${128 + i * 16}" cy="352" r="5.5" fill="${i < 5 ? TEAL : i < 10 ? '#ffd400' : i < 13 ? '#ff2a2a' : '#5b6aff'}"/>`;
    const btn = (x, y, c) => `<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="#000" stroke-width="3"/>`;
    return svg(`<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e32"/><stop offset="1" stop-color="#0d0f11"/></linearGradient></defs>
      <path d="M40,330 Q40,310 70,305 L410,305 Q440,310 440,330 L470,480 Q478,540 420,560 L360,560 Q330,500 240,500 Q150,500 120,560 L60,560 Q2,540 10,480Z" fill="url(#w)" stroke="#4a5056" stroke-width="2"/>
      <path d="M10,480 Q2,540 60,560 L120,560 Q90,520 70,470Z" fill="#15181a"/><path d="M470,480 Q478,540 420,560 L360,560 Q390,520 410,470Z" fill="#15181a"/>
      ${led}
      <rect x="150" y="372" width="180" height="104" rx="10" fill="#020304" stroke="${SIL}" stroke-width="2"/>
      <text x="240" y="440" text-anchor="middle" font-family="Helvetica,Arial" font-weight="700" font-size="58" fill="${TEAL}">7</text>
      <rect x="160" y="456" width="160" height="8" rx="4" fill="#1b1f22"/><rect x="160" y="456" width="112" height="8" rx="4" fill="${TEAL}"/>
      ${btn(100, 385, TEAL)}${btn(100, 430, '#e6e6e6')}${btn(380, 385, '#ffd400')}${btn(380, 430, '#ff2a2a')}
      <circle cx="120" cy="475" r="11" fill="#222" stroke="${SIL}" stroke-width="3"/><circle cx="360" cy="475" r="11" fill="#222" stroke="${SIL}" stroke-width="3"/>`, '#06080a'); })(),

  // 4. Onda turquesa: fluxo aerodinâmico sobre preto
  'mercedes-7-aero': (() => {
    let p = '';
    for (let k = 0; k < 40; k++) {
      const u = k / 39; let d = '';
      for (let x = -10; x <= 490; x += 10) {
        const bump = 90 * Math.exp(-Math.pow((x - 250) / 110, 2));
        const y = 290 + u * 270 - bump * (1 - u) * 1.1 + 6 * Math.sin(x / 40 + u * 5) * u;
        d += (x === -10 ? 'M' : 'L') + x + ',' + y.toFixed(1);
      }
      p += `<path d="${d}" stroke="${u < .5 ? TEAL : SIL}" stroke-opacity="${(.25 + .7 * (1 - Math.abs(u - .5) * 2)).toFixed(2)}"/>`;
    }
    return svg(`<g fill="none" stroke-width="1.6">${p}</g>
      ${topFade('#06080a', .3, .46)}`, '#06080a'); })(),
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 770 } });
  for (const [name, html] of Object.entries(faces)) {
    await page.setContent(`<body style="margin:0;background:#000"><div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;transform:scale(1.33334);transform-origin:0 0">${html}</div></body>`);
    await page.screenshot({ path: `${__dirname}/${name}.png` });
  }
  const cards = Object.keys(faces).map(n => `<div class="c"><div class="w"><img src="data:image/png;base64,${fs.readFileSync(`${__dirname}/${n}.png`).toString('base64')}"><i>Sunday</i><b>08:52</b></div><span>${n}</span></div>`).join('');
  await page.setViewportSize({ width: 1240, height: 430 });
  await page.setContent(`<style>body{margin:0;background:#16171b;font-family:Helvetica,Arial,sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:30px;padding:40px}
    .c{text-align:center;color:#aaa;font-size:16px}.w{position:relative;width:240px;height:289px;margin:0 auto 12px;border-radius:44px;overflow:hidden;border:8px solid #2a2b31;background:#000;color:#fff}
    img{width:240px;height:289px;display:block}b{position:absolute;right:16px;top:50px;font-size:54px;font-weight:400}
    i{position:absolute;right:16px;top:24px;font-size:22px;font-style:normal}</style>${cards}`);
  await page.screenshot({ path: `${__dirname}/previa-mercedes-gs.png`, fullPage: true });
  await browser.close();
})();
