// Coleção v3 esportiva — mostradores 480x560 (2x de 240x280) para "Mostrador personalizado" do app QCY.
const { chromium } = require('playwright');
const fs = require('fs');
const W = 480, H = 560;
const svg = (b, bg = '#000') => `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;background:${bg}">${b}</svg>`;
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const arc = (cx, cy, r, a0, a1) => { const [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1); return `M${x0.toFixed(1)},${y0.toFixed(1)}A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`; };
const topFade = (c, to = 50) => `<defs><linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="${c}"/><stop offset="${to / 100}" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#tf)"/>`;

const faces = {
  '01-tacometro': (() => {
    const cx = 262, cy = 432, R = 166, a0 = 150, a1 = 390; let t = '';
    for (let i = 0; i <= 60; i++) { const a = a0 + (a1 - a0) * i / 60, maj = i % 6 === 0, red = i >= 48;
      const [x0, y0] = pol(cx, cy, R, a), [x1, y1] = pol(cx, cy, R - (maj ? 30 : 15), a);
      t += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${red ? '#ff2a2a' : '#fff'}" stroke-opacity="${maj ? 1 : .45}" stroke-width="${maj ? 5 : 2.5}"/>`; }
    const na = a0 + (a1 - a0) * .7, [nx, ny] = pol(cx, cy, R - 44, na), [bx, by] = pol(cx, cy, -34, na);
    return svg(`<defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffb300"/><stop offset="1" stop-color="#ff2a2a"/></linearGradient>
      <radialGradient id="h"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient></defs>
      <circle cx="${cx}" cy="${cy}" r="230" fill="url(#h)"/>
      <path d="${arc(cx, cy, R + 18, a0, a1)}" fill="none" stroke="#1d1d22" stroke-width="12" stroke-linecap="round"/>
      <path d="${arc(cx, cy, R + 18, a0, na)}" fill="none" stroke="url(#g)" stroke-width="12" stroke-linecap="round"/>${t}
      <line x1="${bx}" y1="${by}" x2="${nx}" y2="${ny}" stroke="#ff2a2a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="24" fill="#111" stroke="#fff" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="7" fill="#ff2a2a"/>`, '#060607'); })(),

  '02-pista': (() => {
    let l = '';
    for (let i = 0; i < 7; i++) { const o = i * 36; l += `<rect x="${60 + o}" y="${250 + o}" width="${900 - 2 * o}" height="${760 - 2 * o}" rx="${380 - o}" fill="none" stroke="#fff" stroke-width="4"/>`; }
    let st = ''; for (let i = 0; i < 6; i++) st += `<rect x="${64 + i * 36}" y="${520 - i * 22}" width="32" height="7" fill="#fff"/>`;
    return svg(`<rect x="42" y="232" width="936" height="796" rx="398" fill="#d2452f"/>
      <rect x="294" y="484" width="432" height="292" rx="146" fill="#134a2c"/>${l}${st}${topFade('#0a0d10', 62)}`, '#0a0d10'); })(),

  '03-batimento': (() => {
    const beat = x => `L${x + 40},420 Q${x + 52},398 ${x + 64},420 L${x + 78},420 L${x + 88},440 L${x + 104},290 L${x + 120},470 L${x + 130},420 L${x + 150},420 Q${x + 168},388 ${x + 186},420`;
    const d = `M-20,420 ${beat(-20)} ${beat(180)} L430,420`;
    let g = ''; for (let x = 0; x <= W; x += 30) g += `<line x1="${x}" y1="240" x2="${x}" y2="${H}"/>`; for (let y = 240; y <= H; y += 30) g += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    return svg(`<defs><filter id="gl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff1744" stop-opacity=".05"/><stop offset=".9" stop-color="#ff1744"/></linearGradient></defs>
      <g stroke="#ff1744" stroke-opacity=".13" stroke-width="1">${g}</g>
      <path d="${d}" fill="none" stroke="#ff1744" stroke-width="12" filter="url(#gl)" opacity=".8"/>
      <path d="${d}" fill="none" stroke="url(#tr)" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="430" cy="420" r="16" fill="#ff1744" opacity=".35"/><circle cx="430" cy="420" r="8" fill="#fff"/>
      <path d="M60,512 c-9,-12 -26,-4 -20,10 c4,9 20,20 20,20 s16,-11 20,-20 c6,-14 -11,-22 -20,-10z" fill="#ff1744"/>
      <rect x="96" y="514" width="64" height="8" rx="4" fill="#fff" opacity=".85"/><rect x="96" y="530" width="38" height="8" rx="4" fill="#fff" opacity=".35"/>${topFade('#07070a', 55)}`, '#07070a'); })(),

  '04-aneis': (() => {
    const cx = 320, cy = 410; let r = '';
    [[168, '#c6ff00', .82], [124, '#ff6b00', .64], [80, '#00d0ff', .9]].forEach(([rad, c, p]) => {
      r += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${c}" stroke-opacity=".16" stroke-width="34"/>
            <path d="${arc(cx, cy, rad, -90, -90 + 359.9 * p)}" fill="none" stroke="${c}" stroke-width="34" stroke-linecap="round"/>`; });
    return svg(r + `<path d="M${cx - 14},${cy + 20} l14,-42 l0,26 l16,0 l-16,40 l0,-24z" fill="#fff"/>`, '#050506'); })(),

  '05-carbono-racing': `<div style="position:absolute;inset:0;background:
      linear-gradient(27deg,#151515 5px,transparent 5px) 0 5px,linear-gradient(207deg,#151515 5px,transparent 5px) 10px 0,
      linear-gradient(27deg,#222 5px,transparent 5px) 0 10px,linear-gradient(207deg,#222 5px,transparent 5px) 10px 5px,
      linear-gradient(90deg,#1b1b1b 10px,transparent 10px),
      linear-gradient(#1d1d1d 25%,#1a1a1a 25%,#1a1a1a 50%,transparent 50%,transparent 75%,#242424 75%,#242424);
      background-color:#131313;background-size:20px 20px"></div>
    <svg width="${W}" height="${H}" style="position:absolute;inset:0"><g transform="skewX(-24)">
      <rect x="470" y="0" width="74" height="${H}" fill="#e10600"/><rect x="556" y="0" width="16" height="${H}" fill="#fff"/><rect x="584" y="0" width="30" height="${H}" fill="#e10600"/></g>
      <defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".6" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#v)"/>
      <g transform="translate(34,486) skewX(-18)"><rect width="34" height="44" fill="#fff"/><rect x="42" width="16" height="44" fill="#e10600"/><rect x="66" width="8" height="44" fill="#e10600"/></g></svg>`,

  '06-velocidade': (() => {
    const bars = [[250, 150, 260], [296, 60, 330], [342, 190, 300], [388, 20, 420], [434, 120, 380], [480, 240, 250], [526, 80, 330]]; let b = '';
    bars.forEach(([y, x, w], i) => b += `<rect x="${x + 160}" y="${y}" width="${w}" height="30" rx="4" fill="url(#g)" opacity="${1 - (i % 3) * .22}"/>`);
    const thin = [[278, 40, 120], [370, 300, 200], [416, 10, 90], [508, 180, 60]]; thin.forEach(([y, x, w]) => b += `<rect x="${x + 160}" y="${y}" width="${w}" height="5" fill="#fff" opacity=".8"/>`);
    return svg(`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff2a2a" stop-opacity="0"/><stop offset=".45" stop-color="#ff3d00"/><stop offset="1" stop-color="#ffd600"/></linearGradient></defs>
      <g transform="skewX(-22)">${b}</g>`, '#08080a'); })(),

  '07-rota': (() => {
    let g = ''; for (let i = -10; i < 30; i++) g += `<line x1="${i * 46}" y1="0" x2="${i * 46 + 200}" y2="${H}"/><line x1="0" y1="${i * 46}" x2="${W}" y2="${i * 46 - 170}"/>`;
    const d = 'M70,500 C110,440 60,400 120,360 S230,390 250,330 S330,260 380,300 S440,400 400,450 S300,470 290,520';
    return svg(`<g stroke="#fff" stroke-opacity=".07" stroke-width="2">${g}</g>
      <path d="M-20,300 C120,330 200,250 500,280" fill="none" stroke="#17324a" stroke-width="26"/>
      <defs><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter></defs>
      <path d="${d}" fill="none" stroke="#c6ff00" stroke-width="14" filter="url(#gl)" opacity=".55"/>
      <path d="${d}" fill="none" stroke="#c6ff00" stroke-width="7" stroke-linecap="round"/>
      <circle cx="70" cy="500" r="13" fill="#0b0e11" stroke="#fff" stroke-width="5"/>
      <circle cx="290" cy="520" r="20" fill="#c6ff00" opacity=".3"/><circle cx="290" cy="520" r="11" fill="#c6ff00" stroke="#0b0e11" stroke-width="4"/>${topFade('#0b0e11', 55)}`, '#0b0e11'); })(),

  '08-bandeira': (() => {
    const n = 14, m = 10, c = 40; let q = '';
    const P = (i, j) => { const x = -30 + i * c, y = 250 + j * c; return [x + 10 * Math.sin(y / 90), y + 26 * Math.sin(x / 85 + j * .12) + i * 4]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const pts = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], sh = .62 + .38 * Math.cos((-30 + i * c) / 85 + j * .12);
      const v = (i + j) % 2 ? Math.round(245 * sh) : Math.round(22 * sh);
      q += `<polygon points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="rgb(${v},${v},${v})"/>`; }
    return svg(q + topFade('#050505', 62) + `<rect x="0" y="548" width="${W}" height="12" fill="#ffd600"/>`, '#050505'); })(),
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [name, html] of Object.entries(faces)) {
    await page.setContent(`<body style="margin:0;background:#000"><div style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${html}</div></body>`);
    await page.screenshot({ path: `${__dirname}/${name}.png` });
  }
  const cards = Object.keys(faces).map(n => `<div class="c"><div class="w"><img src="data:image/png;base64,${fs.readFileSync(`${__dirname}/${n}.png`).toString('base64')}"><b>10:09</b><i>SÁB 28</i></div><span>${n}</span></div>`).join('');
  await page.setViewportSize({ width: 1240, height: 860 });
  await page.setContent(`<style>body{margin:0;background:#16171b;font-family:Helvetica,Arial,sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:30px;padding:40px}
    .c{text-align:center;color:#aaa;font-size:16px}.w{position:relative;width:240px;height:280px;margin:0 auto 12px;border-radius:44px;overflow:hidden;border:8px solid #2a2b31;background:#000;color:#fff}
    img{width:240px;height:280px;display:block}b{position:absolute;left:20px;top:22px;font-size:58px;font-weight:800;font-style:italic;letter-spacing:-2px}
    i{position:absolute;left:24px;top:90px;font-size:14px;font-weight:700;opacity:.75;letter-spacing:2px}</style>${cards}`);
  await page.screenshot({ path: `${__dirname}/previa-v3.png`, fullPage: true });
  await browser.close();
})();
