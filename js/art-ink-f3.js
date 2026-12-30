/* c20 美术升级 · 终章《第七页 · 最后一夜》守关怪重绘 —— 「第七页」成精 / 多面归炉神
   旧纸为身、撕边为衣、墨字书脊为骨；翻飞的书页成脸、字纹化手、红墨滴血、炉火为心；
   身上串着前十一夜守夜器物的碎片：铜门环、白垩、破镜、齿轮、盐井环、花、坛、炉塔。
   三态：rust 锈名相 / cold 冷火相 / core 炉心相。原创手绘墨线，无外链素材。
   覆盖 art-f3.js 的 A.f3Boss（保留 .f3-boss-svg / .f3-boss-fig / data-phase / aria-label）。 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const K = A.ink;
  const C = K.C, N = K.N;

  /* 书页上的墨字线（抽象字纹） */
  function textLines(seed, w, n, gap, col, op, sw) {
    const r = K.rng(seed); let d = '';
    for (let i = 0; i < n; i++) {
      const ww = w * (.42 + r() * .5);
      d += 'M5 ' + N(i * gap) + ' h' + N(ww) + ' ';
      if (r() > .55) d += 'M' + N(5 + ww * .46) + ' ' + N(i * gap) + ' v' + N(gap * .62) + ' ';
    }
    return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + (sw || 3) + '" fill="none" stroke-linecap="round" opacity="' + (op === undefined ? .6 : op) + '"/>';
  }

  /* 抽象字纹：几笔横竖撇捺组成一个字/符 */
  function glyph(seed, x, y, s, col, sw, op, rot) {
    const r = K.rng(seed); let d = '', hr = '';
    for (let i = 0; i < 4; i++) {
      const yy = y - s / 2 + (i + .5) * s / 4 + (r() - .5) * s * .06;
      const x0 = x - s * (.3 + r() * .14), x1 = x + s * (.26 + r() * .18);
      if (i % 2 === 0) hr += 'M' + N(x0) + ' ' + N(yy) + ' H' + N(x1) + ' ';
      else hr += 'M' + N(x - s * .05) + ' ' + N(yy - 2) + ' L' + N(x + s * .08) + ' ' + N(yy + s * .1) + ' ';
    }
    d = 'M' + N(x - s * .04) + ' ' + N(y - s * .54) + ' V' + N(y + s * .54) + ' ' + hr;
    return '<g' + (rot ? ' transform="rotate(' + rot + ' ' + N(x) + ' ' + N(y) + ')"' : '') + '><path d="' + d + '" stroke="' + col + '" stroke-width="' + (sw || 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op === undefined ? .9 : op) + '"/></g>';
  }

  /* 撕边纸页：底边参差 */
  function sheet(x, y, w, h, rot, fill, edge, op, sw) {
    const d = 'M0 0 H' + N(w) + ' V' + N(h * .84) +
      ' l' + N(-w * .08) + ' ' + N(h * .09) + ' l' + N(-w * .11) + ' ' + N(-h * .07) +
      ' l' + N(-w * .1) + ' ' + N(h * .1) + ' l' + N(-w * .12) + ' ' + N(-h * .06) +
      ' l' + N(-w * .13) + ' ' + N(h * .08) + ' l' + N(-w * .13) + ' ' + N(-h * .09) +
      ' l' + N(-w * .12) + ' ' + N(h * .06) + ' l' + N(-w * .11) + ' ' + N(-h * .07) + ' Z';
    return '<g transform="translate(' + N(x) + ' ' + N(y) + ') rotate(' + N(rot) + ')"><path d="' + d + '" fill="' + fill + '" fill-opacity="' + (op === undefined ? 1 : op) + '" stroke="' + (edge || C.ink) + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round"/></g>';
  }

  /* 墨线手指（字纹化手）：一笔弯过来的长指 */
  function finger(x, y, ang, len, w, col, op) {
    const a = ang * Math.PI / 180;
    const mx = x + Math.cos(a) * len * .52 + Math.cos(a + .55) * len * .14;
    const my = y + Math.sin(a) * len * .52 + Math.sin(a + .55) * len * .14;
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    return '<path d="M' + N(x) + ' ' + N(y) + ' Q' + N(mx) + ' ' + N(my) + ' ' + N(ex) + ' ' + N(ey) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + (op === undefined ? 1 : op) + '"/>';
  }

  /* 翅页：从背后斜着张开的一叠纸 */
  function wingLeaf(ang, len, wd, fill, op) {
    return '<g transform="translate(800 470) rotate(' + N(ang) + ')">' +
      '<path d="M' + N(-wd / 2) + ' 0 L' + N(-wd / 2 - wd * .12) + ' ' + N(-len * .96) + ' l' + N(wd * .13) + ' ' + N(-len * .06) + ' l' + N(wd * .1) + ' ' + N(len * .08) + ' l' + N(wd * .11) + ' ' + N(-len * .07) + ' l' + N(wd * .12) + ' ' + N(len * .06) + ' l' + N(wd * .1) + ' ' + N(-len * .09) + ' l' + N(wd * .08) + ' ' + N(len * .07) + ' L' + N(wd / 2) + ' 0 Z" fill="' + fill + '" fill-opacity="' + op + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>' +
      '</g>';
  }

  /* 归炉神身上的旧物碎片：门环 / 白垩 / 破镜 / 齿轮 / 盐井 / 花 / 坛 / 炉塔 */
  function relic(kind, x, y, s, tone, ink) {
    let g = '<g transform="translate(' + N(x) + ' ' + N(y) + ') scale(' + s + ')">';
    g += '<circle cx="0" cy="4" r="26" fill="#0c0906" opacity=".55"/>';
    if (kind === 'ring') {
      g += '<circle cx="0" cy="0" r="19" fill="none" stroke="' + ink + '" stroke-width="10"/><circle cx="0" cy="0" r="19" fill="none" stroke="' + tone + '" stroke-width="5"/>';
      g += '<circle cx="0" cy="-19" r="8" fill="' + tone + '" stroke="' + ink + '" stroke-width="3.4"/><circle cx="-4" cy="-20" r="1.8" fill="' + ink + '"/><circle cx="4" cy="-20" r="1.8" fill="' + ink + '"/><path d="M-3 -15 h6" stroke="' + ink + '" stroke-width="2"/>';
    } else if (kind === 'chalk') {
      g += '<path d="M-16 10 L-8 -16 L10 -18 L18 2 L8 18 L-8 16 Z" fill="#e4dcc6" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><path d="M-8 -16 L2 -2 L18 2 M2 -2 L-4 15" fill="none" stroke="#8f8468" stroke-width="2.4"/>';
    } else if (kind === 'mirror') {
      g += '<path d="M0 -20 A18 20 0 0 0 0 20 Z" fill="' + tone + '" stroke="' + ink + '" stroke-width="4"/><path d="M2 -20 A18 20 0 0 1 2 20 Z" fill="#6f7a7d" stroke="' + ink + '" stroke-width="4"/><path d="M1 -18 L-4 -4 L3 2 L-2 18" fill="none" stroke="' + ink + '" stroke-width="2.4"/>';
    } else if (kind === 'gear') {
      g += '<path d="M0 -21 l5 5 6 -3 2 6 7 1 -1 7 5 5 -5 5 1 7 -7 1 -2 6 -6 -3 -5 5 -5 -5 -6 3 -2 -6 -7 -1 1 -7 -5 -5 5 -5 -1 -7 7 -1 2 -6 6 3 Z" fill="' + tone + '" stroke="' + ink + '" stroke-width="3.6" stroke-linejoin="round"/><circle cx="0" cy="0" r="7" fill="#0c0906" stroke="' + ink + '" stroke-width="3"/>';
    } else if (kind === 'salt') {
      g += '<ellipse cx="0" cy="0" rx="20" ry="13" fill="none" stroke="' + ink + '" stroke-width="9"/><ellipse cx="0" cy="0" rx="20" ry="13" fill="none" stroke="' + tone + '" stroke-width="4.4"/><ellipse cx="0" cy="0" rx="10" ry="6" fill="none" stroke="' + tone + '" stroke-width="3.4"/><path d="M-5 -14 l4 -6 l5 5 l-4 5 Z" fill="#eef4f2" stroke="' + ink + '" stroke-width="2.4"/>';
    } else if (kind === 'flower') {
      for (let i = 0; i < 5; i++) g += '<ellipse cx="0" cy="-12" rx="6" ry="10" fill="' + tone + '" stroke="' + ink + '" stroke-width="3" transform="rotate(' + (i * 72) + ' 0 0)"/>';
      g += '<circle cx="0" cy="0" r="5" fill="#e0a43f" stroke="' + ink + '" stroke-width="2.6"/>';
    } else if (kind === 'jar') {
      g += '<path d="M-9 -18 h18 v6 q9 6 9 16 q0 12 -18 12 q-18 0 -18 -12 q0 -10 9 -16 Z" fill="' + tone + '" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -8 q12 6 24 0" fill="none" stroke="' + ink + '" stroke-width="2.4"/>';
    } else if (kind === 'tower') {
      g += '<path d="M-15 10 h30 l-4 -10 h-22 Z M-11 0 h22 l-3 -10 h-16 Z M-7 -10 h14 l-2 -9 h-10 Z M-2 -19 h4 v-6 h-4 Z" fill="' + tone + '" stroke="' + ink + '" stroke-width="3.4" stroke-linejoin="round"/><circle cx="0" cy="2" r="2.6" fill="' + C.amber + '"/>';
    }
    g += '</g>';
    return g;
  }

  /* 小脸页：翻飞书页里侧脸上的一只眼 / 嘴 */
  function miniFace(x, y, rot, w, h, fill, eyeCol, phase) {
    let g = '<g transform="translate(' + N(x) + ' ' + N(y) + ') rotate(' + N(rot) + ')">';
    g += '<path d="M' + N(-w / 2) + ' ' + N(-h / 2) + ' H' + N(w / 2) + ' V' + N(h * .32) + ' l' + N(-w * .1) + ' ' + N(h * .1) + ' l' + N(-w * .14) + ' ' + N(-h * .07) + ' l' + N(-w * .16) + ' ' + N(h * .1) + ' l' + N(-w * .15) + ' ' + N(-h * .06) + ' l' + N(-w * .15) + ' ' + N(h * .05) + ' l' + N(-w * .1) + ' ' + N(-h * .04) + ' Z" fill="' + fill + '" stroke="' + C.ink + '" stroke-width="4.5" stroke-linejoin="round"/>';
    if (phase === 'cold') {
      g += '<ellipse cx="' + N(-w * .18) + '" cy="' + N(-h * .1) + '" rx="' + N(w * .1) + '" ry="' + N(h * .09) + '" fill="#eaf7f4" stroke="' + C.ink + '" stroke-width="3"/>';
      g += '<path d="M' + N(-w * .08) + ' ' + N(h * .16) + ' H' + N(w * .22) + '" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round"/>';
    } else {
      g += '<ellipse cx="' + N(-w * .18) + '" cy="' + N(-h * .1) + '" rx="' + N(w * .11) + '" ry="' + N(h * .08) + '" fill="' + eyeCol + '" stroke="' + C.ink + '" stroke-width="3"/>';
      g += '<path d="M' + N(-w * .06) + ' ' + N(h * .18) + ' q' + N(w * .12) + ' ' + N(-h * .14) + ' ' + N(w * .24) + ' 0" fill="none" stroke="' + C.ink + '" stroke-width="3.8" stroke-linecap="round"/>';
    }
    g += textLines(Math.round(Math.abs(x) + Math.abs(y) + 7), w * .6, 2, h * .2, C.ink3, .4, 2.4);
    g += '</g>';
    return g;
  }

  A.f3Boss = function (phase) {
    phase = (phase === 'rust' || phase === 'cold' || phase === 'core') ? phase : 'rust';
    const p = K.pid('f3');
    const COLD = phase === 'cold', CORE = phase === 'core', RUST = phase === 'rust';
    const G = CORE ? { hot1: '#fff3cf', hot2: '#ffb03a', hot3: '#d8571e', glow: '#ff8426', acc: '#ffd27a', dark: '#2a1408' }
      : COLD ? { hot1: '#f4fffc', hot2: '#8fe6da', hot3: '#2f9a8e', glow: '#63d3c4', acc: '#bfeee6', dark: '#0d1e22' }
        : { hot1: '#ffe6b0', hot2: '#e0a43f', hot3: '#9c4527', glow: '#c9762a', acc: '#b9783c', dark: '#1b1310' };
    const PAPER = COLD ? ['#dfe7e2', '#bccac5', '#8b9d9a'] : CORE ? ['#ecd0a0', '#c89a5e', '#7a5230'] : ['#dccaa4', '#c0a87c', '#8f7752'];
    const label = RUST ? '锈名相' : COLD ? '冷火相' : '炉心相';
    const INKSOFT = phase === 'cold' ? '#3c4a4c' : phase === 'core' ? '#8a4a1a' : '#7a4a22';

    /* ── defs ── */
    let s = K.defs(p, { seed: 47 }) + '<defs>' +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="44%" r="78%"><stop offset="0" stop-color="' + (COLD ? '#12282c' : CORE ? '#341708' : '#241812') + '"/><stop offset=".52" stop-color="' + (COLD ? '#081216' : '#0d0806') + '"/><stop offset="1" stop-color="#020202"/></radialGradient>' +
      '<radialGradient id="' + p + 'fire" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + G.hot1 + '"/><stop offset=".3" stop-color="' + G.hot2 + '"/><stop offset=".62" stop-color="' + G.hot3 + '" stop-opacity=".8"/><stop offset="1" stop-color="' + G.hot3 + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'aura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + G.glow + '" stop-opacity=".42"/><stop offset=".56" stop-color="' + G.hot3 + '" stop-opacity=".16"/><stop offset="1" stop-color="' + G.hot3 + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + PAPER[0] + '"/><stop offset=".68" stop-color="' + PAPER[1] + '"/><stop offset="1" stop-color="' + PAPER[2] + '"/></linearGradient>' +
      '<linearGradient id="' + p + 'pg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + PAPER[1] + '"/><stop offset="1" stop-color="' + (COLD ? '#4a5a58' : CORE ? '#4a2e18' : '#4a3b28') + '"/></linearGradient>' +
      '<radialGradient id="' + p + 'vig" cx="50%" cy="48%" r="72%"><stop offset=".52" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>' +
      '<filter id="' + p + 'fl" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="' + p + 'fl6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '</defs>';

    /* ── 背景 ── */
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="470" rx="640" ry="500" fill="url(#' + p + 'aura)" opacity="' + (CORE ? '.95' : COLD ? '.72' : '.55') + '"/>';
    /* 远页：雾里飘的碎纸影 */
    for (let i = 0; i < 8; i++) {
      const r = K.rng(900 + i * 13);
      const x = 80 + r() * 1440, y = 70 + r() * 760, w = 70 + r() * 70, h = 88 + r() * 80, rot = -50 + r() * 100;
      s += '<g opacity="' + N(.12 + r() * .14) + '">' + sheet(x, y, w, h, rot, PAPER[2], '#000', 1, 3) + '</g>';
    }
    /* 台座：一圈翻开的书页与墨池 */
    s += '<ellipse cx="800" cy="898" rx="610" ry="86" fill="#040303" opacity=".88"/>';
    s += '<ellipse cx="800" cy="892" rx="520" ry="64" fill="url(#' + p + 'fire)" opacity="' + (CORE ? '.6' : COLD ? '.34' : '.26') + '"/>';
    for (let i = 0; i < 10; i++) {
      const r = K.rng(311 + i * 5);
      const x = 270 + i * 118 + (r() - .5) * 40;
      s += sheet(x, 850 + (r() - .5) * 30, 92, 46 + r() * 22, -14 + r() * 28, PAPER[2], C.ink, .85, 4);
    }

    /* ── 主体 ── */
    s += '<g class="f3-boss-fig ink-fig" filter="url(#' + p + 'rough)">';

    /* 背翅：左右各四片翻开的纸页 */
    for (let sd = -1; sd <= 1; sd += 2) {
      for (let i = 3; i >= 0; i--) {
        const ang = sd * (20 + i * 15), len = 330 + i * 58, wd = 98 - i * 6;
        s += wingLeaf(ang, len, wd, i % 2 ? PAPER[1] : PAPER[0], COLD ? .78 : .9);
        s += '<g transform="translate(800 470) rotate(' + N(ang) + ')" opacity=".7">' + textLines(120 + i * 7 + (sd > 0 ? 40 : 0), wd * .62, 5 + i, 26, C.ink3, .45, 2.6).replace('<path ', '<path transform="translate(' + N(-wd * .3) + ' ' + N(-len + 34) + ')" ') + '</g>';
        /* 页脚滴墨 / 霜 / 火星 */
        if (CORE) {
          s += '<g transform="translate(800 470) rotate(' + N(ang) + ')"><circle cx="' + N(sd * wd * .1) + '" cy="' + N(-len - 16) + '" r="4" fill="' + G.hot2 + '" opacity=".85"/><circle cx="' + N(-sd * wd * .2) + '" cy="' + N(-len + 26) + '" r="2.6" fill="' + G.hot1 + '" opacity=".8"/></g>';
        } else if (COLD) {
          s += '<g transform="translate(800 470) rotate(' + N(ang) + ')"><path d="M' + N(-wd * .18) + ' ' + N(-len - 8) + ' l6 16 l-9 6 l9 6 l-6 14" fill="none" stroke="#dff5f0" stroke-width="3" opacity=".7"/></g>';
        } else {
          s += '<g transform="translate(800 470) rotate(' + N(ang) + ')">' + K.drip(sd * wd * .12, -len + 8, 46 + i * 6, 8, C.rust, .55) + '</g>';
        }
      }
    }

    /* 裙：层层撕边旧纸垂到地面 */
    s += '<path d="M668 604 H932 L1000 846 L970 824 L944 868 L906 832 L878 882 L842 838 L810 888 L772 842 L734 886 L702 838 L670 874 L638 846 L604 860 Z" fill="url(#' + p + 'pg2)" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
    s += '<path d="M690 612 H910 L962 820 L936 800 L910 840 L878 808 L846 852 L812 812 L780 858 L748 814 L716 850 L688 814 L658 838 L634 826 Z" fill="url(#' + p + 'pg)" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round" opacity=".95"/>';
    /* 裙褶与竖排字 */
    s += '<g fill="none" stroke="' + C.ink + '" stroke-width="4" opacity=".6"><path d="M738 622 L708 862 M800 624 V878 M862 622 L894 862 M694 640 L646 848 M906 640 L956 842"/></g>';
    [['708 664', 11], ['752 640', 13], ['802 650', 14], ['852 642', 13], ['900 664', 11]].forEach(function (t, i) {
      const xy = t[0].split(' '), x0 = Number(xy[0]), y0 = Number(xy[1]), n = t[1];
      for (let k = 0; k < n; k++) s += glyph(1400 + i * 17 + k * 3, x0 + (k % 2 ? 3 : -2), y0 + k * 16, 10 + (k % 3), INKSOFT, 2.2, .55, (k % 2 ? 4 : -4));
    });
    /* 裙摆墨渍 / 霜 / 火边 */
    if (CORE) {
      s += '<path d="M604 860 L638 846 L670 874 L702 838 L734 886 L772 842 L810 888 L842 838 L878 882 L906 832 L944 868 L970 824 L1000 846" fill="none" stroke="' + G.hot2 + '" stroke-width="5" opacity=".8" filter="url(#' + p + 'fl6)"/>';
      s += K.splat(51, 800, 884, 240, 22, G.hot2, .7);
    } else if (COLD) {
      s += '<path d="M604 860 L638 846 L670 874 L702 838 L734 886 L772 842 L810 888 L842 838 L878 882 L906 832 L944 868 L970 824 L1000 846" fill="none" stroke="#cdeee8" stroke-width="4" opacity=".7"/>';
      s += '<path d="M700 878 l8 16 l-10 8 M878 880 l-8 18 l9 8 M810 888 l4 18" fill="none" stroke="#dff5f0" stroke-width="3.4" opacity=".7"/>';
    } else {
      s += '<g opacity=".8">' + K.drip(636, 846, 34, 9, C.ink, .6) + K.drip(704, 838, 44, 10, C.rust, .55) + K.drip(810, 888, 30, 9, C.ink, .6) + K.drip(906, 832, 40, 9, C.rust, .5) + K.drip(970, 824, 28, 8, C.ink, .55) + '</g>';
    }
    s += K.splat(52, 800, 886, 320, 26, C.ink, .75);

    /* 双袖：纸页卷成的长袖（先墨底后纸面） */
    const sleeveL = 'M662 432 Q540 438 468 512', sleeveR = 'M938 432 Q1060 448 1150 522';
    s += '<path d="' + sleeveL + '" fill="none" stroke="' + C.ink + '" stroke-width="76" stroke-linecap="round"/>';
    s += '<path d="' + sleeveL + '" fill="none" stroke="' + PAPER[1] + '" stroke-width="62" stroke-linecap="round"/>';
    s += '<path d="' + sleeveL + '" fill="none" stroke="' + PAPER[0] + '" stroke-width="40" stroke-linecap="round" opacity=".65"/>';
    s += '<path d="' + sleeveR + '" fill="none" stroke="' + C.ink + '" stroke-width="76" stroke-linecap="round"/>';
    s += '<path d="' + sleeveR + '" fill="none" stroke="' + PAPER[1] + '" stroke-width="62" stroke-linecap="round"/>';
    s += '<path d="' + sleeveR + '" fill="none" stroke="' + PAPER[0] + '" stroke-width="40" stroke-linecap="round" opacity=".65"/>';
    /* 袖上的字纹与破口 */
    [[586, 470, -26], [520, 500, -40], [1008, 490, 28], [1076, 510, 40]].forEach(function (c, i) { s += glyph(1500 + i * 11, c[0], c[1], 22, INKSOFT, 3, .6, c[2]); });
    s += '<path d="M610 466 l18 12 l-10 12 M1022 492 l-14 14 l12 10" fill="none" stroke="' + C.ink + '" stroke-width="3.4" opacity=".7"/>';
    /* 袖口撕边 */
    s += '<g transform="translate(470 512) rotate(-56)">' + sheet(-30, -8, 64, 54, 0, PAPER[2], C.ink, .95, 4) + '</g>';
    s += '<g transform="translate(1150 522) rotate(46)">' + sheet(-32, -8, 66, 56, 0, PAPER[2], C.ink, .95, 4) + '</g>';

    /* 躯干：旧纸裹成的胸腔 */
    s += '<path d="M694 396 Q800 366 906 396 L940 600 Q800 642 660 600 Z" fill="url(#' + p + 'pg2)" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
    s += '<path d="M694 396 Q800 366 906 396 L912 430 Q800 398 688 430 Z" fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
    /* 胸腹排线与墨渍 */
    s += '<path d="M688 430 q112 -30 224 0 l10 170 q-122 34 -244 0 Z" fill="url(#' + p + 'h1)" opacity=".3"/>';
    s += glyph(1601, 722, 466, 26, INKSOFT, 3.2, .62) + glyph(1602, 878, 466, 26, INKSOFT, 3.2, .62);
    s += glyph(1603, 722, 552, 22, INKSOFT, 3, .55) + glyph(1604, 878, 552, 22, INKSOFT, 3, .55);

    /* 书脊（墨字书脊为骨）：颈下到腰一列线装书脊块 */
    for (let i = 0; i < 4; i++) {
      const y = 348 + i * 68;
      s += '<rect x="782" y="' + y + '" width="36" height="58" rx="4" fill="' + C.ink + '" stroke="#000" stroke-width="3"/>';
      s += '<path d="M786 ' + (y + 12) + ' H814 M786 ' + (y + 28) + ' H814 M786 ' + (y + 44) + ' H814" stroke="' + G.acc + '" stroke-width="3" opacity=".7"/>';
      s += '<circle cx="792" cy="' + (y + 8) + '" r="2.4" fill="' + G.acc + '"/><circle cx="808" cy="' + (y + 8) + '" r="2.4" fill="' + G.acc + '"/>';
    }

    /* 胸腔开口：纸页外翻 + 熔炉心 */
    s += '<path d="M730 438 Q800 412 870 438 L884 572 Q800 604 716 572 Z" fill="#0b0807" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
    /* 外翻的纸页肋骨（core 相掀得更开） */
    const ribOpen = CORE ? 1 : 0;
    s += '<path d="M730 438 Q682 446 ' + (ribOpen ? '652 470' : '676 486') + ' L' + (ribOpen ? '660 508' : '682 522') + ' Q716 486 728 470 Z" fill="' + PAPER[1] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    s += '<path d="M870 438 Q918 446 ' + (ribOpen ? '948 470' : '924 486') + ' L' + (ribOpen ? '940 508' : '918 522') + ' Q884 486 872 470 Z" fill="' + PAPER[1] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    s += '<path d="M716 572 Q672 590 ' + (ribOpen ? '640 604' : '670 620') + ' L' + (ribOpen ? '656 640' : '686 652') + ' Q706 616 720 600 Z" fill="' + PAPER[2] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    s += '<path d="M884 572 Q928 590 ' + (ribOpen ? '960 604' : '930 620') + ' L' + (ribOpen ? '944 640' : '914 652') + ' Q894 616 880 600 Z" fill="' + PAPER[2] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';

    /* 炉心光与火焰 */
    const hx = 800, hy = 504;
    s += '<circle cx="' + hx + '" cy="' + hy + '" r="' + (CORE ? 186 : COLD ? 152 : 124) + '" fill="url(#' + p + 'fire)" opacity="' + (CORE ? '1' : COLD ? '.9' : '.72') + '"/>';
    s += '<g filter="url(#' + p + 'fl6)"><path d="M' + hx + ' ' + (hy - 78) + ' C' + (hx + 30) + ' ' + (hy - 36) + ' ' + (hx + 58) + ' ' + (hy - 10) + ' ' + (hx + 46) + ' ' + (hy + 28) + ' C' + (hx + 36) + ' ' + (hy + 58) + ' ' + (hx + 14) + ' ' + (hy + 72) + ' ' + hx + ' ' + (hy + 76) + ' C' + (hx - 16) + ' ' + (hy + 70) + ' ' + (hx - 40) + ' ' + (hy + 56) + ' ' + (hx - 48) + ' ' + (hy + 24) + ' C' + (hx - 58) + ' ' + (hy - 14) + ' ' + (hx - 28) + ' ' + (hy - 38) + ' ' + hx + ' ' + (hy - 78) + ' Z" fill="' + G.hot3 + '" opacity=".85"/></g>';
    s += '<path d="M' + hx + ' ' + (hy - 66) + ' C' + (hx + 22) + ' ' + (hy - 32) + ' ' + (hx + 44) + ' ' + (hy - 8) + ' ' + (hx + 36) + ' ' + (hy + 22) + ' C' + (hx + 28) + ' ' + (hy + 48) + ' ' + (hx + 10) + ' ' + (hy + 60) + ' ' + hx + ' ' + (hy + 62) + ' C' + (hx - 12) + ' ' + (hy + 58) + ' ' + (hx - 32) + ' ' + (hy + 46) + ' ' + (hx - 38) + ' ' + (hy + 20) + ' C' + (hx - 46) + ' ' + (hy - 10) + ' ' + (hx - 20) + ' ' + (hy - 34) + ' ' + hx + ' ' + (hy - 66) + ' Z" fill="' + G.hot2 + '" stroke="' + C.ink + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M' + hx + ' ' + (hy - 34) + ' C' + (hx + 12) + ' ' + (hy - 12) + ' ' + (hx + 22) + ' ' + (hy + 2) + ' ' + (hx + 16) + ' ' + (hy + 22) + ' C' + (hx + 10) + ' ' + (hy + 38) + ' ' + (hx + 4) + ' ' + (hy + 46) + ' ' + hx + ' ' + (hy + 48) + ' C' + (hx - 8) + ' ' + (hy + 44) + ' ' + (hx - 18) + ' ' + (hy + 36) + ' ' + (hx - 20) + ' ' + (hy + 20) + ' C' + (hx - 22) + ' ' + (hy + 2) + ' ' + (hx - 10) + ' ' + (hy - 14) + ' ' + hx + ' ' + (hy - 34) + ' Z" fill="' + G.hot1 + '"/>';

    if (RUST) {
      /* 锈名相：炉心被烧裂的炭壳与锈壳包住，只从裂缝里透出暗火 */
      s += '<path d="M744 470 Q800 436 856 470 L862 548 Q800 574 738 548 Z" fill="#2a1a12" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round" opacity=".82"/>';
      s += '<path d="' + K.cracks(61, 800, 504, 128, 5, -1.2) + '" fill="none" stroke="' + G.hot2 + '" stroke-width="4" stroke-linecap="round" opacity=".9"/>';
      s += '<path d="' + K.cracks(62, 800, 504, 96, 4, .8) + '" fill="none" stroke="' + C.ink + '" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>';
      s += K.splat(63, 800, 506, 56, 12, C.rust, .75);
      s += '<path d="M760 540 l-14 34 M800 560 v40 M842 540 l16 32" stroke="' + C.rust + '" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
    } else if (COLD) {
      /* 冷火相：炉心结霜，冰棱从心口往外长 */
      s += '<g fill="#dff7f2" stroke="' + C.ink + '" stroke-width="3" opacity=".9">';
      [[-78, -30, -30], [72, -44, 26], [-64, 46, -150], [60, 52, 158], [0, -94, 0], [-96, 6, -78], [98, 8, 82]].forEach(function (a) {
        s += '<path d="M0 0 l10 -6 l14 6 l-14 6 Z" transform="translate(' + N(hx + a[0]) + ' ' + N(hy + a[1]) + ') rotate(' + a[2] + ')"/>';
      });
      s += '</g>';
      s += '<path d="' + K.cracks(64, hx, hy, 90, 4, .3) + '" fill="none" stroke="#dff7f2" stroke-width="3" opacity=".8"/>';
      s += '<circle cx="' + (hx - 26) + '" cy="' + (hy + 58) + '" r="5" fill="#eaf7f4" opacity=".8"/><circle cx="' + (hx + 30) + '" cy="' + (hy + 70) + '" r="4" fill="#eaf7f4" opacity=".75"/>';
    } else {
      /* 炉心相：炉栅铁条挡在火前，火舌从栅缝喷出 */
      s += '<g stroke="' + C.ink + '" stroke-width="11" stroke-linecap="round"><path d="M756 444 V574 M780 438 V578 M800 436 V580 M820 438 V578 M844 444 V574"/></g>';
      s += '<g stroke="' + G.hot1 + '" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M756 452 V566 M780 446 V570 M800 444 V572 M820 446 V570 M844 452 V566"/></g>';
      s += '<path d="M716 470 H884 M716 540 H884" stroke="' + C.ink + '" stroke-width="9" stroke-linecap="round"/>';
      s += K.splat(65, 800, 490, 150, 30, G.hot2, .85);
      s += '<path d="M772 420 q10 -26 28 -34 M828 420 q-8 -24 -26 -32" fill="none" stroke="' + G.hot2 + '" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
    }
    /* 心口外沿一圈翻卷的纸页（把心裹成灯罩） */
    s += '<g fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="4.4" stroke-linejoin="round" opacity=".92">';
    [[730, 442, -32], [870, 442, 32], [714, 572, -148], [886, 572, 148]].forEach(function (a) {
      s += '<path d="M0 0 l26 -12 l10 12 l-14 18 l-22 -6 Z" transform="translate(' + a[0] + ' ' + a[1] + ') rotate(' + a[2] + ')"/>';
    });
    s += '</g>';

    /* 腰带：麻绳串起八件旧物碎片（前十一夜守关器物的残片） */
    s += '<path d="M658 606 Q800 650 942 606" fill="none" stroke="' + C.ink + '" stroke-width="12" stroke-linecap="round"/>';
    s += '<path d="M658 606 Q800 650 942 606" fill="none" stroke="' + C.paper3 + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 5"/>';
    const tone = CORE ? G.acc : COLD ? '#cfe2e0' : '#c9a45e';
    const rk = [['ring', 652, 612, .92], ['chalk', 698, 622, .92], ['mirror', 745, 628, .92], ['gear', 800, 632, .92], ['salt', 855, 628, .92], ['flower', 900, 622, .92], ['jar', 944, 612, .92], ['tower', 986, 592, .92]];
    rk.forEach(function (f) {
      const col = f[0] === 'ring' || f[0] === 'gear' || f[0] === 'tower' || f[0] === 'jar' ? tone : f[0] === 'flower' ? (COLD ? '#9bc7c2' : '#c9826a') : tone;
      s += relic(f[0], f[1], f[2], f[3], col, C.ink);
      if (CORE) s += '<circle cx="' + f[1] + '" cy="' + f[2] + '" r="24" fill="' + G.hot2 + '" opacity=".22" filter="url(#' + p + 'fl6)"/>';
    });

    /* 颈：剩下的书脊骨节 */
    s += '<rect x="786" y="336" width="28" height="42" rx="3" fill="' + C.ink + '" stroke="#000" stroke-width="3"/>';
    s += '<path d="M790 350 H810 M790 364 H810" stroke="' + G.acc + '" stroke-width="3" opacity=".7"/>';
    /* 领口：竖起的撕页领 */
    s += '<path d="M744 392 L706 320 L760 352 L772 380 Z" fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    s += '<path d="M856 392 L894 320 L840 352 L828 380 Z" fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    s += glyph(1621, 730, 344, 18, INKSOFT, 2.8, .65, -24) + glyph(1622, 870, 344, 18, INKSOFT, 2.8, .65, 24);

    /* ══ 头：一叠翻开的书页，主脸在正中，两侧书页各自有斜着的脸 ══ */
    /* 冠：头顶竖起的一圈撕纸书签 */
    const crown = [[-92, -56, -30], [92, -56, 30], [-56, -112, -15], [56, -112, 15], [0, -140, 0], [-112, -14, -48], [112, -14, 48]];
    crown.forEach(function (c, i) {
      s += '<g transform="translate(800 240) rotate(' + c[2] + ') translate(' + c[0] + ' ' + c[1] + ')">' +
        '<path d="M-9 14 L-4 -34 L4 -26 L8 -40 L11 14 Z" fill="' + (i % 2 ? PAPER[1] : PAPER[0]) + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>' +
        (i < 5 ? '<path d="M-2 -20 h5 M-3 -8 h6" stroke="' + C.redink + '" stroke-width="2.6" opacity=".8"/>' : '') + '</g>';
    });
    /* 侧后两页（略暗，各一张小脸） */
    s += sheet(694, 152, 104, 150, -17, PAPER[2], C.ink, .96, 6);
    s += miniFace(748, 232, -13, 62, 84, PAPER[1], G.hot2, phase);
    s += sheet(806, 150, 104, 150, 17, PAPER[2], C.ink, .96, 6);
    s += miniFace(852, 232, 13, 62, 84, PAPER[1], G.hot2, phase);

    /* 主脸页 */
    s += '<g transform="translate(800 244)">';
    s += '<path d="M-74 -84 L70 -92 L82 -66 L92 -40 L88 30 L46 94 L-34 104 L-86 44 L-78 -30 Z" fill="url(#' + p + 'pg)" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
    /* 折角与页边毛茬 */
    s += '<path d="M70 -92 L52 -58 L92 -66 Z" fill="' + PAPER[2] + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
    s += '<path d="M-74 -84 L-80 -6 M88 30 l4 26 M46 94 l-8 14" stroke="' + C.ink + '" stroke-width="4" opacity=".55"/>';
    /* 左半脸排线阴影 */
    s += '<path d="M-74 -84 L-86 44 L-34 104 L-38 74 L-62 30 L-58 -50 Z" fill="url(#' + p + 'h2)" opacity=".32"/>';
    /* 额心朱砂印 + 字纹 */
    s += '<rect x="-15" y="-70" width="30" height="30" rx="3" fill="' + C.cinnabar + '" stroke="' + C.ink + '" stroke-width="4"/>';
    s += glyph(1630, 0, -55, 17, '#f2dcc0', 3, .95);
    s += glyph(1631, -44, -48, 15, INKSOFT, 2.6, .7, -8) + glyph(1632, 42, -50, 15, INKSOFT, 2.6, .7, 8);

    if (RUST) {
      /* 锈名相：眯眼如缝、透锈红暗光；嘴被墨线缝住 */
      s += '<path d="M-60 -24 L-16 -12 M58 -26 L16 -14" stroke="' + C.ink + '" stroke-width="8" stroke-linecap="round"/>';
      s += '<path d="M-56 -6 Q-38 -16 -18 -6 Q-38 6 -56 -6 Z" fill="' + G.hot2 + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
      s += '<path d="M20 -8 Q40 -18 60 -8 Q40 4 20 -8 Z" fill="' + G.hot2 + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
      s += '<circle cx="-36" cy="-6" r="4.4" fill="' + C.rust3 + '"/><circle cx="40" cy="-8" r="4.4" fill="' + C.rust3 + '"/>';
      s += '<path d="M-6 -4 L-12 28 L6 30" fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>';
      /* 缝住的嘴：一条横裂 + 交叉针脚 */
      s += '<path d="M-34 52 Q-4 42 26 50 Q40 54 34 60 Q4 68 -26 64 Q-38 60 -34 52 Z" fill="#2a0f0c" stroke="' + C.ink + '" stroke-width="5"/>';
      for (let i = 0; i < 6; i++) s += '<path d="M' + (-28 + i * 11) + ' 44 l-3 24" stroke="' + C.paper4 + '" stroke-width="3.6" stroke-linecap="round"/>';
      s += K.drip(-10, 64, 34, 9, C.redink, .85) + K.drip(22, 62, 22, 7, C.redink, .8);
      /* 脸侧锈斑与裂纹 */
      s += K.splat(71, -56, 30, 26, 8, C.rust, .55) + K.splat(72, 62, 44, 22, 7, C.rust2, .5);
      s += '<path d="' + K.cracks(73, -58, -40, 64, 2, .5) + '" fill="none" stroke="' + C.rust3 + '" stroke-width="3" opacity=".7"/>';
    } else if (COLD) {
      /* 冷火相：睁大的空眼眶，没有瞳；嘴是一条冻直的缝 */
      s += '<path d="M-60 -26 Q-40 -34 -18 -26 M58 -28 Q40 -36 18 -28" fill="none" stroke="' + C.ink + '" stroke-width="6.4" stroke-linecap="round"/>';
      s += '<ellipse cx="-38" cy="-6" rx="21" ry="15" fill="#eefaf7" stroke="' + C.ink + '" stroke-width="5.4"/>';
      s += '<ellipse cx="38" cy="-8" rx="21" ry="15" fill="#eefaf7" stroke="' + C.ink + '" stroke-width="5.4"/>';
      s += '<path d="M-52 -4 q8 -8 16 0 M24 -6 q8 -8 16 0" fill="none" stroke="' + G.hot3 + '" stroke-width="3.4" opacity=".8"/>';
      s += K.drip(-44, 6, 26, 6, G.acc, .8) + K.drip(44, 4, 22, 6, G.acc, .8);
      s += '<path d="M-6 -2 L-12 30 L6 32" fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<path d="M-28 54 H28" stroke="' + C.ink + '" stroke-width="6.4" stroke-linecap="round"/>';
      s += '<path d="M-22 60 l-4 14 M0 62 v16 M22 60 l4 14" stroke="#dff5f0" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>';
      s += '<path d="' + K.cracks(74, -48, 10, 78, 3, .6) + '" fill="none" stroke="#8fb5b0" stroke-width="3" opacity=".75"/>';
      s += '<path d="' + K.cracks(75, 52, -30, 62, 2, 2.4) + '" fill="none" stroke="#6f9c98" stroke-width="2.6" opacity=".7"/>';
    } else {
      /* 炉心相：眼眶烧成两个火洞，嘴张成炉口喷火 */
      s += '<path d="M-60 -28 L-16 -14 M58 -30 L16 -16" stroke="' + C.ink + '" stroke-width="8.4" stroke-linecap="round"/>';
      s += '<circle cx="-36" cy="-4" r="19" fill="' + G.hot2 + '" stroke="' + C.ink + '" stroke-width="5.4"/>';
      s += '<circle cx="38" cy="-6" r="19" fill="' + G.hot2 + '" stroke="' + C.ink + '" stroke-width="5.4"/>';
      s += '<circle cx="-36" cy="-4" r="10" fill="' + G.hot1 + '"/><circle cx="38" cy="-6" r="10" fill="' + G.hot1 + '"/>';
      s += '<path d="M-36 -28 q-8 12 0 22 M38 -30 q8 12 0 22" fill="none" stroke="' + G.hot1 + '" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
      s += '<path d="M-6 -2 L-12 28 L6 30" fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<path d="M-38 40 Q0 30 38 40 Q34 78 0 84 Q-34 78 -38 40 Z" fill="#1c0a05" stroke="' + C.ink + '" stroke-width="6.4" stroke-linejoin="round"/>';
      s += '<path d="M-26 52 Q-12 76 0 62 Q12 78 26 52 Q10 60 0 48 Q-10 58 -26 52 Z" fill="' + G.hot2 + '"/>';
      s += '<path d="M-18 60 Q0 82 18 60 Q0 66 -18 60 Z" fill="' + G.hot1 + '"/>';
      for (let i = 0; i < 5; i++) s += '<rect x="' + (-28 + i * 12) + '" y="41" width="8" height="11" fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="3"/>';
      for (let i = 0; i < 4; i++) s += '<rect x="' + (-22 + i * 13) + '" y="70" width="8" height="9" fill="' + PAPER[0] + '" stroke="' + C.ink + '" stroke-width="3"/>';
      s += K.splat(76, 0, 62, 46, 14, G.hot2, .8);
      s += '<path d="' + K.cracks(77, -52, -2, 70, 3, .5) + '" fill="none" stroke="' + G.hot2 + '" stroke-width="3.2" opacity=".85"/>';
    }
    s += '</g>';

    /* ══ 手：两束墨线长指 + 一支蘸饱红墨的巨笔 ══ */
    /* 左手（画面左）：握巨笔 */
    let handL = '<g>';
    handL += finger(464, 512, 152, 84, 13, C.ink) + finger(458, 520, 168, 92, 13, C.ink) + finger(456, 528, 186, 88, 12, C.ink) + finger(460, 536, 204, 78, 11, C.ink) + finger(468, 540, 222, 64, 10, C.ink);
    handL += finger(464, 512, 152, 84, 6, G.acc, .55) + finger(458, 520, 168, 92, 6, G.acc, .55) + finger(456, 528, 186, 88, 5, G.acc, .55);
    handL += '</g>';
    s += handL;
    /* 巨笔：笔杆从手里斜插向地，笔头蘸墨滴红 */
    s += '<g><path d="M540 404 L322 704" stroke="' + C.ink + '" stroke-width="26" stroke-linecap="round"/>';
    s += '<path d="M540 404 L322 704" stroke="' + (COLD ? '#8a9a98' : '#8a6a3c') + '" stroke-width="15" stroke-linecap="round"/>';
    s += '<path d="M532 414 L506 452 M468 508 L444 542 M408 590 L386 622" stroke="' + G.acc + '" stroke-width="4" opacity=".8"/>';
    s += '<path d="M318 696 q-58 24 -92 78 q54 14 104 -10 q28 -14 24 -42 q-6 -30 -36 -26 Z" fill="' + C.ink + '" stroke="#000" stroke-width="5" stroke-linejoin="round"/>';
    s += '<path d="M300 704 q-38 22 -60 54 q38 6 72 -14 q18 -12 14 -32 q-6 -14 -26 -8 Z" fill="' + C.redink + '" opacity=".82"/>';
    s += '<path d="M240 760 q-6 22 2 40 M272 756 q4 22 -2 42 M306 722 q2 26 -8 46" stroke="' + C.redink + '" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>';
    s += K.drip(246, 776, 78, 11, C.redink, .85) + K.drip(288, 786, 62, 9, C.redink, .82) + K.drip(316, 764, 46, 8, C.redink, .8);
    s += K.splat(81, 330, 888, 130, 22, C.redink, .6);
    s += '<ellipse cx="300" cy="892" rx="86" ry="14" fill="' + C.blood + '" opacity=".55"/>';
    s += '</g>';
    /* 右手（画面右）：五指张开垂落，滴红墨 */
    s += finger(1156, 526, 34, 96, 13, C.ink) + finger(1160, 530, 54, 108, 13, C.ink) + finger(1162, 534, 76, 112, 12, C.ink) + finger(1160, 538, 98, 104, 11, C.ink) + finger(1154, 542, 118, 84, 10, C.ink);
    s += finger(1156, 526, 34, 96, 6, G.acc, .5) + finger(1160, 530, 54, 108, 6, G.acc, .55) + finger(1162, 534, 76, 112, 5, G.acc, .55);
    s += K.drip(1246, 588, 82, 10, C.redink, .85) + K.drip(1272, 606, 64, 9, C.redink, .8) + K.drip(1222, 572, 48, 8, C.redink, .8);
    s += K.splat(82, 1240, 896, 90, 14, C.redink, .5);
    s += '<ellipse cx="1244" cy="894" rx="62" ry="12" fill="' + C.blood + '" opacity=".45"/>';
    /* 指尖悬着的红墨珠 */
    s += '<circle cx="1250" cy="676" r="6" fill="' + C.redink + '"/><circle cx="1276" cy="654" r="5" fill="' + C.redink + '"/><circle cx="1208" cy="710" r="4.4" fill="' + C.redink + '"/>';

    /* 身上随相变化的裂纹 / 霜纹 / 火纹 */
    if (CORE) {
      s += '<path d="' + K.cracks(91, 800, 500, 240, 6, .2) + '" fill="none" stroke="' + G.hot2 + '" stroke-width="4.4" opacity=".8"/>';
      s += '<path d="' + K.cracks(92, 760, 420, 180, 4, 2.4) + '" fill="none" stroke="' + G.hot1 + '" stroke-width="3" opacity=".7"/>';
    } else if (COLD) {
      s += '<path d="' + K.cracks(93, 800, 440, 220, 6, 1.2) + '" fill="none" stroke="#cfece8" stroke-width="3.4" opacity=".6"/>';
    } else {
      s += '<g opacity=".85">' + K.drip(692, 430, 60, 10, C.rust, .7) + K.drip(908, 434, 74, 11, C.rust, .7) + K.drip(664, 596, 52, 10, C.ink, .65) + K.drip(946, 592, 46, 9, C.rust, .65) + '</g>';
      s += '<path d="' + K.cracks(94, 770, 410, 210, 5, 1.1) + '" fill="none" stroke="' + C.rust3 + '" stroke-width="3.4" opacity=".65"/>';
    }

    s += '</g>'; /* /f3-boss-fig */

    /* ── 前景：近处翻飞的书页（带小脸）+ 余烬/霜粒 ── */
    const fly = [[150, 250, 118, 148, -22, 1], [1330, 210, 126, 156, 18, 1], [210, 640, 104, 132, 26, 0], [1290, 660, 112, 140, -20, 0], [330, 120, 84, 104, 12, 0], [1210, 110, 88, 108, -14, 0]];
    fly.forEach(function (f, i) {
      const ex = f[5] ? G.hot2 : G.hot2;
      s += '<g>' + sheet(f[0] - f[2] / 2, f[1] - f[3] / 2, f[2], f[3], f[4], PAPER[0], C.ink, .97, 5) + '</g>';
      s += miniFace(f[0], f[1], f[4], f[2] * .62, f[3] * .58, 'transparent', ex, phase === 'cold' ? 'cold' : 'hot');
      if (RUST) s += '<g opacity=".5">' + K.drip(f[0] - f[2] * .1, f[1] + f[3] * .5, 26, 6, C.rust, .7) + '</g>';
    });
    /* 余烬 / 霜粒 / 纸灰 */
    const emberCol = COLD ? '#dff5f0' : CORE ? G.hot2 : G.acc;
    s += K.splat(101, 800, 470, 560, COLD ? 44 : 60, emberCol, CORE ? .85 : .6);
    if (CORE) {
      s += '<g>' + K.splat(102, 420, 300, 200, 16, G.hot1, .8) + K.splat(103, 1180, 330, 200, 16, G.hot1, .8) + '</g>';
      s += '<path d="M520 700 q14 -34 40 -46 M1070 690 q-12 -30 -34 -44 M800 160 q8 -26 26 -34" fill="none" stroke="' + G.hot2 + '" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
    }
    /* 四角旧纸装饰 + 纸纹 + 暗角 */
    s += K.frame(1600, 1000, '#c9b48a', .16);
    s += K.grain(p, 1600, 1000, .5);
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';

    return '<svg class="art boss-svg f3-boss-svg ink-f3-boss ink-f3-' + phase + '" data-phase="' + phase + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三缺 · 第七页归炉神 · ' + label + '">' + s + '</svg>';
  };
})();
