// Gera mostradores 480x560 (2x de 240x280) para "Mostrador personalizado" do app QCY.
const { chromium } = require('playwright');
const W = 480, H = 560;
const svg = (body, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${body}</svg>`;

function blob(cx, cy, r, n, amp, seed) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * (1 + amp * Math.sin(a * 3 + seed) + amp * 0.6 * Math.cos(a * 5 + seed * 2));
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a) * 1.15]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

const faces = {
  '01-aurora': svg(`
    <rect width="${W}" height="${H}" fill="#05060d"/>
    <g filter="url(#b)">
      <ellipse cx="90" cy="470" rx="230" ry="150" fill="#00e0b8"/>
      <ellipse cx="420" cy="400" rx="200" ry="170" fill="#7a3cff"/>
      <ellipse cx="260" cy="590" rx="220" ry="120" fill="#ff3d8b"/>
      <ellipse cx="430" cy="60" rx="120" ry="90" fill="#1b4bff" opacity=".7"/>
    </g>
    <rect width="${W}" height="${H}" fill="url(#fade)"/>`,
    `<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
     <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060d" stop-opacity=".85"/><stop offset=".55" stop-color="#05060d" stop-opacity=".15"/><stop offset="1" stop-color="#05060d" stop-opacity="0"/></linearGradient>`),

  '02-neon-grid': (() => {
    const hz = 330; let g = '';
    for (let i = -14; i <= 14; i++) g += `<line x1="${240 + i * 14}" y1="${hz}" x2="${240 + i * 110}" y2="${H}"/>`;
    for (let k = 0; k < 12; k++) { const y = hz + Math.pow(k / 11, 2.2) * (H - hz); g += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}"/>`; }
    let bars = ''; for (let k = 0; k < 6; k++) bars += `<rect x="120" y="${272 + k * 13}" width="240" height="${2 + k * 1.6}" fill="#0a0420"/>`;
    return svg(`
      <rect width="${W}" height="${H}" fill="url(#sky)"/>
      <circle cx="240" cy="290" r="88" fill="url(#sun)"/>${bars}
      <rect y="${hz}" width="${W}" height="${H - hz}" fill="#0a0420"/>
      <g stroke="#ff2fd0" stroke-width="1.6" opacity=".9">${g}</g>
      <rect y="${hz - 2}" width="${W}" height="4" fill="#33e8ff"/>
      <rect y="${hz}" width="${W}" height="80" fill="url(#glow)"/>`,
      `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05020f"/><stop offset=".6" stop-color="#2a0a4a"/></linearGradient>
       <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff2f7a"/></linearGradient>
       <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33e8ff" stop-opacity=".35"/><stop offset="1" stop-color="#33e8ff" stop-opacity="0"/></linearGradient>`);
  })(),

  '03-orbit': (() => {
    let r = '';
    [90, 140, 190, 240, 290, 340].forEach((rad, i) => r += `<circle cx="400" cy="500" r="${rad}" fill="none" stroke="#fff" stroke-opacity="${0.22 - i * 0.025}" stroke-width="1.5"/>`);
    return svg(`
      <rect width="${W}" height="${H}" fill="#000"/>${r}
      <path d="M400,310 A190,190 0 0 0 210,500" fill="none" stroke="#ff5a1f" stroke-width="7" stroke-linecap="round"/>
      <path d="M400,360 A140,140 0 0 0 301,401" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="266" cy="366" r="9" fill="#ff5a1f"/><circle cx="160" cy="500" r="5" fill="#fff"/>
      <circle cx="400" cy="500" r="34" fill="#ff5a1f"/>`);
  })(),

  '04-dunas': svg(`
    <rect width="${W}" height="${H}" fill="url(#s)"/>
    <circle cx="350" cy="300" r="52" fill="#ffe7b0"/>
    <path d="M0,350 C120,300 220,380 330,340 S480,310 480,310 V560 H0Z" fill="#c2456b"/>
    <path d="M0,410 C100,370 200,440 320,400 S480,380 480,380 V560 H0Z" fill="#8b2f6b"/>
    <path d="M0,470 C140,420 240,500 360,455 S480,440 480,440 V560 H0Z" fill="#4c1d5c"/>
    <path d="M0,520 C120,490 260,545 380,505 S480,500 480,500 V560 H0Z" fill="#1f0f3a"/>`,
    `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140b2e"/><stop offset=".45" stop-color="#5b2a6e"/><stop offset=".65" stop-color="#ff8a5c"/></linearGradient>`),

  '05-topo': (() => {
    let p = '';
    for (let i = 1; i <= 11; i++) p += `<path d="${blob(360, 440, i * 30, 14, 0.09, i * 0.35)}"/>`;
    for (let i = 1; i <= 5; i++) p += `<path d="${blob(60, 250, i * 26, 12, 0.1, 2 + i * 0.4)}"/>`;
    return svg(`
      <rect width="${W}" height="${H}" fill="#06120f"/>
      <g fill="none" stroke="#3dffb0" stroke-width="1.6" opacity=".55">${p}</g>
      <path d="${blob(360, 440, 30, 14, 0.09, 0.35)}" fill="#3dffb0"/>
      <rect width="${W}" height="${H}" fill="url(#f)"/>`,
      `<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06120f" stop-opacity=".95"/><stop offset=".5" stop-color="#06120f" stop-opacity="0"/></linearGradient>`);
  })(),

  '06-carbono': (() => {
    let s = '';
    for (let i = -20; i < 40; i++) s += `<line x1="${i * 22}" y1="${H}" x2="${i * 22 + H}" y2="0"/>`;
    return svg(`
      <rect width="${W}" height="${H}" fill="#0b0c0f"/>
      <g stroke="#fff" stroke-opacity=".045" stroke-width="8">${s}</g>
      <path d="M-20,470 L300,150 L360,150 L40,470Z" transform="translate(150,170)" fill="#e5ff3a"/>
      <path d="M-20,470 L300,150 L318,150 L-2,470Z" transform="translate(225,170)" fill="#fff" opacity=".85"/>
      <rect x="36" y="508" width="70" height="6" rx="3" fill="#e5ff3a"/>
      <rect x="116" y="508" width="20" height="6" rx="3" fill="#fff" opacity=".5"/>`);
  })(),

  '07-vidro': svg(`
    <rect width="${W}" height="${H}" fill="#0a1026"/>
    <g filter="url(#b)">
      <circle cx="120" cy="140" r="170" fill="#2f6bff"/>
      <circle cx="400" cy="300" r="170" fill="#00d4ff"/>
      <circle cx="140" cy="500" r="190" fill="#8a4dff"/>
    </g>
    <circle cx="380" cy="440" r="110" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>
    <circle cx="300" cy="500" r="60" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
    <rect width="${W}" height="${H}" fill="#050817" opacity=".25"/>`,
    `<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>`),

  '08-pulso': (() => {
    let b = '';
    for (let i = 0; i < 30; i++) {
      const h = 30 + Math.abs(Math.sin(i * 0.55) * 120 + Math.sin(i * 1.3) * 60);
      b += `<rect x="${24 + i * 14.6}" y="${520 - h}" width="8" height="${h}" rx="4" fill="url(#g)" opacity="${0.55 + (i % 3) * 0.2}"/>`;
    }
    return svg(`<rect width="${W}" height="${H}" fill="#08080c"/>${b}
      <rect y="300" width="${W}" height="120" fill="url(#f)"/>`,
      `<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset="1" stop-color="#ffb23f"/></linearGradient>
       <linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08080c"/><stop offset="1" stop-color="#08080c" stop-opacity="0"/></linearGradient>`);
  })(),
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [name, s] of Object.entries(faces)) {
    await page.setContent(`<body style="margin:0;background:#000">${s}</body>`);
    await page.screenshot({ path: `${__dirname}/${name}.png` });
  }
  // prévia com hora simulada (o app QCY desenha a hora real por cima)
  const cards = Object.keys(faces).map(n => `<div class="c"><div class="w"><img src="data:image/png;base64,${require('fs').readFileSync(`${__dirname}/${n}.png`).toString('base64')}"><b>10:09</b><i>SÁB 28</i></div><span>${n}</span></div>`).join('');
  await page.setViewportSize({ width: 1240, height: 900 });
  await page.setContent(`<style>body{margin:0;background:#16171b;font-family:Helvetica,Arial,sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:30px;padding:40px}
    .c{text-align:center;color:#aaa;font-size:16px}.w{position:relative;width:240px;height:280px;margin:0 auto 12px;border-radius:44px;overflow:hidden;border:8px solid #2a2b31;background:#000}
    img{width:240px;height:280px;display:block}b{position:absolute;left:22px;top:26px;font-size:58px;font-weight:300;color:#fff;letter-spacing:-1px}
    i{position:absolute;left:25px;top:96px;font-style:normal;font-size:15px;color:#fff;opacity:.8;letter-spacing:2px}</style>${cards}`);
  await page.screenshot({ path: `${__dirname}/previa.png`, fullPage: true });
  await browser.close();
})();
