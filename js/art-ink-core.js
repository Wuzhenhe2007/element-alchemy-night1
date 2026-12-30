/* c20 美术升级 · 旧纸墨线手绘风格工具层（原创 SVG，无外链素材）
   统一色板 / 纸纹 / 排线 / 泼墨 / 裂纹 / 手抖滤镜，供 P0/P1 怪物与人物、图鉴共用 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let UID = 0;

  /* 旧纸水墨 + 淡彩主色板：墨、旧纸、骨白、锈红、铜绿、暗朱、幽绿、琥珀、靛青 */
  const C = {
    ink: '#12100c', ink2: '#241d15', ink3: '#3a2e22',
    paper: '#d9c8a5', paper2: '#bfa97f', paper3: '#8f7a56', paper4: '#5e4d36',
    bone: '#e9dfc7', bone2: '#c3b391', bone3: '#93815f',
    rust: '#9c4527', rust2: '#652816', rust3: '#3e1a10',
    patina: '#5a9a80', patina2: '#2f6657',
    cinnabar: '#96241f', blood: '#701413', redink: '#a3231c',
    ghost: '#7fa36a', ghost2: '#3f5e3a',
    sulfur: '#c2b043', chlorine: '#b8c95a',
    amber: '#e0a43f', amber2: '#f6d38a', gold: '#d2a04a',
    silver: '#cfd6d8', steel: '#8d99a0', indigo: '#2c3c63', teal: '#2f6068'
  };
  A.inkPalette = C;

  function pid(t) { return 'ki' + (++UID) + (t || '_'); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function rng(seed) { let s = (seed || 1) % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function N(n) { return Math.round(n * 10) / 10; }

  /* ── 公共 defs：纸纹、斜排线、交叉排线、墨点、手抖位移、柔光 ── */
  function defs(p, opt) {
    opt = opt || {};
    const hatchCol = opt.hatch || C.ink;
    let s = '<defs>';
    /* 旧纸纤维斑点 */
    const rg = rng(opt.seed || 7);
    let grain = '';
    for (let i = 0; i < 34; i++) {
      const x = rg() * 140, y = rg() * 140, l = 2 + rg() * 9, a = rg() * Math.PI;
      grain += '<path d="M' + N(x) + ' ' + N(y) + 'l' + N(Math.cos(a) * l) + ' ' + N(Math.sin(a) * l) + '" stroke="#6b5a3c" stroke-width="' + N(.4 + rg() * .7) + '" opacity="' + N(.12 + rg() * .18) + '"/>';
      if (i % 3 === 0) grain += '<circle cx="' + N(rg() * 140) + '" cy="' + N(rg() * 140) + '" r="' + N(.5 + rg() * 1.1) + '" fill="#5c4a30" opacity=".2"/>';
    }
    s += '<pattern id="' + p + 'grain" width="140" height="140" patternUnits="userSpaceOnUse">' + grain + '</pattern>';
    /* 斜排线（墨线阴影） */
    s += '<pattern id="' + p + 'h1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V7" stroke="' + hatchCol + '" stroke-width="1.2" opacity=".62"/><path d="M3.5 0V7" stroke="' + hatchCol + '" stroke-width=".6" opacity=".32"/></pattern>';
    s += '<pattern id="' + p + 'h2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 0V8" stroke="' + hatchCol + '" stroke-width="1.3" opacity=".6"/><path d="M4 0V8" stroke="' + hatchCol + '" stroke-width=".7" opacity=".38"/></pattern>';
    s += '<pattern id="' + p + 'hx" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V9M0 0H9" stroke="' + hatchCol + '" stroke-width="1" opacity=".5"/></pattern>';
    /* 点刻（铜绿/苔/盐粒） */
    let dots = '';
    for (let i = 0; i < 40; i++) dots += '<circle cx="' + N(rg() * 40) + '" cy="' + N(rg() * 40) + '" r="' + N(.5 + rg() * 1.3) + '" fill="' + hatchCol + '" opacity="' + N(.25 + rg() * .45) + '"/>';
    s += '<pattern id="' + p + 'dots" width="40" height="40" patternUnits="userSpaceOnUse">' + dots + '</pattern>';
    /* 手抖：轻微位移模拟墨线/毛边 */
    s += '<filter id="' + p + 'rough" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.016 0.022" numOctaves="2" seed="' + ((opt.seed || 7) % 97) + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>';
    s += '<filter id="' + p + 'soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter>';
    s += '<filter id="' + p + 'soft6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>';
    s += '</defs>';
    return s;
  }

  /* 纸纹叠加层（压在最上或主体上，低透明度） */
  function grain(p, w, h, op) {
    return '<rect width="' + w + '" height="' + h + '" fill="url(#' + p + 'grain)" opacity="' + (op === undefined ? .55 : op) + '" style="mix-blend-mode:overlay; pointer-events:none"/>';
  }

  /* 泼墨/飞溅点（确定性随机） */
  function splat(seed, x, y, rad, n, col, op) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), .65) * rad, rr = .8 + Math.pow(r(), 2) * rad * .055 + (i < 3 ? 4 : 0);
      s += '<circle cx="' + N(x + Math.cos(a) * d) + '" cy="' + N(y + Math.sin(a) * d) + '" r="' + N(rr) + '" fill="' + col + '" opacity="' + N((op === undefined ? .5 : op) * (.35 + r() * .65)) + '"/>';
    }
    return s;
  }

  /* 墨滴下垂 */
  function drip(x, y, len, w, col, op) {
    return '<path d="M' + N(x - w / 2) + ' ' + N(y) + ' q' + N(w * .1) + ' ' + N(len * .55) + ' ' + N(w * .42) + ' ' + N(len * .82) + ' q' + N(w * .08) + ' ' + N(len * .2) + ' ' + N(w * .16) + ' 0 q' + N(w * .32) + ' ' + N(-len * .27) + ' ' + N(w * .42) + ' ' + N(-len * .82) + ' Z" fill="' + col + '" opacity="' + (op === undefined ? .8 : op) + '"/>';
  }

  /* 随机裂纹折线（c20.1：限制单条长度与条数，避免细线横穿整幅画面） */
  function cracks(seed, x, y, len, n, ang) {
    const r = rng(seed); let d = '';
    const L = Math.min(len, 78), cnt = Math.min(n || 3, 6);
    for (let i = 0; i < cnt; i++) {
      let a = (ang === undefined ? r() * Math.PI * 2 : ang + (r() - .5) * 1.6), cx = x, cy = y;
      d += 'M' + N(cx) + ' ' + N(cy);
      const segs = 3 + Math.floor(r() * 3);
      for (let j = 0; j < segs; j++) {
        a += (r() - .5) * .9;
        cx += Math.cos(a) * L / segs; cy += Math.sin(a) * L / segs;
        d += ' L' + N(cx) + ' ' + N(cy);
      }
    }
    return d;
  }

  /* 粗糙墨线路径：先粗墨底再叠主色，得到"墨线勾边"感 */
  function inkStroke(d, col, w, op) {
    return '<path d="' + d + '" fill="none" stroke="' + (col || C.ink) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op === undefined ? 1 : op) + '"/>';
  }

  /* 外围装帧：旧纸边框痕 + 暗角（满屏 1600×1000 用） */
  function frame(w, h, col, op) {
    col = col || '#c9b48a';
    return '<g fill="none" stroke="' + col + '" stroke-opacity="' + (op === undefined ? .22 : op) + '" stroke-width="2"><path d="M34 74V34h74M1492 34h74v40M34 926v40h74M1492 966h74v-40"/><path d="M48 86V48h58M1494 48h60v38M48 914v38h58M1494 952h60v-38" stroke-dasharray="3 9"/></g>';
  }

  /* 主角/小燧配色 */
  const PC = { skin: '#e6d3b4', skin2: '#b9976f', hair: '#191410', hair2: '#3d2f24', sweater: '#2d4a45', sweater2: '#477069', apron: '#6b4a2f', apron2: '#91673f', brass: '#b98535', flame: '#ffcf6e' };

  A.ink = { C: C, PC: PC, pid: pid, esc: esc, rng: rng, N: N, defs: defs, grain: grain, splat: splat, drip: drip, cracks: cracks, inkStroke: inkStroke, frame: frame };
})();
