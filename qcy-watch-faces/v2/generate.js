// Coleção v2 — mostradores 480x560 (2x de 240x280) para "Mostrador personalizado" do app QCY.
const { chromium } = require('playwright');
const fs = require('fs');
const W = 480, H = 560;
const grain = (op = 0.35, blend = 'overlay') => `<svg width="${W}" height="${H}" style="position:absolute;inset:0;mix-blend-mode:${blend};opacity:${op}">
  <filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  1.6 0 0 0 -.3"/></filter>
  <rect width="100%" height="100%" filter="url(#n)"/></svg>`;
const S = (x, y, w, h, css) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}"></div>`;

const faces = {
  // 1. metal líquido iridescente
  '01-cromo-liquido': { ink: '#fff', html: `<div style="position:absolute;inset:0;background:#000"></div>
    <svg width="${W}" height="${H}" style="position:absolute;inset:0">
      <defs>
        <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7df9ff"/><stop offset=".3" stop-color="#b08cff"/><stop offset=".55" stop-color="#ff7ad9"/><stop offset=".8" stop-color="#ffc86b"/><stop offset="1" stop-color="#7dffb2"/></linearGradient>
        <filter id="goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="b"/>
          <feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -11" result="g"/>
          <feGaussianBlur in="g" stdDeviation="9" result="bump"/>
          <feSpecularLighting in="bump" surfaceScale="9" specularConstant="1.5" specularExponent="26" lighting-color="#fff" result="spec"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
          <feDiffuseLighting in="bump" surfaceScale="9" diffuseConstant="1.05" lighting-color="#fff" result="dif"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>
          <feComposite in="g" in2="dif" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="lit"/>
          <feComposite in="spec" in2="g" operator="in" result="s2"/>
          <feComposite in="lit" in2="s2" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>
        </filter>
      </defs>
      <g filter="url(#goo)" fill="url(#ir)">
        <circle cx="330" cy="420" r="120"/><circle cx="200" cy="470" r="80"/><circle cx="420" cy="290" r="62"/>
        <circle cx="110" cy="400" r="46"/><circle cx="260" cy="330" r="50"/><circle cx="60" cy="520" r="60"/><circle cx="440" cy="530" r="70"/>
        <circle cx="150" cy="300" r="20"/>
      </g>
    </svg>${grain(.18)}` },

  // 2. esfera de gradiente granulado
  '02-gradiente-granulado': { ink: '#fff', html: `<div style="position:absolute;inset:0;background:#0b0a0f"></div>
    ${S(40, 230, 520, 520, 'border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffd08a 0%,#ff7a3d 22%,#ff2d74 46%,#6b2bff 72%,#120a3a 100%);filter:blur(6px)')}
    ${S(-120, 330, 300, 300, 'border-radius:50%;background:radial-gradient(circle at 60% 35%,#8fd3ff,#3a4bff 55%,#0b0a0f 80%);filter:blur(10px);opacity:.9')}
    <div style="position:absolute;inset:0;background:linear-gradient(#0b0a0f 18%,transparent 50%)"></div>${grain(.6)}` },

  // 3. bento de widgets
  '03-bento': { ink: '#fff', html: (() => {
    const t = 'background:#16171c;border-radius:34px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.07)';
    let dots = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) dots += `<circle cx="${22 + c * 24}" cy="${22 + r * 24}" r="7" fill="${(r * 5 + c) < 17 ? '#c8ff4d' : '#2a2c33'}"/>`;
    return `<div style="position:absolute;inset:0;background:#08090b"></div>
    ${S(20, 232, 440, 134, t + ';overflow:hidden')}
    <svg width="440" height="134" style="position:absolute;left:20px;top:232px;border-radius:34px"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6a4ff" stop-opacity=".55"/><stop offset="1" stop-color="#b6a4ff" stop-opacity="0"/></linearGradient></defs>
      <path d="M0,96 C50,90 70,50 120,58 S190,104 240,78 S320,22 370,40 S420,60 440,34 V134 H0Z" fill="url(#a)"/>
      <path d="M0,96 C50,90 70,50 120,58 S190,104 240,78 S320,22 370,40 S420,60 440,34" fill="none" stroke="#b6a4ff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="370" cy="40" r="9" fill="#08090b" stroke="#fff" stroke-width="5"/></svg>
    ${S(20, 382, 212, 158, t)}
    ${S(57, 402, 118, 118, 'left:67px;border-radius:50%;background:conic-gradient(#ff6a3d 0 68%,#2a2c33 0);-webkit-mask:radial-gradient(circle,transparent 39px,#000 40px)')}
    ${S(248, 382, 212, 158, t)}
    <svg width="140" height="140" style="position:absolute;left:284px;top:391px">${dots}</svg>`; })() },

  // 4. neo-brutalista
  '04-brutal': { ink: '#0a0a0a', html: (() => {
    let arms = ''; for (let i = 0; i < 4; i++) arms += `<rect x="-42" y="-230" width="84" height="460" rx="42" transform="rotate(${i * 45})"/>`;
    let plus = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) plus += `<path d="M${30 + c * 34},${330 + r * 34}h14m-7,-7v14" stroke="#0a0a0a" stroke-width="3"/>`;
    return `<div style="position:absolute;inset:0;background:#d7ff3e"></div>
    <svg width="${W}" height="${H}" style="position:absolute;inset:0"><g transform="translate(350,430) rotate(12)" fill="#0a0a0a">${arms}</g>
      <circle cx="350" cy="430" r="46" fill="#d7ff3e"/>${plus}
      <rect x="24" y="478" width="150" height="54" rx="27" fill="none" stroke="#0a0a0a" stroke-width="5"/>
      <circle cx="51" cy="505" r="15" fill="#0a0a0a"/><path d="M84,505h62m-16,-13l16,13l-16,13" fill="none" stroke="#0a0a0a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`; })() },

  // 5. fita 3D de linhas
  '05-fita': { ink: '#fff', html: (() => {
    let p = '';
    for (let k = 0; k < 70; k++) {
      const u = k / 69; let d = '';
      for (let x = -20; x <= 500; x += 10) {
        const tw = Math.sin(x / 150 + 0.6);
        const y = 400 + 60 * Math.sin(x / 105 + 1) + (u - 0.5) * 210 * tw + 26 * Math.cos(x / 60) * (u - .5);
        d += (x === -20 ? 'M' : 'L') + x + ',' + y.toFixed(1);
      }
      p += `<path d="${d}" stroke="hsl(${200 + u * 150},100%,${62 + 8 * Math.sin(u * 6)}%)" stroke-opacity="${.35 + .6 * u}"/>`;
    }
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 70% 75%,#141833,#04040a 70%)"></div>
    <svg width="${W}" height="${H}" style="position:absolute;inset:0" fill="none" stroke-width="1.6">${p}</svg>${grain(.15)}`; })() },

  // 6. esfera de matriz de pontos
  '06-matriz': { ink: '#fff', html: (() => {
    let d = ''; const cx = 318, cy = 392, R = 196, st = 15;
    for (let y = st / 2; y < H; y += st) for (let x = st / 2; x < W; x += st) {
      const dx = (x - cx) / R, dy = (y - cy) / R, q = dx * dx + dy * dy;
      if (q < 1) { const z = Math.sqrt(1 - q); const l = Math.max(0, -dx * .55 - dy * .6 + z * .58); d += `<circle cx="${x}" cy="${y}" r="${(0.9 + l * 6).toFixed(2)}" fill="#fff" fill-opacity="${(.25 + l * .75).toFixed(2)}"/>`; }
      else if (y > 215) d += `<circle cx="${x}" cy="${y}" r=".9" fill="#fff" fill-opacity=".16"/>`;
    }
    return `<div style="position:absolute;inset:0;background:#000"></div><svg width="${W}" height="${H}" style="position:absolute;inset:0">${d}<circle cx="97.5" cy="517.5" r="9" fill="#ff2a2a"/></svg>`; })() },

  // 7. orbe de vidro
  '07-orbe': { ink: '#fff', html: `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 78%,#1a1030,#030305 62%)"></div>
    ${S(70, 500, 340, 60, 'border-radius:50%;background:#7a5cff;filter:blur(38px);opacity:.75')}
    ${S(80, 210, 320, 320, `border-radius:50%;background:
      radial-gradient(circle at 30% 24%,rgba(255,255,255,.95) 0,rgba(255,255,255,0) 13%),
      radial-gradient(circle at 68% 86%,rgba(255,170,90,.95) 0,rgba(255,60,140,.75) 22%,rgba(120,70,255,.45) 42%,rgba(0,0,0,0) 62%),
      radial-gradient(circle at 24% 70%,rgba(60,220,255,.6) 0,rgba(0,0,0,0) 36%),
      radial-gradient(circle at 50% 50%,#0a0714 55%,#2a1f55 82%,#bfb2ff 100%);
      box-shadow:inset 0 0 34px rgba(190,175,255,.55),0 0 60px rgba(122,92,255,.25)`)}
    ${S(118, 236, 110, 60, 'border-radius:50%;background:linear-gradient(rgba(255,255,255,.5),rgba(255,255,255,0));transform:rotate(-28deg);filter:blur(5px)')}
    ${grain(.14)}` },

  // 8. aura clara
  '08-aura': { ink: '#1a1720', html: `<div style="position:absolute;inset:0;background:#f4efe9"></div>
    <div style="position:absolute;inset:0;filter:blur(26px)">
      ${S(60, 220, 460, 460, 'border-radius:50%;background:#9ab8ff')}
      ${S(105, 265, 370, 370, 'border-radius:50%;background:#c9a8ff')}
      ${S(150, 310, 280, 280, 'border-radius:50%;background:#ff9fc0')}
      ${S(195, 355, 190, 190, 'border-radius:50%;background:#ffb27a')}
      ${S(240, 400, 100, 100, 'border-radius:50%;background:#fff3c4')}
    </div>
    <div style="position:absolute;inset:0;background:linear-gradient(#f4efe9 20%,rgba(244,239,233,0) 52%)"></div>${grain(.5, 'multiply')}` },
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  for (const [name, f] of Object.entries(faces)) {
    await page.setContent(`<body style="margin:0;background:#000"><div style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${f.html}</div></body>`);
    await page.screenshot({ path: `${__dirname}/${name}.png` });
  }
  const cards = Object.entries(faces).map(([n, f]) => `<div class="c"><div class="w" style="color:${f.ink}"><img src="data:image/png;base64,${fs.readFileSync(`${__dirname}/${n}.png`).toString('base64')}"><b>10:09</b><i>SÁB 28</i></div><span>${n}</span></div>`).join('');
  await page.setViewportSize({ width: 1240, height: 860 });
  await page.setContent(`<style>body{margin:0;background:#16171b;font-family:Helvetica,Arial,sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:30px;padding:40px}
    .c{text-align:center;color:#aaa;font-size:16px}.w{position:relative;width:240px;height:280px;margin:0 auto 12px;border-radius:44px;overflow:hidden;border:8px solid #2a2b31;background:#000}
    img{width:240px;height:280px;display:block}b{position:absolute;left:22px;top:24px;font-size:58px;font-weight:700;letter-spacing:-2px}
    i{position:absolute;left:25px;top:92px;font-style:normal;font-size:14px;opacity:.75;letter-spacing:2px}</style>${cards}`);
  await page.screenshot({ path: `${__dirname}/previa-v2.png`, fullPage: true });
  await browser.close();
})();
