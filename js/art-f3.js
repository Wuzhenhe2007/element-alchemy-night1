/* 终章《第七页 · 最后一夜》前半美术（三足屋地下）—— 手写 SVG：三足屋夜景、地底石阶、地炉大厅与七张细看图、
   三组终章实验台（锈水 / 燃烧 / 三足原电池）、峰值、炉主三缺三相、炉前选择与两种结局 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let _uid = 0;
  const P = () => 'f3' + (++_uid) + '_';
  const FONT = 'KaiTi,STKaiti,STSong,serif';

  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function wrap(inner, vb, label, cls) {
    return '<svg class="art' + (cls ? ' ' + cls : '') + '" viewBox="' + (vb || '0 0 1600 1000') + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || '') + '">' + inner + '</svg>';
  }
  function defs(p) {
    return '<radialGradient id="' + p + 'vig" cx="50%" cy="48%" r="72%"><stop offset=".44" stop-color="#000" stop-opacity="0"/><stop offset=".84" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".94"/></radialGradient>' +
      '<filter id="' + p + 'b3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>' +
      '<filter id="' + p + 'b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="' + p + 'b20" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>' +
      '<filter id="' + p + 'b40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>' +
      '<linearGradient id="' + p + 'bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a25a"/><stop offset=".35" stop-color="#8a6a34"/><stop offset=".7" stop-color="#4e3a1c"/><stop offset="1" stop-color="#2a1c0c"/></linearGradient>' +
      '<linearGradient id="' + p + 'iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6066"/><stop offset=".45" stop-color="#2f3438"/><stop offset="1" stop-color="#121416"/></linearGradient>' +
      '<linearGradient id="' + p + 'copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0905c"/><stop offset=".45" stop-color="#a9482a"/><stop offset="1" stop-color="#5a2214"/></linearGradient>' +
      '<linearGradient id="' + p + 'wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a14"/><stop offset="1" stop-color="#0e0907"/></linearGradient>' +
      '<radialGradient id="' + p + 'gold" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0c4" stop-opacity=".95"/><stop offset=".35" stop-color="#f0b24a" stop-opacity=".55"/><stop offset="1" stop-color="#f0b24a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'ghost" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#b8fff4" stop-opacity=".9"/><stop offset=".35" stop-color="#5fd6c4" stop-opacity=".5"/><stop offset="1" stop-color="#2a8f86" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'violet" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#6a4a9a" stop-opacity=".55"/><stop offset=".55" stop-color="#3a2552" stop-opacity=".28"/><stop offset="1" stop-color="#1a1226" stop-opacity="0"/></radialGradient>';
  }
  function rainS(seed, n, x0, x1, y0, y1, op, col) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), len = 22 + r() * 46;
      s += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - len * 0.16).toFixed(0) + '" y2="' + (y + len).toFixed(0) + '" stroke="' + (col || '#cfd8e2') + '" stroke-width="' + (0.8 + r() * 1.1).toFixed(1) + '" opacity="' + ((op || .14) + r() * (op || .14)).toFixed(2) + '" stroke-linecap="round"/>';
    }
    return s;
  }
  function speck(seed, n, x0, y0, x1, y1, rMax, col, base) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      s += '<circle cx="' + (x0 + r() * (x1 - x0)).toFixed(0) + '" cy="' + (y0 + r() * (y1 - y0)).toFixed(0) + '" r="' + (0.8 + r() * rMax).toFixed(1) + '" fill="' + col + '" opacity="' + (base + r() * 0.4).toFixed(2) + '"/>';
    }
    return s;
  }
  function fl(x, y, s, c1, c2, rot, op) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')" opacity="' + (op === undefined ? 1 : op) + '"><path d="M0 0 C-18 -20 -15 -48 0 -78 C7 -52 23 -42 15 -18 C11 -8 4 -2 0 0Z" fill="' + c1 + '"/><path d="M0 -6 C-8 -20 -5 -38 0 -52 C3 -38 10 -30 6 -16 C4 -10 2 -8 0 -6Z" fill="' + c2 + '"/></g>';
  }
  function slip(p, x, y, w, h, rot, ch, hot) {
    let s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')">';
    s += '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="2" fill="#1a130e" stroke="#3a2a1d" stroke-width="2"/>';
    if (ch) {
      if (hot) s += '<text x="0" y="' + (h * 0.3).toFixed(0) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + (h * 0.72).toFixed(0) + '" font-weight="700" fill="#ff5a2a" opacity=".65" filter="url(#' + p + 'b3)">' + ch + '</text>';
      s += '<text x="0" y="' + (h * 0.3).toFixed(0) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + (h * 0.72).toFixed(0) + '" font-weight="700" fill="' + (hot ? '#ffc09a' : '#7a3d28') + '">' + ch + '</text>';
    } else {
      s += '<path d="M' + (-w / 4) + ' -2 h' + (w / 2) + ' M' + (-w / 4) + ' 3 h' + (w / 3) + '" stroke="#4a3528" stroke-width="2" opacity=".7"/>';
    }
    s += '</g>';
    return s;
  }
  /* 铜脚：上窄下宽，脚背一道竖裂口像嘴 */
  function foot(p, x, y, s, rot, open, fill) {
    const f = fill || ('url(#' + p + 'bronze)');
    let g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')">';
    g += '<ellipse cx="0" cy="54" rx="86" ry="18" fill="#000" opacity=".55"/>';
    g += '<path d="M-36 -158 L36 -158 L46 -46 Q86 -4 76 40 Q0 72 -76 40 Q-86 -4 -46 -46Z" fill="' + f + '" stroke="#160e06" stroke-width="5"/>';
    g += '<path d="M-30 -150 L-36 -50" stroke="rgba(255,230,180,.28)" stroke-width="5" stroke-linecap="round" fill="none"/>';
    /* 嘴一样的裂口 */
    const gap = open ? 13 : 7;
    g += '<path d="M-' + gap + ' -128 Q-' + (gap + 3) + ' -40 -' + (gap + 6) + ' 6 Q0 22 ' + (gap + 6) + ' 6 Q' + (gap + 3) + ' -40 ' + gap + ' -128Z" fill="#070403"/>';
    if (open) g += '<ellipse cx="0" cy="-40" rx="8" ry="42" fill="#c8452a" opacity=".55" filter="url(#' + p + 'b3)"/>';
    /* 上下齿 */
    for (let i = 0; i < 4; i++) {
      const yy = -110 + i * 26;
      g += '<path d="M-' + gap + ' ' + yy + ' l' + (gap - 2) + ' 9 l-' + (gap - 2) + ' 9Z" fill="#c9a25a" opacity=".75"/>';
      g += '<path d="M' + gap + ' ' + yy + ' l-' + (gap - 2) + ' 9 l' + (gap - 2) + ' 9Z" fill="#c9a25a" opacity=".55"/>';
    }
    /* 脚趾 */
    g += '<path d="M-64 42 Q-58 58 -34 54 M-26 52 Q-18 66 0 64 M26 52 Q18 66 0 64 M64 42 Q58 58 34 54" fill="none" stroke="#2a1c0c" stroke-width="5" stroke-linecap="round"/>';
    g += '<path d="M-44 -130 L-48 -60 M44 -130 L48 -60" stroke="rgba(0,0,0,.35)" stroke-width="4" fill="none"/>';
    g += '</g>';
    return g;
  }
  function chain(p, x1, y1, x2, y2, sag) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + (sag || 30);
    return '<path d="M' + x1 + ' ' + y1 + ' Q' + mx + ' ' + my + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="#2b2018" stroke-width="5" stroke-dasharray="10 6" opacity=".8"/>';
  }

  /* ══════════════ 1. 终章章节卡：雨夜三足屋，地缝透光 ══════════════ */
  A.f3Card = function () {
    const p = P(), r = rng(9301);
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07060f"/><stop offset=".5" stop-color="#141024"/><stop offset=".82" stop-color="#1d1a2c"/><stop offset="1" stop-color="#0a0812"/></linearGradient>' +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2234"/><stop offset=".55" stop-color="#1a1524"/><stop offset="1" stop-color="#0c0a14"/></linearGradient>' +
      '<linearGradient id="' + p + 'roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2030"/><stop offset="1" stop-color="#07080e"/></linearGradient>' +
      '<linearGradient id="' + p + 'door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1c12"/><stop offset=".6" stop-color="#8a3a1c"/><stop offset="1" stop-color="#f0a24a"/></linearGradient>' +
      '<linearGradient id="' + p + 'ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1b28"/><stop offset="1" stop-color="#05050a"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'sky)"/>';
    s += '<ellipse cx="800" cy="360" rx="560" ry="300" fill="url(#' + p + 'violet)" opacity=".9"/>';
    s += '<g filter="url(#' + p + 'b40)" opacity=".7"><ellipse cx="360" cy="150" rx="460" ry="90" fill="#2a2548"/><ellipse cx="1260" cy="120" rx="440" ry="86" fill="#20304a"/></g>';
    /* 远处屋檐剪影 */
    s += '<g fill="#0a0a12"><path d="M0 560 L0 440 Q120 410 250 450 Q380 400 520 452 L560 560Z"/><path d="M1040 560 Q1160 420 1330 448 Q1470 400 1600 440 L1600 560Z"/></g>';
    /* 三足屋 */
    s += '<g transform="translate(800 560)">';
    s += '<ellipse cx="0" cy="130" rx="540" ry="120" fill="#000" opacity=".6"/>';
    /* 屋身 */
    s += '<rect x="-380" y="-100" width="760" height="330" fill="url(#' + p + 'wall)" stroke="#0a0810" stroke-width="6"/>';
    /* 木柱 */
    [-380, -190, 190, 380].forEach(function (x) { s += '<rect x="' + (x - 12) + '" y="-100" width="24" height="334" fill="#140f18" stroke="#2a2032" stroke-width="3"/>'; });
    /* 大屋顶 飞檐 */
    s += '<path d="M-500 -70 Q-420 -150 -210 -250 Q0 -330 210 -250 Q420 -150 500 -70 Q440 -60 380 -84 L-380 -84 Q-440 -60 -500 -70Z" fill="url(#' + p + 'roof)" stroke="#0a0c14" stroke-width="6"/>';
    s += '<path d="M-500 -70 Q-540 -92 -560 -130 Q-500 -104 -440 -94Z" fill="#141826"/><path d="M500 -70 Q540 -92 560 -130 Q500 -104 440 -94Z" fill="#141826"/>';
    /* 瓦垄 */
    for (let i = 0; i < 15; i++) { const x = -420 + i * 60; s += '<path d="M' + x + ' -84 Q' + (x * 0.62) + ' -190 0 -300" fill="none" stroke="#0a0c14" stroke-width="4" opacity=".7"/>'; }
    /* 屋脊兽 */
    s += '<path d="M-28 -318 Q0 -360 28 -318 Q10 -326 0 -306 Q-10 -326 -28 -318Z" fill="#1f2536"/>';
    /* 匾额：三足屋 */
    s += '<rect x="-150" y="-190" width="300" height="86" rx="6" fill="#120d10" stroke="#6a5230" stroke-width="6"/>';
    s += '<text x="0" y="-128" text-anchor="middle" font-family="' + FONT + '" font-size="58" font-weight="700" fill="#d8b26a" letter-spacing="14">三足屋</text>';
    /* 门：半开，暖光 */
    s += '<rect x="-92" y="10" width="184" height="220" fill="#0a0608" stroke="#2a1a10" stroke-width="8"/>';
    s += '<path d="M-84 18 L-10 18 L-10 226 L-84 226Z" fill="url(#' + p + 'door)" opacity=".9"/>';
    s += '<path d="M-10 18 L64 34 L64 214 L-10 226Z" fill="#120b08"/>';
    s += '<ellipse cx="-30" cy="150" rx="150" ry="130" fill="url(#' + p + 'gold)" opacity=".55"/>';
    /* 窗：两扇小窗透青 */
    [-260, 260].forEach(function (x) {
      s += '<rect x="' + (x - 46) + '" y="40" width="92" height="86" fill="#0b181a" stroke="#2a2030" stroke-width="6"/>';
      s += '<path d="M' + x + ' 40 V126 M' + (x - 46) + ' 84 H' + (x + 46) + '" stroke="#2a2030" stroke-width="5"/>';
      s += '<rect x="' + (x - 40) + '" y="46" width="80" height="74" fill="url(#' + p + 'ghost)" opacity=".3"/>';
    });
    /* 门前三级石阶 */
    s += '<rect x="-150" y="230" width="300" height="22" fill="#2a2738"/><rect x="-190" y="252" width="380" height="22" fill="#211f2e"/><rect x="-230" y="274" width="460" height="24" fill="#181724"/>';
    s += '</g>';
    /* 地面：石缝透出鬼青与金 */
    s += '<rect x="0" y="852" width="1600" height="148" fill="url(#' + p + 'ground)"/>';
    s += '<g fill="none" stroke-linecap="round">';
    s += '<path d="M560 866 L690 892 L640 930 L760 962 L730 1000" stroke="#f0b24a" stroke-width="6" opacity=".8" filter="url(#' + p + 'b3)"/>';
    s += '<path d="M560 866 L690 892 L640 930 L760 962 L730 1000" stroke="#ffe2a8" stroke-width="2.5" opacity=".95"/>';
    s += '<path d="M900 870 L840 896 L930 918 L880 956 L960 990" stroke="#5fd6c4" stroke-width="6" opacity=".8" filter="url(#' + p + 'b3)"/>';
    s += '<path d="M900 870 L840 896 L930 918 L880 956 L960 990" stroke="#d6fff8" stroke-width="2.5" opacity=".95"/>';
    s += '<path d="M1040 880 L1120 906 L1090 940 L1180 966" stroke="#f0b24a" stroke-width="4" opacity=".6"/>';
    s += '<path d="M420 884 L360 914 L410 944 L330 976" stroke="#5fd6c4" stroke-width="4" opacity=".55"/>';
    s += '</g>';
    s += '<ellipse cx="740" cy="930" rx="420" ry="90" fill="url(#' + p + 'gold)" opacity=".22"/>';
    s += '<ellipse cx="900" cy="940" rx="380" ry="80" fill="url(#' + p + 'ghost)" opacity=".2"/>';
    /* 雨与雾 */
    s += '<g opacity=".8">' + rainS(9302, 150, 0, 1600, 0, 1000, .16) + '</g>';
    s += '<g filter="url(#' + p + 'b40)" opacity=".5"><ellipse cx="420" cy="880" rx="440" ry="70" fill="#2a2550"/><ellipse cx="1220" cy="900" rx="420" ry="72" fill="#1c2f44"/></g>';
    s += '<ellipse cx="800" cy="1040" rx="900" ry="160" fill="#04040a" opacity=".7" filter="url(#' + p + 'b40)"/>';
    s += '<g opacity=".7">' + speck(9303, 40, 500, 870, 1120, 990, 2.6, '#ffd58a', .2) + '</g>';
    s += '<g opacity=".7">' + speck(9304, 36, 520, 870, 1100, 990, 2.6, '#8fe8dc', .2) + '</g>';
    return wrap(s, '0 0 1600 1000', '雨夜的三足屋，门缝透出暖光，地缝里渗出鬼青与炉心金');
  };

  /* ══════════════ 2. 地底石阶（终章开场） ══════════════ */
  A.f3Cellar = function () {
    const p = P();
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050408"/><stop offset=".35" stop-color="#0d0b16"/><stop offset="1" stop-color="#142230"/></linearGradient>' +
      '<linearGradient id="' + p + 'step" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3348"/><stop offset=".4" stop-color="#221e30"/><stop offset="1" stop-color="#0c0a14"/></linearGradient>' +
      '<linearGradient id="' + p + 'glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ff0e4" stop-opacity="0"/><stop offset="1" stop-color="#4fc3b4" stop-opacity=".55"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'v)"/>';
    /* 井口：上方掀开的石板与炉底 */
    s += '<path d="M0 0 H1600 V90 L1330 130 L1080 96 L800 140 L520 96 L270 130 L0 90Z" fill="#07060c"/>';
    s += '<path d="M0 90 L270 130 L520 96 L800 140 L1080 96 L1330 130 L1600 90" fill="none" stroke="#3a3550" stroke-width="5"/>';
    /* 掀到一边的石板 */
    s += '<g transform="translate(1180 36) rotate(8)"><rect x="-210" y="-30" width="420" height="52" rx="6" fill="#2a2638" stroke="#4a4460" stroke-width="5"/><ellipse cx="-120" cy="-4" rx="30" ry="8" fill="#14121c" opacity=".8"/><path d="M-60 -6 q40 -12 100 0" fill="none" stroke="#5a5470" stroke-width="3"/></g>';
    /* 两侧砖墙，向内收束 */
    s += '<path d="M0 90 L520 96 L360 1000 H0Z" fill="#15121f"/>';
    s += '<path d="M1600 90 L1080 96 L1240 1000 H1600Z" fill="#12101b"/>';
    for (let i = 0; i < 9; i++) {
      const t = i / 8, y = 100 + t * t * 880;
      s += '<path d="M' + (0 + 0) + ' ' + y.toFixed(0) + ' L' + (520 - t * 160).toFixed(0) + ' ' + y.toFixed(0) + '" stroke="#0a0812" stroke-width="4" opacity=".8"/>';
      s += '<path d="M1600 ' + y.toFixed(0) + ' L' + (1080 + t * 160).toFixed(0) + ' ' + y.toFixed(0) + '" stroke="#0a0812" stroke-width="4" opacity=".8"/>';
    }
    /* 砖缝竖线 */
    for (let i = 0; i < 6; i++) {
      s += '<path d="M' + (60 + i * 70) + ' 100 L' + (36 + i * 52) + ' 1000" stroke="#231e30" stroke-width="3" opacity=".6"/>';
      s += '<path d="M' + (1540 - i * 70) + ' 100 L' + (1564 - i * 52) + ' 1000" stroke="#231e30" stroke-width="3" opacity=".6"/>';
    }
    /* 台阶向下 */
    const steps = [[560, 460, 240], [500, 520, 300], [440, 590, 360], [390, 668, 420], [350, 756, 470], [320, 856, 520], [300, 968, 580]];
    steps.forEach(function (st, i) {
      const x = 800 - st[0] / 2 * 1.4, w = st[0] * 1.4, y = st[1], h = st[2] - st[1] + 26;
      s += '<path d="M' + (800 - st[0] * 0.78).toFixed(0) + ' ' + y + ' L' + (800 + st[0] * 0.78).toFixed(0) + ' ' + y + ' L' + (800 + st[0] * 0.9).toFixed(0) + ' ' + (y + 40) + ' L' + (800 - st[0] * 0.9).toFixed(0) + ' ' + (y + 40) + 'Z" fill="url(#' + p + 'step)" stroke="#0a0812" stroke-width="4"/>';
      s += '<path d="M' + (800 - st[0] * 0.7).toFixed(0) + ' ' + (y + 6) + ' L' + (800 + st[0] * 0.7).toFixed(0) + ' ' + (y + 6) + '" stroke="rgba(150,220,215,.28)" stroke-width="3"/>';
    });
    /* 尽头的青光 */
    s += '<ellipse cx="800" cy="470" rx="330" ry="220" fill="url(#' + p + 'ghost)" opacity=".5"/>';
    s += '<ellipse cx="800" cy="520" rx="180" ry="140" fill="#0a1c1e"/>';
    /* 尽头隐约的三只脚剪影 */
    s += '<g opacity=".55" fill="#0a1416">' + foot(p, 700, 560, .62, -8, false) + foot(p, 800, 540, .52, 0, false) + foot(p, 900, 560, .62, 8, false) + '</g>';
    /* 两侧壁灯：两点余烬 */
    s += '<g>' + '<ellipse cx="250" cy="420" rx="90" ry="90" fill="url(#' + p + 'gold)" opacity=".4"/>' + fl(250, 432, .8, '#f0b24a', '#fff1c9') + '<rect x="236" y="432" width="28" height="20" fill="#2a1c10" stroke="#5a4020" stroke-width="3"/></g>';
    s += '<g>' + '<ellipse cx="1350" cy="420" rx="90" ry="90" fill="url(#' + p + 'gold)" opacity=".4"/>' + fl(1350, 432, .8, '#f0b24a', '#fff1c9') + '<rect x="1336" y="432" width="28" height="20" fill="#2a1c10" stroke="#5a4020" stroke-width="3"/></g>';
    /* 墙上的旧符号与抓痕 */
    s += '<g fill="none" stroke="#c9a25a" stroke-width="4" opacity=".28" stroke-linecap="round"><path d="M120 300 v60 M100 320 h40 M100 344 q20 14 40 0 M140 320 q-20 14 -40 0"/><path d="M1440 260 l24 30 l-24 30 l-24 -30z"/><path d="M1420 360 v50 M1440 372 v50 M1460 360 v50"/></g>';
    /* 浮尘 */
    s += '<g opacity=".8">' + speck(9311, 70, 360, 140, 1240, 900, 2.2, '#bfeee7', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '掀开的炉底石板下，一道砖阶通向泛着青光的地底');
  };

  /* ══════════════ 3. 地底大厅（终章勘查底图） ══════════════ */
  A.f3Hall = function () {
    const p = P(), r = rng(9321);
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#110e1c"/><stop offset=".45" stop-color="#1b162a"/><stop offset="1" stop-color="#0b0912"/></linearGradient>' +
      '<linearGradient id="' + p + 'floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#242036"/><stop offset=".35" stop-color="#161322"/><stop offset="1" stop-color="#07060c"/></linearGradient>' +
      '<radialGradient id="' + p + 'pool" cx="50%" cy="46%" r="60%"><stop offset="0" stop-color="#d6fff8" stop-opacity=".85"/><stop offset=".3" stop-color="#58c9bb" stop-opacity=".55"/><stop offset=".75" stop-color="#15383a" stop-opacity=".8"/><stop offset="1" stop-color="#0a1418"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'wall)"/>';
    /* 穹顶与拱肋 */
    s += '<path d="M0 0 H1600 V120 Q1200 40 800 110 Q400 40 0 120Z" fill="#0c0a14"/>';
    for (let i = 0; i < 9; i++) {
      const x = 100 + i * 175;
      s += '<path d="M' + x + ' 0 Q' + (800 + (x - 800) * 0.3) + ' 150 ' + (x * 0.55 + 800 * 0.45) + ' 70" fill="none" stroke="#07060c" stroke-width="12" opacity=".6"/>';
    }
    /* 砖墙 */
    for (let i = 0; i < 6; i++) s += '<path d="M0 ' + (150 + i * 60) + ' H1600" stroke="#0d0a16" stroke-width="3" opacity=".6"/>';
    for (let i = 0; i < 14; i++) s += '<path d="M' + (i * 120 + 30) + ' 120 V470" stroke="#0d0a16" stroke-width="2.5" opacity=".4"/>';
    /* 地面透视 */
    s += '<path d="M0 470 H1600 V1000 H0Z" fill="url(#' + p + 'floor)"/>';
    for (let i = 0; i < 7; i++) { const y = 500 + i * i * 9 + i * 26; s += '<path d="M0 ' + y + ' H1600" stroke="#0c0a14" stroke-width="3" opacity=".55"/>'; }
    /* ── 倒悬灶膛（顶部中央，口朝下） ── */
    s += '<g transform="translate(800 40)">';
    s += '<path d="M-190 -40 L190 -40 Q210 70 150 150 Q90 220 0 226 Q-90 220 -150 150 Q-210 70 -190 -40Z" fill="#1e1a26" stroke="#3c3448" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="222" rx="150" ry="42" fill="#07060a" stroke="#4a4058" stroke-width="7"/>';
    s += '<ellipse cx="0" cy="222" rx="120" ry="30" fill="#141c1e"/>';
    s += '<path d="M-190 -40 Q0 -90 190 -40" fill="none" stroke="#4a4058" stroke-width="6"/>';
    for (let i = 0; i < 5; i++) s += '<path d="M' + (-150 + i * 75) + ' -30 Q' + (-140 + i * 70) + ' 100 ' + (-90 + i * 45) + ' 190" fill="none" stroke="#2c2638" stroke-width="4" opacity=".8"/>';
    /* 膛里的青灰与指痕 */
    s += '<ellipse cx="0" cy="222" rx="100" ry="22" fill="#9fb7b0" opacity=".3"/>';
    s += '<g fill="none" stroke="#cfe4dd" stroke-width="2.4" opacity=".35">' + Array.from({ length: 9 }, function () { const x = -80 + r() * 160; return '<path d="M' + x.toFixed(0) + ' 214 v-14 M' + (x + 6).toFixed(0) + ' 214 v-12"/>'; }).join('') + '</g>';
    s += '<ellipse cx="0" cy="250" rx="120" ry="30" fill="url(#' + p + 'ghost)" opacity=".28"/>';
    s += '</g>';
    /* 垂下的铁链 */
    s += chain(p, 360, 60, 380, 300, 26) + chain(p, 1240, 60, 1220, 300, 26) + chain(p, 520, 50, 560, 210, 18) + chain(p, 1080, 50, 1040, 210, 18);
    /* ── 左墙：姓名木片壁龛 ── */
    s += '<g transform="translate(40 180)">';
    s += '<rect x="-10" y="-14" width="330" height="330" rx="8" fill="#080710" stroke="#3a3248" stroke-width="6"/>';
    const rows = 7, cols = 5;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      if (r() < 0.12) continue;
      const x = 26 + i * 56 + (r() * 8 - 4), y = 26 + j * 42 + (r() * 6 - 3);
      s += slip(p, x, y, 44, 34, r() * 16 - 8, null);
    }
    /* 最外一片：顾长庚 */
    s += '<g transform="translate(250 300) rotate(-6)">' + slip(p, 0, 0, 92, 64, 0, '顾', true) + '<text x="0" y="18" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="700" fill="#ffc09a">长庚</text></g>';
    s += '<ellipse cx="160" cy="180" rx="190" ry="160" fill="url(#' + p + 'gold)" opacity=".12"/>';
    s += '</g>';
    /* ── 右墙：三只铜脚（像三张口） ── */
    s += '<g>' + foot(p, 1215, 560, 1.18, -7, false) + foot(p, 1330, 574, 1.24, 2, false) + foot(p, 1444, 566, 1.16, 9, false) + '</g>';
    s += '<ellipse cx="1330" cy="610" rx="240" ry="60" fill="#000" opacity=".55"/>';
    s += '<rect x="1120" y="600" width="380" height="24" fill="#191622" stroke="#2c2638" stroke-width="4"/>';
    /* ── 中央：地炉（圆池，三脚窝） ── */
    s += '<g transform="translate(800 640)">';
    s += '<ellipse cx="0" cy="22" rx="320" ry="118" fill="#0a0812" stroke="#2c2638" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="14" rx="290" ry="100" fill="#151220" stroke="#3c3450" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="10" rx="236" ry="78" fill="url(#' + p + 'pool)" stroke="#58c9bb" stroke-width="3" opacity=".92"/>';
    /* 水面波纹与倒影 */
    s += '<g fill="none" stroke="rgba(220,255,250,.35)" stroke-width="2"><ellipse cx="0" cy="8" rx="150" ry="46"/><ellipse cx="0" cy="8" rx="80" ry="24"/><ellipse cx="-30" cy="2" rx="34" ry="10"/></g>';
    /* 三个脚窝：左铜、右铁、前空 */
    s += '<g transform="translate(-206 22)"><ellipse cx="0" cy="0" rx="58" ry="30" fill="#3a1e12" stroke="#c9865a" stroke-width="4"/><ellipse cx="0" cy="-4" rx="40" ry="18" fill="url(#' + p + 'copper)"/></g>';
    s += '<g transform="translate(206 22)"><ellipse cx="0" cy="0" rx="58" ry="30" fill="#181c20" stroke="#6a747c" stroke-width="4"/><ellipse cx="0" cy="-4" rx="40" ry="18" fill="url(#' + p + 'iron)"/></g>';
    s += '<g transform="translate(0 74)"><ellipse cx="0" cy="0" rx="66" ry="34" fill="#08070c" stroke="#6a5a3a" stroke-width="4" stroke-dasharray="10 7"/><ellipse cx="0" cy="0" rx="40" ry="18" fill="#050408"/><path d="M-46 -2 q20 10 30 2 M46 -2 q-20 10 -30 2" fill="none" stroke="#c9865a" stroke-width="4" stroke-linecap="round"/><circle cx="-16" cy="2" r="4" fill="#5a4020"/><circle cx="16" cy="2" r="4" fill="#5a4020"/></g>';
    /* 炉心微光与烟 */
    s += '<ellipse cx="0" cy="-10" rx="200" ry="70" fill="url(#' + p + 'ghost)" opacity=".3"/>';
    s += '<g opacity=".5" filter="url(#' + p + 'b8)"><ellipse cx="-40" cy="-110" rx="50" ry="90" fill="#9fd8d0" opacity=".25"/><ellipse cx="30" cy="-160" rx="70" ry="110" fill="#b8d8d4" opacity=".16"/></g>';
    s += '</g>';
    /* ── 三条回流渠（左下汇入地炉） ── */
    s += '<g fill="none" stroke-linecap="round">';
    s += '<path d="M0 760 Q180 790 330 742 Q470 700 590 700" stroke="#3a3848" stroke-width="34"/>';
    s += '<path d="M0 850 Q200 850 360 812 Q500 780 620 760" stroke="#3a3848" stroke-width="38"/>';
    s += '<path d="M40 980 Q240 930 400 880 Q540 836 660 806" stroke="#3a3848" stroke-width="42"/>';
    s += '<path d="M0 760 Q180 790 330 742 Q470 700 590 700" stroke="#dfe7df" stroke-width="14" opacity=".65"/>';
    s += '<path d="M0 850 Q200 850 360 812 Q500 780 620 760" stroke="#9aa5a0" stroke-width="15" opacity=".6"/>';
    s += '<path d="M40 980 Q240 930 400 880 Q540 836 660 806" stroke="#5fae9c" stroke-width="16" opacity=".55"/>';
    s += '<path d="M0 850 Q200 850 360 812 Q500 780 620 760" stroke="#e6f2ec" stroke-width="4" stroke-dasharray="18 26" opacity=".6"/>';
    s += '</g>';
    /* 渠沿石条 */
    s += '<path d="M0 736 Q190 766 340 718 Q480 676 600 676" fill="none" stroke="#0b0912" stroke-width="8" opacity=".8"/>';
    s += '<path d="M0 884 Q210 884 372 846 Q510 816 632 796" fill="none" stroke="#0b0912" stroke-width="8" opacity=".8"/>';
    /* ── 右下：顾伯的铺盖卷、工具箱、茶缸 ── */
    s += '<g transform="translate(1310 790)">';
    s += '<ellipse cx="90" cy="96" rx="190" ry="46" fill="#000" opacity=".6"/>';
    /* 铺盖卷 */
    s += '<g transform="translate(40 40) rotate(-4)"><rect x="-70" y="-52" width="220" height="104" rx="40" fill="#2a3a4a" stroke="#14202a" stroke-width="6"/><path d="M-70 0 H150 M-30 -52 V52 M70 -52 V52" stroke="#1a2a36" stroke-width="6" opacity=".8"/><ellipse cx="-78" cy="0" rx="20" ry="44" fill="#3c5062" stroke="#14202a" stroke-width="5"/><path d="M-84 -18 q14 14 0 30" fill="none" stroke="#1a2a36" stroke-width="4"/></g>';
    /* 工具箱 */
    s += '<g transform="translate(190 26)"><rect x="-60" y="-34" width="120" height="72" rx="6" fill="#3a2618" stroke="#1a100a" stroke-width="5"/><path d="M-42 -34 q42 -34 84 0" fill="none" stroke="#6a4a2c" stroke-width="8"/><path d="M-60 -4 H60" stroke="#1a100a" stroke-width="4"/><rect x="-12" y="-12" width="24" height="18" rx="3" fill="#b08a54"/></g>';
    /* 茶缸 */
    s += '<g transform="translate(132 70)"><ellipse cx="0" cy="16" rx="34" ry="10" fill="#000" opacity=".5"/><path d="M-24 -26 L24 -26 L20 16 Q0 26 -20 16Z" fill="#d8d2c2" stroke="#6a6456" stroke-width="4"/><ellipse cx="0" cy="-26" rx="24" ry="8" fill="#4a4438" stroke="#6a6456" stroke-width="3"/><path d="M-14 -14 h20" stroke="#a04a32" stroke-width="4" opacity=".7"/></g>';
    /* 磨刀石 */
    s += '<g transform="translate(232 92)"><path d="M-40 -8 L40 -14 L44 8 L-36 12Z" fill="#4a4a52" stroke="#1a1a20" stroke-width="4"/><path d="M-26 -2 q20 6 46 -4" fill="none" stroke="#8a8a94" stroke-width="4" opacity=".7"/></g>';
    s += '</g>';
    /* ── 炉旁小木匣（铜火镰槽） ── */
    s += '<g transform="translate(528 758)">';
    s += '<ellipse cx="0" cy="46" rx="86" ry="20" fill="#000" opacity=".6"/>';
    s += '<path d="M-64 -10 L64 -16 L72 36 L-56 44Z" fill="#2c1c12" stroke="#150c08" stroke-width="5"/>';
    s += '<path d="M-54 -2 L54 -8 L60 28 L-48 36Z" fill="#c7a858" opacity=".82"/>';
    s += '<path d="M-54 -2 L54 -8 L60 28 L-48 36Z" fill="none" stroke="#8e2c1e" stroke-width="3" stroke-dasharray="8 6"/>';
    s += '<path d="M-36 10 q30 -12 74 -8" fill="none" stroke="#1a100a" stroke-width="10" stroke-linecap="round" opacity=".55"/>';
    s += '</g>';
    /* 前景暗角、浮尘与青雾 */
    s += '<g filter="url(#' + p + 'b40)" opacity=".5"><ellipse cx="800" cy="620" rx="360" ry="120" fill="#2a8f86" opacity=".3"/><ellipse cx="200" cy="940" rx="360" ry="80" fill="#1c1630"/><ellipse cx="1400" cy="950" rx="360" ry="80" fill="#141024"/></g>';
    s += '<g opacity=".7">' + speck(9322, 80, 200, 200, 1400, 900, 2.4, '#a8efe6', .1) + '</g>';
    s += '<g opacity=".6">' + speck(9323, 40, 240, 500, 1360, 880, 2.2, '#ffd58a', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '三足屋底下的大厅：倒悬灶膛、姓名木片墙、三只铜脚与中央地炉');
  };

  /* ══════════════ 4. 七张细看图（800×520） ══════════════ */
  function closeDefs(p) {
    return defs(p) + '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1528"/><stop offset="1" stop-color="#090710"/></linearGradient>';
  }
  function closeWrap(inner, label) { return wrap(inner, '0 0 800 520', label); }
  A.f3Detail = function (kind) {
    const p = P();
    let s = '<defs>' + closeDefs(p) + '</defs><rect width="800" height="520" fill="url(#' + p + 'bg)"/>';
    if (kind === 'stove') {
      s += '<ellipse cx="400" cy="300" rx="360" ry="170" fill="#100d1a" stroke="#3a3250" stroke-width="7"/>';
      s += '<ellipse cx="400" cy="300" rx="250" ry="112" fill="url(#' + p + 'ghost)" opacity=".32" stroke="#58c9bb" stroke-width="3"/>';
      s += '<g fill="none" stroke="rgba(220,255,250,.35)" stroke-width="2"><ellipse cx="400" cy="300" rx="170" ry="74"/><ellipse cx="400" cy="300" rx="90" ry="38"/></g>';
      s += '<g transform="translate(200 280)"><ellipse rx="66" ry="36" fill="#3a1e12" stroke="#c9865a" stroke-width="5"/><ellipse cy="-4" rx="46" ry="22" fill="url(#' + p + 'copper)"/></g>';
      s += '<g transform="translate(600 280)"><ellipse rx="66" ry="36" fill="#181c20" stroke="#6a747c" stroke-width="5"/><ellipse cy="-4" rx="46" ry="22" fill="url(#' + p + 'iron)"/></g>';
      s += '<g transform="translate(400 430)"><ellipse rx="84" ry="44" fill="#07060b" stroke="#8a744a" stroke-width="5" stroke-dasharray="12 8"/><ellipse rx="52" ry="24" fill="#040307"/><path d="M-58 -4 q26 14 38 4 M58 -4 q-26 14 -38 4" fill="none" stroke="#c9865a" stroke-width="5" stroke-linecap="round"/><circle cx="-20" cy="2" r="5" fill="#6a4a24"/><circle cx="20" cy="2" r="5" fill="#6a4a24"/></g>';
      s += '<text x="400" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="40" fill="#bfeee7" letter-spacing="10">空着的那只脚</text>';
      s += '<path d="M400 108 v40" stroke="#5fd6c4" stroke-width="3" stroke-dasharray="6 6"/>';
    } else if (kind === 'hearth') {
      s += '<rect width="800" height="520" fill="#0d0b16"/>';
      s += '<g transform="translate(400 -30)"><path d="M-250 -20 L250 -20 Q280 130 200 250 Q110 360 0 368 Q-110 360 -200 250 Q-280 130 -250 -20Z" fill="#1e1a2a" stroke="#3c3450" stroke-width="8"/>';
      s += '<ellipse cx="0" cy="360" rx="210" ry="66" fill="#050408" stroke="#4a4058" stroke-width="9"/><ellipse cx="0" cy="360" rx="170" ry="48" fill="#131a1c"/>';
      s += '<ellipse cx="0" cy="356" rx="140" ry="34" fill="#a9c4bc" opacity=".22"/>';
      s += '<g fill="none" stroke="#d6ece4" stroke-width="4" opacity=".5">' + Array.from({ length: 8 }, function (_, i) { const x = -110 + i * 31; return '<path d="M' + x + ' 348 v-24 M' + (x + 10) + ' 348 v-20"/>'; }).join('') + '</g>';
      s += '<ellipse cx="0" cy="420" rx="180" ry="44" fill="url(#' + p + 'ghost)" opacity=".3"/></g>';
      s += '<text x="400" y="470" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#bfeee7" letter-spacing="8">倒着烧的灶膛</text>';
    } else if (kind === 'names') {
      s += '<rect x="60" y="40" width="680" height="440" rx="10" fill="#07060c" stroke="#3a3248" stroke-width="8"/>';
      const r = rng(9351);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) {
        if (r() < 0.1) continue;
        s += slip(p, 110 + i * 66 + (r() * 8 - 4), 86 + j * 50 + (r() * 6 - 3), 54, 40, r() * 16 - 8, r() < 0.16 ? ['陈', '王', '李', '周', '赵'][Math.floor(r() * 5)] : null);
      }
      s += '<g transform="translate(560 300) rotate(-5)"><rect x="-110" y="-58" width="220" height="116" rx="4" fill="#241810" stroke="#6a4a2c" stroke-width="5"/>';
      s += '<text x="0" y="-4" text-anchor="middle" font-family="' + FONT + '" font-size="46" font-weight="700" fill="#ff8a5a" filter="url(#' + p + 'b3)">顾长庚</text>';
      s += '<text x="0" y="-4" text-anchor="middle" font-family="' + FONT + '" font-size="46" font-weight="700" fill="#ffd0b0">顾长庚</text>';
      s += '<path d="M-100 24 q20 -10 34 4 q14 -12 30 2 q16 -14 32 0 q16 -12 28 2" fill="none" stroke="#f4e6cc" stroke-width="5" opacity=".8"/></g>';
      s += '<ellipse cx="520" cy="280" rx="220" ry="150" fill="url(#' + p + 'gold)" opacity=".22"/>';
      s += '<text x="160" y="498" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#c9a25a" opacity=".85">遇热才显的字</text>';
    } else if (kind === 'feet') {
      s += '<rect x="0" y="380" width="800" height="140" fill="#15121e"/>';
      s += '<path d="M0 380 H800" stroke="#3a3250" stroke-width="6"/>';
      s += foot(p, 180, 400, 1.22, -8, false) + foot(p, 400, 412, 1.3, 1, true) + foot(p, 620, 400, 1.22, 9, false);
      s += '<ellipse cx="400" cy="300" rx="240" ry="140" fill="url(#' + p + 'ghost)" opacity=".2"/>';
      s += '<text x="400" y="500" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#bfeee7" opacity=".8">脚背裂开，像三张合不拢的口</text>';
    } else if (kind === 'channels') {
      s += '<rect width="800" height="520" fill="#0c0a14"/>';
      ['#dfe7df', '#9aa5a0', '#5fae9c'].forEach(function (c, i) {
        const y = 130 + i * 120;
        s += '<path d="M-20 ' + y + ' Q220 ' + (y + 50) + ' 460 ' + (y + 18) + ' T830 ' + (y + 60) + '" fill="none" stroke="#262236" stroke-width="56"/>';
        s += '<path d="M-20 ' + y + ' Q220 ' + (y + 50) + ' 460 ' + (y + 18) + ' T830 ' + (y + 60) + '" fill="none" stroke="' + c + '" stroke-width="24" opacity=".7"/>';
        s += '<path d="M-20 ' + y + ' Q220 ' + (y + 50) + ' 460 ' + (y + 18) + ' T830 ' + (y + 60) + '" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="4" stroke-dasharray="20 30"/>';
      });
      s += '<ellipse cx="430" cy="470" rx="160" ry="60" fill="#5e9a86" opacity=".35"/>';
      s += '<text x="110" y="76" font-family="' + FONT + '" font-size="30" fill="#dfe7df">井水 · 白垢</text>';
      s += '<text x="110" y="196" font-family="' + FONT + '" font-size="30" fill="#c9d2cc">窑灰 · 火气</text>';
      s += '<text x="110" y="316" font-family="' + FONT + '" font-size="30" fill="#8fd6c4">门缝 · 铜绿</text>';
      s += '<text x="650" y="490" font-family="' + FONT + '" font-size="34" fill="#bfeee7">汇进地炉</text>';
    } else if (kind === 'bed') {
      s += '<rect width="800" height="520" fill="#100d18"/>';
      s += '<g transform="translate(60 70) rotate(-3)"><rect x="0" y="0" width="420" height="200" rx="80" fill="#2a3a4a" stroke="#14202a" stroke-width="8"/><path d="M0 100 H420 M110 0 V200 M290 0 V200" stroke="#1a2a36" stroke-width="8" opacity=".8"/><ellipse cx="420" cy="100" rx="38" ry="86" fill="#3c5062" stroke="#14202a" stroke-width="7"/><path d="M410 60 q26 28 0 56" fill="none" stroke="#1a2a36" stroke-width="6"/></g>';
      s += '<g transform="translate(540 110)"><rect x="-90" y="-60" width="180" height="120" rx="8" fill="#3a2618" stroke="#1a100a" stroke-width="7"/><path d="M-62 -60 q62 -52 124 0" fill="none" stroke="#6a4a2c" stroke-width="11"/><path d="M-90 0 H90" stroke="#1a100a" stroke-width="6"/><rect x="-18" y="-20" width="36" height="28" rx="4" fill="#b08a54"/></g>';
      s += '<g transform="translate(160 380)"><ellipse cy="46" rx="70" ry="18" fill="#000" opacity=".6"/><path d="M-50 -60 L50 -60 L42 40 Q0 60 -42 40Z" fill="#ded8c8" stroke="#6a6456" stroke-width="6"/><ellipse cy="-60" rx="50" ry="16" fill="#4a4438" stroke="#6a6456" stroke-width="5"/><path d="M-30 -30 h40" stroke="#a04a32" stroke-width="7" opacity=".7"/></g>';
      s += '<g transform="translate(380 390)"><path d="M-90 -14 L90 -24 L96 14 L-84 22Z" fill="#4a4a52" stroke="#1a1a20" stroke-width="6"/><path d="M-56 -2 q46 14 102 -8" fill="none" stroke="#8a8a94" stroke-width="8" opacity=".7"/></g>';
      s += '<text x="610" y="360" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#c9c0a8" opacity=".85">蓝布铺盖 · 磨凹的磨刀石</text>';
    } else if (kind === 'lighter') {
      s += '<rect width="800" height="520" fill="#100d18"/>';
      s += '<ellipse cx="400" cy="420" rx="300" ry="70" fill="#000" opacity=".6"/>';
      s += '<g transform="translate(400 290)"><path d="M-190 -90 L190 -104 L210 90 L-170 104Z" fill="#2c1c12" stroke="#120a06" stroke-width="8"/>';
      s += '<path d="M-166 -70 L166 -82 L184 70 L-150 82Z" fill="#c7a858"/>';
      s += '<path d="M-166 -70 L166 -82 L184 70 L-150 82Z" fill="none" stroke="#8e2c1e" stroke-width="5" stroke-dasharray="14 10"/>';
      s += '<g fill="none" stroke="#8e2c1e" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M-120 -34 v40 M-140 -14 h40 M-120 18 q20 16 40 0"/><path d="M120 -44 v36 M100 -24 h40 M120 6 q20 14 0 28"/></g>';
      s += '<path d="M-70 0 q70 -36 140 -8 q10 30 -60 40 q-70 -2 -80 -32Z" fill="#d8d0bc" stroke="#3a2c1c" stroke-width="6"/>';
      s += '<path d="M-30 -14 q26 -10 54 4" fill="none" stroke="#8a7a5c" stroke-width="5"/>';
      s += '<ellipse cx="0" cy="-12" rx="120" ry="50" fill="url(#' + p + 'ghost)" opacity=".4"/></g>';
      s += '<text x="400" y="470" text-anchor="middle" font-family="' + FONT + '" font-size="32" fill="#bfeee7" letter-spacing="6">正好放一截铜火镰</text>';
      s += '<g opacity=".8">' + speck(9361, 30, 260, 120, 560, 460, 2.6, '#9ff0e4', .2) + '</g>';
    }
    s += '<rect width="800" height="520" fill="url(#' + p + 'vig)"/>';
    return closeWrap(s, '细看：' + kind);
  };

  /* ══════════════ 5. 三足对位（推理实验台底图） ══════════════ */
  A.f3Deduce = function () {
    const p = P();
    let s = '<defs>' + defs(p) + '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f22"/><stop offset="1" stop-color="#07060c"/></linearGradient></defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="560" cy="520" rx="520" ry="440" fill="url(#' + p + 'violet)" opacity=".8"/>';
    /* 三股回流渠 */
    ['#dfe7df', '#9aa5a0', '#5fae9c'].forEach(function (c, i) {
      const y = 200 + i * 300;
      s += '<path d="M-20 ' + y + ' Q240 ' + (y + 60) + ' 420 520" fill="none" stroke="#221e32" stroke-width="46"/>';
      s += '<path d="M-20 ' + y + ' Q240 ' + (y + 60) + ' 420 520" fill="none" stroke="' + c + '" stroke-width="16" opacity=".55"/>';
      s += '<path d="M-20 ' + y + ' Q240 ' + (y + 60) + ' 420 520" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-dasharray="18 26"/>';
    });
    /* 中央地炉俯视 */
    s += '<g transform="translate(560 520)">';
    s += '<circle r="270" fill="#100d1a" stroke="#3a3250" stroke-width="10"/>';
    s += '<circle r="214" fill="url(#' + p + 'ghost)" opacity=".35" stroke="#58c9bb" stroke-width="4"/>';
    s += '<circle r="150" fill="none" stroke="rgba(220,255,250,.35)" stroke-width="3"/><circle r="86" fill="none" stroke="rgba(220,255,250,.3)" stroke-width="3"/>';
    s += '<ellipse cy="-10" rx="120" ry="60" fill="url(#' + p + 'ghost)" opacity=".3"/>';
    s += '</g>';
    /* 三个脚位：左铜 / 右铁 / 下空 */
    function pad(x, y, label, sub, col, dashed) {
      let g = '<g transform="translate(' + x + ' ' + y + ')">';
      g += '<rect x="-96" y="-64" width="192" height="128" rx="10" fill="#0c0a14" stroke="' + col + '" stroke-width="6"' + (dashed ? ' stroke-dasharray="14 10"' : '') + '/>';
      g += '<text x="0" y="-14" text-anchor="middle" font-family="' + FONT + '" font-size="40" font-weight="700" fill="' + col + '">' + label + '</text>';
      g += '<text x="0" y="30" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#e6dcc6">' + sub + '</text>';
      g += '</g>';
      return g;
    }
    s += pad(180, 520, '左脚', '门 · 铜', '#e0905c');
    s += pad(940, 520, '右脚', '窑 · 铁', '#9aa5a8');
    s += pad(560, 860, '中脚', '炉 · ？', '#8fe8dc', true);
    /* 连线 */
    s += '<g fill="none" stroke="rgba(240,200,120,.5)" stroke-width="4" stroke-dasharray="8 10"><path d="M280 520 H340"/><path d="M840 520 H786"/><path d="M560 770 V706"/></g>';
    /* 器皿与小饰 */
    s += '<g transform="translate(1060 820) rotate(-8)">' + foot(p, 0, 0, 1, 0, false) + '</g>';
    s += '<g transform="translate(1160 850) rotate(6)">' + foot(p, 0, 0, .9, 0, true) + '</g>';
    s += '<g opacity=".8">' + speck(9371, 50, 120, 120, 1000, 900, 2.4, '#a8efe6', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '三足对位：左脚铜（门）、右脚铁（窑）、中脚炉（空）');
  };

  /* ══════════════ 6. 终章实验一：炉底锈水 ══════════════ */
  A.f3Fe = function (st) {
    st = st || {}; const stage = Math.max(0, Math.min(2, st.stage === undefined ? 0 : st.stage));
    const p = P();
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15101f"/><stop offset="1" stop-color="#08060c"/></linearGradient>' +
      '<radialGradient id="' + p + 'rustw" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#c8502e"/><stop offset=".55" stop-color="#7a2a1a"/><stop offset="1" stop-color="#2c1210"/></radialGradient>' +
      '<linearGradient id="' + p + 'glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(220,240,240,.32)"/><stop offset=".5" stop-color="rgba(160,200,205,.1)"/><stop offset="1" stop-color="rgba(30,50,55,.35)"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="520" cy="640" rx="560" ry="380" fill="url(#' + p + 'violet)" opacity=".7"/>';
    /* 石台 */
    s += '<path d="M0 760 L1100 760 L1180 1000 L0 1000Z" fill="#141120"/><path d="M0 760 L1100 760" stroke="#3a3250" stroke-width="6"/>';
    s += '<path d="M1100 760 L1600 700 L1600 1000 L1180 1000Z" fill="#0d0b15"/>';
    /* 炉底陶钵：锈水 */
    s += '<g transform="translate(390 700)">';
    s += '<ellipse cx="0" cy="120" rx="330" ry="60" fill="#000" opacity=".55"/>';
    s += '<path d="M-310 -30 Q-290 110 0 124 Q290 110 310 -30Z" fill="#2a1d16" stroke="#0c0806" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="-30" rx="310" ry="78" fill="#1a1210" stroke="#4a3424" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="-28" rx="272" ry="62" fill="url(#' + p + 'rustw)"/>';
    s += '<g fill="none" stroke="rgba(255,190,150,.28)" stroke-width="3"><ellipse cx="-60" cy="-34" rx="120" ry="24"/><ellipse cx="80" cy="-20" rx="80" ry="16"/></g>';
    s += '<g fill="#3a2018" opacity=".7"><ellipse cx="120" cy="-16" rx="76" ry="16"/><ellipse cx="-140" cy="-8" rx="54" ry="12"/></g>';
    s += '<ellipse cx="0" cy="-40" rx="230" ry="70" fill="url(#' + p + 'gold)" opacity=".16"/>';
    s += '</g>';
    s += '<text x="390" y="900" text-anchor="middle" font-family="' + FONT + '" font-size="36" fill="#e8b49a" letter-spacing="8">炉底锈水（含 Fe³⁺）</text>';
    /* 试管架 */
    s += '<g transform="translate(820 560)">';
    s += '<rect x="-130" y="200" width="260" height="22" rx="6" fill="#3a2618" stroke="#160d08" stroke-width="5"/>';
    s += '<rect x="-110" y="222" width="20" height="110" fill="#2a1a10"/><rect x="90" y="222" width="20" height="110" fill="#2a1a10"/>';
    /* 试管 */
    s += '<path d="M-52 -190 L-52 150 Q0 206 52 150 L52 -190" fill="url(#' + p + 'glass)" stroke="rgba(220,240,240,.55)" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="-190" rx="52" ry="14" fill="rgba(30,45,50,.5)" stroke="rgba(220,240,240,.55)" stroke-width="4"/>';
    if (stage === 0) {
      s += '<path d="M-46 -30 L-46 146 Q0 196 46 146 L46 -30Z" fill="#8a3620" opacity=".82"/>';
      s += '<path d="M-46 -30 Q0 -18 46 -30" fill="none" stroke="rgba(255,200,170,.5)" stroke-width="4"/>';
    } else if (stage === 1) {
      s += '<path d="M-46 -20 L-46 146 Q0 196 46 146 L46 -20Z" fill="#5a3424" opacity=".8"/>';
      /* 红褐色絮状沉淀 */
      s += '<g fill="#8a3a22" opacity=".92"><ellipse cx="-14" cy="90" rx="34" ry="40"/><ellipse cx="18" cy="120" rx="30" ry="34"/><ellipse cx="-8" cy="140" rx="38" ry="26"/><ellipse cx="20" cy="70" rx="20" ry="22"/><ellipse cx="-24" cy="50" rx="14" ry="16"/></g>';
      s += '<g fill="#b5532c" opacity=".75"><circle cx="-10" cy="80" r="10"/><circle cx="16" cy="110" r="9"/><circle cx="0" cy="132" r="8"/><circle cx="26" cy="60" r="7"/></g>';
      /* 滴管 */
      s += '<g transform="translate(60 -110) rotate(24)"><rect x="-10" y="-150" width="20" height="170" rx="10" fill="rgba(210,235,235,.35)" stroke="rgba(230,245,245,.6)" stroke-width="3"/><path d="M-6 20 L0 46 L6 20Z" fill="rgba(210,235,235,.5)"/><circle cx="0" cy="62" r="8" fill="#bfeee7" opacity=".8"/></g>';
      s += '<text x="150" y="-210" font-family="' + FONT + '" font-size="32" fill="#ffd9c0">NaOH</text>';
    } else {
      s += '<path d="M-46 -20 L-46 146 Q0 196 46 146 L46 -20Z" fill="#8fc9a8" opacity=".55"/>';
      s += '<ellipse cx="30" cy="120" rx="20" ry="24" fill="#2a74c0" opacity=".35"/>';
      /* 铜粉沉底 + 淡蓝 */
      s += '<g fill="#b9542c"><circle cx="-18" cy="150" r="9"/><circle cx="2" cy="158" r="10"/><circle cx="22" cy="150" r="8"/><circle cx="-6" cy="144" r="6"/><circle cx="14" cy="140" r="6"/></g>';
      s += '<g fill="#e0905c" opacity=".8"><circle cx="-12" cy="148" r="4"/><circle cx="12" cy="152" r="4"/></g>';
    }
    s += '</g>';
    s += '<text x="820" y="900" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#bfeee7" letter-spacing="6">' + (stage === 0 ? '先取一份锈水' : stage === 1 ? '红褐色絮状沉淀 → Fe(OH)₃' : '暗红褪成浅绿 → Fe²⁺') + '</text>';
    /* 试剂架（右侧，多半被面板遮住） */
    s += '<g opacity=".85" transform="translate(1180 380)">';
    ['#cfe6e6', '#c9865a', '#1a1a1a', '#cfe6e6'].forEach(function (c, i) {
      const x = i * 74;
      s += '<g transform="translate(' + x + ' 0)"><rect x="-24" y="-90" width="48" height="150" rx="12" fill="rgba(200,230,230,.16)" stroke="rgba(220,240,240,.5)" stroke-width="3"/><rect x="-18" y="-8" width="36" height="62" rx="8" fill="' + c + '" opacity=".8"/><rect x="-14" y="-104" width="28" height="16" rx="4" fill="#8a6c46"/><rect x="-20" y="10" width="40" height="30" fill="#e9dfc6" opacity=".85"/></g>';
    });
    s += '<rect x="-30" y="62" width="340" height="14" fill="#2a1a10"/></g>';
    s += '<g opacity=".8">' + speck(9381, 46, 120, 160, 1040, 860, 2.2, '#ffd58a', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '终章实验：炉底锈水与试管');
  };

  /* ══════════════ 7. 终章实验二：燃烧三条件 ══════════════ */
  A.f3Burn = function (st) {
    st = st || {}; let stage = Number(st.stage) || 0; if (st.done) stage = 3; if (stage > 3) stage = 3;
    const p = P();
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141020"/><stop offset="1" stop-color="#07060b"/></linearGradient>' +
      '<linearGradient id="' + p + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8b0" stop-opacity=".55"/><stop offset="1" stop-color="#2a4a56" stop-opacity=".85"/></linearGradient>' +
      '<radialGradient id="' + p + 'hot" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".65"/><stop offset="1" stop-color="#f0b24a" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="480" cy="600" rx="520" ry="360" fill="url(#' + p + 'gold)" opacity=".14"/>';
    /* 石台 */
    s += '<path d="M0 780 L1100 780 L1180 1000 L0 1000Z" fill="#15121e"/><path d="M0 780 L1100 780" stroke="#3a3250" stroke-width="6"/>';
    /* 热水盆 */
    s += '<g transform="translate(430 690)">';
    s += '<ellipse cx="0" cy="150" rx="360" ry="64" fill="#000" opacity=".55"/>';
    s += '<path d="M-340 -20 Q-320 130 0 148 Q320 130 340 -20Z" fill="#2a2018" stroke="#0c0806" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="-20" rx="340" ry="86" fill="#3e4a52" stroke="#6a7a80" stroke-width="8"/>';
    s += '<ellipse cx="0" cy="-18" rx="300" ry="70" fill="url(#' + p + 'water)"/>';
    s += '<g fill="none" stroke="rgba(230,250,250,.35)" stroke-width="3"><ellipse cx="-70" cy="-24" rx="130" ry="28"/><ellipse cx="90" cy="-10" rx="90" ry="18"/></g>';
    /* 蒸汽 */
    s += '<g filter="url(#' + p + 'b8)" opacity=".5"><ellipse cx="-140" cy="-150" rx="90" ry="60" fill="#dfe9ec"/><ellipse cx="60" cy="-190" rx="110" ry="70" fill="#dfe9ec"/><ellipse cx="190" cy="-130" rx="80" ry="54" fill="#dfe9ec"/></g>';
    s += '</g>';
    /* 左铜勺：白磷（露在空气里） */
    s += '<g transform="translate(220 470)">';
    s += '<path d="M0 40 Q0 110 -60 150" fill="none" stroke="#6a4a2c" stroke-width="16" stroke-linecap="round"/>';
    s += '<ellipse cx="0" cy="30" rx="112" ry="34" fill="#8a6a34" stroke="#2a1c0c" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="22" rx="92" ry="24" fill="#3a2c1a"/>';
    s += '<ellipse cx="92" cy="16" rx="24" ry="16" fill="#f2ecd8" opacity=".9"/>';
    if (stage === 0 || stage === 1) {
      s += '<ellipse cx="40" cy="-70" rx="150" ry="120" fill="url(#' + p + 'gold)" opacity=".6"/>';
      s += fl(46, 24, 1.15, '#ffd27a', '#fffbe8') + fl(20, 26, .8, '#ffb85a', '#fff1c9', -14) + fl(72, 26, .8, '#ffb85a', '#fff1c9', 14);
      /* 白烟 */
      s += '<g filter="url(#' + p + 'b8)" opacity=".65"><ellipse cx="46" cy="-150" rx="60" ry="46" fill="#f2f5f0"/><ellipse cx="20" cy="-220" rx="76" ry="52" fill="#e8eeea"/><ellipse cx="80" cy="-290" rx="90" ry="56" fill="#e8eeea" opacity=".7"/></g>';
    } else {
      s += '<path d="M20 18 q30 -14 56 2" fill="none" stroke="#8a8474" stroke-width="6" opacity=".7"/>';
    }
    s += '<text x="0" y="-118" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#ffe2b0">白磷（铜片上）</text>';
    s += '</g>';
    /* 右铜勺：红磷 */
    s += '<g transform="translate(690 470)">';
    s += '<path d="M0 40 Q0 110 60 150" fill="none" stroke="#6a4a2c" stroke-width="16" stroke-linecap="round"/>';
    s += '<ellipse cx="0" cy="30" rx="112" ry="34" fill="#8a6a34" stroke="#2a1c0c" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="22" rx="92" ry="24" fill="#3a2c1a"/>';
    s += '<path d="M-44 14 q22 -26 46 -6 q24 -18 44 8 q-20 14 -46 6 q-24 10 -44 -8Z" fill="#8a2c1e" stroke="#3a0f0a" stroke-width="4"/>';
    s += '<text x="0" y="-70" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#ffc0a8">红磷（铜片上）</text>';
    if (stage >= 2) {
      s += '<g transform="translate(96 10)"><rect x="-8" y="-90" width="16" height="100" rx="7" fill="#dfe9e6" stroke="#5a6a6a" stroke-width="3"/><circle cx="0" cy="12" r="16" fill="#c83a2a" stroke="#5a1a12" stroke-width="3"/><path d="M0 -60 V10" stroke="#c83a2a" stroke-width="6"/><text x="0" y="-104" text-anchor="middle" font-family="' + FONT + '" font-size="26" fill="#ffe2b0">80℃</text></g>';
      s += '<text x="0" y="-26" text-anchor="middle" font-family="' + FONT + '" font-size="26" fill="#bfeee7">着火点 240℃ · 不燃</text>';
    }
    s += '</g>';
    /* 水里的白磷（隔着水） */
    s += '<g transform="translate(430 676)">';
    s += '<ellipse cx="0" cy="0" rx="52" ry="20" fill="#efe9d2" opacity=".85"/>';
    if (stage >= 1) {
      /* 通氧管 */
      s += '<path d="M-210 -360 Q-160 -120 -30 6" fill="none" stroke="rgba(210,235,235,.6)" stroke-width="14" stroke-linecap="round"/>';
      s += '<path d="M-210 -360 Q-160 -120 -30 6" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="5" stroke-dasharray="12 18"/>';
      s += '<ellipse cx="20" cy="-30" rx="120" ry="90" fill="url(#' + p + 'ghost)" opacity=".75"/>';
      s += fl(13, 2, .5, '#8ff0e2', '#ffffff') + fl(34, 4, .42, '#8ff0e2', '#ffffff', 12) + fl(-4, 4, .42, '#8ff0e2', '#ffffff', -10);
      s += '<g fill="rgba(220,255,250,.7)">' + [[-70, -40, 7], [-96, -64, 5], [70, -52, 6], [92, -78, 4]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join('') + '</g>';
      s += '<text x="0" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#bfeee7">通入 O₂ · 水中白磷也烧了</text>';
    } else {
      s += '<text x="0" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#a8c8c4">80℃ · 隔水不燃</text>';
    }
    s += '</g>';
    /* 制氧装置（右后） */
    s += '<g transform="translate(1010 560)" opacity=".9">';
    s += '<path d="M-60 -80 L-60 40 Q0 90 60 40 L60 -80" fill="rgba(200,230,230,.18)" stroke="rgba(220,240,240,.5)" stroke-width="5"/>';
    s += '<path d="M-52 -20 L-52 36 Q0 78 52 36 L52 -20Z" fill="#5a4a3a" opacity=".8"/>';
    s += '<g fill="#1a1a1a"><ellipse cx="-24" cy="30" rx="16" ry="12"/><ellipse cx="8" cy="40" rx="20" ry="14"/><ellipse cx="28" cy="22" rx="12" ry="10"/></g>';
    s += '<path d="M0 -80 Q-20 -190 -200 -300" fill="none" stroke="rgba(210,235,235,.5)" stroke-width="10"/>';
    s += '<text x="0" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="26" fill="#c9c0a8">H₂O₂ + MnO₂</text>';
    s += '</g>';
    s += '<text x="560" y="946" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#e8dcc4" letter-spacing="6">' + (stage === 0 ? '同是 80℃：白磷烧、红磷不烧、水里的不烧' : stage === 1 ? '水里的白磷：只差氧气' : '白磷 ≈ 40℃ ｜ 红磷 ≈ 240℃') + '</text>';
    s += '<g opacity=".8">' + speck(9391, 50, 100, 120, 1000, 880, 2.2, '#ffd58a', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '终章实验：三只铜勺上的白磷与红磷');
  };

  /* ══════════════ 8. 终章实验三：三足联动（原电池） ══════════════ */
  A.f3Cell = function (st) {
    st = st || {}; let stage = Number(st.stage) || 0; if (st.done) stage = 3; if (stage > 3) stage = 3;
    const p = P();
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#130f20"/><stop offset="1" stop-color="#07060c"/></linearGradient>' +
      '<linearGradient id="' + p + 'acid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fd8c8" stop-opacity=".45"/><stop offset=".5" stop-color="#6ab8b8" stop-opacity=".3"/><stop offset="1" stop-color="#7a9ac8" stop-opacity=".4"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="500" cy="640" rx="560" ry="380" fill="url(#' + p + 'violet)" opacity=".7"/>';
    /* 石槽剖面 */
    s += '<g>';
    s += '<path d="M80 480 H900 V760 Q900 800 860 800 H120 Q80 800 80 760Z" fill="#141120" stroke="#3a3250" stroke-width="10"/>';
    s += '<path d="M110 500 H870 V750 Q870 776 840 776 H140 Q110 776 110 750Z" fill="#0b0912"/>';
    if (stage >= 1) {
      s += '<path d="M110 580 H870 V750 Q870 776 840 776 H140 Q110 776 110 750Z" fill="url(#' + p + 'acid)"/>';
      s += '<path d="M110 580 H870" stroke="rgba(215,250,245,.55)" stroke-width="4"/>';
      if (stage >= 2) s += '<ellipse cx="250" cy="700" rx="200" ry="90" fill="#7fd6a8" opacity=".22"/>';
    }
    s += '</g>';
    /* 三只脚位 */
    /* 左脚：铁 Fe */
    s += '<g transform="translate(250 460)">';
    s += '<path d="M-58 -300 L58 -300 L66 0 Q70 40 0 44 Q-70 40 -66 0Z" fill="url(#' + p + 'iron)" stroke="#0a0c0e" stroke-width="6"/>';
    s += '<text x="0" y="-236" text-anchor="middle" font-family="' + FONT + '" font-size="52" font-weight="700" fill="#dfe6ea">Fe</text>';
    s += '<text x="0" y="-330" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#c9d2d6">左脚 · 铁（窑）</text>';
    if (stage >= 1) {
      /* 铁脚气泡与溶解 */
      s += '<g fill="rgba(230,250,250,.75)">' + [[-46, 6, 6], [44, 14, 5], [-30, 30, 4], [30, 38, 6], [56, -6, 4]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + (c[1] + 70) + '" r="' + c[2] + '"/>'; }).join('') + '</g>';
      if (stage >= 3) s += '<path d="M-66 20 q10 30 34 40 M66 22 q-12 28 -30 36" fill="none" stroke="#7fd6a8" stroke-width="8" opacity=".7"/>';
    }
    s += '</g>';
    /* 右脚：铜 Cu */
    s += '<g transform="translate(750 460)">';
    s += '<path d="M-58 -300 L58 -300 L66 0 Q70 40 0 44 Q-70 40 -66 0Z" fill="url(#' + p + 'copper)" stroke="#2a120a" stroke-width="6"/>';
    s += '<text x="0" y="-236" text-anchor="middle" font-family="' + FONT + '" font-size="52" font-weight="700" fill="#ffe0c8">Cu</text>';
    s += '<text x="0" y="-330" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#ffc9a0">右脚 · 铜（门）</text>';
    if (stage >= 3) {
      s += '<g fill="rgba(240,255,252,.9)">' + [[-44, 4, 8], [40, 10, 7], [-26, 30, 6], [26, 36, 7], [56, 24, 5], [-8, 46, 5], [10, 18, 4], [62, -4, 4], [-58, 22, 4]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + (c[1] + 70) + '" r="' + c[2] + '"/>'; }).join('') + '</g>';
    }
    s += '</g>';
    /* 中间空脚窝：两截断线 + 小灯 */
    s += '<g transform="translate(500 520)">';
    s += '<ellipse cx="0" cy="90" rx="92" ry="30" fill="#050408" stroke="#6a5a3a" stroke-width="5" stroke-dasharray="12 8"/>';
    s += '<circle cx="0" cy="-150" r="56" fill="#12100f" stroke="#3a3024" stroke-width="8"/>';
    if (stage >= 3) {
      s += '<circle cx="0" cy="-150" r="180" fill="url(#' + p + 'ghost)" opacity=".9"/>';
      s += '<circle cx="0" cy="-150" r="44" fill="#c8fff6"/><circle cx="0" cy="-150" r="24" fill="#ffffff"/>';
      s += '<g stroke="#c8fff6" stroke-width="5" opacity=".8" stroke-linecap="round"><path d="M0 -230 v-28 M0 -70 v28 M-80 -150 h-28 M80 -150 h28 M-58 -208 l-20 -20 M58 -208 l20 -20 M-58 -92 l-20 20 M58 -92 l20 20"/></g>';
    } else {
      s += '<circle cx="0" cy="-150" r="36" fill="#2a2620"/><path d="M-14 -150 q14 -12 28 0" fill="none" stroke="#6a6252" stroke-width="4"/>';
    }
    s += '<text x="0" y="-250" text-anchor="middle" font-family="' + FONT + '" font-size="34" fill="#bfeee7">空脚窝 · 第三只脚</text>';
    s += '</g>';
    /* 导线：两截断线 / 接上的铜线 */
    if (stage >= 3) {
      s += '<path d="M250 -300 Q250 -450 500 -470 Q750 -450 750 -300" fill="none" stroke="#e0905c" stroke-width="12" stroke-linecap="round"/>';
      s += '<path d="M250 -300 Q250 -450 500 -470 Q750 -450 750 -300" fill="none" stroke="rgba(255,220,180,.5)" stroke-width="4" stroke-dasharray="14 22"/>';
      s += '<g fill="#bfeee7"><circle cx="330" cy="-398" r="7"/><circle cx="420" cy="-442" r="7"/><circle cx="520" cy="-456" r="7"/><circle cx="620" cy="-436" r="7"/></g>';
      s += '<text x="500" y="-500" text-anchor="middle" font-family="' + FONT + '" font-size="30" fill="#ffe2b0">电子：Fe → 导线 → Cu ｜ 电流：Cu → Fe</text>';
    } else {
      s += '<path d="M250 -300 Q240 -380 320 -390" fill="none" stroke="#e0905c" stroke-width="10" stroke-linecap="round"/>';
      s += '<path d="M750 -300 Q760 -380 690 -392" fill="none" stroke="#e0905c" stroke-width="10" stroke-linecap="round"/>';
      s += '<path d="M332 -392 l14 -8 M678 -396 l14 -8" stroke="#050408" stroke-width="6"/>';
    }
    /* 候选用具（右后，略被面板遮） */
    s += '<g transform="translate(1060 700)" opacity=".9">';
    s += '<rect x="-120" y="-200" width="260" height="20" rx="6" fill="#3a2618"/><rect x="-100" y="-180" width="18" height="200" fill="#2a1a10"/><rect x="90" y="-180" width="18" height="200" fill="#2a1a10"/>';
    s += '<g transform="translate(-50 -90)"><rect x="-26" y="-70" width="52" height="130" rx="12" fill="rgba(200,230,230,.16)" stroke="rgba(220,240,240,.5)" stroke-width="3"/><rect x="-20" y="0" width="40" height="52" rx="8" fill="#bfe6e6" opacity=".55"/><rect x="-14" y="-84" width="28" height="16" rx="4" fill="#8a6c46"/></g>';
    s += '<g transform="translate(40 -90)"><rect x="-26" y="-70" width="52" height="130" rx="12" fill="rgba(200,230,230,.16)" stroke="rgba(220,240,240,.5)" stroke-width="3"/><rect x="-20" y="0" width="40" height="52" rx="8" fill="#d8d2c0" opacity=".5"/><rect x="-14" y="-84" width="28" height="16" rx="4" fill="#8a6c46"/></g>';
    s += '</g>';
    s += '<text x="500" y="940" text-anchor="middle" font-family="' + FONT + '" font-size="36" fill="#e8dcc4" letter-spacing="8">' + (stage === 0 ? '槽是空的：三只脚，缺一只' : stage === 1 ? '稀硫酸 H₂SO₄ → 2H⁺ + SO₄²⁻' : stage === 2 ? '铁脚作负极：Fe − 2e⁻ = Fe²⁺' : '闭合回路接上了：灯亮') + '</text>';
    s += '<g opacity=".8">' + speck(9401, 44, 100, 120, 1000, 880, 2.2, '#ffd58a', .12) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '终章实验：三足地炉原电池');
  };

  /* ══════════════ 9. 终章峰值：倒悬灶膛、姓名木片落成人形、三只脚齐张、炉底另一个自己 ══════════════ */
  A.f3Peak = function () {
    const p = P(), r = rng(9777);
    const NAMES = '周陈李王赵孙吴徐郑冯褚卫蒋沈韩杨朱秦尤许何吕施张孔曹严华金魏陶姜戚谢邹喻柏水窦章';
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="50%" r="76%"><stop offset="0" stop-color="#2e1d44"/><stop offset=".46" stop-color="#150e24"/><stop offset="1" stop-color="#030207"/></radialGradient>' +
      '<radialGradient id="' + p + 'maw" cx="50%" cy="50%" r="52%"><stop offset="0" stop-color="#160806"/><stop offset=".5" stop-color="#3e1408"/><stop offset=".82" stop-color="#e87a26"/><stop offset="1" stop-color="#f0b24a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'pool" cx="50%" cy="46%" r="56%"><stop offset="0" stop-color="#ffe2a6" stop-opacity=".82"/><stop offset=".24" stop-color="#e8932c" stop-opacity=".5"/><stop offset=".6" stop-color="#6e3410" stop-opacity=".36"/><stop offset="1" stop-color="#120805" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'beye" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".36" stop-color="#ffb03a"/><stop offset="1" stop-color="#c8452a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'cool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e0fffa" stop-opacity=".85"/><stop offset=".45" stop-color="#4fc0b0" stop-opacity=".4"/><stop offset="1" stop-color="#1a5a56" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1426"/><stop offset="1" stop-color="#05040a"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="540" rx="780" ry="460" fill="url(#' + p + 'violet)" opacity=".85"/>';
    /* 两侧拱券：一扇通门、一扇通窑 */
    s += '<g fill="none" stroke-width="10" opacity=".5"><path d="M40 720 V360 Q40 210 200 210 Q360 210 360 360 V720" stroke="#2a8f86"/><path d="M1240 720 V360 Q1240 210 1400 210 Q1560 210 1560 360 V720" stroke="#8a5a22"/></g>';
    s += '<ellipse cx="200" cy="480" rx="180" ry="250" fill="url(#' + p + 'cool)" opacity=".22"/><ellipse cx="1400" cy="480" rx="180" ry="250" fill="url(#' + p + 'gold)" opacity=".2"/>';
    /* 砖缝与壁龛里的姓名木片 */
    s += '<g stroke="#241a32" stroke-width="3" opacity=".5" fill="none">';
    for (let i = 0; i < 5; i++) { s += '<path d="M0 ' + (110 + i * 96) + ' H420 M1180 ' + (110 + i * 96) + ' H1600"/>'; }
    for (let i = 0; i < 4; i++) { s += '<path d="M' + (60 + i * 96) + ' 80 V640 M' + (1250 + i * 96) + ' 80 V640"/>'; }
    s += '</g>';
    /* 左壁木片：已烧黑的旧名；右壁木片：带火的红 */
    for (let i = 0; i < 22; i++) {
      const left = i < 11, k = left ? i : i - 11;
      const x = (left ? 56 : 1236) + (k % 4) * 88 + r() * 16, y = 112 + Math.floor(k / 4) * 150 + r() * 30;
      s += slip(p, x.toFixed(0), y.toFixed(0), 62, 112, (r() * 16 - 8).toFixed(1), NAMES[(i * 7 + 3) % NAMES.length], left ? false : true);
    }
    /* 倒悬灶膛：口朝下 */
    s += '<g>';
    s += '<ellipse cx="800" cy="330" rx="330" ry="120" fill="url(#' + p + 'maw)" opacity=".8" filter="url(#' + p + 'b20)"/>';
    s += '<path d="M456 -30 C 470 140 548 248 664 312 L936 312 C 1052 248 1130 140 1144 -30 Z" fill="#1c1018" stroke="#4a2c14" stroke-width="8"/>';
    s += '<path d="M500 20 C 530 140 590 220 690 274" fill="none" stroke="#c9a25a" stroke-width="5" opacity=".35"/>';
    s += '<path d="M1100 20 C 1070 140 1010 220 910 274" fill="none" stroke="#c9a25a" stroke-width="5" opacity=".35"/>';
    /* 灶膛箍 */
    s += '<path d="M512 150 Q 800 214 1088 150" fill="none" stroke="#3a2410" stroke-width="14" opacity=".8"/>';
    s += '<path d="M512 150 Q 800 214 1088 150" fill="none" stroke="#c9a25a" stroke-width="3" opacity=".45"/>';
    /* 膛口 */
    s += '<ellipse cx="800" cy="316" rx="240" ry="56" fill="#0a0404" stroke="#6a4a20" stroke-width="10"/>';
    s += '<ellipse cx="800" cy="320" rx="212" ry="44" fill="url(#' + p + 'maw)"/>';
    s += fl(740, 352, 1.5, '#ffb03a', '#fff0c0') + fl(800, 366, 1.9, '#ff8a2a', '#ffe2a0') + fl(862, 350, 1.4, '#ffb03a', '#fff0c0');
    /* 灶膛两侧吊链 */
    s += chain(p, 520, -10, 520, 210, 14) + chain(p, 1080, -10, 1080, 210, 14);
    s += '</g>';
    /* 从膛口泻下的姓名木片，落成一个人形 */
    for (let i = 0; i < 74; i++) {
      const t = i / 73;
      let x, y;
      if (t < 0.62) { const u = t / 0.62; y = 358 + u * 230; x = 800 + (r() - 0.5) * (260 - u * 120); }
      else { const u = (t - 0.62) / 0.38; y = 590 + u * 250; x = 800 + (r() - 0.5) * (196 - u * 40); }
      const top = i < 26;
      s += slip(p, x.toFixed(0), y.toFixed(0), 44 + r() * 16, 76 + r() * 22, (r() * 44 - 22).toFixed(1), top ? '' : (r() < 0.82 ? NAMES[Math.floor(r() * NAMES.length)] : ''), r() < 0.3);
    }
    /* 人形头脸：木片拼出的轮廓，眼窝里两点金 */
    s += '<ellipse cx="800" cy="608" rx="70" ry="78" fill="#0a0710" opacity=".7"/>';
    s += '<ellipse cx="772" cy="602" rx="20" ry="10" fill="url(#' + p + 'beye)"/><ellipse cx="830" cy="602" rx="20" ry="10" fill="url(#' + p + 'beye)"/>';
    s += '<ellipse cx="772" cy="602" rx="5" ry="3" fill="#fff6d8"/><ellipse cx="830" cy="602" rx="5" ry="3" fill="#fff6d8"/>';
    /* 一张发红的木片横在“脸”上：林昭 */
    s += '<g transform="translate(800 648) rotate(-4)"><rect x="-40" y="-56" width="80" height="112" rx="3" fill="#2a0c06" stroke="#c8452a" stroke-width="4"/><text x="0" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="58" font-weight="700" fill="#ffb07a">林</text><text x="0" y="52" text-anchor="middle" font-family="' + FONT + '" font-size="20" fill="#ff7a4a" letter-spacing="4">昭昭</text></g>';
    s += '<ellipse cx="800" cy="644" rx="96" ry="70" fill="url(#' + p + 'beye)" opacity=".35"/>';
    /* 地炉水面 */
    s += '<ellipse cx="800" cy="872" rx="620" ry="130" fill="#05040a"/>';
    s += '<ellipse cx="800" cy="872" rx="590" ry="116" fill="url(#' + p + 'water)"/>';
    s += '<ellipse cx="800" cy="880" rx="520" ry="104" fill="url(#' + p + 'pool)" opacity=".9"/>';
    s += '<g fill="none" stroke="rgba(255,220,160,.3)" stroke-width="3"><ellipse cx="800" cy="880" rx="330" ry="66"/><ellipse cx="800" cy="884" rx="470" ry="92"/></g>';
    /* 水面倒影：另一个自己 */
    s += '<g transform="translate(800 880)">';
    s += '<ellipse cx="0" cy="0" rx="154" ry="54" fill="#1a0c08" opacity=".78"/>';
    s += '<path d="M-140 2 Q-96 -52 0 -56 Q96 -52 140 2 Q72 44 0 46 Q-72 44 -140 2Z" fill="#3e180c" opacity=".7" stroke="#ffb03a" stroke-width="3" stroke-opacity=".45"/>';
    s += '<ellipse cx="-54" cy="-8" rx="30" ry="12" fill="url(#' + p + 'beye)"/><ellipse cx="54" cy="-8" rx="30" ry="12" fill="url(#' + p + 'beye)"/>';
    s += '<ellipse cx="-54" cy="-8" rx="7" ry="3.4" fill="#fff6d8"/><ellipse cx="54" cy="-8" rx="7" ry="3.4" fill="#fff6d8"/>';
    s += '<path d="M-34 20 Q0 34 34 20 Q0 44 -34 20Z" fill="#0a0404"/>';
    s += '</g>';
    /* 倒影的倒影：一缕缕上浮的光 */
    s += '<g opacity=".55">' + speck(9778, 40, 590, 720, 1010, 860, 2.6, '#ffd58a', .16) + '</g>';
    /* 三只铜脚：左、右、前，三张口同时张开 */
    s += '<ellipse cx="330" cy="800" rx="190" ry="38" fill="#000" opacity=".6"/>';
    s += '<ellipse cx="1270" cy="800" rx="190" ry="38" fill="#000" opacity=".6"/>';
    s += '<ellipse cx="800" cy="968" rx="230" ry="40" fill="#000" opacity=".65"/>';
    s += '<ellipse cx="330" cy="742" rx="140" ry="90" fill="#c8452a" opacity=".22" filter="url(#' + p + 'b20)"/>';
    s += '<ellipse cx="1270" cy="742" rx="140" ry="90" fill="#c8452a" opacity=".22" filter="url(#' + p + 'b20)"/>';
    s += foot(p, 330, 742, 1.9, -9, true);
    s += foot(p, 1270, 742, 1.9, 9, true);
    s += foot(p, 800, 896, 1.75, 0, true);
    s += fl(300, 690, 0.9, '#ffb03a', '#fff0c0', -8) + fl(360, 692, 0.8, '#ff8a2a', '#ffe2a0', 8);
    s += fl(1240, 690, 0.8, '#ff8a2a', '#ffe2a0', -8) + fl(1300, 692, 0.9, '#ffb03a', '#fff0c0', 8);
    s += fl(776, 846, 1.0, '#ffb03a', '#fff0c0', -6) + fl(824, 846, 1.0, '#ff8a2a', '#ffe2a0', 6);
    s += chain(p, 600, 330, 470, 640, 40) + chain(p, 1000, 330, 1130, 640, 40);
    /* 浮尘与灰 */
    s += '<g opacity=".7">' + speck(9779, 70, 0, 0, 1600, 1000, 2.2, '#ffd58a', .1) + speck(9780, 50, 0, 100, 1600, 900, 2.4, '#9ad8cc', .08) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '终章名场面：倒悬灶膛落尽姓名木片，三只铜脚张开如口，炉底水面映出另一个林昭');
  };

  /* ══════════════ 10. 炉主 · 三缺（锈名相 / 冷火相 / 炉心相） ══════════════ */
  A.f3Boss = function (phase) {
    phase = (phase === 'rust' || phase === 'cold' || phase === 'core') ? phase : 'rust';
    const p = P(), r = rng(phase === 'rust' ? 8101 : phase === 'cold' ? 8202 : 8303);
    const COLD = phase === 'cold', CORE = phase === 'core', RUST = phase === 'rust';
    const NAMES = '顾长庚周陈李王赵孙吴徐郑冯褚卫蒋沈韩杨朱秦许何吕施张';
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="48%" r="76%"><stop offset="0" stop-color="' + (COLD ? '#123a3e' : CORE ? '#402408' : '#2a1a2e') + '"/><stop offset=".5" stop-color="#0c0814"/><stop offset="1" stop-color="#020104"/></radialGradient>' +
      '<linearGradient id="' + p + 'robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0a12"/><stop offset=".45" stop-color="' + (COLD ? '#152c2e' : CORE ? '#2c1608' : '#2c1a14') + '"/><stop offset="1" stop-color="#060409"/></linearGradient>' +
      '<radialGradient id="' + p + 'core" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".26" stop-color="' + (COLD ? '#a8f0e4' : '#ffb03a') + '"/><stop offset=".6" stop-color="' + (COLD ? '#2f9a8e' : '#d8571e') + '" stop-opacity=".78"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'cool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e0fffa" stop-opacity=".8"/><stop offset=".45" stop-color="#4fc0b0" stop-opacity=".38"/><stop offset="1" stop-color="#1a5a56" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'aura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + (COLD ? '#7fe0d6' : '#ff9a3a') + '" stop-opacity=".5"/><stop offset=".55" stop-color="' + (COLD ? '#1f6e6a' : '#8a3410') + '" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + p + 'fl" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 背后光轮：炉压越满越亮 */
    s += '<ellipse cx="800" cy="520" rx="600" ry="470" fill="url(#' + p + 'aura)" opacity="' + (CORE ? '.95' : COLD ? '.7' : '.45') + '"/>';
    /* 天花垂链 */
    s += '<g fill="none" stroke="#2b2018" stroke-width="6" opacity=".75"><path d="M300 0 V300" stroke-dasharray="12 8"/><path d="M1300 0 V300" stroke-dasharray="12 8"/><path d="M560 0 V120" stroke-dasharray="12 8"/><path d="M1040 0 V120" stroke-dasharray="12 8"/></g>';
    /* 地台 */
    s += '<ellipse cx="800" cy="896" rx="620" ry="92" fill="#050308" opacity=".85"/>';
    s += '<ellipse cx="800" cy="890" rx="540" ry="72" fill="url(#' + (COLD ? p + 'cool' : p + 'core') + ')" opacity="' + (CORE ? '.7' : '.35') + '"/>';
    s += '<g class="f3-boss-fig">';
    /* 长袖双臂（垂在两侧，指节像香炉的耳） */
    s += '<path d="M664 316 C 556 360 486 470 456 568 L 512 600 C 548 502 608 424 694 382 Z" fill="url(#' + p + 'robe)" stroke="#08060c" stroke-width="6"/>';
    s += '<path d="M936 316 C 1044 360 1114 470 1144 568 L 1088 600 C 1052 502 992 424 906 382 Z" fill="url(#' + p + 'robe)" stroke="#08060c" stroke-width="6"/>';
    [-1, 1].forEach(function (sd) {
      const bx = 800 + sd * 300, by = 604;
      for (let i = 0; i < 4; i++) {
        s += '<path d="M' + (bx - sd * 10 + i * sd * 16) + ' ' + by + ' q' + (sd * 6 - i * sd * 3) + ' 36 ' + (sd * 4) + ' ' + (58 + (i === 1 ? 10 : 0)) + '" fill="none" stroke="' + (COLD ? '#9ad8d0' : '#b89058') + '" stroke-width="7" stroke-linecap="round" opacity=".85"/>';
      }
      s += '<ellipse cx="' + (bx - sd * 6) + '" cy="' + (by + 66) + '" rx="16" ry="10" fill="#1a0e0a"/>';
    });
    /* 袍身：上窄下阔，倒垂如一盏倒扣的钟 */
    s += '<path d="M800 172 C 664 184 590 284 566 430 L 512 828 Q 652 878 800 862 Q 948 878 1088 828 L 1034 430 C 1010 284 936 184 800 172 Z" fill="url(#' + p + 'robe)" stroke="#08060c" stroke-width="7"/>';
    /* 袍褶 */
    for (let i = 0; i < 9; i++) {
      const x = 560 + i * 60;
      s += '<path d="M' + (800 + (x - 800) * 0.42) + ' 300 Q' + x + ' 560 ' + (800 + (x - 800) * 1.06) + ' 850" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="6"/>';
    }
    /* 嵌在袍上的姓名木片：每个名字都是一片烧过的木 */
    const rows = [0, 1, 2, 3, 4, 5];
    let ni = 0;
    rows.forEach(function (row) {
      const y = 380 + row * 78, n = row < 2 ? 3 : 4 + (row > 3 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const x = 800 + (i - (n - 1) / 2) * 74 + (r() * 12 - 6);
        const ch = NAMES[ni % NAMES.length]; ni++;
        const hot = CORE ? true : (r() < (RUST ? 0.28 : 0.1));
        s += slip(p, x.toFixed(0), (y + r() * 14).toFixed(0), 52, 82, (r() * 18 - 9).toFixed(1), ch, hot);
      }
    });
    /* 三相纹样 */
    if (RUST) {
      /* 锈壳：大片 Fe₂O₃ 锈斑盖在袍上 */
      for (let i = 0; i < 18; i++) {
        const x = 540 + r() * 520, y = 300 + r() * 540, rw = 34 + r() * 62, rh = 22 + r() * 44;
        s += '<path d="M' + (x - rw) + ' ' + y + ' q' + (rw * .3) + ' ' + (-rh) + ' ' + (rw * 1.1) + ' ' + (-rh * .5) + ' q' + (rw * .8) + ' ' + (-rh * .2) + ' ' + (rw * .9) + ' ' + (rh * .6) + ' q' + (-rw * .4) + ' ' + (rh * .8) + ' ' + (-rw * 1.1) + ' ' + (rh * .4) + ' q' + (-rw * .6) + ' ' + (rh * .3) + ' ' + (-rw * .9) + ' ' + (-rh * .5) + 'Z" fill="' + (i % 3 === 0 ? '#d8742a' : i % 3 === 1 ? '#a8481c' : '#7a3416') + '" opacity="' + (0.3 + r() * 0.35).toFixed(2) + '"/>';
      }
      s += '<g opacity=".8">' + speck(8111, 46, 480, 240, 1120, 860, 3.2, '#e08a3a', .16) + '</g>';
    }
    if (COLD) {
      /* 冷火：蓝白磷火从袖口、袍角、肩头舔出来 */
      s += '<ellipse cx="800" cy="500" rx="360" ry="340" fill="url(#' + p + 'cool)" opacity=".4"/>';
      const spots = [[470, 556, 1.2, -12], [1130, 556, 1.2, 12], [560, 800, 1.4, -20], [1040, 800, 1.4, 20], [640, 320, 1.0, -10], [960, 320, 1.0, 10], [740, 820, 1.2, 0], [862, 822, 1.2, 0]];
      spots.forEach(function (q, i) {
        s += '<ellipse cx="' + q[0] + '" cy="' + (q[1] - 10) + '" rx="' + (86 * q[2]) + '" ry="' + (70 * q[2]) + '" fill="url(#' + p + 'cool)" opacity=".55" filter="url(#' + p + 'fl)"/>';
        s += fl(q[0], q[1], q[2] * 1.25, i % 2 ? '#9fe8de' : '#c8fff6', '#ffffff', q[3], .92);
      });
      s += '<g opacity=".55">' + speck(8222, 54, 420, 200, 1180, 880, 2.6, '#bff6ee', .18) + '</g>';
      /* 霜纹 */
      for (let i = 0; i < 10; i++) { const x = 520 + i * 58; s += '<path d="M' + x + ' 840 l' + (r() * 16 - 8) + ' -' + (60 + r() * 90) + '" stroke="#c8fff6" stroke-width="3" opacity=".35"/>'; }
    }
    if (CORE) {
      /* 炉心：胸口的倒悬灶膛裂开，金纹爬满全身 */
      s += '<ellipse cx="800" cy="480" rx="330" ry="320" fill="url(#' + p + 'core)" opacity=".6"/>';
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + r() * 0.3, len = 180 + r() * 240;
        s += '<path d="M800 470 L' + (800 + Math.cos(a) * 60).toFixed(0) + ' ' + (470 + Math.sin(a) * 60).toFixed(0) + ' L' + (800 + Math.cos(a + 0.12) * len * 0.6).toFixed(0) + ' ' + (470 + Math.sin(a + 0.12) * len * 0.6).toFixed(0) + ' L' + (800 + Math.cos(a - 0.05) * len).toFixed(0) + ' ' + (470 + Math.sin(a - 0.05) * len).toFixed(0) + '" fill="none" stroke="#ffb03a" stroke-width="' + (3 + r() * 3).toFixed(1) + '" opacity="' + (0.4 + r() * 0.4).toFixed(2) + '"/>';
      }
      /* 黑烟：不充分燃烧 */
      for (let i = 0; i < 6; i++) {
        s += '<ellipse cx="' + (760 + r() * 80).toFixed(0) + '" cy="' + (120 - i * 30) + '" rx="' + (70 + i * 26) + '" ry="' + (30 + i * 8) + '" fill="#0a0608" opacity="' + (0.34 - i * 0.04).toFixed(2) + '"/>';
      }
      s += '<g opacity=".8">' + speck(8333, 60, 420, 160, 1180, 880, 2.8, '#ffd58a', .2) + '</g>';
    }
    /* 胸口：倒悬的小灶膛（炉心） */
    s += '<g transform="translate(800 470)">';
    s += '<ellipse cx="0" cy="0" rx="' + (RUST ? 110 : 132) + '" ry="' + (RUST ? 118 : 140) + '" fill="url(#' + p + 'core)" opacity="' + (RUST ? '.34' : '.95') + '"/>';
    s += '<path d="M-84 -96 C -92 -10 -70 70 -34 110 L34 110 C 70 70 92 -10 84 -96 Z" fill="#0e0709" stroke="' + (COLD ? '#6ab8b0' : '#8a5a22') + '" stroke-width="7"/>';
    s += '<ellipse cx="0" cy="-92" rx="84" ry="22" fill="#050304" stroke="' + (COLD ? '#9fe8de' : '#c9a25a') + '" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="-50" rx="56" ry="86" fill="url(#' + p + 'core)" opacity="' + (RUST ? '.55' : '.95') + '"/>';
    s += fl(0, 30, RUST ? 0.7 : 1.15, COLD ? '#9fe8de' : '#ffb03a', COLD ? '#ffffff' : '#fff0c0');
    if (RUST) {
      /* 锈壳把炉心糊住一半 */
      s += '<path d="M-86 -70 q40 -38 86 -10 q48 -24 86 16 q-10 62 -46 84 q-40 -26 -84 -4 q-42 -28 -42 -86Z" fill="#a8481c" opacity=".62"/>';
      s += '<path d="M-60 -50 q30 -20 58 4 M10 -46 q34 -12 54 14" fill="none" stroke="#d8742a" stroke-width="5" opacity=".6"/>';
    }
    s += '</g>';
    /* 兜帽与头：一张倒垂的骨白脸 */
    s += '<path d="M800 132 C 716 138 666 196 660 282 C 700 300 740 292 800 286 C 860 292 900 300 940 282 C 934 196 884 138 800 132 Z" fill="' + (COLD ? '#1a3034' : '#1e1418') + '" stroke="#08060c" stroke-width="6"/>';
    s += '<ellipse cx="800" cy="226" rx="48" ry="60" fill="' + (COLD ? '#cfe6e2' : '#d8cdb6') + '"/>';
    /* 倒悬：眉眼在下、嘴在上？不——脸是正着的，但额上多一只竖眼（第三只眼） */
    s += '<ellipse cx="780" cy="238" rx="11" ry="7" fill="#0a0606"/><ellipse cx="820" cy="238" rx="11" ry="7" fill="#0a0606"/>';
    s += '<circle cx="780" cy="238" r="3.4" fill="' + (COLD ? '#bff6ee' : '#ffb03a') + '"/><circle cx="820" cy="238" r="3.4" fill="' + (COLD ? '#bff6ee' : '#ffb03a') + '"/>';
    s += '<path d="M782 262 Q800 252 818 262 Q800 270 782 262Z" fill="#1a0a08"/>';
    s += '<path d="M800 180 Q792 198 800 208 Q808 198 800 180Z" fill="' + (COLD ? '#7fe0d6' : '#ffb03a') + '"/>';
    s += '<circle cx="800" cy="200" r="6" fill="' + (COLD ? '#e8fffb' : '#fff0c8') + '"/>';
    if (CORE) s += '<path d="M762 226 l10 -8 l-4 12 M842 232 l-12 8 l6 -12" stroke="#c8452a" stroke-width="3" fill="none" opacity=".8"/>';
    /* 青铜额箍：三枚缺了一枚的钉 */
    s += '<path d="M754 190 Q800 172 846 190" fill="none" stroke="#c9a25a" stroke-width="12"/>';
    s += '<circle cx="770" cy="184" r="5" fill="#8a6a34"/><circle cx="800" cy="178" r="5" fill="#8a6a34"/><circle cx="830" cy="184" r="5" fill="none" stroke="#8a6a34" stroke-width="2" stroke-dasharray="3 3"/>';
    /* 兜帽垂下的链条 */
    s += chain(p, 660, 282, 600, 420, 20) + chain(p, 940, 282, 1000, 420, 20);
    /* 三只脚：左铜、右铁，中间是空的脚窝——那是他的嘴 */
    s += foot(p, 650, 800, 1.18, -6, true, 'url(#' + p + 'bronze)');
    s += foot(p, 950, 800, 1.18, 6, true, 'url(#' + p + 'iron)');
    s += '<g transform="translate(800 828)">';
    s += '<ellipse cx="0" cy="0" rx="66" ry="30" fill="#050307" stroke="' + (COLD ? '#4fa8a0' : CORE ? '#c9a25a' : '#5a3a1c') + '" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="0" rx="46" ry="18" fill="url(#' + p + 'core)" opacity="' + (RUST ? '.3' : '.9') + '"/>';
    if (CORE) s += fl(0, 8, 0.9, '#ffb03a', '#fff0c0');
    s += '</g>';
    s += '</g>';
    /* 前景雾与暗角 */
    s += '<g filter="url(#' + p + 'b20)" opacity="' + (COLD ? '.35' : '.22') + '"><ellipse cx="220" cy="900" rx="360" ry="80" fill="' + (COLD ? '#4fa8a0' : '#3a1a10') + '"/><ellipse cx="1380" cy="900" rx="360" ry="80" fill="' + (COLD ? '#4fa8a0' : '#3a1a10') + '"/></g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return '<svg class="art boss-svg f3-boss-svg" data-phase="' + phase + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三缺 · ' + (RUST ? '锈名相' : COLD ? '冷火相' : '炉心相') + '">' + s + '</svg>';
  };

  /* ══════════════ 11. 炉前选择：三块铜牌，三条路 ══════════════ */
  A.f3Choice = function () {
    const p = P(), r = rng(9911);
    let s = '<defs>' + defs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="42%" r="76%"><stop offset="0" stop-color="#3a2210"/><stop offset=".46" stop-color="#170e16"/><stop offset="1" stop-color="#040307"/></radialGradient>' +
      '<radialGradient id="' + p + 'mouth" cx="50%" cy="46%" r="52%"><stop offset="0" stop-color="#100604"/><stop offset=".52" stop-color="#4a1808"/><stop offset=".84" stop-color="#e8922a"/><stop offset="1" stop-color="#f0b24a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b26a"/><stop offset=".22" stop-color="#8a6a34"/><stop offset=".7" stop-color="#4a3418"/><stop offset="1" stop-color="#241608"/></linearGradient>' +
      '<radialGradient id="' + p + 'lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2c0" stop-opacity=".95"/><stop offset=".4" stop-color="#ffb03a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb03a" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="420" rx="700" ry="420" fill="url(#' + p + 'violet)" opacity=".7"/>';
    /* 背后的地炉口：一张半闭的火嘴 */
    s += '<ellipse cx="800" cy="430" rx="470" ry="330" fill="url(#' + p + 'mouth)" opacity=".85" filter="url(#' + p + 'b20)"/>';
    s += '<path d="M360 620 C 380 360 560 190 800 190 C 1040 190 1220 360 1240 620Z" fill="#120a0c" stroke="#3a2412" stroke-width="10"/>';
    s += '<ellipse cx="800" cy="560" rx="300" ry="96" fill="#080405" stroke="#6a4a20" stroke-width="8"/>';
    s += '<ellipse cx="800" cy="566" rx="262" ry="74" fill="url(#' + p + 'mouth)"/>';
    s += fl(740, 600, 1.8, '#ffb03a', '#fff0c0') + fl(800, 616, 2.2, '#ff8a2a', '#ffe2a0') + fl(864, 600, 1.8, '#ffb03a', '#fff0c0');
    s += '<g opacity=".75">' + speck(9912, 44, 560, 380, 1040, 620, 2.4, '#ffd58a', .16) + '</g>';
    /* 台面 */
    s += '<path d="M0 720 L1600 720 L1600 1000 L0 1000Z" fill="#100c14"/>';
    s += '<path d="M0 720 L1600 720" stroke="#4a3a26" stroke-width="6"/>';
    s += '<g stroke="#241c22" stroke-width="3" opacity=".8"><path d="M0 790 H1600 M0 870 H1600 M0 950 H1600"/></g>';
    /* 三块铜牌 */
    const X = [330, 800, 1270];
    const T = [['填', '名'], ['熄', '炉'], ['还', '火']];
    const SUB = ['把名字刻上第三块牌', '拔闸，断掉三足的回流', '把她从炉心里接出来'];
    for (let i = 0; i < 3; i++) {
      const x = X[i];
      s += '<g transform="translate(' + x + ' 0)">';
      s += '<ellipse cx="0" cy="866" rx="150" ry="26" fill="#000" opacity=".6"/>';
      s += '<path d="M-118 860 L-104 520 Q0 470 104 520 L118 860Z" fill="url(#' + p + 'plate)" stroke="#1c1208" stroke-width="7"/>';
      s += '<path d="M-118 860 L-104 520 Q0 470 104 520 L118 860" fill="none" stroke="#f0d090" stroke-width="2" opacity=".4"/>';
      /* 牌首的小纹 */
      if (i === 0) s += '<path d="M-24 548 h48 v34 h-48Z" fill="none" stroke="#2a1a0a" stroke-width="4" opacity=".7"/>';
      if (i === 1) s += '<path d="M0 520 V548 M-28 556 H28" stroke="#2a1a0a" stroke-width="6" opacity=".7"/><circle cx="0" cy="540" r="9" fill="#2a1a0a" opacity=".7"/>';
      if (i === 2) s += fl(0, 544, 0.62, '#ffd58a', '#fff6d8', 0, .95) + '<ellipse cx="0" cy="522" rx="52" ry="40" fill="url(#' + p + 'lamp)" opacity=".8"/>';
      s += '<text x="0" y="680" text-anchor="middle" font-family="' + FONT + '" font-size="98" font-weight="700" fill="#1c1006" opacity=".7">' + T[i][0] + '</text>';
      s += '<text x="-3" y="676" text-anchor="middle" font-family="' + FONT + '" font-size="98" font-weight="700" fill="#f4dca4">' + T[i][0] + '</text>';
      s += '<text x="0" y="792" text-anchor="middle" font-family="' + FONT + '" font-size="92" font-weight="700" fill="#1c1006" opacity=".7">' + T[i][1] + '</text>';
      s += '<text x="-3" y="788" text-anchor="middle" font-family="' + FONT + '" font-size="92" font-weight="700" fill="#f4dca4">' + T[i][1] + '</text>';
      s += '</g>';
      s += '<text x="' + x + '" y="928" text-anchor="middle" font-family="' + FONT + '" font-size="27" fill="#c9b792" letter-spacing="3">' + SUB[i] + '</text>';
    }
    /* 台角：一截熄灭的灯芯与旧火镰 */
    s += '<g transform="translate(120 880)" opacity=".8"><rect x="-44" y="-14" width="88" height="24" rx="4" fill="#3a2a1a"/><path d="M-44 -2 q44 -22 88 0 q-44 16 -88 0Z" fill="url(#' + p + 'iron)"/><path d="M-30 -34 q30 -16 60 0" fill="none" stroke="#6a5a4a" stroke-width="3"/></g>';
    s += '<g opacity=".8"><ellipse cx="1480" cy="890" rx="70" ry="26" fill="#000" opacity=".5"/><rect x="1432" y="850" width="96" height="36" rx="6" fill="#2a1d16" stroke="#4a3424" stroke-width="3"/><ellipse cx="1480" cy="850" rx="48" ry="12" fill="#1a1210"/></g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)" opacity=".9"/>';
    return wrap(s, '0 0 1600 1000', '炉前选择：三块铜牌，填名、熄炉、还火');
  };

  /* ══════════════ 12. 终章结局：还火（return） / 熄炉（stove） ══════════════ */
  A.f3End = function (kind) {
    kind = kind === 'stove' ? 'stove' : 'return';
    const p = P(), r = rng(kind === 'stove' ? 9931 : 9921);
    if (kind === 'return') {
      /* 还火：三只脚同时亮，三条回流倒转，蓝火归位，晨光从石阶漏下来 */
      let s = '<defs>' + defs(p) +
        '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="76%"><stop offset="0" stop-color="#25384a"/><stop offset=".44" stop-color="#111a2a"/><stop offset="1" stop-color="#04060c"/></radialGradient>' +
        '<radialGradient id="' + p + 'cool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f0fffc" stop-opacity=".95"/><stop offset=".32" stop-color="#8fe6da" stop-opacity=".6"/><stop offset="1" stop-color="#2a8f86" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + p + 'warm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2c8" stop-opacity=".95"/><stop offset=".42" stop-color="#ffc266" stop-opacity=".5"/><stop offset="1" stop-color="#ffb03a" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="' + p + 'dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="' + p + 'floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#243040"/><stop offset="1" stop-color="#070a10"/></linearGradient>' +
        '</defs>';
      s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
      /* 左上石阶，晨光斜切进来 */
      s += '<g transform="translate(0 0)"><path d="M0 0 H360 L180 420 H0Z" fill="url(#' + p + 'dawn)" opacity=".55"/><path d="M0 0 H260 L0 360Z" fill="#ffe9b8" opacity=".3"/></g>';
      s += '<g fill="none" stroke="#3a4a5c" stroke-width="5" opacity=".7"><path d="M40 70 H300 M40 140 H280 M40 210 H250 M40 280 H220"/></g>';
      /* 拱顶砖纹 */
      s += '<g fill="none" stroke="#1e2a3a" stroke-width="3" opacity=".6">';
      for (let i = 0; i < 4; i++) s += '<path d="M420 ' + (120 + i * 110) + ' Q800 ' + (40 + i * 110) + ' 1180 ' + (120 + i * 110) + '"/>';
      s += '<path d="M560 60 V520 M800 30 V500 M1040 60 V520" opacity=".6"/></g>';
      /* 地面 */
      s += '<rect x="0" y="690" width="1600" height="310" fill="url(#' + p + 'floor)"/>';
      s += '<path d="M0 690 H1600" stroke="#5a6a7c" stroke-width="5"/>';
      /* 三条回流：倒着流回三只脚 */
      const chans = [[280, '#bfeee6'], [800, '#e8c88a'], [1320, '#8fd8cc']];
      chans.forEach(function (c, i) {
        const x = c[0];
        s += '<path d="M' + x + ' 990 C ' + (x - 40) + ' 860 ' + (x + 60) + ' 780 ' + x + ' 700" fill="none" stroke="' + c[1] + '" stroke-width="16" opacity=".22" filter="url(#' + p + 'b8)"/>';
        s += '<path d="M' + x + ' 990 C ' + (x - 40) + ' 860 ' + (x + 60) + ' 780 ' + x + ' 700" fill="none" stroke="' + c[1] + '" stroke-width="5" opacity=".85" stroke-dasharray="26 18"/>';
        /* 逆流的箭头 */
        for (let k = 0; k < 3; k++) {
          const yy = 940 - k * 78, xx = x + (yy < 850 ? 22 : -14);
          s += '<path d="M' + (xx - 12) + ' ' + yy + ' l12 -20 l12 20" fill="none" stroke="' + c[1] + '" stroke-width="5" stroke-linecap="round" opacity=".9"/>';
        }
      });
      /* 三只脚：全部站定，脚口含着一朵安静的蓝火 */
      const FX = [280, 800, 1320], FS = [1.7, 2.0, 1.7], FR = [-8, 0, 8];
      for (let i = 0; i < 3; i++) {
        const x = FX[i], sc = FS[i], y = 800 - (i === 1 ? 20 : 0);
        s += '<ellipse cx="' + x + '" cy="' + (y + 54 * sc) + '" rx="' + (110 * sc) + '" ry="' + (22 * sc) + '" fill="#000" opacity=".5"/>';
        s += '<ellipse cx="' + x + '" cy="' + (y - 60 * sc) + '" rx="' + (170 * sc) + '" ry="' + (180 * sc) + '" fill="url(#' + p + 'cool)" opacity=".5"/>';
        s += foot(p, x, y, sc, FR[i], true, 'url(#' + p + (i === 1 ? 'iron' : 'bronze') + ')');
        s += fl(x, y - 34 * sc, 0.9 * sc, '#a8f0e4', '#ffffff', 0, .95);
        s += '<ellipse cx="' + x + '" cy="' + (y - 90 * sc) + '" rx="' + (44 * sc) + '" ry="' + (64 * sc) + '" fill="url(#' + p + 'cool)" opacity=".85"/>';
      }
      /* 中央地炉：火已经归位，水面平得像镜子 */
      s += '<ellipse cx="800" cy="690" rx="460" ry="70" fill="#0a1420"/>';
      s += '<ellipse cx="800" cy="690" rx="440" ry="60" fill="url(#' + p + 'cool)" opacity=".55"/>';
      s += '<ellipse cx="800" cy="690" rx="300" ry="34" fill="none" stroke="rgba(230,255,250,.45)" stroke-width="3"/>';
      /* 白气暖光：像有人在底下点了一盏小灯 */
      s += '<ellipse cx="800" cy="600" rx="240" ry="180" fill="url(#' + p + 'warm)" opacity=".55"/>';
      /* 上升的暖点 */
      s += speck(9923, 46, 200, 300, 1400, 900, 2.6, '#bfeee6', .22);
      s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)" opacity=".8"/>';
      return wrap(s, '0 0 1600 1000', '终章结局·还火：三只铜脚同时站稳，三条回流倒转，蓝火归位');
    }
    /* 熄炉：炉心熄了，骨白的木片落了一地，头顶裂开一道天光，小燧成了檐下的一盏暖灯 */
    let s = '<defs>' + defs(p) +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1424"/><stop offset=".3" stop-color="#182238"/><stop offset=".62" stop-color="#2a2a3c"/><stop offset="1" stop-color="#07080e"/></linearGradient>' +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd6f0"/><stop offset=".55" stop-color="#f6e2c0"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient>' +
      '<linearGradient id="' + p + 'beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeccb" stop-opacity=".7"/><stop offset="1" stop-color="#ffeccb" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="' + p + 'lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8" stop-opacity="1"/><stop offset=".3" stop-color="#ffcf6e" stop-opacity=".75"/><stop offset="1" stop-color="#ffb03a" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 头顶裂缝：地炉熄了，屋顶裂开，天光落下来 */
    s += '<path d="M520 0 L700 0 L660 110 L880 160 L820 300 L960 420 L640 420 L700 290 L470 220 L560 110Z" fill="url(#' + p + 'sky)" opacity=".92"/>';
    s += '<path d="M520 0 L700 0 L660 110 L880 160 L820 300 L960 420 L640 420 L700 290 L470 220 L560 110Z" fill="none" stroke="#ffe9c4" stroke-width="6" opacity=".5"/>';
    s += '<path d="M600 40 L560 1000 L1040 1000 L900 60Z" fill="url(#' + p + 'beam)" opacity=".5"/>';
    s += '<path d="M640 200 L520 1000 L800 1000 L780 280Z" fill="url(#' + p + 'beam)" opacity=".35"/>';
    /* 残破的拱墙 */
    s += '<g fill="none" stroke="#1a2234" stroke-width="4" opacity=".7"><path d="M0 300 Q300 120 520 90 M1600 300 Q1300 120 1040 90 M0 460 Q300 300 420 300 M1600 460 Q1300 300 1220 300"/></g>';
    /* 两侧空了的木片壁龛：灰白的片，字已经褪了 */
    for (let i = 0; i < 16; i++) {
      const left = i < 8, k = left ? i : i - 8;
      const x = (left ? 70 : 1370) + (k % 3) * 80 + r() * 14, y = 240 + Math.floor(k / 3) * 140 + r() * 24;
      s += '<g opacity=".8">' + slip(p, x.toFixed(0), y.toFixed(0), 52, 94, (r() * 18 - 9).toFixed(1), '') + '</g>';
    }
    /* 地面：灰白，冷，落满烧过的木片 */
    s += '<path d="M0 700 L1600 700 L1600 1000 L0 1000Z" fill="#1a1e28"/>';
    s += '<path d="M0 700 L1600 700" stroke="#4a5468" stroke-width="5"/>';
    s += '<ellipse cx="800" cy="700" rx="470" ry="66" fill="#141822" stroke="#3a4456" stroke-width="4"/>';
    /* 熄掉的炉：水面死黑，只映着天光 */
    s += '<ellipse cx="800" cy="700" rx="430" ry="54" fill="#0a0e18"/>';
    s += '<ellipse cx="800" cy="700" rx="300" ry="30" fill="#ffeccb" opacity=".2"/>';
    /* 三只脚：脚口合上，火没了，冷得像三口空锅 */
    [300, 800, 1300].forEach(function (x, i) {
      const sc = i === 1 ? 1.85 : 1.6, rot = i === 0 ? -8 : i === 2 ? 8 : 0, y = 796 - (i === 1 ? 16 : 0);
      s += '<ellipse cx="' + x + '" cy="' + (y + 54 * sc) + '" rx="' + (108 * sc) + '" ry="' + (20 * sc) + '" fill="#000" opacity=".5"/>';
      s += foot(p, x, y, sc, rot, false, '#55565c');
    });
    /* 满地木片，和从裂缝里飘下来的灰 */
    for (let i = 0; i < 22; i++) {
      const x = 60 + r() * 1480, y = 760 + r() * 210;
      s += '<g opacity="' + (0.4 + r() * 0.4).toFixed(2) + '">' + slip(p, x.toFixed(0), y.toFixed(0), 40 + r() * 14, 18 + r() * 8, (r() * 50 - 25).toFixed(1), '') + '</g>';
    }
    for (let i = 0; i < 20; i++) {
      const x = 480 + r() * 640, y = 80 + r() * 600;
      s += slip(p, x.toFixed(0), y.toFixed(0), 26, 52, (r() * 70 - 35).toFixed(1), '', false).replace('<g ', '<g opacity="' + (0.28 + r() * 0.3).toFixed(2) + '" ');
    }
    /* 小燧：一盏暖黄的小灯，悬在炉的右上 */
    s += '<g transform="translate(1010 470)">';
    s += '<ellipse cx="0" cy="0" rx="210" ry="210" fill="url(#' + p + 'lamp)" opacity=".7"/>';
    s += '<path d="M0 30 Q-8 -10 0 -40" fill="none" stroke="#c9b792" stroke-width="3"/>';
    s += '<rect x="-22" y="-10" width="44" height="58" rx="10" fill="rgba(255,240,200,.22)" stroke="#e8d2a0" stroke-width="4"/>';
    s += fl(0, 44, 0.9, '#ffcf6e', '#fff6d8');
    s += '<ellipse cx="0" cy="22" rx="60" ry="60" fill="url(#' + p + 'lamp)" opacity=".6"/>';
    s += '<rect x="-26" y="46" width="52" height="12" rx="3" fill="#c9a25a"/>';
    s += '</g>';
    /* 檐下挂着的铜火镰：旧火种，留着 */
    s += '<g transform="translate(300 380)" opacity=".9"><path d="M0 -110 V-70" stroke="#6a5a4a" stroke-width="4"/><rect x="-40" y="-70" width="80" height="24" rx="4" fill="#2a1d16" stroke="#4a3424" stroke-width="3"/><path d="M-40 -58 q40 -26 80 0 q-40 18 -80 0Z" fill="url(#' + p + 'iron)"/><path d="M-28 -96 q28 -14 56 0" fill="none" stroke="#c9a25a" stroke-width="3"/></g>';
    s += '<g opacity=".7">' + speck(9932, 50, 100, 80, 1500, 900, 2.4, '#fff0d0', .14) + '</g>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)" opacity=".72"/>';
    return wrap(s, '0 0 1600 1000', '终章结局·熄炉：炉火熄灭，天光从裂缝落下，小燧化作一盏暖黄小灯');
  };
})();
