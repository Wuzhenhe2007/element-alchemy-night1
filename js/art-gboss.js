/* 第三至十章 · Boss 专属美术
   每章一套独立剪影与构图（不再共用同一尊长袍巨像换色）：
   3 三雾：三股不同色的酸雾各凝成一张互相争吵的脸
   4 早半秒：镜厅左右镜像双身 + 错半拍的叠影
   5 晶格：六棱晶柱、内部晶格与晶冠碎晶（晶心被锁）
   6 永动：齿轮外圈的大钟、永远 3:07 的指针、摆锤与齿轮眼
   7 井眠：盐井井口里半沉的头、从水里伸出的两只长手
   8 甜笼：花藤与荆棘编成的笼，笼中一颗带竖瞳的果核
   9 百味：三层坛塔（顶坛有脸、两侧勺与夹子）
   10 净炉：三张炉口的钢塔，管道阀门与倒灌的烟
   阶段颜色由 PAL 给出；“after”态整体熄火收束。 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const D = H.data;
  const ST = A.GSTYLE || {};

  const PAL = {
    3: [['#c9d94a', '#e6f0a2'], ['#e8dca0', '#fbf6d8'], ['#c8683c', '#eda274']],
    4: [['#d7e0e8', '#9fc6e6'], ['#c98a5e', '#e2b088'], ['#8fe3d0', '#d7fff5']],
    5: [['#c3b4ff', '#8f7dff'], ['#76e2e6', '#c2fbff'], ['#f0e6c8', '#ffd9a0']],
    6: [['#e2ab52', '#ffe0a0'], ['#cc6f3c', '#ffb070'], ['#f0e6c8', '#bfe6ff']],
    7: [['#8fd8d2', '#d8f7f2'], ['#eaf2e8', '#ffffff'], ['#c9b06a', '#f0e0b0']],
    8: [['#ff8ea2', '#ffd0d8'], ['#8fbf7a', '#d7f0c0'], ['#ffd9a6', '#fff0d8']],
    9: [['#e2a75c', '#ffd9a0'], ['#b44c5c', '#e88a98'], ['#c9d0e0', '#ffffff']],
    10: [['#7fd2e2', '#d8f6ff'], ['#e27c3c', '#ffc080'], ['#e6d9a8', '#fff2cc']]
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function N(n) { return Math.round(n * 10) / 10; }
  function gear(cx, cy, r, n, tl, col, op, w, fill) {
    let g = '<g transform="translate(' + cx + ' ' + cy + ')" opacity="' + op + '">';
    g += '<circle r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + col + '" stroke-width="' + (w || 6) + '"/>';
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n;
      g += '<line x1="' + N(Math.cos(a) * r) + '" y1="' + N(Math.sin(a) * r) + '" x2="' + N(Math.cos(a) * (r + tl)) + '" y2="' + N(Math.sin(a) * (r + tl)) + '" stroke="' + col + '" stroke-width="' + Math.max(4, w * 1.3) + '"/>';
    }
    g += '</g>';
    return g;
  }
  function wrap(ch, s, col, phase, after, inner, label, bg) {
    const bgd = '<defs>' +
      '<radialGradient id="gx' + ch + 'g" cx=".5" cy=".4" r=".68"><stop offset="0" stop-color="' + (after ? s.bg[2] : col) + '" stop-opacity="' + (after ? '.28' : '.4') + '"/><stop offset=".52" stop-color="' + s.bg[0] + '" stop-opacity=".75"/><stop offset="1" stop-color="' + s.d + '"/></radialGradient>' +
      '<linearGradient id="gx' + ch + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.b + '" stop-opacity="0"/><stop offset="1" stop-color="' + s.d + '" stop-opacity=".86"/></linearGradient>' +
      '<radialGradient id="gx' + ch + 'v" cx=".5" cy=".5" r=".74"><stop offset=".55" stop-color="' + s.d + '" stop-opacity="0"/><stop offset="1" stop-color="' + s.d + '" stop-opacity=".9"/></radialGradient>' +
      '</defs>';
    const base = '<rect width="1600" height="1000" fill="' + s.bg[1] + '"/><rect width="1600" height="1000" fill="url(#gx' + ch + 'g)"/>';
    const tail = '<rect y="720" width="1600" height="280" fill="url(#gx' + ch + 'f)"/><rect width="1600" height="1000" fill="url(#gx' + ch + 'v)"/>' +
      '<g fill="none" stroke="' + col + '" stroke-opacity=".3" stroke-width="2"><path d="M30 62V30h56M1514 30h56v32M30 938v32h56M1570 970h-56"/></g>';
    return '<svg class="art boss-svg g-boss-svg g-boss-' + ch + (after ? ' is-after' : '') + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg" data-phase="' + esc(phase || '') + '">' +
      bgd + base + (bg || '') + '<g class="g-boss-fig">' + inner + '</g>' + tail + '</svg>';
  }

  /* ───────── 3 酸雾高地 · 三雾：三张互相争吵的雾脸 ───────── */
  function boss3(s, pi, after, col, col2) {
    const F = [
      { x: 462, y: 474, r: 112, c: '#c9d94a', c2: '#e6f0a2', look: 1 },
      { x: 800, y: 400, r: 168, c: '#e8dca0', c2: '#fbf6d8', look: 0 },
      { x: 1138, y: 470, r: 112, c: '#c8683c', c2: '#eda274', look: -1 }
    ];
    let g = '';
    /* 远景：歪斜厂房与烟囱（满屏，不随主体呼吸） */
    let bg = '<g fill="' + s.d + '" opacity=".9">';
    for (let i = 0; i < 4; i++) {
      const x = 60 + i * 400;
      bg += '<rect x="' + x + '" y="510" width="270" height="400"/><rect x="' + (x + 200) + '" y="280" width="40" height="240"/><ellipse cx="' + (x + 220) + '" cy="260" rx="72" ry="26" fill="' + s.a + '" opacity=".1"/>';
    }
    bg += '</g><ellipse cx="800" cy="900" rx="740" ry="112" fill="' + s.d + '" opacity=".85"/>';
    /* 地面的酸水洼 */
    g += '<ellipse cx="800" cy="888" rx="470" ry="58" fill="' + col + '" opacity=".1"/>';
    /* 三股雾柱：从地底升起，颜色各不相同 */
    F.forEach(function (q, i) {
      const act = pi === i, op = after ? .4 : (pi < 0 ? .95 : (act ? 1 : .32));
      g += '<g opacity="' + op + '">';
      for (let k = 0; k < 4; k++) {
        const x0 = q.x - q.r * .7 + k * q.r * .44, w = q.r * (.16 + k * .05);
        g += '<path d="M' + N(x0) + ' ' + N(q.y + q.r * .5) + ' C' + N(x0 - 80 + k * 28) + ' ' + N(q.y + q.r * 1.5) + ' ' + N(x0 + 96 - k * 24) + ' ' + N(q.y + q.r * 2.1) + ' ' + N(x0 - 34 + k * 16) + ' 900 L' + N(x0 + w * 2.4) + ' 900 C' + N(x0 + 160 - k * 22) + ' ' + N(q.y + q.r * 2.2) + ' ' + N(x0 + 14 - k * 12) + ' ' + N(q.y + q.r * 1.5) + ' ' + N(x0 + w * 1.7) + ' ' + N(q.y + q.r * .5) + ' Z" fill="' + q.c + '" opacity="' + (.09 + k * .05) + '"/>';
      }
      g += '</g>';
    });
    /* 三张脸 */
    F.forEach(function (q, i) {
      const act = pi === i, dim = after || (pi >= 0 && !act);
      const sc = act ? 1.08 : (dim ? .9 : 1);
      const op = after ? .5 : (pi < 0 ? 1 : (act ? 1 : .42));
      const r = q.r;
      g += '<g transform="translate(' + q.x + ' ' + q.y + ') scale(' + sc + ')" opacity="' + op + '">';
      if (act) g += '<ellipse rx="' + N(r * 1.8) + '" ry="' + N(r * 1.62) + '" fill="' + q.c + '" opacity=".13"/><ellipse rx="' + N(r * 1.3) + '" ry="' + N(r * 1.2) + '" fill="' + q.c + '" opacity=".1"/>';
      /* 云团轮廓：先画一圈鼓包，再用实心盖掉内描边 */
      let bumps = '';
      [[-.86, -.3, .46], [-.6, -.82, .44], [0, -1, .46], [.6, -.82, .44], [.86, -.3, .46], [.8, .42, .42], [-.8, .42, .42], [-.42, .78, .4], [.42, .78, .4]].forEach(function (b) {
        bumps += '<circle cx="' + (b[0] * r).toFixed(0) + '" cy="' + (b[1] * r).toFixed(0) + '" r="' + (b[2] * r).toFixed(0) + '"/>';
      });
      g += '<g fill="#0b1008" stroke="' + q.c + '" stroke-width="6" stroke-opacity=".85">' + bumps + '<ellipse rx="' + r + '" ry="' + N(r * .92) + '"/></g>';
      g += '<ellipse rx="' + (r - 8) + '" ry="' + N(r * .92 - 8) + '" fill="#090d07"/>';
      /* 怒眉、眼 */
      const ex = r * .36, ey = -r * .12, lk = q.look, px = lk * r * .08;
      g += '<path d="M' + N(-ex - r * .24) + ' ' + N(ey - r * .28) + ' L' + N(-ex + r * .2) + ' ' + N(ey - r * .12) + '" stroke="' + q.c + '" stroke-width="' + N(r * .075) + '" stroke-linecap="round"/>';
      g += '<path d="M' + N(ex + r * .24) + ' ' + N(ey - r * .28) + ' L' + N(ex - r * .2) + ' ' + N(ey - r * .12) + '" stroke="' + q.c + '" stroke-width="' + N(r * .075) + '" stroke-linecap="round"/>';
      g += '<ellipse cx="' + N(-ex) + '" cy="' + N(ey) + '" rx="' + N(r * .17) + '" ry="' + N(r * .12) + '" fill="' + q.c2 + '" opacity=".92"/>';
      g += '<ellipse cx="' + N(ex) + '" cy="' + N(ey) + '" rx="' + N(r * .17) + '" ry="' + N(r * .12) + '" fill="' + q.c2 + '" opacity=".92"/>';
      g += '<ellipse cx="' + N(-ex + px) + '" cy="' + N(ey) + '" rx="' + N(r * .06) + '" ry="' + N(r * .1) + '" fill="#0a0f07"/>';
      g += '<ellipse cx="' + N(ex + px) + '" cy="' + N(ey) + '" rx="' + N(r * .06) + '" ry="' + N(r * .1) + '" fill="#0a0f07"/>';
      /* 嘴：轮到的这一相张嘴怒吼，其余闭嘴抿着 */
      const my = r * .4;
      if (act) {
        g += '<path d="M' + N(-r * .46) + ' ' + N(my - r * .02) + ' Q0 ' + N(my + r * .46) + ' ' + N(r * .46) + ' ' + N(my - r * .02) + ' Q0 ' + N(my + r * .08) + ' ' + N(-r * .46) + ' ' + N(my - r * .02) + ' Z" fill="#050704" stroke="' + q.c + '" stroke-width="5"/>';
        for (let t = -2; t <= 2; t++) g += '<path d="M' + N(t * r * .15 - r * .045) + ' ' + N(my + r * .01) + ' l' + N(r * .045) + ' ' + N(r * .13) + ' l' + N(r * .045) + ' ' + N(-r * .13) + ' Z" fill="' + q.c2 + '" opacity=".9"/>';
        g += '<path d="M0 ' + N(my + r * .36) + ' q-26 50 10 92 q30 38 -8 80" stroke="' + q.c2 + '" stroke-width="22" stroke-linecap="round" fill="none" opacity=".14"/>';
        g += '<path d="M0 ' + N(my + r * .36) + ' q-26 50 10 92 q30 38 -8 80" stroke="' + q.c2 + '" stroke-width="9" stroke-linecap="round" fill="none" opacity=".3"/>';
      } else {
        g += '<path d="M' + N(-r * .36) + ' ' + N(my + r * .04) + ' q' + N(r * .12) + ' ' + N(-r * .1) + ' ' + N(r * .22) + ' 0 t' + N(r * .2) + ' ' + N(r * .03) + ' t' + N(r * .18) + ' ' + N(-r * .03) + '" fill="none" stroke="' + q.c + '" stroke-width="6" stroke-linecap="round" opacity=".9"/>';
      }
      g += '</g>';
    });
    /* 两张脸之间吵出来的锯齿雾电 */
    g += '<g fill="none" stroke="' + col2 + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (after ? .16 : .5) + '">' +
      '<path d="M574 470 L592 436 L602 462 L624 420 L634 446 L652 424" stroke-width="5"/>' +
      '<path d="M948 424 L966 446 L976 420 L998 462 L1008 436 L1026 470" stroke-width="5"/>' +
      '<path d="M580 520 q26 -14 46 2 M974 520 q24 -16 46 -2" stroke-width="4" opacity=".7"/>' +
      '</g>';
    return { inner: g, bg: bg };
  }

  /* ───────── 4 银光矿洞 · 早半秒：镜厅里的镜像双身与错拍叠影 ───────── */
  function boss4(s, pi, after, col, col2) {
    const echoN = after ? 0 : (pi === 2 ? 4 : (pi === 1 ? 2 : 1));
    let g = '';
    /* 镜厅拱窗与碎镜（满屏背景） */
    let bg = '<g fill="#060b11" stroke="' + s.a + '" stroke-opacity=".15" stroke-width="4">';
    for (let i = 0; i < 4; i++) bg += '<path d="M' + (80 + i * 390) + ' 900 V340 A155 155 0 0 1 ' + (390 + i * 390) + ' 340 V900 Z"/>';
    bg += '</g>';
    for (let i = 0; i < 5; i++) {
      const x = 150 + i * 330, y = 86 + (i % 2) * 44;
      bg += '<path d="M' + x + ' ' + y + ' l66 -16 l-6 176 l-66 12 Z" fill="#0b141c" stroke="' + s.a + '" stroke-opacity=".22" stroke-width="3"/>';
    }
    bg += '<ellipse cx="800" cy="891" rx="700" ry="94" fill="#03070a" opacity=".85"/>';
    /* 地面反光 */
    g += '<ellipse cx="800" cy="880" rx="420" ry="46" fill="' + col + '" opacity=".14"/>';
    /* 中央立镜 */
    g += '<g><path d="M772 128 L832 108 L834 878 L766 894 Z" fill="#0a1219" stroke="' + col2 + '" stroke-width="5"/>' +
      '<path d="M802 132 L806 884" stroke="' + col2 + '" stroke-width="2.5" opacity=".5"/>' +
      '<path d="M784 186 L786 420 M820 500 L822 760" stroke="' + s.a + '" stroke-width="3" opacity=".3"/>' +
      '<path d="M800 116 L800 900" stroke="' + col + '" stroke-width="12" opacity=".16"/></g>';
    g += '<path d="M800 150 V892" stroke="' + col2 + '" stroke-width="2" stroke-dasharray="3 12" opacity=".4"/>';
    /* 人形：dir=+1 面向右，dir=-1 面向左；dx/dy 叠影偏移 */
    function person(cx, dir, dx, dy, op, rim, simple, tilt) {
      const t = 'translate(' + (cx + dx) + ' ' + dy + ') scale(' + dir + ' 1)' + (tilt ? ' rotate(' + tilt + ' 0 620)' : '');
      let h = '<g transform="' + t + '" opacity="' + op + '">';
      const body = '<ellipse cx="0" cy="308" rx="72" ry="84"/>' +
        '<path d="M-128 896 C-136 660 -112 470 -24 402 C22 376 66 372 102 396 L300 474 L286 528 L118 476 C142 610 146 770 146 896 Z"/>' +
        '<path d="M250 462 q64 -22 104 2 l-10 38 q-52 -14 -98 12 z"/>';
      if (simple) {
        h += '<g fill="none" stroke="' + rim + '" stroke-width="6" stroke-linejoin="round">' + body + '</g>';
      } else {
        h += '<g fill="#070c11" stroke="' + rim + '" stroke-width="6" stroke-linejoin="round">' + body + '</g>';
        h += '<path d="M-46 480 C-58 620 -60 760 -56 890 M36 448 C26 600 18 740 20 890" fill="none" stroke="' + rim + '" stroke-opacity=".3" stroke-width="3"/>';
        h += '<path d="M-74 246 q74 -82 148 0 q-28 -24 -74 -24 t-74 24z" fill="' + rim + '" opacity=".22"/>';
        h += '<ellipse cx="24" cy="300" rx="9" ry="13" fill="' + rim + '"/><path d="M4 274 q24 -12 44 0" stroke="' + rim + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      }
      return h + '</g>';
    }
    for (let e = echoN; e >= 1; e--) {
      g += person(552, 1, -e * 20, 0, (0.36 - e * 0.06).toFixed(2), col2, true, 0);
      g += person(1048, -1, e * 20, -28, (0.36 - e * 0.06).toFixed(2), col2, true, -4);
    }
    g += person(552, 1, 0, 0, 1, col, false, 0);
    g += person(1048, -1, 0, -28, after ? .55 : 1, after ? s.b : col, false, -5);
    /* 镜里早半秒的那只手 */
    if (!after) {
      g += '<ellipse cx="800" cy="470" rx="28" ry="28" fill="' + col2 + '" opacity=".22"/>';
      g += '<g opacity=".72" fill="none" stroke="' + col2 + '" stroke-width="5" stroke-linecap="round"><path d="M806 464 q-24 -26 -32 -58 M812 466 q0 -36 2 -66 M818 468 q22 -22 34 -48"/></g>';
    }
    /* 三相特征 */
    if (pi === 0 && !after) {
      for (let i = 0; i < 12; i++) g += '<circle cx="' + (782 + (i * 37) % 40) + '" cy="' + (180 + i * 52) + '" r="' + (3 + i % 3) + '" fill="#eaf3fa" opacity=".6"/>';
      g += '<path d="M540 420 q-60 90 -60 210" stroke="#eaf3fa" stroke-width="3" fill="none" opacity=".35" stroke-dasharray="8 10"/>';
    } else if (pi === 1 && !after) {
      for (let i = 0; i < 10; i++) g += '<ellipse cx="' + (768 - (i % 3) * 10 + (i % 2) * 70) + '" cy="' + (300 + i * 58) + '" rx="' + (8 + i % 4 * 4) + '" ry="' + (14 + i % 5 * 5) + '" fill="' + col + '" opacity=".35"/>';
      g += '<ellipse cx="800" cy="880" rx="300" ry="30" fill="' + col + '" opacity=".2"/>';
      g += '<path d="M420 480 q40 130 30 280 M1180 452 q-40 130 -30 280" stroke="' + col + '" stroke-width="5" fill="none" opacity=".4" stroke-dasharray="12 14"/>';
    } else if (pi === 2 && !after) {
      g += '<g opacity=".55"><ellipse cx="800" cy="288" rx="46" ry="54" fill="none" stroke="' + col + '" stroke-width="4"/><path d="M746 560 C764 452 838 452 854 560 L866 720 L734 720 Z" fill="none" stroke="' + col + '" stroke-width="4"/></g>';
    }
    return { inner: g, bg: bg };
  }

  /* ───────── 5 水晶回廊 · 晶格：六棱晶柱与晶格 ───────── */
  function boss5(s, pi, after, col, col2) {
    let g = '';
    function shard(x, y, w, h, rot, colr, op) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')" opacity="' + op + '"><path d="M0 ' + (-h / 2) + ' L' + (w / 2) + ' ' + (-h / 6) + ' L' + (w * .32) + ' ' + (h / 2) + ' L' + (-w * .34) + ' ' + (h / 2) + ' L' + (-w / 2) + ' ' + (-h / 6) + ' Z" fill="' + s.bg[0] + '" stroke="' + colr + '" stroke-width="4"/><path d="M0 ' + (-h / 2) + ' V' + (h / 2) + '" stroke="' + colr + '" stroke-width="2" opacity=".5"/></g>';
    }
    g += shard(376, 256, 86, 144, -18, col, .82) + shard(1226, 244, 90, 160, 16, col, .82) + shard(392, 706, 116, 182, 8, col, .55) + shard(1208, 720, 108, 174, -10, col, .55);
    g += shard(334, 540, 56, 96, 24, col2, .5) + shard(1268, 540, 58, 100, -22, col2, .5);
    g += '<ellipse cx="800" cy="902" rx="490" ry="80" fill="' + s.d + '" opacity=".82"/>';
    for (let i = 0; i < 8; i++) g += '<path d="M' + (368 + i * 105) + ' 905 l18 -30 l12 30 z" fill="' + col + '" opacity="' + (.2 + i % 3 * .1) + '"/>';
    /* 主晶柱 */
    g += '<ellipse cx="800" cy="480" rx="330" ry="360" fill="' + col + '" opacity=".1"/>';
    g += '<path d="M800 108 L1010 288 L1000 300 L928 800 L672 800 L600 300 L590 288 Z" fill="#0d1024" stroke="' + col + '" stroke-width="7"/>';
    g += '<g fill="none" stroke="' + col + '" stroke-opacity=".5" stroke-width="3"><path d="M800 108 L800 800 M590 288 L800 420 L1010 288 M600 300 L800 420 L1000 300 M672 800 L800 660 L928 800 M800 420 V660"/></g>';
    g += '<g fill="' + col2 + '" opacity=".08"><path d="M800 108 L590 288 L800 420 Z"/><path d="M800 420 L1000 300 L928 800 Z"/></g>';
    /* 内部晶格：三相三套花样 */
    if (!after) {
      if (pi === 0) {
        g += '<g stroke="' + col2 + '" stroke-opacity=".28" stroke-width="2"><path d="M688 300 H913 M688 392 H913 M688 484 H913 M688 576 H913 M688 668 H913 M688 300 V668 M763 300 V668 M838 300 V668 M913 300 V668"/></g>';
        for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) g += '<circle cx="' + (688 + c * 75) + '" cy="' + (300 + r * 92) + '" r="' + ((c + r) % 2 ? 9 : 7) + '" fill="' + ((c + r) % 2 ? col : col2) + '" opacity=".78"/>';
      } else if (pi === 1) {
        for (let i = 0; i < 16; i++) {
          const x = 660 + (i * 73) % 260, y = 280 + (i * 97) % 420, x2 = 660 + ((i + 5) * 73) % 260, y2 = 280 + ((i + 5) * 97) % 420;
          g += '<line x1="' + x + '" y1="' + y + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-opacity=".3" stroke-width="2"/>';
        }
        for (let i = 0; i < 16; i++) g += '<circle cx="' + (660 + (i * 73) % 260) + '" cy="' + (280 + (i * 97) % 420) + '" r="6" fill="' + col2 + '" opacity=".72"/>';
      } else {
        for (let i = 0; i < 12; i++) {
          const x = 672 + (i % 4) * 86, y = 300 + Math.floor(i / 4) * 122;
          g += '<g fill="none" stroke="' + col2 + '" stroke-width="3" opacity=".72"><circle cx="' + x + '" cy="' + y + '" r="13"/><circle cx="' + (x + 24) + '" cy="' + (y - 10) + '" r="8"/><line x1="' + (x + 10) + '" y1="' + (y - 4) + '" x2="' + (x + 18) + '" y2="' + (y - 8) + '"/></g>';
        }
      }
    }
    /* 晶心：被锁在柱心的火 */
    g += '<circle cx="800" cy="530" r="128" fill="' + col + '" opacity="' + (after ? .1 : .16) + '"/><circle cx="800" cy="530" r="84" fill="#0b0e1e" stroke="' + col2 + '" stroke-width="5"/>';
    g += '<circle cx="800" cy="530" r="52" fill="' + (after ? s.bg[2] : col) + '" opacity="' + (after ? .25 : .55) + '"/><circle cx="800" cy="530" r="24" fill="' + col2 + '" opacity="' + (after ? .4 : .9) + '"/>';
    if (!after) g += '<g fill="none" stroke="' + col2 + '" stroke-width="3" opacity=".7"><circle cx="800" cy="530" r="106" stroke-dasharray="4 12"/><path d="M800 392 v38 M800 630 v38 M662 530 h38 M900 530 h38"/></g>';
    /* 晶冠：顶部浮着的碎晶 */
    g += shard(800, 92, 84, 128, 0, col, after ? .5 : .95) + shard(692, 166, 54, 92, -28, col, after ? .35 : .75) + shard(908, 164, 54, 92, 28, col, after ? .35 : .75);
    if (!after) g += '<g fill="none" stroke="' + col2 + '" stroke-width="3" opacity=".75"><path d="M800 108 L770 236 L812 320 L772 420 M1010 288 L922 352 L940 424 M672 800 L704 720 L676 660 L700 590"/></g>';
    return { inner: g };
  }

  /* ───────── 6 永动钟楼 · 齿轮巨钟与摆锤 ───────── */
  function boss6(s, pi, after, col, col2) {
    let g = '';
    /* 钟楼塔身 */
    g += '<path d="M560 1000 V300 Q560 120 800 120 Q1040 120 1040 300 V1000 Z" fill="#0b0805" stroke="' + s.a + '" stroke-opacity=".22" stroke-width="6"/>';
    g += '<ellipse cx="800" cy="910" rx="488" ry="80" fill="' + s.d + '" opacity=".85"/>';
    /* 两侧齿轮组 */
    g += gear(430, 598, 106, 16, 22, col2, after ? .3 : .55, 5, '#0c0906');
    g += gear(430, 598, 40, 10, 14, col, after ? .3 : .6, 4, '#0c0906');
    g += gear(1166, 574, 110, 18, 22, col2, after ? .3 : .55, 5, '#0c0906');
    g += gear(1166, 574, 42, 10, 14, col, after ? .3 : .6, 4, '#0c0906');
    g += '<g stroke="' + col2 + '" stroke-opacity=".45" stroke-width="6" fill="none"><path d="M520 572 L604 512"/><path d="M1080 552 L1000 498"/><path d="M478 694 L600 740"/><path d="M1118 686 L1002 732"/></g>';
    /* 巨钟外齿圈与钟面 */
    g += gear(800, 430, 318, 36, 34, col, after ? .4 : .8, 9, 'none');
    g += '<circle cx="800" cy="430" r="282" fill="#120d08" stroke="' + col + '" stroke-width="8"/>';
    g += '<circle cx="800" cy="430" r="252" fill="none" stroke="' + col2 + '" stroke-opacity=".32" stroke-width="3"/>';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, r1 = i % 3 === 0 ? 214 : 232;
      g += '<line x1="' + N(800 + Math.cos(a) * r1) + '" y1="' + N(430 + Math.sin(a) * r1) + '" x2="' + N(800 + Math.cos(a) * 252) + '" y2="' + N(430 + Math.sin(a) * 252) + '" stroke="' + (i % 3 === 0 ? col : col2) + '" stroke-opacity=".8" stroke-width="' + (i % 3 === 0 ? 8 : 4) + '"/>';
    }
    /* 两只齿轮眼 */
    g += '<g opacity="' + (after ? .45 : 1) + '">' + gear(694, 384, 50, 10, 14, col, .95, 4, '#0d0906') + gear(906, 384, 50, 10, 14, col, .95, 4, '#0d0906') +
      '<circle cx="694" cy="384" r="24" fill="' + col2 + '" opacity="' + (after ? .3 : .85) + '"/><circle cx="906" cy="384" r="24" fill="' + col2 + '" opacity="' + (after ? .3 : .85) + '"/>' +
      '<ellipse cx="694" cy="384" rx="7" ry="20" fill="#0a0705"/><ellipse cx="906" cy="384" rx="7" ry="20" fill="#0a0705"/></g>';
    /* 永远 3:07 */
    const ha = (3 + 7 / 60) * Math.PI / 6 - Math.PI / 2, ma = 7 * Math.PI / 30 - Math.PI / 2;
    g += '<g stroke-linecap="round"><line x1="800" y1="430" x2="' + N(800 + Math.cos(ha) * 138) + '" y2="' + N(430 + Math.sin(ha) * 138) + '" stroke="' + col + '" stroke-width="18"/><line x1="800" y1="430" x2="' + N(800 + Math.cos(ma) * 206) + '" y2="' + N(430 + Math.sin(ma) * 206) + '" stroke="' + col2 + '" stroke-width="10"/></g>';
    g += '<circle cx="800" cy="430" r="20" fill="' + col + '"/><circle cx="800" cy="430" r="8" fill="#0a0705"/>';
    /* 钟面下的裂口嘴 */
    g += '<path d="M712 588 Q800 548 888 588 Q800 640 712 588 Z" fill="#050302" stroke="' + col + '" stroke-width="5"/>';
    for (let t = 0; t < 6; t++) g += '<path d="M' + (730 + t * 26) + ' ' + (588 + (t % 2 ? 6 : -2)) + ' l10 22 l10 -24 z" fill="' + col2 + '" opacity=".7"/>';
    /* 摆锤 */
    g += '<g class="gbx-pend"><path d="M800 612 V826" stroke="' + col + '" stroke-width="10"/><circle cx="800" cy="856" r="64" fill="#0d0906" stroke="' + col + '" stroke-width="7"/><circle cx="800" cy="856" r="34" fill="' + col + '" opacity="' + (after ? .18 : .5) + '"/><circle cx="800" cy="856" r="13" fill="' + col2 + '" opacity="' + (after ? .3 : .9) + '"/></g>';
    if (after) g += '<g opacity=".35"><path d="M732 850 q68 16 136 0" stroke="' + col2 + '" stroke-width="4" fill="none"/></g>';
    g += '<rect x="742" y="196" width="116" height="50" rx="6" fill="#0d0906" stroke="' + col + '" stroke-opacity=".6" stroke-width="3"/><text x="800" y="231" text-anchor="middle" font-family="serif" font-size="30" fill="' + col2 + '" letter-spacing="2">3:07</text>';
    return { inner: g };
  }

  /* ───────── 7 无眠盐井 · 井眠：井口、半沉的头与水里伸出的长手 ───────── */
  function boss7(s, pi, after, col, col2) {
    let g = '';
    /* 井壁盐环（背景） */
    for (let i = 0; i < 6; i++) g += '<ellipse cx="800" cy="' + (170 + i * 44) + '" rx="' + (150 + i * 62) + '" ry="' + (60 + i * 25) + '" fill="none" stroke="' + (i % 2 ? s.a : s.b) + '" stroke-opacity="' + (.1 + i * .03) + '" stroke-width="' + (3 + i % 2) + '"/>';
    /* 水面与井沿 */
    g += '<ellipse cx="800" cy="660" rx="440" ry="196" fill="#03141a" stroke="' + col + '" stroke-width="8"/>';
    g += '<ellipse cx="800" cy="660" rx="482" ry="218" fill="none" stroke="' + col2 + '" stroke-opacity=".45" stroke-width="10" stroke-dasharray="34 22"/>';
    g += '<ellipse cx="800" cy="668" rx="366" ry="152" fill="#041a20"/>';
    for (let i = 0; i < 4; i++) g += '<ellipse cx="800" cy="668" rx="' + (80 + i * 68) + '" ry="' + (32 + i * 27) + '" fill="none" stroke="' + col2 + '" stroke-opacity=".28" stroke-width="3"/>';
    /* 半沉的头 */
    const sink = after ? 84 : 0;
    g += '<g transform="translate(0 ' + sink + ')" opacity="' + (after ? .55 : 1) + '">';
    g += '<path d="M606 726 C622 592 700 546 800 546 C900 546 978 592 994 726 C920 768 680 768 606 726 Z" fill="#051318" stroke="' + col + '" stroke-opacity=".55" stroke-width="6"/>';
    g += '<path d="M656 566 C656 424 704 322 800 302 C896 322 944 424 944 566 C882 624 718 624 656 566 Z" fill="#06181e" stroke="' + col + '" stroke-width="7"/>';
    g += '<path d="M686 566 C690 456 728 376 800 356 C872 376 910 456 914 566 C860 608 740 608 686 566 Z" fill="#020b0e" stroke="' + col2 + '" stroke-opacity=".5" stroke-width="4"/>';
    const eye = after ? .25 : .95;
    g += '<g stroke="' + col2 + '" stroke-width="7" stroke-linecap="round" opacity="' + eye + '"><path d="M730 468 q26 14 54 2"/><path d="M816 470 q26 12 54 -2"/></g>';
    g += '<path d="M760 546 q40 14 80 0" stroke="' + col + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    for (let i = 0; i < 9; i++) g += '<circle cx="' + (690 + (i * 53) % 220) + '" cy="' + (340 + (i * 41) % 150) + '" r="' + (5 + i % 4 * 3) + '" fill="' + s.b + '" opacity=".24"/>';
    for (let i = 0; i < 5; i++) g += '<path d="M' + (716 + i * 42) + ' 594 q-8 26 0 36 q8 -10 0 -36z" fill="' + col2 + '" opacity=".55"/>';
    g += '</g>';
    /* 从水里伸出的两只长手 */
    if (!after) {
      function arm(dir, colr) {
        const x0 = 800 + dir * 286, x1 = 800 + dir * 368;
        let a = '<g fill="none" stroke="' + colr + '" stroke-linecap="round" stroke-linejoin="round">';
        a += '<path d="M' + x0 + ' 706 C' + (x0 + dir * 76) + ' 600 ' + (x1 + dir * 26) + ' 520 ' + x1 + ' 430" stroke-width="32"/>';
        a += '<path d="M' + x0 + ' 706 C' + (x0 + dir * 76) + ' 600 ' + (x1 + dir * 26) + ' 520 ' + x1 + ' 430" stroke-width="11" stroke="#04161c"/>';
        [[-40, -70, -26, -122], [-16, -80, -12, -140], [4, -82, 2, -144], [24, -78, 16, -130], [44, -62, 34, -104]].forEach(function (q) {
          a += '<path d="M' + (x1 + dir * (q[0] * .2)) + ' 438 q' + (dir * q[0]) + ' ' + (q[1] + 54) + ' ' + (dir * q[2]) + ' ' + (q[3] + 22) + '" stroke-width="13"/>';
        });
        return a + '</g>';
      }
      g += arm(-1, col) + arm(1, col) + '<g fill="' + col2 + '" opacity=".55"><circle cx="' + (800 - 368) + '" cy="436" r="7"/><circle cx="' + (800 + 368) + '" cy="436" r="7"/></g>';
    } else {
      g += '<g fill="none" stroke="' + s.b + '" stroke-opacity=".35" stroke-width="10" stroke-linecap="round"><path d="M528 712 q-34 60 -22 124 M1072 712 q34 60 22 124"/></g>';
    }
    /* 漂在水面的手印 */
    for (let i = 0; i < 4; i++) {
      const x = 596 + i * 132, y = 820 + (i % 2) * 16;
      g += '<g transform="translate(' + x + ' ' + y + ') rotate(' + (i * 13 - 18) + ')" fill="' + col2 + '" opacity=".22"><ellipse rx="15" ry="19"/><rect x="-14" y="-38" width="6" height="24" rx="3"/><rect x="-6" y="-44" width="6" height="28" rx="3"/><rect x="2" y="-42" width="6" height="26" rx="3"/><rect x="10" y="-35" width="6" height="20" rx="3"/></g>';
    }
    return { inner: g };
  }

  /* ───────── 8 果香温室 · 甜笼：花藤编成的笼与果核 ───────── */
  function boss8(s, pi, after, col, col2) {
    let g = '';
    /* 温室玻璃顶与垂藤（满屏背景） */
    let bg = '<g fill="none" stroke="' + s.b + '" stroke-opacity=".28" stroke-width="5"><path d="M800 30 L110 1000 M800 30 L1490 1000 M800 30 V1000 M240 300 H1360 M140 560 H1460 M60 820 H1540"/></g>';
    for (let i = 0; i < 5; i++) bg += '<path d="M' + (170 + i * 315) + ' 0 q30 180 -16 370" stroke="' + s.b + '" stroke-opacity=".4" stroke-width="6" fill="none"/>';
    bg += '<ellipse cx="800" cy="910" rx="640" ry="78" fill="' + s.d + '" opacity=".5"/>';
    g += '<ellipse cx="800" cy="910" rx="380" ry="42" fill="' + s.d + '" opacity=".35"/>';
    /* 笼条：从顶部环弯到底部环的藤蔓 */
    for (let i = 0; i < 7; i++) {
      const bx = 470 + i * 110, sx = 744 + i * 18, w = Math.abs(i - 3) * 16;
      g += '<path d="M' + sx + ' 152 C' + N(sx - (i - 3) * 46 - 40) + ' 300 ' + (bx - 34) + ' 560 ' + bx + ' 806" fill="none" stroke="#6d2438" stroke-width="' + (12 - Math.abs(i - 3)) + '" opacity=".88"/>';
      g += '<path d="M' + sx + ' 152 C' + N(sx - (i - 3) * 46 - 40) + ' 300 ' + (bx - 34) + ' 560 ' + bx + ' 806" fill="none" stroke="' + col2 + '" stroke-width="' + (4 - Math.abs(i - 3) * .4) + '" opacity=".7" stroke-dasharray="14 26"/>';
      for (let k = 0; k < 5; k++) {
        const t = 0.15 + k * 0.17, yy = 152 + t * 654;
        const xx = sx + (bx - sx) * t + Math.sin(t * 3.14) * ((i - 3) * -46 - 30);
        g += '<path d="M' + xx.toFixed(0) + ' ' + yy.toFixed(0) + ' l' + (i < 3 ? -16 : 16) + ' -10" stroke="' + s.b + '" stroke-width="5" stroke-linecap="round" opacity=".9"/>';
      }
    }
    [[300, 260], [450, 328], [610, 356], [760, 336]].forEach(function (q, i) {
      g += '<ellipse cx="800" cy="' + q[0] + '" rx="' + q[1] + '" ry="' + (q[1] * .24).toFixed(0) + '" fill="none" stroke="' + col2 + '" stroke-opacity=".5" stroke-width="5" stroke-dasharray="' + (i % 2 ? '18 10' : '10 8') + '"/>';
    });
    /* 顶环 */
    g += '<path d="M736 154 Q800 84 864 154" fill="none" stroke="' + col2 + '" stroke-width="8"/><ellipse cx="800" cy="152" rx="72" ry="22" fill="none" stroke="' + col2 + '" stroke-width="7"/>';
    /* 笼中的果核：巨大的心形果核，正中一道竖瞳 */
    g += '<g transform="translate(800 540)" opacity="' + (after ? .55 : 1) + '">';
    g += '<ellipse rx="250" ry="240" fill="' + col + '" opacity="' + (after ? .06 : .13) + '"/>';
    g += '<path d="M0 -138 C86 -186 190 -110 172 -10 C156 78 66 136 0 176 C-66 136 -156 78 -172 -10 C-190 -110 -86 -186 0 -138 Z" fill="#2a1016" stroke="' + col + '" stroke-width="7"/>';
    g += '<path d="M0 -138 C86 -186 190 -110 172 -10 C156 78 66 136 0 176 Z" fill="' + col + '" opacity=".18"/>';
    g += '<ellipse cx="0" cy="6" rx="74" ry="58" fill="#f7e6d2" opacity="' + (after ? .35 : .9) + '"/>';
    g += '<ellipse cx="0" cy="6" rx="22" ry="46" fill="#1c0b10"/><circle cx="-14" cy="-10" r="8" fill="#fff" opacity=".8"/>';
    g += '<path d="M-44 70 q44 26 88 0" stroke="' + col + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    g += '<path d="M0 -136 q10 -34 42 -44" stroke="' + s.b + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
    g += '</g>';
    /* 花 */
    function bloom(x, y, r, c, cy2) {
      let b = '<g transform="translate(' + x + ' ' + y + ')">';
      for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3;
        b += '<ellipse cx="' + N(Math.cos(a) * r * .56) + '" cy="' + N(Math.sin(a) * r * .56) + '" rx="' + N(r * .44) + '" ry="' + N(r * .28) + '" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + N(Math.cos(a) * r * .56) + ' ' + N(Math.sin(a) * r * .56) + ')" fill="' + c + '" opacity="' + (after ? .4 : .88) + '"/>';
      }
      b += '<circle r="' + N(r * .26) + '" fill="' + cy2 + '"/><circle r="' + N(r * .11) + '" fill="' + s.d + '"/></g>';
      return b;
    }
    const FC = [col, col2, '#ffc0cb', '#fff0d8'];
    g += bloom(470, 806, 52, FC[0], '#7a2a3c') + bloom(800, 812, 54, FC[1], '#7a2a3c') + bloom(1130, 806, 52, FC[0], '#7a2a3c') +
      bloom(640, 672, 44, FC[2], '#8a3040') + bloom(960, 672, 44, FC[2], '#8a3040') +
      bloom(520, 252, 40, FC[3], '#8a3040') + bloom(1080, 252, 40, FC[3], '#8a3040') + bloom(800, 150, 46, FC[1], '#8a3040');
    /* 挂果 */
    function fruit(x, y, r, c) {
      return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="' + c + '" opacity="' + (after ? .45 : .9) + '" stroke="' + s.d + '" stroke-opacity=".3"/><path d="M-' + N(r * .4) + ' ' + N(-r * .3) + ' q' + N(r * .3) + ' -' + N(r * .3) + ' ' + N(r * .6) + ' 0" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/></g>';
    }
    g += fruit(392, 418, 24, '#ff9db0') + fruit(1208, 428, 26, '#ffd9a6') + fruit(414, 616, 22, '#ffb3b3') + fruit(1186, 624, 24, '#ff9db0') + fruit(700, 332, 18, '#ffd0d8') + fruit(900, 332, 20, '#ffd0d8');
    g += '<text x="800" y="948" text-anchor="middle" font-family="serif" font-size="30" fill="' + col + '" opacity="' + (after ? .25 : .8) + '" letter-spacing="22">留 下 来</text>';
    return { inner: g, bg: bg };
  }

  /* ───────── 9 香料地窖 · 百味：三层坛塔 ───────── */
  function boss9(s, pi, after, col, col2) {
    let g = '';
    /* 地窖木架、瓶罐剪影、吊挂香料与地面（满屏背景） */
    let bg = '<g fill="#150d07" opacity=".85"><rect x="0" y="70" width="1600" height="16"/><rect x="0" y="300" width="1600" height="14"/><rect x="0" y="560" width="1600" height="14"/><rect x="0" y="900" width="1600" height="100"/></g>';
    for (let i = 0; i < 9; i++) { const x = 50 + i * 185, h = 60 + (i * 37) % 62; bg += '<rect x="' + x + '" y="' + (300 - h) + '" width="52" height="' + h + '" rx="8" fill="' + (i % 2 ? '#3c2a10' : '#4a1622') + '" opacity=".7"/>'; }
    bg += '<ellipse cx="800" cy="912" rx="700" ry="82" fill="' + s.d + '" opacity=".82"/>';
    for (let i = 0; i < 5; i++) { const x = 150 + i * 112; bg += '<path d="M' + x + ' 0 v' + (84 + i % 3 * 30) + '" stroke="' + s.a + '" stroke-opacity=".4" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (98 + i % 3 * 30) + '" rx="16" ry="24" fill="' + col2 + '" opacity=".35"/>'; }
    for (let i = 0; i < 5; i++) { const x = 1250 + i * 62; bg += '<path d="M' + x + ' 0 v' + (94 + i % 2 * 50) + '" stroke="' + s.a + '" stroke-opacity=".4" stroke-width="3"/><rect x="' + (x - 12) + '" y="' + (94 + i % 2 * 50) + '" width="24" height="44" rx="6" fill="' + col + '" opacity=".3"/>'; }
    /* 坛子 */
    function jar(cx, cy, rx, ry, body, stroke, op, glow) {
      let j = '<g opacity="' + op + '">';
      if (glow) j += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + N(rx * 1.35) + '" ry="' + N(ry * 1.6) + '" fill="' + stroke + '" opacity=".14"/>';
      j += '<path d="M' + (cx - rx) + ' ' + cy + ' C' + (cx - rx) + ' ' + N(cy - ry * 1.05) + ' ' + N(cx - rx * .52) + ' ' + N(cy - ry * 1.3) + ' ' + N(cx - rx * .44) + ' ' + N(cy - ry * 1.42) + ' L' + N(cx + rx * .44) + ' ' + N(cy - ry * 1.42) + ' C' + N(cx + rx * .52) + ' ' + N(cy - ry * 1.3) + ' ' + (cx + rx) + ' ' + N(cy - ry * 1.05) + ' ' + (cx + rx) + ' ' + cy + ' C' + (cx + rx) + ' ' + N(cy + ry * .62) + ' ' + N(cx + rx * .6) + ' ' + N(cy + ry * .9) + ' ' + cx + ' ' + N(cy + ry * .9) + ' C' + N(cx - rx * .6) + ' ' + N(cy + ry * .9) + ' ' + (cx - rx) + ' ' + N(cy + ry * .62) + ' ' + (cx - rx) + ' ' + cy + ' Z" fill="' + body + '" stroke="' + stroke + '" stroke-width="6"/>';
      j += '<rect x="' + N(cx - rx * .56) + '" y="' + N(cy - ry * 1.58) + '" width="' + N(rx * 1.12) + '" height="' + N(ry * .3) + '" rx="' + N(ry * .12) + '" fill="' + s.d + '" stroke="' + stroke + '" stroke-width="5"/>';
      j += '<path d="M' + N(cx - rx * .92) + ' ' + N(cy + ry * .1) + ' q' + N(rx * .92) + ' ' + N(ry * .34) + ' ' + N(rx * 1.84) + ' 0" fill="none" stroke="' + stroke + '" stroke-opacity=".38" stroke-width="4"/>';
      j += '<path d="M' + N(cx - rx * .86) + ' ' + N(cy + ry * .42) + ' q' + N(rx * .86) + ' ' + N(ry * .3) + ' ' + N(rx * 1.72) + ' 0" fill="none" stroke="' + stroke + '" stroke-opacity=".22" stroke-width="3"/>';
      j += '<path d="M' + N(cx - rx * .8) + ' ' + N(cy - ry * .5) + ' q' + N(rx * .4) + ' -' + N(ry * .5) + ' ' + N(rx * .62) + ' -' + N(ry * .56) + '" fill="none" stroke="' + stroke + '" stroke-opacity=".4" stroke-width="5"/>';
      return j + '</g>';
    }
    g += jar(800, 768, 318, 138, '#1d1109', pi === 2 && !after ? col2 : col, 1, pi === 2 && !after);
    g += jar(800, 566, 244, 108, '#241509', pi === 1 && !after ? col2 : col, 1, pi === 1 && !after);
    g += jar(800, 388, 178, 86, '#2a180b', pi === 0 && !after ? col2 : col, after ? .6 : 1, pi === 0 && !after);
    g += '<g font-family="serif" font-size="46" text-anchor="middle" fill="' + col + '" opacity="' + (after ? .18 : .42) + '"><text x="800" y="800">酸</text><text x="800" y="596">辣</text></g>';
    /* 顶坛上的脸：三只眼 + 长缝嘴 */
    g += '<g opacity="' + (after ? .4 : 1) + '">';
    const ey = 340;
    g += '<ellipse cx="742" cy="' + ey + '" rx="20" ry="14" fill="' + s.a + '"/><ellipse cx="858" cy="' + ey + '" rx="20" ry="14" fill="' + s.a + '"/>';
    g += '<ellipse cx="800" cy="' + (ey - 34) + '" rx="26" ry="10" fill="' + s.a + '" opacity=".85"/>';
    g += '<ellipse cx="742" cy="' + ey + '" rx="6" ry="13" fill="' + s.d + '"/><ellipse cx="858" cy="' + ey + '" rx="6" ry="13" fill="' + s.d + '"/><ellipse cx="800" cy="' + (ey - 34) + '" rx="7" ry="9" fill="' + s.d + '"/>';
    g += '<path d="M724 398 q76 30 152 0" stroke="' + s.d + '" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M724 398 q76 30 152 0" stroke="' + col2 + '" stroke-width="3" fill="none" opacity=".6"/>';
    g += '<path d="M736 362 q-8 22 0 32 q8 -10 0 -32z" fill="' + col + '" opacity=".7"/><path d="M860 362 q-8 22 0 32 q8 -10 0 -32z" fill="' + col + '" opacity=".7"/>';
    g += '</g>';
    /* 顶坛冒出的香雾 */
    for (let i = 0; i < 5; i++) g += '<path d="M' + (690 + i * 55) + ' 190 q-26 -50 8 -92 q30 -38 -8 -76" fill="none" stroke="' + (after ? s.b : col) + '" stroke-width="' + (10 - i % 3 * 2) + '" stroke-linecap="round" opacity="' + (after ? .16 : .38) + '"/>';
    /* 两侧的勺与夹子 */
    g += '<g stroke="' + col + '" stroke-width="8" fill="none" stroke-linecap="round" opacity="' + (after ? .3 : .75) + '"><path d="M540 588 L352 520"/><path d="M1060 588 L1248 520"/></g>';
    g += '<g fill="' + s.d + '" stroke="' + col + '" stroke-width="5" opacity="' + (after ? .4 : .9) + '"><ellipse cx="336" cy="506" rx="40" ry="28"/><ellipse cx="1264" cy="506" rx="40" ry="28"/></g>';
    g += '<g fill="none" stroke="' + col2 + '" stroke-opacity="' + (after ? .12 : .28) + '" stroke-width="3"><ellipse cx="800" cy="380" rx="330" ry="120" stroke-dasharray="6 14"/><ellipse cx="800" cy="380" rx="430" ry="164" stroke-dasharray="4 18"/></g>';
    return { inner: g, bg: bg };
  }

  /* ───────── 10 无底净炉塔 · 净炉：三张炉口的钢塔 ───────── */
  function boss10(s, pi, after, col, col2) {
    let g = '';
    /* 塔身 */
    g += '<path d="M470 1000 L560 700 L620 420 L668 150 H932 L980 420 L1040 700 L1130 1000 Z" fill="#080c0f" stroke="' + s.a + '" stroke-opacity=".45" stroke-width="7"/>';
    g += '<g stroke="' + s.a + '" stroke-opacity=".35" stroke-width="5" fill="none"><path d="M536 720 H1064"/><path d="M596 470 H1004"/><path d="M652 260 H948"/></g>';
    for (let i = 0; i < 9; i++) g += '<circle cx="' + (560 + i * 60) + '" cy="736" r="5" fill="' + s.a + '" opacity=".5"/>';
    /* 顶部烟囱与倒灌的烟 */
    g += '<rect x="716" y="80" width="168" height="90" fill="#070b0d" stroke="' + s.a + '" stroke-opacity=".5" stroke-width="6"/><rect x="700" y="66" width="200" height="24" rx="6" fill="#0c1114" stroke="' + s.a + '" stroke-opacity=".5" stroke-width="5"/>';
    g += '<g fill="' + col + '" opacity="' + (after ? .12 : .32) + '"><ellipse cx="800" cy="40" rx="96" ry="22"/><ellipse cx="748" cy="22" rx="56" ry="14"/><ellipse cx="858" cy="20" rx="48" ry="12"/></g>';
    g += '<g opacity="' + (after ? .35 : .8) + '"><circle cx="772" cy="48" r="4" fill="' + s.d + '"/><circle cx="826" cy="52" r="4" fill="' + s.d + '"/><path d="M758 34 q42 18 84 0" stroke="' + s.d + '" stroke-width="6" fill="none"/></g>';
    /* 三张嘴（炉口）：上=氨相，中=氯碱相，下=硫相 */
    const MOUTH = [[800, 290, 150, 104], [800, 492, 198, 128], [800, 716, 248, 148]];
    MOUTH.forEach(function (m, i) {
      const act = pi === i && !after;
      const cx = m[0], cy = m[1], w = m[2], h = m[3];
      g += '<g opacity="' + (after ? .42 : (pi < 0 ? 1 : (act ? 1 : .36))) + '">';
      g += '<path d="M' + (cx - w / 2) + ' ' + (cy + h / 2) + ' V' + N(cy - h * .1) + ' Q' + (cx - w / 2) + ' ' + N(cy - h * .62) + ' ' + cx + ' ' + N(cy - h * .66) + ' Q' + (cx + w / 2) + ' ' + N(cy - h * .62) + ' ' + (cx + w / 2) + ' ' + N(cy - h * .1) + ' V' + (cy + h / 2) + ' Z" fill="#030506" stroke="' + (act ? col2 : col) + '" stroke-width="' + (act ? 10 : 6) + '"/>';
      const fl = [[-.32, .1, .62], [-.1, .16, .86], [.14, .14, .74], [.34, .1, .54]];
      for (let k = 0; k < fl.length; k++) {
        const fx = cx + fl[k][0] * w, fh = fl[k][2] * h, fw = w * .14, fc = act ? (k % 2 ? col2 : col) : '#8a5a2a';
        g += '<path d="M' + N(fx) + ' ' + N(cy + h * .44) + ' C' + N(fx - fw * 1.3) + ' ' + N(cy + h * .16) + ' ' + N(fx - fw * .3) + ' ' + N(cy + h * .44 - fh * .55) + ' ' + N(fx) + ' ' + N(cy + h * .44 - fh) + ' C' + N(fx + fw * .5) + ' ' + N(cy + h * .44 - fh * .5) + ' ' + N(fx + fw * 1.4) + ' ' + N(cy + h * .12) + ' ' + N(fx) + ' ' + N(cy + h * .44) + ' Z" fill="' + fc + '" opacity="' + (act ? .9 : .5) + '"/>';
      }
      for (let k = -2; k <= 2; k++) g += '<path d="M' + N(cx + k * w * .17) + ' ' + N(cy + h * .18) + ' v' + N(h * .3) + '" stroke="#000" stroke-opacity=".55" stroke-width="6"/>';
      g += '</g>';
    });
    /* 两侧管道与阀门 */
    function pipe(y, dir, colr) {
      const x0 = 800 + dir * 246, x1 = 800 + dir * 474;
      const d = 'M' + x0 + ' ' + y + ' H' + (x1 - dir * 70) + ' L' + x1 + ' ' + (y - 60) + ' V' + (y - 196);
      return '<g fill="none" stroke-linejoin="round" stroke-linecap="round" opacity="' + (after ? .3 : .8) + '"><path d="' + d + '" stroke="' + colr + '" stroke-width="26"/><path d="' + d + '" stroke="#06090b" stroke-width="10"/></g>' +
        '<circle cx="' + x1 + '" cy="' + (y - 142) + '" r="24" fill="#0a1013" stroke="' + col2 + '" stroke-width="5" opacity="' + (after ? .35 : .85) + '"/><path d="M' + (x1 - 28) + ' ' + (y - 142) + ' h56 M' + x1 + ' ' + (y - 170) + ' v56" stroke="' + col2 + '" stroke-width="5" opacity="' + (after ? .3 : .8) + '"/>';
    }
    g += pipe(300, -1, col) + pipe(300, 1, col) + pipe(506, -1, col) + pipe(506, 1, col) + pipe(726, -1, col) + pipe(726, 1, col);
    /* 排口 */
    g += '<g fill="' + s.d + '" stroke="' + col + '" stroke-width="5" opacity="' + (after ? .35 : .85) + '"><rect x="314" y="46" width="56" height="44" rx="8"/><rect x="1230" y="46" width="56" height="44" rx="8"/></g>';
    /* 爬梯与检修平台 */
    g += '<g stroke="' + s.a + '" stroke-opacity=".32" stroke-width="4" fill="none"><path d="M420 960 V724 M470 960 V724 M1020 960 V724 M1070 960 V724"/><path d="M420 900 H1070 M420 822 H1070 M420 744 H1070"/></g>';
    g += '<ellipse cx="800" cy="942" rx="640" ry="82" fill="' + s.d + '" opacity=".88"/><ellipse cx="800" cy="932" rx="440" ry="52" fill="' + col + '" opacity=".14"/>';
    g += '<text x="800" y="132" text-anchor="middle" font-family="serif" font-size="24" fill="' + col + '" opacity="' + (after ? .2 : .55) + '" letter-spacing="12">NO SAFE ANSWER</text>';
    return { inner: g };
  }

  const DRAW = { 3: boss3, 4: boss4, 5: boss5, 6: boss6, 7: boss7, 8: boss8, 9: boss9, 10: boss10 };

  A.gBoss = function (ch, phase) {
    const s = ST[ch];
    const g = (D.g && D.g[ch]) || null;
    const keys = g ? g.boss.phases.map(function (p) { return p.key; }) : ['a', 'b', 'c'];
    const pi = keys.indexOf(phase), after = phase === 'after';
    const pal = PAL[ch] || [[s.a, s.b], [s.b, s.a], ['#f0e6c8', s.a]];
    const pk = pi >= 0 ? pal[Math.min(pi, pal.length - 1)] : (after ? [s.bg[2], s.b] : [s.a, s.b]);
    const fn = DRAW[ch];
    const r = fn ? fn(s, pi, after, pk[0], pk[1]) : { inner: '' };
    return wrap(ch, s, pk[0], phase, after, r.inner, (g ? g.boss.name + ' · ' + (phase || '') : s.label), r.bg);
  };
})();
