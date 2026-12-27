/* 第二章《哑掉的石灰窑》—— 手写 SVG：白垩村哑窑全景、细看图、三组石灰化学实验台、峰值、窑母三相、结局与钩子 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let _uid = 0;
  const P = () => 'c2' + (++_uid) + '_';

  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function wrap(inner, vb, label, cls) {
    return '<svg class="art' + (cls ? ' ' + cls : '') + '" viewBox="' + (vb || '0 0 1600 1000') + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || '') + '">' + inner + '</svg>';
  }
  function rain(seed, n, x0, x1, y0, y1, op) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), len = 20 + r() * 44;
      s += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - len * 0.15).toFixed(0) + '" y2="' + (y + len).toFixed(0) + '" stroke="#d7e2dc" stroke-width="' + (0.8 + r() * 1.1).toFixed(1) + '" opacity="' + ((op || 0.14) + r() * (op || 0.14)).toFixed(2) + '" stroke-linecap="round"/>';
    }
    return s;
  }
  function defs(p) {
    return '<radialGradient id="' + p + 'vig" cx="50%" cy="48%" r="72%"><stop offset=".46" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".93"/></radialGradient>' +
      '<filter id="' + p + 'b4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>' +
      '<filter id="' + p + 'b10" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="11"/></filter>' +
      '<filter id="' + p + 'b26" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>';
  }
  function mistCloud(p, cx, cy, rx, ry, op) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#dfe9e3" opacity="' + op + '" filter="url(#' + p + 'b26)"/>';
  }
  function speck(seed, n, x0, y0, x1, y1, rMax, col, base) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      s += '<circle cx="' + (x0 + r() * (x1 - x0)).toFixed(0) + '" cy="' + (y0 + r() * (y1 - y0)).toFixed(0) + '" r="' + (0.8 + r() * rMax).toFixed(1) + '" fill="' + col + '" opacity="' + (base + r() * 0.4).toFixed(2) + '"/>';
    }
    return s;
  }

  /* ══════════════ 1. 白垩村 · 哑窑全景（勘查底图；热点坐标对应） ══════════════ */
  function villageCore(p, mode) {
    const r = rng(8301);
    let s = '';
    /* 天空 */
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'sky)"/>';
    /* 远山 */
    s += '<path d="M0 470 L140 400 L280 452 L430 372 L600 440 L760 388 L930 446 L1100 384 L1280 444 L1440 396 L1600 440 L1600 660 L0 660Z" fill="#0c1516"/>';
    s += '<path d="M0 520 L180 470 L330 512 L520 458 L700 506 L880 470 L1080 512 L1300 470 L1600 520 L1600 680 L0 680Z" fill="#111c1d" opacity=".9"/>';
    s += '<path d="M430 400 L470 384 L500 398 M760 412 L800 398 L832 410 M1100 406 L1130 396 L1160 408" fill="none" stroke="#c9d3cc" stroke-width="5" opacity=".22"/>';
    /* 地面：白垩泥地 */
    s += '<path d="M0 640 Q400 600 800 634 T1600 640 L1600 1000 L0 1000Z" fill="url(#' + p + 'ground)"/>';
    /* 地面白沟 */
    for (let i = 0; i < 16; i++) {
      const x = 40 + r() * 1520, y = 670 + r() * 300, w = 60 + r() * 150;
      s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q' + (w * .5).toFixed(0) + ' ' + (r() * 14 - 7).toFixed(0) + ' ' + w.toFixed(0) + ' 0" fill="none" stroke="#e3e8e0" stroke-width="' + (1.5 + r() * 2.4).toFixed(1) + '" opacity="' + (0.1 + r() * 0.16).toFixed(2) + '"/>';
    }
    /* 左侧矮墙与柴垛 */
    s += '<path d="M0 590 L150 574 L170 660 L0 672Z" fill="#1a2424" stroke="#2c3a3a" stroke-width="3"/>';
    /* 哑窑主体（中心 x≈592） */
    s += '<g transform="translate(592 640)">';
    s += '<ellipse cx="0" cy="6" rx="330" ry="52" fill="#000" opacity=".5"/>';
    /* 窑身 */
    s += '<path d="M-262 4 C-280 -150 -200 -350 0 -392 C200 -350 280 -150 262 4 C210 36 -210 36 -262 4Z" fill="url(#' + p + 'kiln)" stroke="#3c4a48" stroke-width="6"/>';
    /* 砖缝 */
    for (let i = 0; i < 7; i++) s += '<path d="M' + (-244 + i * 8) + ' ' + (-40 - i * 44) + ' Q0 ' + (-84 - i * 44) + ' ' + (244 - i * 8) + ' ' + (-40 - i * 44) + '" fill="none" stroke="#1c2727" stroke-width="3.4" opacity=".7"/>';
    /* 烟囱 */
    s += '<path d="M-64 -372 L-50 -486 L52 -486 L66 -372Z" fill="#1c2727" stroke="#394846" stroke-width="5"/><rect x="-62" y="-498" width="126" height="20" rx="5" fill="#263331" stroke="#3c4a48" stroke-width="4"/>';
    /* 白垩粉披挂 */
    s += '<path d="M-190 -190 C-140 -330 -40 -378 0 -384 C40 -378 140 -330 190 -190 C130 -250 60 -282 0 -286 C-60 -282 -130 -250 -190 -190Z" fill="#e3e7df" opacity=".62"/>';
    s += '<path d="M-236 -40 C-170 -90 -120 -40 -60 -70 C0 -100 80 -54 150 -86 C200 -104 240 -60 246 -30 C180 10 -180 10 -236 -40Z" fill="#e6eae2" opacity=".5"/>';
    /* 窑口：像合不拢的嘴 */
    s += '<path d="M-112 8 C-120 -96 -70 -152 0 -156 C70 -152 120 -96 112 8 C70 28 -70 28 -112 8Z" fill="#050808" stroke="#e7ebe3" stroke-width="10"/>';
    s += '<path d="M-96 0 C-100 -82 -58 -132 0 -136 C58 -132 100 -82 96 0" fill="none" stroke="#8e9a94" stroke-width="6" opacity=".6"/>';
    /* 窑口内的余烬光 */
    s += '<ellipse cx="0" cy="-38" rx="78" ry="88" fill="url(#' + p + 'ember)"/>';
    /* 白雾从窑口往外涌 */
    if (mode !== 'explore') {
      s += mistCloud(p, 0, -40, 120, 96, 0.5);
    }
    s += mistCloud(p, -30, 18, 150, 70, 0.5);
    s += mistCloud(p, -120, 56, 170, 52, 0.42);
    s += mistCloud(p, 40, 50, 140, 44, 0.36);
    s += '<path d="M-100 -30 C-160 10 -230 40 -320 70 C-240 76 -150 56 -90 22Z" fill="#e8ede6" opacity=".26" filter="url(#' + p + 'b10)"/>';
    s += '<path d="M96 -20 C160 16 230 40 330 62 C240 72 160 56 86 26Z" fill="#e8ede6" opacity=".22" filter="url(#' + p + 'b10)"/>';
    /* 窑口白粉堆与硬壳 */
    s += '<path d="M-280 26 C-250 -10 -190 6 -160 34 C-200 56 -262 52 -280 26Z" fill="#dfe4dc" opacity=".9"/>';
    s += '<path d="M-262 34 C-236 22 -200 30 -176 44 C-206 58 -242 54 -262 34Z" fill="#c6cdc4" opacity=".9"/>';
    s += '<path d="M150 40 C188 14 250 22 276 50 C232 66 176 62 150 40Z" fill="#d8ded5" opacity=".88"/>';
    /* 窑口上方垂挂的白粉帘 */
    s += '<path d="M-96 -142 l10 60 M-64 -152 l8 46 M-28 -158 l6 36 M12 -158 l-4 34 M52 -150 l-6 44 M86 -136 l-8 52" stroke="#e9ede6" stroke-width="5" stroke-linecap="round" opacity=".55"/>';
    s += '</g>';
    /* 窑前白粉堆（热点 powder 22,72 → 352,720） */
    s += '<g transform="translate(352 720)">';
    s += '<path d="M-130 20 C-90 -48 -20 -58 30 -20 C70 6 100 14 126 24 C60 52 -70 54 -130 20Z" fill="#dfe4dc" opacity=".9"/>';
    s += '<path d="M-104 22 C-60 -10 20 -14 84 16 C40 40 -56 46 -104 22Z" fill="#eef1ea" opacity=".7"/>';
    s += '<path d="M-70 6 q30 -22 60 -4 M-20 18 q24 -14 52 0" fill="none" stroke="#9aa59d" stroke-width="2.4" opacity=".6"/>';
    s += '</g>';
    /* 窑棚（右，热点 qin 81,46 → 1296,460；plate 89,31 → 1424,310） */
    s += '<g transform="translate(1320 520)">';
    s += '<ellipse cx="0" cy="118" rx="240" ry="34" fill="#000" opacity=".45"/>';
    /* 顶棚 */
    s += '<path d="M-230 -118 L250 -146 L268 -104 L-214 -76Z" fill="#1a2222" stroke="#33413f" stroke-width="5"/>';
    s += '<path d="M-214 -76 L268 -104 L268 -92 L-212 -64Z" fill="#101818"/>';
    for (let i = 0; i < 9; i++) s += '<path d="M' + (-214 + i * 54) + ' -78 l-4 14" stroke="#3c4a48" stroke-width="3.4" opacity=".7"/>';
    /* 立柱 */
    s += '<rect x="-198" y="-76" width="18" height="184" fill="#1d1510" stroke="#3a2c1f" stroke-width="2"/><rect x="232" y="-100" width="18" height="208" fill="#1d1510" stroke="#3a2c1f" stroke-width="2"/><rect x="20" y="-86" width="14" height="194" fill="#18120d"/>';
    /* 横梁 */
    s += '<rect x="-204" y="-84" width="448" height="16" fill="#231912" stroke="#3c2c1e" stroke-width="2"/>';
    /* 梁下铜牌（热点 plate → 相对 1320,520: (104,-210) ） */
    s += '<g transform="translate(104 -216)"><path d="M0 0 v14" stroke="#5c462c" stroke-width="4"/><rect x="-26" y="12" width="52" height="66" rx="4" fill="#2e5a52" stroke="#9db5a2" stroke-width="3"/><rect x="-19" y="20" width="38" height="50" rx="2" fill="#3d6b62" opacity=".8"/><text x="0" y="44" text-anchor="middle" font-size="20" font-family="KaiTi,STKaiti,serif" fill="#dcc995">秦</text><text x="0" y="64" text-anchor="middle" font-size="14" font-family="KaiTi,STKaiti,serif" fill="#dcc995">三更</text></g>';
    /* 老秦（热点 qin → 相对 1320,520: (-24,-60) ） */
    s += '<g transform="translate(-30 10)">';
    s += '<ellipse cx="0" cy="92" rx="66" ry="14" fill="#000" opacity=".5"/>';
    /* 板凳 */
    s += '<rect x="-44" y="58" width="88" height="12" rx="3" fill="#2a1e14" stroke="#463322" stroke-width="2"/><path d="M-34 70 L-40 96 M34 70 L40 96" stroke="#1c140e" stroke-width="9"/>';
    /* 身体：弓背抱膝 */
    s += '<path d="M-42 62 C-56 10 -44 -44 -8 -58 C26 -70 54 -42 50 4 C48 34 40 52 36 62Z" fill="#2a3230" stroke="#4a5552" stroke-width="3"/>';
    s += '<path d="M-30 20 C-10 34 20 34 40 16 C30 44 -16 46 -30 20Z" fill="#1c2222" opacity=".7"/>';
    /* 膝 */
    s += '<path d="M-12 62 C-20 36 2 26 22 34 C40 42 44 56 30 64Z" fill="#232a29" stroke="#454f4d" stroke-width="2.4"/>';
    /* 沾满白灰的头 */
    s += '<circle cx="8" cy="-72" r="27" fill="#c9cec6" stroke="#8f978f" stroke-width="3"/>';
    s += '<path d="M-14 -84 C-4 -98 20 -100 32 -86 C20 -92 2 -90 -10 -78Z" fill="#e4e8e1"/>';
    s += '<circle cx="-2" cy="-72" r="3.4" fill="#1a1f1f"/><circle cx="17" cy="-72" r="3.4" fill="#1a1f1f"/><path d="M2 -58 q8 4 16 0" stroke="#5c625c" stroke-width="2.4" fill="none"/>';
    s += '<path d="M-20 -64 q-8 12 -2 22 M30 -64 q8 12 4 22" stroke="#dfe4dc" stroke-width="4" opacity=".7" fill="none"/>';
    s += '</g>';
    /* 棚下堆的白粉袋 */
    s += '<path d="M-180 98 C-180 58 -140 50 -110 62 C-86 50 -50 60 -48 98Z" fill="#cdd4cc" stroke="#9aa49c" stroke-width="2.4"/><path d="M-160 74 q14 -14 30 -2 M-110 78 q12 -12 28 0" stroke="#8e9890" stroke-width="2.4" fill="none"/>';
    s += '</g>';
    /* 井台（热点 well 71,70 → 1136,700） */
    s += '<g transform="translate(1136 704)">';
    s += '<ellipse cx="0" cy="34" rx="112" ry="30" fill="#000" opacity=".5"/>';
    s += '<path d="M-86 6 L-86 -44 Q0 -72 86 -44 L86 6 Q0 34 -86 6Z" fill="#3a4442" stroke="#202a29" stroke-width="4"/>';
    /* 白垢圈 */
    s += '<path d="M-88 -42 Q0 -72 88 -42 Q88 -28 84 -24 Q0 -52 -84 -24 Q-88 -30 -88 -42Z" fill="#eef1ea"/>';
    s += '<ellipse cx="0" cy="-44" rx="76" ry="22" fill="#0b1516" stroke="#cfd6cf" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="-42" rx="62" ry="16" fill="#20383a"/>';
    s += '<ellipse cx="-12" cy="-44" rx="30" ry="7" fill="#dfe8e0" opacity=".4"/>';
    s += '<path d="M-84 4 q22 10 44 0 M20 12 q24 8 46 -2" fill="none" stroke="#dfe4dc" stroke-width="4" opacity=".7"/>';
    /* 井绳木架 */
    s += '<path d="M-96 -40 L-96 -150 L96 -150 L96 -40" fill="none" stroke="#2c2118" stroke-width="12" stroke-linejoin="round"/><path d="M-84 -144 H84" stroke="#3c2c1e" stroke-width="8"/>';
    s += '<path d="M0 -144 V-84" stroke="#8a7550" stroke-width="4"/><path d="M-16 -84 h32 l-6 30 h-20Z" fill="#3a2a1c" stroke="#5c432c" stroke-width="2.4"/>';
    s += '</g>';
    /* 苍白脚印（热点 print 52,83 → 832,830）：从窑口到井台，单程 */
    (function () {
      for (let i = 0; i < 9; i++) {
        const k = i / 8;
        const x = 660 + k * 380, y = 792 + k * 84 + Math.sin(k * 3.14) * 10;
        const sc = 1 - k * 0.22;
        s += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + sc.toFixed(2) + ') rotate(' + (-8 + k * 10).toFixed(1) + ')" opacity="' + (0.42 + k * 0.32).toFixed(2) + '">';
        s += '<path d="M-12 4 q-2 -14 12 -16 q14 2 12 16 q-2 10 -12 10 q-10 0 -12 -10Z" fill="#dfe6de" opacity=".8"/>';
        for (let t = 0; t < 5; t++) s += '<circle cx="' + (-10 + t * 5) + '" cy="-20" r="' + (3.4 - Math.abs(t - 2) * 0.5) + '" fill="#dfe6de" opacity=".8"/>';
        s += '</g>';
      }
    })();
    /* 前景白雾带 */
    s += mistCloud(p, 300, 860, 420, 90, 0.26);
    s += mistCloud(p, 1250, 900, 420, 80, 0.22);
    s += mistCloud(p, 820, 960, 700, 90, 0.3);
    s += rain(8302, 120, 0, 1600, 0, 1000, mode === 'explore' ? 0.1 : 0.14);
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return s;
  }
  function villageDefs(p) {
    return defs(p) +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05090b"/><stop offset=".5" stop-color="#121c1f"/><stop offset=".82" stop-color="#1c2829"/><stop offset="1" stop-color="#0a1011"/></linearGradient>' +
      '<linearGradient id="' + p + 'ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3231"/><stop offset=".45" stop-color="#1b2323"/><stop offset="1" stop-color="#070b0c"/></linearGradient>' +
      '<linearGradient id="' + p + 'kiln" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c4643"/><stop offset=".45" stop-color="#2a3230"/><stop offset="1" stop-color="#121818"/></linearGradient>' +
      '<radialGradient id="' + p + 'ember" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#d9813f" stop-opacity=".55"/><stop offset=".55" stop-color="#7c4520" stop-opacity=".25"/><stop offset="1" stop-color="#7c4520" stop-opacity="0"/></radialGradient>';
  }
  A.c2Village = function () {
    const p = P();
    return wrap('<defs>' + villageDefs(p) + '</defs>' + villageCore(p, 'explore'), '0 0 1600 1000', '白垩村哑窑：白雾从窑口贴地涌出，窑棚下坐着守窑人');
  };
  A.c2Card = function () {
    const p = P();
    let s = '<defs>' + villageDefs(p) +
      '<linearGradient id="' + p + 'shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#030607" stop-opacity=".94"/><stop offset=".55" stop-color="#030607" stop-opacity=".66"/><stop offset="1" stop-color="#030607" stop-opacity=".18"/></linearGradient></defs>';
    s += villageCore(p, 'card');
    /* 画面中心压暗一点，给章节标题让位 */
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'shade)"/>';
    return wrap(s, '0 0 1600 1000', '第二章章节卡：白雾里的哑窑');
  };

  /* ══════════════ 2. 细看图（800×520） ══════════════ */
  A.c2Detail = function (kind) {
    const p = P();
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="72%"><stop offset="0" stop-color="#1a2424"/><stop offset="1" stop-color="#050909"/></radialGradient>' +
      '<radialGradient id="' + p + 'em" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e0914a" stop-opacity=".6"/><stop offset="1" stop-color="#e0914a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'white" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f4ee"/><stop offset=".6" stop-color="#d2d8cf"/><stop offset="1" stop-color="#9da69d"/></linearGradient>' +
      '</defs><rect width="800" height="520" fill="url(#' + p + 'bg)"/>';
    if (kind === 'kiln') {
      s += mistCloud(p, 400, 280, 230, 150, 0.3);
      s += '<path d="M140 520 C132 300 220 130 400 96 C580 130 668 300 660 520Z" fill="#2c3533" stroke="#4c5a57" stroke-width="6"/>';
      s += '<path d="M250 190 C300 130 360 108 400 104 C440 108 500 130 550 190 C480 160 320 160 250 190Z" fill="#e6eae2" opacity=".6"/>';
      s += '<path d="M240 520 C232 360 300 250 400 246 C500 250 568 360 560 520Z" fill="#040808" stroke="#e8ece4" stroke-width="12"/>';
      s += '<ellipse cx="400" cy="400" rx="120" ry="130" fill="url(#' + p + 'em)"/>';
      s += mistCloud(p, 400, 430, 170, 90, 0.5);
      s += mistCloud(p, 320, 470, 150, 50, 0.4);
      s += '<path d="M300 300 C260 350 250 400 280 450 C320 420 340 360 330 300Z" fill="#eef2eb" opacity=".34" filter="url(#' + p + 'b10)"/>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">窑口像一张合不拢的嘴，吐出的白气贴着地皮走</text>';
    } else if (kind === 'powder') {
      s += '<ellipse cx="400" cy="430" rx="330" ry="52" fill="#000" opacity=".45"/>';
      s += '<path d="M70 420 C150 330 260 330 330 420 C250 462 120 462 70 420Z" fill="url(#' + p + 'white)" stroke="#a9b2a8" stroke-width="3"/>';
      s += '<path d="M150 392 q60 -42 130 -10 M170 414 q60 -24 120 -4" fill="none" stroke="#96a096" stroke-width="3" opacity=".6"/>';
      /* 硬壳块 */
      s += '<g transform="translate(540 380)"><path d="M-110 40 L-90 -34 L-6 -56 L74 -26 L96 36 L14 62Z" fill="#cfd6cc" stroke="#7d8880" stroke-width="4"/><path d="M-60 8 L-10 -18 L44 4 L20 40 L-40 38Z" fill="#e8ece5" stroke="#98a299" stroke-width="3"/><path d="M-72 20 l24 10 M22 30 l30 -12 M-8 -30 l8 18" stroke="#7d8880" stroke-width="3.4" opacity=".7"/></g>';
      s += '<path d="M120 470 q30 -22 66 -2 M420 476 q34 -18 70 2" fill="none" stroke="#e6eae2" stroke-width="4" opacity=".4"/>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">有的白粉还松，有的已经结成“笃笃”响的硬壳</text>';
    } else if (kind === 'well') {
      s += '<ellipse cx="400" cy="470" rx="330" ry="40" fill="#000" opacity=".45"/>';
      s += '<path d="M110 420 L110 250 Q400 190 690 250 L690 420 Q400 490 110 420Z" fill="#39423f" stroke="#222b29" stroke-width="5"/>';
      for (let i = 0; i < 5; i++) s += '<path d="M' + (150 + i * 110) + ' 300 v110" stroke="#28322f" stroke-width="4" opacity=".7"/>';
      /* 白垢 */
      s += '<path d="M104 252 Q400 182 696 252 Q696 274 686 282 Q400 220 114 282 Q104 272 104 252Z" fill="#f0f2ec"/>';
      s += '<path d="M120 262 q30 14 60 0 q30 14 60 0 q30 14 60 0 q30 14 60 0 q30 14 60 0 q30 14 60 0 q30 14 60 0 q30 14 60 0" fill="none" stroke="#c2cbc2" stroke-width="4" opacity=".8"/>';
      s += '<ellipse cx="400" cy="250" rx="270" ry="66" fill="#0c1a1b" stroke="#d7ddd5" stroke-width="8"/>';
      s += '<ellipse cx="400" cy="256" rx="236" ry="52" fill="#22403f"/>';
      s += '<ellipse cx="360" cy="250" rx="120" ry="22" fill="#e2ece5" opacity=".35"/><ellipse cx="470" cy="266" rx="60" ry="10" fill="#e2ece5" opacity=".25"/>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">井沿一圈白垢，水面浮着一层细白的膜</text>';
    } else if (kind === 'qin') {
      s += '<rect x="80" y="60" width="640" height="30" fill="#221912"/><rect x="120" y="90" width="18" height="380" fill="#1d1510"/>';
      s += '<ellipse cx="400" cy="470" rx="260" ry="34" fill="#000" opacity=".45"/>';
      /* 老秦坐像 */
      s += '<g transform="translate(400 250) scale(1.5)">';
      s += '<rect x="-50" y="96" width="100" height="14" rx="3" fill="#2a1e14"/><path d="M-38 110 L-44 138 M38 110 L44 138" stroke="#1c140e" stroke-width="10"/>';
      s += '<path d="M-52 98 C-70 34 -54 -44 -10 -66 C34 -86 72 -50 66 8 C64 46 52 76 46 98Z" fill="#2b3432" stroke="#4d5955" stroke-width="3"/>';
      s += '<path d="M-14 98 C-26 58 2 42 30 54 C52 64 56 86 40 100Z" fill="#222b29" stroke="#46514e" stroke-width="2.4"/>';
      s += '<circle cx="8" cy="-88" r="34" fill="#cdd3ca" stroke="#8f978f" stroke-width="3"/>';
      s += '<path d="M-24 -102 C-12 -122 24 -124 40 -104 C24 -112 0 -110 -16 -94Z" fill="#edf0ea"/>';
      s += '<circle cx="-4" cy="-90" r="4.4" fill="#141919"/><circle cx="20" cy="-90" r="4.4" fill="#141919"/>';
      s += '<path d="M2 -72 q10 5 20 0" stroke="#5c625c" stroke-width="2.6" fill="none"/>';
      s += '<path d="M-24 -82 q-12 16 -2 30 M38 -82 q10 14 6 28" stroke="#eef1eb" stroke-width="4.4" opacity=".8" fill="none"/>';
      s += '<path d="M-40 -30 q40 20 84 4 M-40 20 q44 18 88 2" stroke="#c9d0c8" stroke-width="4" opacity=".4" fill="none"/>';
      s += '</g>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">“不能凉……凉了，它就要出来了。”</text>';
    } else if (kind === 'print') {
      s += '<rect x="60" y="60" width="680" height="400" rx="12" fill="#232c2b" stroke="#3a4644" stroke-width="4"/>';
      /* 单程脚印：斜着从左上到右下，中途被井“接”断 */
      for (let i = 0; i < 7; i++) {
        const k = i / 6, x = 160 + k * 460, y = 130 + k * 240;
        s += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + (-24 + k * 50).toFixed(1) + ') scale(' + (1.5 - k * 0.5).toFixed(2) + ')" opacity="' + (0.5 + k * 0.4).toFixed(2) + '">';
        s += '<path d="M-15 4 q-3 -17 15 -20 q18 3 15 20 q-3 13 -15 13 q-12 0 -15 -13Z" fill="#eef1ea" opacity=".9"/>';
        for (let t = 0; t < 5; t++) s += '<circle cx="' + (-12 + t * 6) + '" cy="-25" r="' + (4.2 - Math.abs(t - 2) * 0.6) + '" fill="#eef1ea" opacity=".9"/>';
        s += '</g>';
      }
      s += '<path d="M0 0" /><ellipse cx="690" cy="420" rx="120" ry="70" fill="#0d1b1c" opacity=".9" stroke="#cfd6cf" stroke-width="5"/>';
      s += '<path d="M640 420 q40 22 100 0" stroke="#e8ece4" stroke-width="6" fill="none" opacity=".6"/>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">只有去井台的脚印，没有回来的</text>';
    } else {
      /* plate */
      s += '<rect x="0" y="40" width="800" height="54" fill="#221912" stroke="#3c2c1e" stroke-width="4"/>';
      s += '<path d="M388 94 v42" stroke="#5c462c" stroke-width="6"/>';
      s += '<g transform="translate(400 200)"><rect x="-130" y="0" width="260" height="230" rx="12" fill="#2e5a52" stroke="#c2a86e" stroke-width="8"/><rect x="-110" y="20" width="220" height="190" rx="8" fill="#3f6e64" opacity=".7"/>';
      s += '<path d="M-110 60 C-60 30 -10 70 40 40 C80 20 100 40 110 50 L110 0 L-110 0Z" fill="#7fb0a0" opacity=".35"/>';
      s += '<path d="M60 220 C30 170 90 130 110 150 L110 210Z" fill="#24524a" opacity=".7"/>';
      s += '<text x="0" y="118" text-anchor="middle" font-size="86" font-family="KaiTi,STKaiti,serif" fill="#e2cf9c" style="letter-spacing:10px">秦</text>';
      s += '<text x="0" y="180" text-anchor="middle" font-size="38" font-family="KaiTi,STKaiti,serif" fill="#e2cf9c" style="letter-spacing:16px">三更</text>';
      s += '<circle cx="-110" cy="20" r="8" fill="#1f3a35"/><circle cx="110" cy="20" r="8" fill="#1f3a35"/><circle cx="-110" cy="210" r="8" fill="#1f3a35"/><circle cx="110" cy="210" r="8" fill="#1f3a35"/></g>';
      s += '<text x="400" y="498" text-anchor="middle" font-size="23" font-family="KaiTi,STKaiti,serif" fill="#c9d2c8">第二块“三更”铜牌，刀法与熄炉巷那把铜锁同出一手</text>';
    }
    return wrap(s, '0 0 800 520', '细看：' + kind);
  };

  /* ══════════════ 3. 实验台通用底（1600×1000，中心 560–1040 为有效区） ══════════════ */
  function labBase(p, opts) {
    opts = opts || {};
    let s = '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    for (let i = 0; i < 6; i++) s += '<path d="M0 ' + (110 + i * 80) + ' H1600" stroke="#131b1b" stroke-width="3" opacity=".8"/>';
    /* 窑棚后景：立柱与窑火余光 */
    s += '<rect x="150" y="0" width="46" height="760" fill="#1a130d" opacity=".8"/><rect x="1420" y="0" width="46" height="760" fill="#1a120c" opacity=".8"/>';
    s += '<ellipse cx="' + (opts.emberX || 1180) + '" cy="' + (opts.emberY || 560) + '" rx="330" ry="260" fill="url(#' + p + 'ember)" opacity="' + (opts.emberOp || '.55') + '"/>';
    /* 长凳台面 */
    s += '<path d="M0 700 L1600 700 L1600 1000 L0 1000Z" fill="url(#' + p + 'bench)"/>';
    s += '<path d="M0 700 H1600" stroke="#6a563e" stroke-width="6" opacity=".65"/>';
    s += '<ellipse cx="800" cy="736" rx="330" ry="30" fill="#000" opacity=".5"/>';
    if (opts.notes) s += '<path d="M60 760 h180 M60 786 h120" stroke="#e4dcc6" stroke-width="6" opacity=".18"/>';
    return s;
  }
  function labDefs(p) {
    return defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="44%" r="75%"><stop offset="0" stop-color="#131d1e"/><stop offset=".62" stop-color="#080d0e"/><stop offset="1" stop-color="#020405"/></radialGradient>' +
      '<radialGradient id="' + p + 'ember" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d98643" stop-opacity=".55"/><stop offset=".5" stop-color="#8a4d22" stop-opacity=".2"/><stop offset="1" stop-color="#8a4d22" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f251b"/><stop offset="1" stop-color="#110c08"/></linearGradient>' +
      '<linearGradient id="' + p + 'glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(222,244,242,.26)"/><stop offset=".45" stop-color="rgba(176,220,224,.09)"/><stop offset="1" stop-color="rgba(120,168,176,.22)"/></linearGradient>' +
      '<linearGradient id="' + p + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8c4bd" stop-opacity=".62"/><stop offset="1" stop-color="#587a78" stop-opacity=".8"/></linearGradient>' +
      '<linearGradient id="' + p + 'white" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5ef"/><stop offset=".6" stop-color="#d4d9d0"/><stop offset="1" stop-color="#9aa39b"/></linearGradient>' +
      '<linearGradient id="' + p + 'brick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#39423f"/><stop offset="1" stop-color="#111818"/></linearGradient>';
  }
  function beaker(p, cx, baseY, w, h, fillRatio, liqId, opts) {
    opts = opts || {};
    let s = '';
    const half = w / 2, top = baseY - h;
    if (fillRatio > 0) {
      const ly = baseY - h * fillRatio;
      s += '<path d="M' + (cx - half + 8) + ' ' + ly.toFixed(0) + ' Q' + cx + ' ' + (ly - 9).toFixed(0) + ' ' + (cx + half - 8) + ' ' + ly.toFixed(0) + ' L' + (cx + half - 8) + ' ' + (baseY - 22) + ' Q' + (cx + half - 8) + ' ' + (baseY - 6) + ' ' + (cx + half - 30) + ' ' + (baseY - 6) + ' L' + (cx - half + 30) + ' ' + (baseY - 6) + ' Q' + (cx - half + 8) + ' ' + (baseY - 6) + ' ' + (cx - half + 8) + ' ' + (baseY - 22) + 'Z" fill="url(#' + p + liqId + ')"/>';
      s += '<ellipse cx="' + cx + '" cy="' + ly.toFixed(0) + '" rx="' + (half - 12) + '" ry="9" fill="#d8ece8" opacity=".38"/>';
    }
    s += '<path d="M' + (cx - half) + ' ' + top + ' L' + (cx - half) + ' ' + (baseY - 26) + ' Q' + (cx - half) + ' ' + baseY + ' ' + (cx - half + 26) + ' ' + baseY + ' L' + (cx + half - 26) + ' ' + baseY + ' Q' + (cx + half) + ' ' + baseY + ' ' + (cx + half) + ' ' + (baseY - 26) + ' L' + (cx + half) + ' ' + top + '" fill="url(#' + p + 'glass)" stroke="rgba(212,240,238,.7)" stroke-width="5"/>';
    s += '<path d="M' + (cx - half) + ' ' + (top + 18) + ' h-20 M' + (cx + half) + ' ' + (top + 18) + ' h20" stroke="rgba(212,240,238,.55)" stroke-width="5"/>';
    for (let i = 0; i < 4; i++) s += '<path d="M' + (cx + half - 34) + ' ' + (top + 60 + i * 44) + ' h24" stroke="rgba(230,246,246,.4)" stroke-width="3.4"/>';
    return s;
  }
  function bubbles(cx, top, bottom, half, seed, n, col) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < (n || 18); i++) {
      const x = cx - half + 10 + r() * (half * 2 - 20), y = top + r() * (bottom - top), rr = 2 + r() * 5;
      s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rr.toFixed(1) + '" fill="' + (col || 'rgba(232,246,242,.25)') + '" stroke="rgba(228,248,244,.8)" stroke-width="1.8" opacity="' + (0.5 + r() * 0.4).toFixed(2) + '"/>';
    }
    return s;
  }

  /* ── 实验一：井水 ── */
  A.c2Well = function (st) {
    st = st || {}; const stage = st.stage || 0, bad = !!st.bad;
    const p = P();
    let s = '<defs>' + labDefs(p) + '</defs>' + labBase(p, { emberOp: '.32', emberX: 1240, emberY: 480 });
    /* 左：木桶井水 */
    s += '<g transform="translate(330 560)"><path d="M-70 0 L-58 104 Q0 122 58 104 L70 0Z" fill="#2a1d12" stroke="#5c432c" stroke-width="4"/><ellipse cx="0" cy="0" rx="70" ry="18" fill="#132526" stroke="#5c432c" stroke-width="5"/><ellipse cx="0" cy="2" rx="58" ry="12" fill="#6f8a84"/><path d="M-44 2 q22 -8 44 0 q22 8 42 0" fill="none" stroke="#d9e4dc" stroke-width="3" opacity=".5"/><path d="M-56 40 Q0 58 56 40 M-52 72 Q0 88 52 72" fill="none" stroke="#4a3423" stroke-width="5"/></g>';
    /* 主烧杯（井水样） */
    s += beaker(p, 700, 730, 210, 260, 0.62, 'water');
    if (stage >= 1 && stage < 3) {
      /* 肥皂水：泡沫少、浮渣多 */
      s += '<ellipse cx="700" cy="572" rx="96" ry="16" fill="#eef1e8" opacity=".55"/>';
      for (let i = 0; i < 5; i++) s += '<ellipse cx="' + (640 + i * 28) + '" cy="' + (560 + (i % 2) * 8) + '" rx="20" ry="9" fill="#f4f5ec" opacity=".62"/>';
      s += '<path d="M612 690 q30 10 62 4 M694 704 q34 8 64 -2 M620 660 q26 8 50 2" fill="none" stroke="#f0f1e6" stroke-width="6" opacity=".55" stroke-linecap="round"/>';
    }
    if (stage >= 2) {
      /* 加热后析出水垢：杯底白垢 + 清液 */
      s += '<path d="M640 722 Q700 690 762 722 Q700 740 640 722Z" fill="#f2f3ec" opacity=".9"/>';
      s += '<ellipse cx="700" cy="566" rx="94" ry="14" fill="#cfe2dd" opacity=".45"/>';
      for (let i = 0; i < 6; i++) s += '<ellipse cx="' + (636 + i * 26) + '" cy="' + (556 - (i % 2) * 6) + '" rx="19" ry="9" fill="#fbfcf6" opacity=".85"/>';
    }
    if (stage >= 3) {
      /* 第三组：试管架在右侧 900–1040 区，水垢 + 盐酸气泡 + 石灰水变浑 */
      s += '<g transform="translate(930 720)">';
      s += '<rect x="-10" y="-24" width="170" height="16" rx="4" fill="#2c2017"/><rect x="-10" y="-24" width="12" height="42" fill="#221810"/><rect x="132" y="-24" width="12" height="42" fill="#221810"/>';
      /* 试管1：水垢 + 盐酸，起泡 */
      s += '<g transform="translate(28 -60)"><path d="M-20 -150 L-20 0 Q-20 24 0 24 Q20 24 20 0 L20 -150" fill="url(#' + p + 'glass)" stroke="rgba(212,240,238,.7)" stroke-width="4"/><path d="M-16 -44 L-16 0 Q-16 20 0 20 Q16 20 16 0 L16 -44Z" fill="#b9cbc6" opacity=".55"/><path d="M-14 14 Q0 4 14 14 Q0 22 -14 14Z" fill="#eef1ea"/>' + bubbles(0, -40, 14, 14, 9101, 12) + '</g>';
      /* 试管2：澄清石灰水变浑浊 */
      s += '<g transform="translate(106 -60)"><path d="M-20 -150 L-20 0 Q-20 24 0 24 Q20 24 20 0 L20 -150" fill="url(#' + p + 'glass)" stroke="rgba(212,240,238,.7)" stroke-width="4"/><path d="M-16 -86 L-16 0 Q-16 20 0 20 Q16 20 16 0 L16 -86Z" fill="#e9ede6" opacity=".92"/><path d="M-12 -70 q12 6 24 0 M-12 -40 q12 6 24 0" fill="none" stroke="#c3ccc4" stroke-width="3" opacity=".8"/></g>';
      /* 导管 */
      s += '<path d="M28 -170 q0 -34 46 -34 q34 0 34 34 l0 28" fill="none" stroke="rgba(214,238,236,.75)" stroke-width="6" stroke-linecap="round"/>';
      s += '</g>';
    }
    if (bad) s += '<ellipse cx="700" cy="700" rx="150" ry="50" fill="#7a2a1c" opacity=".3" filter="url(#' + p + 'b10)"/>';
    /* 试剂瓶三只（台面前沿） */
    s += '<g transform="translate(250 860)">';
    const bl = [['#e9ebe2', '肥皂'], ['#bfe3dc', '酚酞'], ['#d9d2b8', '盐酸']];
    bl.forEach(function (b, i) {
      const x = i * 64;
      s += '<g transform="translate(' + x + ' 0)"><rect x="-14" y="0" width="30" height="62" rx="7" fill="rgba(150,200,205,.2)" stroke="rgba(212,240,238,.55)" stroke-width="3"/><rect x="-9" y="-13" width="20" height="15" rx="3" fill="#8a6c46"/><rect x="-10" y="24" width="22" height="20" fill="' + b[0] + '" opacity=".8"/><text x="1" y="40" text-anchor="middle" font-size="11" font-family="KaiTi,STKaiti,serif" fill="#2c2620">' + b[1] + '</text></g>';
    });
    s += '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '实验一：井水、肥皂水、煮沸与水垢检验');
  };

  /* ── 实验二：三罐白粉 ── */
  A.c2Powder = function (st) {
    st = st || {}; const stage = st.stage || 0, bad = !!st.bad;
    const p = P();
    let s = '<defs>' + labDefs(p) + '</defs>' + labBase(p, { emberOp: '.3', emberX: 1200, emberY: 470 });
    /* 三只敞口陶罐 甲/乙/丙，x = 610 / 790 / 970 */
    const jars = [{ x: 610, lab: '甲' }, { x: 790, lab: '乙' }, { x: 970, lab: '丙' }];
    jars.forEach(function (j, i) {
      const x = j.x;
      s += '<g transform="translate(' + x + ' 660)">';
      s += '<ellipse cx="0" cy="96" rx="72" ry="16" fill="#000" opacity=".5"/>';
      s += '<path d="M-70 -30 L-56 78 Q0 98 56 78 L70 -30Z" fill="#3a3f3a" stroke="#6b7168" stroke-width="4"/>';
      s += '<ellipse cx="0" cy="-30" rx="70" ry="18" fill="#202623" stroke="#6b7168" stroke-width="4"/>';
      s += '<ellipse cx="0" cy="-30" rx="58" ry="13" fill="url(#' + p + 'white)"/>';
      if (i === 1) s += '<path d="M-50 -28 q22 -14 44 -4 q24 -12 50 2 L48 58 Q0 76 -48 58Z" fill="url(#' + p + 'white)"/><path d="M-36 -10 l18 22 l-14 20 M22 0 l20 -18 M-6 22 l10 22" stroke="#9aa39b" stroke-width="3" fill="none" opacity=".7"/>';
      if (i === 2) { s += '<path d="M-44 -24 q22 -12 44 0 q22 12 40 0 L40 30 Q0 46 -40 30Z" fill="#f3f4ee"/>'; }
      /* 陶罐写“甲乙丙” */
      s += '<rect x="-20" y="14" width="40" height="40" rx="4" fill="#e4dcc6" opacity=".9"/><text x="0" y="44" text-anchor="middle" font-size="26" font-family="KaiTi,STKaiti,serif" fill="#3a3025">' + j.lab + '</text>';
      s += '</g>';
    });
    if (stage >= 1) {
      /* 乙罐：冒白汽、发热光 */
      s += '<ellipse cx="790" cy="600" rx="120" ry="120" fill="url(#' + p + 'ember)" opacity=".9"/>';
      s += mistCloud(p, 790, 570, 80, 56, 0.55);
      s += '<path d="M756 520 q-14 -44 8 -76 M790 512 q-12 -56 12 -96 M826 520 q-10 -44 8 -72" fill="none" stroke="#f1f4ee" stroke-width="7" stroke-linecap="round" opacity=".6" filter="url(#' + p + 'b4)"/>';
      s += '<path d="M734 470 q-14 16 0 30 M846 470 q14 16 0 30" fill="none" stroke="#e8a25c" stroke-width="5" opacity=".7"/>';
    }
    if (stage >= 2) {
      /* 丙罐旁边的小烧杯：酚酞变玫红 */
      s += beaker(p, 1050, 730, 104, 150, 0.5, 'water');
      s += '<path d="M1006 668 Q1050 656 1094 668 L1094 700 Q1050 716 1006 700Z" fill="#d0447a" opacity=".82"/>';
      s += '<ellipse cx="1050" cy="667" rx="42" ry="7" fill="#f08cb2" opacity=".85"/>';
    }
    if (stage >= 3) {
      /* 甲罐滴酸：气泡 + 石灰水变浑 */
      s += bubbles(610, 590, 650, 46, 9202, 14);
      s += '<g transform="translate(410 700)"><path d="M-18 -120 L-18 0 Q-18 20 0 20 Q18 20 18 0 L18 -120" fill="url(#' + p + 'glass)" stroke="rgba(212,240,238,.7)" stroke-width="4"/><path d="M-14 -66 L-14 0 Q-14 16 0 16 Q14 16 14 0 L14 -66Z" fill="#ecefe8" opacity=".92"/></g>';
      s += '<path d="M610 600 q-60 -70 -170 -50" fill="none" stroke="rgba(214,238,236,.65)" stroke-width="6" stroke-linecap="round"/>';
      s += '<path d="M600 250 q20 -40 60 -56 M520 300 q-30 -36 -20 -80" fill="none" stroke="#ecefe8" stroke-width="5" opacity=".3" filter="url(#' + p + 'b4)"/>';
    }
    if (bad) s += '<ellipse cx="800" cy="650" rx="240" ry="90" fill="#7a2a1c" opacity=".24" filter="url(#' + p + 'b10)"/>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '实验二：甲、乙、丙三罐白粉与加水、酚酞、滴酸检验');
  };

  /* ── 实验三：窑道堵塞剖面 ── */
  A.c2Clog = function (st) {
    st = st || {}; const stage = st.stage || 0, bad = !!st.bad;
    const p = P();
    let s = '<defs>' + labDefs(p) + '</defs><rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 窑体剖面：拱形窑道 */
    s += '<path d="M120 860 L120 320 Q120 110 800 90 Q1480 110 1480 320 L1480 860Z" fill="url(#' + p + 'brick)" stroke="#4b5855" stroke-width="8"/>';
    for (let i = 0; i < 5; i++) s += '<path d="M' + (150 + i * 12) + ' ' + (330 + i * 100) + ' Q800 ' + (250 + i * 100) + ' ' + (1450 - i * 12) + ' ' + (330 + i * 100) + '" fill="none" stroke="#1a2322" stroke-width="4" opacity=".7"/>';
    /* 窑道（内部通道） */
    s += '<path d="M520 860 L520 500 Q520 380 800 372 Q1080 380 1080 500 L1080 860Z" fill="#050909" stroke="#5c6a66" stroke-width="8"/>';
    /* 窑道深处的余火 */
    s += '<ellipse cx="800" cy="560" rx="170" ry="200" fill="url(#' + p + 'ember)" opacity="' + (stage >= 2 ? '.9' : '.35') + '"/>';
    if (stage === 0) {
      /* 堵死的硬壳：整块白色硬壳封住窑道 */
      s += '<path d="M536 860 L536 520 Q600 440 800 430 Q1000 440 1064 520 L1064 860Z" fill="url(#' + p + 'white)" stroke="#8e9890" stroke-width="6"/>';
      s += '<path d="M600 520 l70 40 l-40 60 l80 30 l-30 70 l70 40 M780 450 l30 70 l70 -20 l20 80 l80 30 M660 640 l60 50 l-20 70 M900 640 l50 60 l-30 60" fill="none" stroke="#8a948c" stroke-width="4" opacity=".75"/>';
      s += '<path d="M620 560 q60 -24 120 -6 M840 560 q60 -16 110 6" fill="none" stroke="#f6f7f1" stroke-width="5" opacity=".6"/>';
      s += mistCloud(p, 800, 440, 150, 46, 0.35);
    } else if (stage === 1) {
      /* 正在清除：上半部已通，硬壳被酸蚀出缺口、冒泡、白汽 */
      s += '<path d="M536 860 L536 660 Q600 620 660 640 Q620 720 680 760 L700 860Z" fill="url(#' + p + 'white)" stroke="#8e9890" stroke-width="5"/>';
      s += '<path d="M1064 860 L1064 680 Q1000 640 940 660 Q980 740 920 780 L900 860Z" fill="url(#' + p + 'white)" stroke="#8e9890" stroke-width="5"/>';
      s += '<path d="M690 680 q60 -40 130 -30 q70 -12 110 30 l0 40 q-60 30 -120 20 q-70 16 -120 -10Z" fill="url(#' + p + 'white)" opacity=".9"/>' + bubbles(800, 640, 720, 120, 9303, 22);
      s += mistCloud(p, 800, 560, 120, 60, 0.42);
      s += '<path d="M800 190 v150" stroke="#cfe6e2" stroke-width="6" stroke-dasharray="10 10" opacity=".55"/><path d="M880 300 l-30 40 M760 280 l20 50" stroke="#cfe6e2" stroke-width="5" opacity=".35"/>';
    } else {
      /* 通了：窑道清空，窑火亮起，铁钎斜靠在一旁 */
      s += '<ellipse cx="800" cy="560" rx="200" ry="230" fill="url(#' + p + 'ember)"/>';
      s += '<path d="M700 860 Q690 700 740 620 Q800 570 860 620 Q910 700 900 860Z" fill="#d98a45" opacity=".3" filter="url(#' + p + 'b10)"/>';
      s += '<path d="M770 860 q-16 -100 30 -160 q46 60 30 160Z" fill="#f0a85a" opacity=".55" filter="url(#' + p + 'b4)"/>';
      s += '<g transform="translate(1150 600) rotate(18)"><rect x="-9" y="-180" width="18" height="330" rx="6" fill="#4a4e4c" stroke="#7d8481" stroke-width="3"/><path d="M-24 150 h48 l-8 34 h-32Z" fill="#5e6461" stroke="#8b928e" stroke-width="3"/></g>';
      s += '<path d="M560 870 q40 -20 80 -4 M980 872 q40 -18 80 -2" fill="none" stroke="#eef1ea" stroke-width="6" opacity=".5"/>';
      s += mistCloud(p, 800, 860, 240, 44, 0.2);
    }
    if (bad) s += '<ellipse cx="800" cy="640" rx="260" ry="140" fill="#7a2a1c" opacity=".25" filter="url(#' + p + 'b10)"/>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '实验三：窑道剖面——白垩硬壳堵塞、酸蚀清通与窑火重燃');
  };

  /* ══════════════ 4. 峰值：窑口张开，白雾里站起人形 ══════════════ */
  A.c2Peak = function () {
    const p = P(), r = rng(9511);
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="72%"><stop offset="0" stop-color="#1d2a2b"/><stop offset=".55" stop-color="#0a1112"/><stop offset="1" stop-color="#010202"/></radialGradient>' +
      '<radialGradient id="' + p + 'maw" cx="50%" cy="58%" r="55%"><stop offset="0" stop-color="#0a0d0d"/><stop offset=".62" stop-color="#2f2a22"/><stop offset=".86" stop-color="#7a6a55"/><stop offset="1" stop-color="#c9d0c8" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'fire" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#f2a75c" stop-opacity=".85"/><stop offset=".5" stop-color="#b05f2a" stop-opacity=".36"/><stop offset="1" stop-color="#b05f2a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'pale" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#f4f2ea"/><stop offset=".55" stop-color="#cfd4cb"/><stop offset="1" stop-color="#7f8a84"/></radialGradient>' +
      '</defs><rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 窑口像一张巨口，占满画面中心 */
    s += '<ellipse cx="800" cy="560" rx="760" ry="470" fill="url(#' + p + 'maw)"/>';
    s += '<path d="M80 1000 C90 620 300 230 800 120 C1300 230 1510 620 1520 1000Z" fill="#101717" opacity=".72"/>';
    /* 牙齿般的白垩垂挂 */
    for (let i = 0; i < 13; i++) {
      const x = 190 + i * 102, len = 70 + r() * 130;
      s += '<path d="M' + x + ' ' + (300 + Math.abs(i - 6) * 28) + ' q16 ' + (len * .5).toFixed(0) + ' 4 ' + len.toFixed(0) + ' q-22 -' + (len * .5).toFixed(0) + ' -22 -' + len.toFixed(0) + 'Z" fill="#d8ddd4" opacity="' + (0.35 + r() * 0.3).toFixed(2) + '"/>';
    }
    /* 窑膛深处的火 */
    s += '<ellipse cx="800" cy="620" rx="330" ry="290" fill="url(#' + p + 'fire)"/>';
    /* 白雾：从口里炸出来 */
    s += mistCloud(p, 800, 620, 300, 200, 0.42);
    s += mistCloud(p, 560, 720, 300, 130, 0.4);
    s += mistCloud(p, 1060, 720, 300, 130, 0.4);
    s += mistCloud(p, 800, 900, 620, 130, 0.34);
    /* 人形：白垩窑母站起 */
    s += '<g transform="translate(800 400)">';
    s += '<ellipse cx="0" cy="180" rx="130" ry="280" fill="#000" opacity=".35" filter="url(#' + p + 'b26)"/>';
    /* 长袍 */
    s += '<path d="M-40 40 C-120 90 -160 280 -178 470 C-90 510 90 510 178 470 C160 280 120 90 40 40Z" fill="url(#' + p + 'pale)" opacity=".93"/>';
    s += '<path d="M-60 120 C-90 240 -104 360 -112 466 M60 120 C92 240 104 360 112 466 M0 96 C-6 240 -4 360 0 470" fill="none" stroke="#a7b0a8" stroke-width="5" opacity=".6"/>';
    /* 手臂抬起 */
    s += '<path d="M-86 100 C-170 130 -236 210 -250 320 C-226 342 -190 322 -176 284 C-156 226 -110 180 -66 160Z" fill="url(#' + p + 'pale)"/>';
    s += '<path d="M86 100 C170 130 236 210 250 320 C226 342 190 322 176 284 C156 226 110 180 66 160Z" fill="url(#' + p + 'pale)"/>';
    /* 手指 */
    for (let i = 0; i < 4; i++) { s += '<path d="M' + (-254 + i * 3) + ' ' + (322 + i * 2) + ' q-26 26 -12 58 q14 -22 26 -52Z" fill="#dfe3da"/>'; s += '<path d="M' + (254 - i * 3) + ' ' + (322 + i * 2) + ' q26 26 12 58 q-14 -22 -26 -52Z" fill="#dfe3da"/>'; }
    /* 脖子与头 */
    s += '<path d="M-24 20 L-30 70 L30 70 L24 20Z" fill="#b9c0b7"/>';
    s += '<path d="M0 -170 C-74 -170 -100 -96 -98 -26 C-96 40 -52 84 0 88 C52 84 96 40 98 -26 C100 -96 74 -170 0 -170Z" fill="url(#' + p + 'pale)" stroke="#8e9890" stroke-width="4"/>';
    /* 脸皮剥落裂纹 */
    s += '<path d="M-58 -120 l34 24 l-14 34 l30 20 M60 -100 l-26 30 l18 28 l-22 26 M-30 34 l24 -22 l20 26" fill="none" stroke="#77817b" stroke-width="5" opacity=".8"/>';
    s += '<path d="M-70 -60 C-50 -100 -20 -110 0 -112 C30 -108 60 -96 78 -56" fill="none" stroke="#f6f5ef" stroke-width="6" opacity=".6"/>';
    /* 眼窝里的窑火 */
    s += '<ellipse cx="-38" cy="-40" rx="24" ry="18" fill="#070a0a"/><ellipse cx="38" cy="-40" rx="24" ry="18" fill="#070a0a"/>';
    s += '<circle cx="-38" cy="-40" r="10" fill="#ffb057"/><circle cx="38" cy="-40" r="10" fill="#ffb057"/><circle cx="-38" cy="-40" r="4" fill="#fff2cf"/><circle cx="38" cy="-40" r="4" fill="#fff2cf"/><ellipse cx="-38" cy="-40" rx="34" ry="26" fill="#f09a4a" opacity=".25" filter="url(#' + p + 'b10)"/><ellipse cx="38" cy="-40" rx="34" ry="26" fill="#f09a4a" opacity=".25" filter="url(#' + p + 'b10)"/>';
    /* 嘴：竖裂的白口，白雾往外冒 */
    s += '<path d="M-14 20 Q0 6 14 20 Q10 48 0 54 Q-10 48 -14 20Z" fill="#070a0a"/>';
    s += mistCloud(p, 0, 54, 46, 36, 0.5);
    s += '</g>';
    /* 地上裂纹与白粉 */
    s += '<path d="M0 880 C260 850 480 892 800 874 C1120 856 1340 892 1600 870 L1600 1000 L0 1000Z" fill="#0a1010"/>';
    s += '<path d="M300 900 l60 30 l-40 30 M1220 890 l-70 34 l50 26 M780 902 l30 40 l-30 24" fill="none" stroke="#dfe4dc" stroke-width="5" opacity=".4"/>';
    s += speck(9512, 90, 200, 620, 1400, 980, 3.4, '#e8ece5', 0.2);
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '峰值：白雾中窑口张开，窑母自窑膛站起');
  };

  /* ══════════════ 5. 窑母 · 三相（Boss 立绘，沿用 boss-svg 容器） ══════════════ */
  function bossDefs(p) {
    return defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="44%" r="74%"><stop offset="0" stop-color="#1a2424"/><stop offset=".58" stop-color="#0a1011"/><stop offset="1" stop-color="#010303"/></radialGradient>' +
      '<radialGradient id="' + p + 'pale" cx="50%" cy="34%" r="66%"><stop offset="0" stop-color="#f7f5ee"/><stop offset=".5" stop-color="#d6dad1"/><stop offset="1" stop-color="#8b958e"/></radialGradient>' +
      '<radialGradient id="' + p + 'pale2" cx="50%" cy="36%" r="66%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#e4e2d6"/><stop offset="1" stop-color="#98a09a"/></radialGradient>' +
      '<radialGradient id="' + p + 'heat" cx="50%" cy="52%" r="52%"><stop offset="0" stop-color="#fff3d4"/><stop offset=".3" stop-color="#ffbf6a"/><stop offset=".66" stop-color="#d96a2c"/><stop offset="1" stop-color="#5a2312"/></radialGradient>' +
      '<radialGradient id="' + p + 'ember" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb45c" stop-opacity=".9"/><stop offset=".5" stop-color="#c05f28" stop-opacity=".4"/><stop offset="1" stop-color="#c05f28" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'mist" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#eef3ec" stop-opacity=".85"/><stop offset=".6" stop-color="#cfd8d0" stop-opacity=".4"/><stop offset="1" stop-color="#cfd8d0" stop-opacity="0"/></radialGradient>';
  }
  function chalkFigure(p, kind) {
    const r = rng(kind === 'thirst' ? 9702 : kind === 'mist' ? 9703 : 9701);
    let s = '';
    /* 背景窑口轮廓 */
    s += '<path d="M420 1000 L420 520 Q420 220 800 190 Q1180 220 1180 520 L1180 1000Z" fill="#0a0f10" opacity=".82"/>';
    s += '<path d="M470 1000 L470 540 Q470 280 800 250 Q1130 280 1130 540 L1130 1000Z" fill="none" stroke="#3a4644" stroke-width="8" opacity=".7"/>';
    s += '<ellipse cx="800" cy="560" rx="300" ry="280" fill="url(#' + p + 'ember)" opacity="' + (kind === 'thirst' ? '.55' : '.22') + '"/>';
    /* 地面白粉堆 */
    s += '<ellipse cx="800" cy="940" rx="430" ry="60" fill="#0b1111"/>';
    s += '<path d="M430 940 C520 900 620 918 700 930 C800 910 920 912 1010 930 C1080 918 1140 924 1180 940 C1040 980 560 984 430 940Z" fill="#dfe4dc" opacity=".5"/>';
    if (kind === 'mist') { s += mistCloud(p, 560, 900, 300, 70, 0.42) + mistCloud(p, 1060, 910, 300, 70, 0.42); }
    /* ── 身姿：高瘦长袍 ── */
    s += '<g class="c2-boss-fig">';
    if (kind === 'shell') {
      /* 长袍（白垩壳片拼接） */
      s += '<path d="M760 330 C640 380 560 620 500 930 C610 970 990 970 1100 930 C1040 620 960 380 840 330Z" fill="url(#' + p + 'pale)" stroke="#7f8a84" stroke-width="6"/>';
      /* 壳片裂纹 */
      s += '<path d="M760 380 l40 70 l-50 60 l46 80 l-30 80 l44 80 l-24 70 M860 360 l-26 86 l54 60 l-36 90 l50 80 l-30 90 M640 560 l60 30 l-20 70 l60 40 M980 540 l-56 36 l24 66 l-54 44 M700 800 l60 26 l50 -20 M620 900 l80 -26 l60 20 l80 -22 l70 20" fill="none" stroke="#7c8780" stroke-width="6" opacity=".85"/>';
      /* 剥落缺块 */
      s += '<path d="M600 640 l44 -18 l22 44 l-38 26Z M960 700 l46 12 l-10 46 l-44 -10Z M730 520 l40 8 l-8 40 l-36 -8Z" fill="#232b2a" opacity=".8"/>';
      /* 肩与臂 */
      s += '<path d="M700 340 C580 380 520 520 470 660 C498 690 548 676 570 640 C606 540 660 450 730 400Z" fill="url(#' + p + 'pale)" stroke="#7f8a84" stroke-width="5"/>';
      s += '<path d="M900 340 C1020 380 1080 520 1130 660 C1102 690 1052 676 1030 640 C994 540 940 450 870 400Z" fill="url(#' + p + 'pale)" stroke="#7f8a84" stroke-width="5"/>';
      /* 手：长指垂落 */
      s += '<g transform="translate(486 682)"><path d="M0 0 q-26 60 -36 120 q12 12 24 -4 q10 -48 34 -96Z" fill="#e3e6dd"/><path d="M-12 40 q-30 30 -46 68 M4 46 q-20 40 -30 84 M20 42 q-10 42 -12 86" fill="none" stroke="#b0b8af" stroke-width="5" stroke-linecap="round"/></g>';
      s += '<g transform="translate(1114 682)"><path d="M0 0 q26 60 36 120 q-12 12 -24 -4 q-10 -48 -34 -96Z" fill="#e3e6dd"/><path d="M12 40 q30 30 46 68 M-4 46 q20 40 30 84 M-20 42 q10 42 12 86" fill="none" stroke="#b0b8af" stroke-width="5" stroke-linecap="round"/></g>';
      /* 颈与头（脸像剥落的墙皮） */
      s += '<path d="M780 300 L772 360 L828 360 L820 300Z" fill="#aeb6ad"/>';
      s += '<path d="M800 120 C716 120 676 190 678 270 C680 338 730 378 800 382 C870 378 920 338 922 270 C924 190 884 120 800 120Z" fill="url(#' + p + 'pale)" stroke="#7f8a84" stroke-width="5"/>';
      /* 墙皮剥落块 */
      s += '<path d="M706 190 l42 -26 l30 30 l-36 30Z M846 158 l44 22 l-16 42 l-42 -22Z M700 300 l40 16 l-10 40 l-38 -16Z" fill="#2a3130" opacity=".8"/>';
      s += '<path d="M740 244 l40 -20 l-10 44 l34 22 M868 240 l-40 20 l14 30 l-26 28 M744 330 l50 -30 l20 30 l40 -26" fill="none" stroke="#6f7a74" stroke-width="6" opacity=".85"/>';
      /* 眼窝：空洞里两点窑火 */
      s += '<ellipse cx="756" cy="252" rx="30" ry="22" fill="#050808"/><ellipse cx="844" cy="252" rx="30" ry="22" fill="#050808"/>';
      s += '<circle cx="756" cy="254" r="7" fill="#e89a4c"/><circle cx="844" cy="254" r="7" fill="#e89a4c"/><circle cx="756" cy="254" r="21" fill="#e89a4c" opacity=".22" filter="url(#' + p + 'b10)"/><circle cx="844" cy="254" r="21" fill="#e89a4c" opacity=".22" filter="url(#' + p + 'b10)"/>';
      /* 嘴：裂开的白口 */
      s += '<path d="M774 314 Q800 300 826 314 Q818 342 800 346 Q782 342 774 314Z" fill="#080b0b"/><path d="M780 316 l10 8 M800 306 l0 10 M820 316 l-10 8" stroke="#dfe3da" stroke-width="4"/>';
      /* 头发：白垩丝 */
      for (let i = 0; i < 9; i++) s += '<path d="M' + (712 + i * 22) + ' 140 q-14 ' + (60 + r() * 60).toFixed(0) + ' -6 ' + (120 + r() * 70).toFixed(0) + '" fill="none" stroke="#e6e9e0" stroke-width="' + (4 + r() * 3).toFixed(1) + '" opacity="' + (0.4 + r() * 0.3).toFixed(2) + '"/>';
      /* 白色粉尘 */
      s += speck(9704, 70, 420, 260, 1180, 940, 3.4, '#eef1ea', 0.25);
    } else if (kind === 'thirst') {
      /* 长袍：熟化后更柔顺的白色，胸口裂开露出灼热核心 */
      s += '<path d="M760 330 C640 380 560 620 500 930 C610 970 990 970 1100 930 C1040 620 960 380 840 330Z" fill="url(#' + p + 'pale2)" stroke="#8b958e" stroke-width="6"/>';
      /* 袍上裂纹透出橙光 */
      s += '<path d="M700 520 l50 60 l-30 80 l56 70 M900 520 l-46 64 l30 74 l-52 80 M640 760 l70 -20 l40 50 M960 740 l-70 -14 l-36 54 M720 900 l70 -30 l70 30" fill="none" stroke="#e0843f" stroke-width="7" opacity=".8"/>';
      s += '<path d="M700 520 l50 60 l-30 80 l56 70 M900 520 l-46 64 l30 74 l-52 80" fill="none" stroke="#ffe1ae" stroke-width="3" opacity=".8"/>';
      /* 核心：胸口的灼白 */
      s += '<ellipse cx="800" cy="500" rx="120" ry="150" fill="url(#' + p + 'heat)" opacity=".95"/>';
      s += '<ellipse cx="800" cy="500" rx="190" ry="220" fill="url(#' + p + 'ember)" opacity=".8"/>';
      s += '<path d="M800 400 C740 460 742 560 800 610 C858 560 860 460 800 400Z" fill="#fff6e2" opacity=".92"/>';
      /* 裂开的壳片向两侧翻开 */
      s += '<path d="M700 400 C650 470 640 560 650 640 C690 610 720 540 730 440Z" fill="#f0efe6" stroke="#8b958e" stroke-width="5"/>';
      s += '<path d="M900 400 C950 470 960 560 950 640 C910 610 880 540 870 440Z" fill="#f0efe6" stroke="#8b958e" stroke-width="5"/>';
      s += '<path d="M686 660 l56 -18 l24 52 l-50 30Z M870 680 l50 14 l-16 50 l-46 -16Z" fill="#f4f3ea" opacity=".9"/>';
      /* 臂 */
      s += '<path d="M700 340 C580 380 520 520 470 660 C498 690 548 676 570 640 C606 540 660 450 730 400Z" fill="url(#' + p + 'pale2)" stroke="#8b958e" stroke-width="5"/>';
      s += '<path d="M900 340 C1020 380 1080 520 1130 660 C1102 690 1052 676 1030 640 C994 540 940 450 870 400Z" fill="url(#' + p + 'pale2)" stroke="#8b958e" stroke-width="5"/>';
      /* 手：渴求地张开 */
      s += '<g transform="translate(486 682)"><path d="M0 0 q-34 50 -56 106 q10 14 26 2 q18 -46 44 -84Z" fill="#f0efe6"/><path d="M-18 34 q-36 22 -58 56 M0 44 q-24 32 -36 72 M18 42 q-12 40 -16 82" fill="none" stroke="#c0c7bd" stroke-width="5" stroke-linecap="round"/></g>';
      s += '<g transform="translate(1114 682)"><path d="M0 0 q34 50 56 106 q-10 14 -26 2 q-18 -46 -44 -84Z" fill="#f0efe6"/><path d="M18 34 q36 22 58 56 M0 44 q24 32 36 72 M-18 42 q12 40 16 82" fill="none" stroke="#c0c7bd" stroke-width="5" stroke-linecap="round"/></g>';
      /* 颈与头：脸正中裂开，里面是烧红的光 */
      s += '<path d="M780 300 L772 360 L828 360 L820 300Z" fill="#c4cbc1"/>';
      s += '<path d="M800 120 C716 120 676 190 678 270 C680 338 730 378 800 382 C870 378 920 338 922 270 C924 190 884 120 800 120Z" fill="url(#' + p + 'pale2)" stroke="#8b958e" stroke-width="5"/>';
      /* 裂口 */
      s += '<path d="M800 132 L770 200 L794 240 L764 292 L800 350 L836 292 L806 240 L830 200Z" fill="url(#' + p + 'heat)" stroke="#c76a32" stroke-width="3"/>';
      s += '<path d="M800 150 L786 206 L798 240 L782 292 L800 326 L818 292 L802 240 L814 206Z" fill="#fff4dc" opacity=".85"/>';
      /* 眼：烧红的两个亮点 */
      s += '<circle cx="748" cy="256" r="12" fill="#ffb057"/><circle cx="852" cy="256" r="12" fill="#ffb057"/><circle cx="748" cy="256" r="4.6" fill="#fff6e0"/><circle cx="852" cy="256" r="4.6" fill="#fff6e0"/><circle cx="748" cy="256" r="30" fill="#ff9a45" opacity=".3" filter="url(#' + p + 'b10)"/><circle cx="852" cy="256" r="30" fill="#ff9a45" opacity=".3" filter="url(#' + p + 'b10)"/>';
      /* 白汽从裂缝与肩头蒸腾 */
      s += mistCloud(p, 640, 430, 110, 70, 0.36) + mistCloud(p, 960, 430, 110, 70, 0.36) + mistCloud(p, 800, 330, 120, 50, 0.3);
      s += '<path d="M620 360 q-24 -60 4 -110 M980 360 q24 -60 -4 -110" fill="none" stroke="#f3f5ef" stroke-width="8" opacity=".35" filter="url(#' + p + 'b4)"/>';
      s += speck(9705, 80, 420, 200, 1180, 940, 3.6, '#f2f4ec', 0.3);
    } else {
      /* 碱雾相：通体柔白、边缘化在雾里 */
      s += mistCloud(p, 800, 600, 420, 420, 0.32);
      s += '<path d="M760 330 C640 380 560 620 500 930 C610 970 990 970 1100 930 C1040 620 960 380 840 330Z" fill="url(#' + p + 'pale2)" opacity=".93" stroke="#a7b0a8" stroke-width="5"/>';
      s += '<path d="M700 430 C660 560 640 720 630 910 M900 430 C940 560 960 720 970 910 M800 400 C790 560 784 740 782 920" fill="none" stroke="#c6cec5" stroke-width="6" opacity=".6"/>';
      s += '<path d="M560 880 q-70 30 -120 76 M1040 880 q70 30 120 76" fill="none" stroke="#eef3ec" stroke-width="14" opacity=".35" filter="url(#' + p + 'b10)"/>';
      /* 臂：一只手轻轻前伸 */
      s += '<path d="M700 340 C590 376 514 470 462 560 C484 592 534 584 562 552 C606 470 664 428 730 404Z" fill="url(#' + p + 'pale2)" stroke="#a7b0a8" stroke-width="5"/>';
      s += '<path d="M900 340 C1020 380 1080 520 1130 660 C1102 690 1052 676 1030 640 C994 540 940 450 870 400Z" fill="url(#' + p + 'pale2)" stroke="#a7b0a8" stroke-width="4"/>';
      /* 伸出的手 */
      s += '<g transform="translate(458 566) rotate(-8)"><path d="M0 0 q-40 22 -70 60 q6 16 26 8 q30 -30 56 -44Z" fill="#f2f4ef"/><path d="M-56 44 q-34 8 -60 30 M-44 56 q-28 14 -48 40 M-30 62 q-22 18 -34 44" fill="none" stroke="#c6cec5" stroke-width="6" stroke-linecap="round"/></g>';
      /* 颈与头：微微低着 */
      s += '<path d="M780 300 L772 360 L828 360 L820 300Z" fill="#c9d0c7"/>';
      s += '<g transform="rotate(6 800 300)">';
      s += '<path d="M800 122 C716 122 676 192 678 272 C680 340 730 380 800 384 C870 380 920 340 922 272 C924 192 884 122 800 122Z" fill="url(#' + p + 'pale2)" stroke="#a7b0a8" stroke-width="5"/>';
      /* 垂下的白垩发丝 */
      for (let i = 0; i < 12; i++) s += '<path d="M' + (708 + i * 17) + ' 140 q-10 ' + (70 + r() * 70).toFixed(0) + ' ' + (i % 2 ? 10 : -6) + ' ' + (150 + r() * 90).toFixed(0) + '" fill="none" stroke="#fafbf6" stroke-width="' + (5 + r() * 3).toFixed(1) + '" opacity="' + (0.45 + r() * 0.3).toFixed(2) + '"/>';
      /* 闭着的眼：两道灰影 */
      s += '<path d="M726 252 q30 14 58 2 M816 254 q30 -12 58 2" fill="none" stroke="#7c8780" stroke-width="6" stroke-linecap="round"/>';
      /* 口鼻喷出的白雾 */
      s += mistCloud(p, 800, 326, 56, 34, 0.5);
      s += '<path d="M764 330 q-90 70 -150 170 q70 -30 130 -100 q30 -30 20 -70Z" fill="#f2f6ef" opacity=".42" filter="url(#' + p + 'b10)"/>';
      s += '<path d="M836 330 q96 62 168 156 q-78 -26 -140 -92 q-36 -28 -28 -64Z" fill="#f2f6ef" opacity=".4" filter="url(#' + p + 'b10)"/>';
      s += '<path d="M800 344 q-10 90 10 200 q-44 -86 -46 -196Z" fill="#f2f6ef" opacity=".32" filter="url(#' + p + 'b10)"/>';
      s += '</g>';
      /* 前景雾带 */
      s += mistCloud(p, 520, 820, 350, 120, 0.4) + mistCloud(p, 1080, 830, 350, 120, 0.4) + mistCloud(p, 800, 960, 640, 110, 0.46);
      s += speck(9706, 110, 380, 300, 1220, 960, 4.2, '#f6f8f3', 0.28);
    }
    s += '</g>';
    /* 前景暗角 */
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return s;
  }
  A.c2Boss = function (phase) {
    phase = (phase === 'shell' || phase === 'thirst' || phase === 'mist') ? phase : 'shell';
    const p = P();
    let s = '<defs>' + bossDefs(p) + '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 背景白雾与窑棚暗影 */
    s += mistCloud(p, 300, 800, 380, 110, 0.24) + mistCloud(p, 1300, 800, 380, 110, 0.24);
    s += chalkFigure(p, phase);
    return '<svg class="art boss-svg c2-boss-svg" data-phase="' + phase + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="窑母 · ' + (phase === 'shell' ? '白垩壳' : phase === 'thirst' ? '生石灰心' : '碱雾') + '">' + s + '</svg>';
  };

  /* ══════════════ 6. 第二章结局 · 天亮窑火 / 终章钩子 ══════════════ */
  A.c2End = function () {
    const p = P();
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a30"/><stop offset=".5" stop-color="#33474c"/><stop offset=".82" stop-color="#6d8180"/><stop offset="1" stop-color="#a9b3ab"/></linearGradient>' +
      '<radialGradient id="' + p + 'glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb45c" stop-opacity=".85"/><stop offset=".5" stop-color="#e07a36" stop-opacity=".3"/><stop offset="1" stop-color="#e07a36" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6460"/><stop offset="1" stop-color="#1a2120"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'sky)"/>';
    /* 晨光 */
    s += '<ellipse cx="1160" cy="360" rx="420" ry="220" fill="#f4e2b6" opacity=".24" filter="url(#' + p + 'b26)"/>';
    s += '<path d="M0 520 L180 470 L340 506 L520 452 L720 500 L900 460 L1120 506 L1340 464 L1600 510 L1600 660 L0 660Z" fill="#2a3a3d" opacity=".8"/>';
    s += '<rect width="1600" height="1000" fill="' + 'url(#' + p + 'ground)' + '" y="640"/>';
    s += '<path d="M0 640 Q400 610 800 640 T1600 640 L1600 1000 L0 1000Z" fill="url(#' + p + 'ground)"/>';
    /* 窑（右中） */
    s += '<g transform="translate(700 640)">';
    s += '<ellipse cx="0" cy="230" rx="340" ry="44" fill="#000" opacity=".35"/>';
    s += '<path d="M-250 200 C-268 60 -190 -130 0 -172 C190 -130 268 60 250 200 C200 226 -200 226 -250 200Z" fill="#39423f" stroke="#59635f" stroke-width="6"/>';
    for (let i = 0; i < 6; i++) s += '<path d="M' + (-232 + i * 10) + ' ' + (160 - i * 46) + ' Q0 ' + (118 - i * 46) + ' ' + (232 - i * 10) + ' ' + (160 - i * 46) + '" fill="none" stroke="#232b2a" stroke-width="3" opacity=".7"/>';
    /* 烟囱与真正的青烟 */
    s += '<path d="M-50 -160 L-38 -262 L40 -262 L52 -160Z" fill="#2c3533" stroke="#525c58" stroke-width="5"/>';
    s += '<path d="M0 -270 q-40 -60 6 -120 q40 -56 -4 -120" fill="none" stroke="#c9d4d0" stroke-width="16" opacity=".34" filter="url(#' + p + 'b10)"/>';
    /* 窑口：暖橘色窑火 */
    s += '<path d="M-108 200 C-114 112 -66 64 0 60 C66 64 114 112 108 200Z" fill="#120c08" stroke="#e6e9e1" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="150" rx="110" ry="110" fill="url(#' + p + 'glow)"/>';
    s += '<path d="M-52 196 q-14 -60 20 -96 q10 44 30 60 q18 -16 14 -50 q38 44 26 86Z" fill="#f2a556" opacity=".9"/>';
    s += '<path d="M-20 196 q-6 -36 18 -60 q4 26 16 38 q10 -10 8 -28 q22 28 14 50Z" fill="#ffe2ac" opacity=".9"/>';
    s += '</g>';
    /* 窑棚（左）与老秦添料的小身影 */
    s += '<g transform="translate(250 650)"><path d="M-150 -70 L150 -96 L160 -64 L-140 -40Z" fill="#222c2c" stroke="#3c4a48" stroke-width="5"/><rect x="-126" y="-44" width="14" height="120" fill="#1d1510"/><rect x="130" y="-64" width="14" height="140" fill="#1d1510"/><path d="M-120 -50 H146" stroke="#2a1f16" stroke-width="12"/><circle cx="20" cy="46" r="24" fill="#2a3230"/><circle cx="20" cy="14" r="15" fill="#cfd4cc"/><path d="M-10 84 q10 -34 34 -34 q26 0 32 34Z" fill="#2a3230"/></g>';
    /* 白垩地面与脚印 */
    s += '<path d="M300 800 q200 -40 420 -10 M980 830 q160 -32 340 -6" fill="none" stroke="#dfe4dc" stroke-width="5" opacity=".32"/>';
    s += mistCloud(p, 400, 930, 420, 80, 0.26) + mistCloud(p, 1220, 940, 400, 80, 0.22);
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '天亮：哑窑重新燃起窑火，烟囱冒出第一缕青烟');
  };

  A.c2Hook = function () {
    const p = P(), r = rng(9821);
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="74%"><stop offset="0" stop-color="#122022"/><stop offset=".6" stop-color="#070d0e"/><stop offset="1" stop-color="#010202"/></radialGradient>' +
      '<radialGradient id="' + p + 'glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f0b56a" stop-opacity=".8"/><stop offset=".5" stop-color="#a86a30" stop-opacity=".3"/><stop offset="1" stop-color="#a86a30" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9dfc8"/><stop offset="1" stop-color="#b3a68c"/></linearGradient>' +
      '</defs><rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 雨窗背景 */
    s += '<rect x="110" y="80" width="460" height="520" fill="#0b181b" stroke="#2a3b3e" stroke-width="10"/><path d="M340 80 V600 M110 340 H570" stroke="#1c2c2f" stroke-width="9"/>';
    s += rain(9822, 46, 120, 560, 86, 590, 0.3);
    /* 两半残页在桌上拼合（中央偏上） */
    s += '<ellipse cx="800" cy="470" rx="520" ry="300" fill="url(#' + p + 'glow)" opacity=".6"/>';
    s += '<g transform="translate(800 460) rotate(-4)">';
    s += '<path d="M-330 -110 L-8 -132 L-2 168 L-318 190Z" fill="url(#' + p + 'paper)" stroke="#8c8068" stroke-width="4"/>';
    s += '<path d="M8 -132 L336 -104 L324 196 L2 168Z" fill="url(#' + p + 'paper)" stroke="#8c8068" stroke-width="4"/>';
    /* 撕口拼缝 */
    s += '<path d="M-8 -132 L-12 -70 L0 -30 L-12 20 L4 60 L-8 110 L-2 168" fill="none" stroke="#5c4d36" stroke-width="4" stroke-dasharray="10 7"/>';
    s += '<path d="M8 -132 L4 -70 L14 -26 L2 24 L16 64 L6 112 L2 168" fill="none" stroke="#5c4d36" stroke-width="4" stroke-dasharray="10 7"/>';
    /* 页上的字迹 */
    s += '<path d="M-290 -70 H-60 M-290 -30 H-110 M-286 12 H-70 M-284 54 H-130 M-282 96 H-90 M-280 138 H-140" stroke="#6c5d47" stroke-width="5" opacity=".55"/>';
    s += '<path d="M60 -76 H290 M70 -34 H270 M56 8 H300 M60 50 H250 M58 92 H280" stroke="#6c5d47" stroke-width="5" opacity=".55"/>';
    /* 浮出的字 */
    s += '<text x="0" y="150" text-anchor="middle" font-size="54" font-family="KaiTi,STKaiti,serif" fill="#8a2f1c" style="letter-spacing:6px">三足屋，还缺一只脚。</text>';
    s += '</g>';
    /* 下方：三足炉，只有两只脚实画，第三只脚是虚线空位 */
    s += '<g transform="translate(800 800)">';
    s += '<ellipse cx="0" cy="98" rx="230" ry="34" fill="#000" opacity=".5"/>';
    s += '<path d="M-150 0 C-160 -92 -94 -150 0 -150 C94 -150 160 -92 150 0 C136 64 74 96 0 96 C-74 96 -136 64 -150 0Z" fill="#182122" stroke="#3c4d4f" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="-140" rx="118" ry="34" fill="#080d0e" stroke="#43555a" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="-132" rx="88" ry="22" fill="#121b1c"/>';
    /* 两只实脚 */
    s += '<path d="M-112 84 C-130 120 -138 158 -142 190 L-100 192 C-98 160 -86 128 -72 100Z" fill="#182122" stroke="#3c4d4f" stroke-width="4"/>';
    s += '<path d="M112 84 C130 120 138 158 142 190 L100 192 C98 160 86 128 72 100Z" fill="#182122" stroke="#3c4d4f" stroke-width="4"/>';
    /* 第三只脚：虚线缺位 + 一点暖光 */
    s += '<path d="M-22 94 C-26 130 -30 164 -32 196 L26 196 C24 164 20 130 18 94Z" fill="none" stroke="#e0b271" stroke-width="5" stroke-dasharray="12 10" opacity=".8"/>';
    s += '<ellipse cx="0" cy="200" rx="90" ry="20" fill="url(#' + p + 'glow)" opacity=".7"/>';
    s += '<text x="0" y="248" text-anchor="middle" font-size="30" font-family="KaiTi,STKaiti,serif" fill="#d9c08e" opacity=".85">第三只脚，空着</text>';
    s += '</g>';
    s += speck(9823, 60, 200, 100, 1400, 980, 3.2, '#e8dcc0', 0.2);
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '终章钩子：第七页两半拼合，三足炉缺了第三只脚');
  };
})();
