/* c20 美术升级 · 第一章 铜锈守门人 / 第二章 窑母（旧纸墨线 + 淡彩，原创造型） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const K = A.ink, C = K.C, N = K.N;

  function wrapFull(cls, phase, label, inner, p, opt) {
    return '<svg class="art boss-svg ' + cls + '" data-phase="' + phase + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + K.esc(label) + '">' +
      K.defs(p, opt || {}) + inner + K.grain(p, 1600, 1000, .45) + '</svg>';
  }
  /* 暗色底 + 纸面墨晕 */
  function bgDark(p, c1, c2, glow, glowXY) {
    const g = glowXY || [800, 560, 560, 420];
    return '<defs>' +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".55" stop-color="' + c2 + '"/><stop offset="1" stop-color="#050403"/></linearGradient>' +
      '<radialGradient id="' + p + 'gl" cx=".5" cy=".52" r=".55"><stop offset="0" stop-color="' + glow + '" stop-opacity=".34"/><stop offset=".55" stop-color="' + glow + '" stop-opacity=".1"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'vg" cx=".5" cy=".5" r=".74"><stop offset=".5" stop-color="#040302" stop-opacity="0"/><stop offset="1" stop-color="#040302" stop-opacity=".9"/></radialGradient>' +
      '</defs>' +
      '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>' +
      '<ellipse cx="' + g[0] + '" cy="' + g[1] + '" rx="' + g[2] + '" ry="' + g[3] + '" fill="url(#' + p + 'gl)"/>';
  }
  function vignette(p) { return '<rect width="1600" height="1000" fill="url(#' + p + 'vg)"/>' + K.frame(1600, 1000, '#c9b48a', .22); }

  /* ══════════════════════ 第一章 · 铜锈守门人 ══════════════════════ */
  A.boss = function (phase) {
    phase = (phase === 'core' || phase === 'blood') ? phase : (phase === 'calm' ? 'calm' : 'shell');
    const p = K.pid('b1'), r = K.rng(phase === 'core' ? 9202 : phase === 'blood' ? 9203 : 9201);
    const SHELL = phase === 'shell', CORE = phase === 'core', BLOOD = phase === 'blood', CALM = phase === 'calm';
    const ink = C.ink;
    const rustA = BLOOD ? '#8a241c' : '#7e3a22', rustB = BLOOD ? '#521210' : '#4e2113', rustC = BLOOD ? '#260909' : '#2b140d';
    const iron = '#2b2621', iron2 = '#46403a';
    const glow = BLOOD ? '#d63a28' : CORE ? '#f08a3a' : '#8fbf7a';
    let s = '';

    /* 背景：老木门、旧门钉、檐下灯影 */
    s += bgDark(p, '#1b120d', '#0a0706', BLOOD ? '#d0482a' : '#b96a3a', [800, 500, 620, 480]);
    s += '<g opacity=".9">';
    s += '<rect x="60" y="70" width="1480" height="850" fill="#1a110b" stroke="#3a2a1b" stroke-width="6"/>';
    for (let i = 0; i < 5; i++) s += '<path d="M' + (100 + i * 350) + ' 70 V920 M' + (100 + i * 350 + 175) + ' 70 V920" stroke="#0a0705" stroke-width="10" opacity=".7"/><path d="M' + (100 + i * 350) + ' 70 V920" stroke="#3a281a" stroke-width="2" opacity=".5"/>';
    /* 旧门钉（横竖阵列） */
    for (let row = 0; row < 6; row++) for (let col = 0; col < 10; col++) {
      const x = 132 + col * 150 + (row % 2) * 10, y = 130 + row * 130;
      if (x > 540 && x < 1060 && y > 190) continue;
      s += '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#5f4526" stroke="#140e09" stroke-width="4"/><circle cx="' + (x - 4) + '" cy="' + (y - 4) + '" r="6" fill="#a07b3f" opacity=".5"/><circle cx="' + (x + 5) + '" cy="' + (y + 5) + '" r="4" fill="' + C.patina + '" opacity=".35"/>';
    }
    /* 左右旧符纸与对联残条 */
    s += '<g transform="rotate(-4 250 380)"><path d="M238 300 h34 v170 h-34z" fill="#cdb77f" stroke="' + ink + '" stroke-width="4"/><path d="M248 318 q10 10 14 0 q-8 16 0 28 q-10 12 0 28 q4 16 -2 30 q8 14 2 26" stroke="' + C.cinnabar + '" stroke-width="4" fill="none"/><path d="M252 330 l6 8 M250 396 l10 4" stroke="' + ink + '" stroke-width="3"/></g>';
    s += '<g transform="rotate(3 1340 420)"><path d="M1326 320 h36 v190 h-36z" fill="#c3ad76" stroke="' + ink + '" stroke-width="4"/><path d="M1342 340 q-10 14 2 24 q-8 14 4 26 q-6 16 2 30 q-8 14 0 30" stroke="' + C.cinnabar + '" stroke-width="4" fill="none"/><path d="M1340 352 l8 8 M1344 420 l8 4" stroke="' + ink + '" stroke-width="3"/></g>';
    /* 檐下灯笼暖光（右下角那一盏） */
    s += '<ellipse cx="1392" cy="240" rx="120" ry="110" fill="#e79a45" opacity=".1" filter="url(#' + p + 'soft)"/>';
    s += '<path d="M1378 140 v38" stroke="' + ink + '" stroke-width="5"/><path d="M1344 178 h70 l-10 18 h-50z" fill="#2a1d12" stroke="' + ink + '" stroke-width="4"/><path d="M1352 196 q-8 30 0 56 h54 q8 -26 0 -56z" fill="#c58a3c" stroke="' + ink + '" stroke-width="4"/><path d="M1352 210 h54 M1352 236 h54" stroke="' + ink + '" stroke-width="2.5" opacity=".6"/><path d="M1379 252 v28" stroke="' + C.cinnabar + '" stroke-width="4"/></g>';
    /* 地面阴影 */
    s += '<ellipse cx="800" cy="930" rx="470" ry="54" fill="#050403" opacity=".8"/>';

    /* ───── 守门人主体 ───── */
    s += '<g class="boss-fig boss' + (SHELL ? '-shell' : CORE ? '-core' : BLOOD ? '-blood' : '-calm') + '" filter="url(#' + p + 'rough)"' + (CALM ? ' opacity=".78"' : '') + '>';

    /* 背后披风/门板般的甲胄背光 */
    s += '<path d="M560 380 C560 250 668 178 800 178 C932 178 1040 250 1040 380 L1086 860 L514 860 Z" fill="#0d0a08" opacity=".7"/>';

    /* 双腿裙甲（重叠甲片） */
    const skirt = [
      [622, 760, 96, 150, -4], [726, 770, 104, 158, -1], [832, 764, 98, 150, 3],
      [574, 730, 82, 120, -10], [958, 732, 84, 122, 10]
    ];
    skirt.forEach(function (a, i) {
      const broken = CORE && i % 2 === 0;
      s += '<g transform="rotate(' + a[4] + ' ' + (a[0] + a[2] / 2) + ' 760)">';
      s += '<path d="M' + a[0] + ' ' + a[1] + ' q' + a[2] / 2 + ' -20 ' + a[2] + ' 0 l-8 ' + a[3] + ' q-' + (a[2] / 2 - 8) + ' 14 -' + (a[2] - 16) + ' 0 Z" fill="' + (broken ? iron : rustA) + '" stroke="' + ink + '" stroke-width="6" stroke-linejoin="round"/>';
      if (!broken) s += '<path d="M' + (a[0] + 8) + ' ' + (a[1] + 10) + ' q' + (a[2] / 2 - 8) + ' -12 ' + (a[2] - 16) + ' 0 l-4 34 q-' + (a[2] / 2 - 10) + ' 10 -' + (a[2] - 20) + ' 0 Z" fill="' + rustB + '" stroke="' + ink + '" stroke-width="4"/>';
      s += '<path d="M' + (a[0] + 10) + ' ' + (a[1] + 70) + ' q' + a[2] / 2 + ' 10 ' + (a[2] - 20) + ' 0" stroke="' + ink + '" stroke-width="3" fill="none" opacity=".7"/>';
      s += '<circle cx="' + (a[0] + a[2] / 2) + '" cy="' + (a[1] + 26) + '" r="6" fill="#c9a45a" stroke="' + ink + '" stroke-width="2.4"/>';
      if (a[4] < 0) s += K.drip(a[0] + 18, a[1] + 40, 44, 13, C.patina, .6);
      s += '</g>';
    });
    /* 双脚铁靴 */
    s += '<path d="M600 880 q60 -16 124 0 l10 44 q-72 14 -144 0z" fill="' + iron + '" stroke="' + ink + '" stroke-width="6"/><path d="M880 880 q60 -16 124 0 l8 44 q-72 14 -144 0z" fill="' + iron + '" stroke="' + ink + '" stroke-width="6"/>';
    s += '<path d="M616 906 h96 M888 906 h96" stroke="' + ink + '" stroke-width="4" opacity=".8"/>';

    /* 腰封与锁链 */
    s += '<path d="M606 660 q194 44 388 0 l-8 74 q-186 40 -372 0z" fill="' + rustC + '" stroke="' + ink + '" stroke-width="6"/>';
    s += '<g fill="none" stroke="' + iron2 + '" stroke-width="11"><ellipse cx="640" cy="742" rx="22" ry="15"/><ellipse cx="682" cy="748" rx="22" ry="15"/><ellipse cx="724" cy="750" rx="22" ry="15"/><ellipse cx="876" cy="750" rx="22" ry="15"/><ellipse cx="918" cy="748" rx="22" ry="15"/><ellipse cx="960" cy="742" rx="22" ry="15"/></g>';
    s += '<g fill="none" stroke="' + ink + '" stroke-width="3" opacity=".7"><ellipse cx="640" cy="742" rx="22" ry="15"/><ellipse cx="724" cy="750" rx="22" ry="15"/><ellipse cx="876" cy="750" rx="22" ry="15"/><ellipse cx="960" cy="742" rx="22" ry="15"/></g>';

    /* 躯干胸甲：三大层叠压锈甲片 */
    s += '<path d="M622 380 q178 -54 356 0 l42 292 q-220 40 -440 0z" fill="' + rustB + '" stroke="' + ink + '" stroke-width="7" stroke-linejoin="round"/>';
    /* 上层胸甲片（带弧度） */
    const rows = [[388, '#7c3a22', 0], [468, rustA, 1], [556, '#7a3820', 2]];
    rows.forEach(function (rw, ri) {
      for (let c = -2; c <= 2; c++) {
        const x = 800 + c * 72 - 38, y = rw[0] + Math.abs(c) * 8;
        if (CORE && Math.abs(c) === 1 && ri === 1) continue;   /* 生铁相：甲片崩落缺口 */
        if (CORE && c === 2 && ri === 2) continue;
        s += '<g transform="rotate(' + (c * 2.2) + ' ' + (x + 38) + ' ' + (y + 36) + ')">';
        s += '<path d="M' + x + ' ' + y + ' l76 -4 l6 74 q-40 16 -88 2z" fill="' + (BLOOD ? '#7c221a' : rw[1]) + '" stroke="' + ink + '" stroke-width="5" stroke-linejoin="round"/>';
        s += '<path d="M' + (x + 10) + ' ' + (y + 12) + ' l54 -3" stroke="#c9774a" stroke-width="3" opacity=".45"/>';
        s += '<circle cx="' + (x + 38) + '" cy="' + (y + 30) + '" r="7" fill="#a47c40" stroke="' + ink + '" stroke-width="2.8"/><circle cx="' + (x + 38) + '" cy="' + (y + 30) + '" r="3" fill="#3a2a16"/>';
        /* 铜绿菌斑沿甲缝爬 */
        if ((ri + c + 5) % 3 === 0) s += '<circle cx="' + (x + 12) + '" cy="' + (y + 58) + '" r="11" fill="' + C.patina + '" opacity=".48"/><circle cx="' + (x + 20) + '" cy="' + (y + 66) + '" r="5" fill="' + C.patina + '" opacity=".6"/>';
        s += '</g>';
      }
      s += '<path d="M618 ' + (rw[0] + 74) + ' q182 36 364 0" fill="none" stroke="' + ink + '" stroke-width="4" opacity=".75"/>';
    });
    /* 甲片缝隙铜绿流痕 */
    s += K.drip(684, 520, 96, 15, C.patina, .55) + K.drip(928, 540, 80, 13, C.patina, .5) + K.drip(800, 610, 70, 12, C.patina, .45);
    /* 甲上符文刻线（暗朱/幽绿） */
    s += '<g stroke="' + (BLOOD ? '#ff6a4a' : glow) + '" stroke-width="3.4" fill="none" opacity=".65"><path d="M664 420 q16 10 8 22 q14 6 4 20 M914 430 q-14 10 -6 22 q-12 8 -2 18 M768 500 q10 8 0 18 q12 6 4 18 M842 498 q-10 8 0 18 q-10 6 -2 16"/></g>';

    /* 胸口：兽面门环与铜锁（三阶段状态不同） */
    if (!CORE) {
      /* 完整/锈血：胸口大铜锁 + 铺首 */
      s += '<circle cx="800" cy="520" r="92" fill="#1a120c" opacity=".65"/>';
      s += '<path d="M724 540 C720 484 752 448 800 448 C848 448 880 484 876 540 C872 596 840 622 800 622 C760 622 728 596 724 540 Z" fill="#8a6a3a" stroke="' + ink + '" stroke-width="7"/>';
      s += '<path d="M744 498 L778 512 M856 498 L822 512" stroke="' + ink + '" stroke-width="8" stroke-linecap="round"/>';
      s += '<ellipse cx="774" cy="514" rx="12" ry="7" fill="' + ink + '" transform="rotate(14 774 514)"/><ellipse cx="826" cy="514" rx="12" ry="7" fill="' + ink + '" transform="rotate(-14 826 514)"/>';
      s += '<circle cx="774" cy="514" r="3.6" fill="' + glow + '" opacity="' + (BLOOD ? '.95' : '.78') + '"/><circle cx="826" cy="514" r="3.6" fill="' + glow + '" opacity="' + (BLOOD ? '.95' : '.78') + '"/>';
      s += '<path d="M800 532 l-12 18 h24z" fill="' + ink + '"/>';
      /* 兽口咬环 + 两枚外翻獠牙 */
      s += '<path d="M766 570 h68 l-8 16 h-52z" fill="' + ink + '"/><path d="M774 570 l4 16 M787 570 l2 16 M800 570 v16 M813 570 l-2 16 M826 570 l-4 16" stroke="#d9c8a5" stroke-width="3"/>';
      s += '<path d="M752 564 q-8 26 6 44 q12 -16 8 -38z" fill="#e6dcc4" stroke="' + ink + '" stroke-width="3.4"/><path d="M848 564 q8 26 -6 44 q-12 -16 -8 -38z" fill="#e6dcc4" stroke="' + ink + '" stroke-width="3.4"/>';
      s += '<circle cx="800" cy="610" r="42" fill="none" stroke="' + ink + '" stroke-width="12"/><circle cx="800" cy="610" r="42" fill="none" stroke="#a8864a" stroke-width="6"/>';
      s += '<circle cx="758" cy="562" r="9" fill="' + C.patina + '" opacity=".55"/><circle cx="846" cy="584" r="7" fill="' + C.patina + '" opacity=".5"/>';
      if (BLOOD) s += '<path d="M800 622 q-6 60 2 120 q-14 -66 -22 -118z" fill="' + C.redink + '" opacity=".8"/>' + K.drip(776, 590, 110, 16, C.blood, .85) + K.drip(828, 596, 86, 14, C.blood, .8);
    } else {
      /* 生铁相：锁崩开，露出熔融炉心与铁骨 */
      s += '<circle cx="800" cy="520" r="126" fill="#1a0f0a" opacity=".7"/>';
      s += '<path d="M800 400 C850 400 896 444 896 520 C896 592 856 640 800 640 C744 640 704 592 704 520 C704 444 750 400 800 400 Z" fill="#140d09" stroke="' + ink + '" stroke-width="8"/>';
      s += '<path d="M726 470 l60 -34 l-22 44 l64 -28 l-46 52 l58 -8 l-74 52 l22 -40 l-66 18 l44 -44z" fill="#352a20" stroke="' + iron2 + '" stroke-width="3"/>';
      s += '<ellipse cx="800" cy="520" rx="62" ry="68" fill="#c2571f" opacity=".85" filter="url(#' + p + 'soft6)"/>';
      s += '<path d="M800 452 C842 470 854 516 834 558 C818 590 776 602 752 572 C728 542 740 486 800 452 Z" fill="#f29a3c" stroke="' + ink + '" stroke-width="5"/>';
      s += '<path d="M800 482 C826 496 832 524 818 548 C806 568 782 570 768 552 C752 532 764 500 800 482 Z" fill="#ffd98a"/>';
      s += '<path d="M772 520 q14 -18 32 -2 q-12 18 -26 10" fill="none" stroke="' + ink + '" stroke-width="4" opacity=".65"/>';
      /* 崩断的锁梁与半截锁体 */
      s += '<path d="M744 428 C716 398 722 354 760 340 L774 366 C750 376 748 402 766 420 Z" fill="#8a6a3a" stroke="' + ink + '" stroke-width="5"/>';
      s += '<path d="M864 596 q42 26 76 2 l6 42 q-46 28 -92 0z" fill="#7a5a30" stroke="' + ink + '" stroke-width="5" transform="rotate(14 900 620)"/>';
      /* 炉心裂纹 */
      s += '<path d="' + K.cracks(31, 800, 520, 260, 7) + '" fill="none" stroke="#ffb35c" stroke-width="3.4" opacity=".8"/>';
    }

    /* 肩吞：两侧兽面/层叠甲片 */
    [[574, 372, -1], [1026, 372, 1]].forEach(function (sh, i) {
      const sx = sh[0], sy = sh[1], dir = sh[2];
      s += '<g transform="translate(' + sx + ' ' + sy + ')">';
      for (let k = 2; k >= 0; k--) {
        const rr = 96 - k * 18;
        s += '<path d="M0 ' + (-rr * .8) + ' C' + rr * .9 + ' ' + (-rr * .6) + ' ' + rr * 1.02 + ' ' + rr * .3 + ' 0 ' + rr * .6 + ' C-' + rr * 1.02 + ' ' + rr * .3 + ' -' + rr * .9 + ' ' + (-rr * .6) + ' 0 ' + (-rr * .8) + ' Z" fill="' + (k === 2 ? rustC : k === 1 ? rustB : (CORE && i === 0 ? iron : rustA)) + '" stroke="' + ink + '" stroke-width="6"/>';
        s += '<path d="M' + (-rr * .5) + ' ' + (-rr * .3) + ' q' + rr * .5 + ' -28 ' + rr + ' -4" stroke="#d18a5a" stroke-width="3" fill="none" opacity=".35"/>';
      }
      /* 肩部铺首兽面 */
      s += '<path d="M-46 -8 C-44 -42 -24 -58 0 -58 C24 -58 44 -42 46 -8 C44 26 24 44 0 44 C-24 44 -44 26 -46 -8 Z" fill="#8a6a3a" stroke="' + ink + '" stroke-width="6"/>';
      s += '<circle cx="-18" cy="-8" r="6" fill="' + ink + '"/><circle cx="18" cy="-8" r="6" fill="' + ink + '"/><circle cx="-18" cy="-8" r="2.6" fill="' + glow + '"/><circle cx="18" cy="-8" r="2.6" fill="' + glow + '"/>';
      s += '<path d="M-22 18 h44 l-6 10 h-32z" fill="' + ink + '"/><path d="M-14 18 l3 10 M-4 18 l1 10 M6 18 l-1 10 M16 18 l-3 10" stroke="#d9c8a5" stroke-width="2.6"/>';
      s += '<circle cx="0" cy="54" r="24" fill="none" stroke="' + ink + '" stroke-width="9"/><circle cx="0" cy="54" r="24" fill="none" stroke="#b58a45" stroke-width="4"/>';
      s += '<circle cx="' + (dir * 30) + '" cy="-30" r="8" fill="' + C.patina + '" opacity=".55"/><circle cx="' + (dir * 10) + '" cy="-46" r="5" fill="' + C.patina + '" opacity=".55"/>';
      s += '</g>';
    });

    /* 双臂：层叠臂甲 + 铁爪 */
    [[520, 520, -1], [1080, 520, 1]].forEach(function (ar, idx) {
      const ax = ar[0], ay = ar[1], dir = ar[2];
      s += '<g transform="translate(' + ax + ' ' + ay + ') rotate(' + (dir * 6) + ')">';
      s += '<path d="M-' + 48 + ' -70 q-28 110 -14 214 l82 6 q10 -112 -10 -216z" fill="' + (CORE && idx === 1 ? iron : rustB) + '" stroke="' + ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
      for (let k = 0; k < 3; k++) s += '<path d="M-46 ' + (-30 + k * 62) + ' q44 16 88 0 l-2 34 q-42 14 -84 0z" fill="' + (BLOOD ? '#7a231a' : k === 1 ? rustA : '#6f3320') + '" stroke="' + ink + '" stroke-width="5"/>';
      s += K.drip(-22, 60, 52, 11, C.patina, .55);
      /* 铁爪手 */
      s += '<path d="M-36 144 q22 34 20 76 q-4 22 -18 28 q-8 -36 -12 -74z" fill="' + iron + '" stroke="' + ink + '" stroke-width="5"/><path d="M-8 156 q12 42 2 84 q-4 16 -16 18 q0 -44 -6 -88z" fill="' + iron2 + '" stroke="' + ink + '" stroke-width="5"/><path d="M22 150 q18 38 16 80 q-2 18 -16 22 q4 -46 -10 -88z" fill="' + iron + '" stroke="' + ink + '" stroke-width="5"/>';
      s += '</g>';
    });

    /* 头盔：兽面盔 + 半融的顾伯脸 */
    const hx = 800, hy = 276;
    s += '<g transform="translate(' + hx + ' ' + hy + ')">';
    /* 盔顶双角：短而回弯的兽角（带节纹与铜绿，不是长耳）+ 脊冠铁刺 */
    s += '<path d="M-88 -90 C-140 -108 -162 -146 -140 -180 C-130 -156 -110 -138 -84 -126 C-92 -112 -90 -100 -88 -90 Z" fill="' + rustC + '" stroke="' + ink + '" stroke-width="7" stroke-linejoin="round"/>';
    s += '<path d="M88 -90 C140 -108 162 -146 140 -180 C130 -156 110 -138 84 -126 C92 -112 90 -100 88 -90 Z" fill="' + rustC + '" stroke="' + ink + '" stroke-width="7" stroke-linejoin="round"/>';
    s += '<g stroke="' + C.patina + '" stroke-width="3" fill="none" opacity=".7"><path d="M-100 -104 q10 -4 20 2 M-114 -122 q10 -4 20 0 M-128 -142 q8 -4 16 -2 M100 -104 q-10 -4 -20 2 M114 -122 q-10 -4 -20 0 M128 -142 q-8 -4 -16 -2"/></g>';
    s += '<path d="M-42 -120 L-28 -164 L-13 -128 L0 -180 L13 -128 L28 -164 L42 -120 Z" fill="' + (BLOOD ? '#7c221a' : '#7c5228') + '" stroke="' + ink + '" stroke-width="6" stroke-linejoin="round"/>';
    /* 头盔主体（兽面盔壳） */
    s += '<path d="M0 -128 C78 -128 118 -78 114 -14 C110 48 76 88 0 92 C-76 88 -110 48 -114 -14 C-118 -78 -78 -128 0 -128 Z" fill="' + rustA + '" stroke="' + ink + '" stroke-width="8" stroke-linejoin="round"/>';
    s += '<path d="M0 -128 C78 -128 118 -78 114 -14 C110 48 76 88 0 92 L0 -128 Z" fill="' + rustB + '" opacity=".55"/>';
    /* 眉脊与兽面纹 */
    s += '<path d="M-104 -32 C-70 -66 -30 -64 0 -50 C30 -64 70 -66 104 -32 C72 -44 36 -40 0 -26 C-36 -40 -72 -44 -104 -32 Z" fill="' + rustC + '" stroke="' + ink + '" stroke-width="5"/>';
    s += '<path d="M-70 -84 q22 -22 48 -10 M70 -84 q-22 -22 -48 -10" stroke="' + ink + '" stroke-width="5" fill="none"/>';
    /* 眼窝：斜压的怒目，锈绿/红/橙光 */
    s += '<ellipse cx="-46" cy="-26" rx="24" ry="12" fill="#0a0705" stroke="' + ink + '" stroke-width="5" transform="rotate(12 -46 -26)"/><ellipse cx="46" cy="-26" rx="24" ry="12" fill="#0a0705" stroke="' + ink + '" stroke-width="5" transform="rotate(-12 46 -26)"/>';
    s += '<path d="M-96 -44 L-16 -20 M96 -44 L16 -20" stroke="' + ink + '" stroke-width="9" stroke-linecap="round"/>';
    s += '<circle cx="-44" cy="-25" r="7" fill="' + glow + '" opacity=".9"/><circle cx="44" cy="-25" r="7" fill="' + glow + '" opacity=".9"/><circle cx="-42" cy="-27" r="2.4" fill="#fff"/><circle cx="47" cy="-27" r="2.4" fill="#fff"/>';
    s += K.drip(-72, -18, 46, 9, C.patina, .5) + K.drip(70, -14, 38, 8, C.patina, .45);
    /* 鼻吻与獠牙 */
    s += '<path d="M-16 -10 h32 l8 28 h-48z" fill="' + rustC + '" stroke="' + ink + '" stroke-width="4"/>';
    s += '<path d="M-34 34 h68 l-8 14 h-52z" fill="#0a0705" stroke="' + ink + '" stroke-width="4"/>';
    for (let t = -2; t <= 2; t++) s += '<path d="M' + (t * 14 - 5) + ' 34 l5 16 l5 -16z" fill="#e6dcc4" stroke="' + ink + '" stroke-width="2.4"/>';
    /* 半融的顾伯脸：从盔壳右半裂缝里浮出 */
    const showOld = CORE ? 1 : BLOOD ? .9 : 1;
    s += '<g opacity="' + showOld + '">';
    s += '<path d="M18 -92 C58 -96 84 -68 86 -26 C88 14 72 48 46 64 C36 60 32 42 34 20 C24 -4 20 -40 18 -92 Z" fill="' + (CORE ? '#d7c3a0' : '#c7ad88') + '" stroke="' + ink + '" stroke-width="5" stroke-linejoin="round"/>';
    /* 皱纹与眼 */
    s += '<path d="M34 -46 q16 -8 30 0 M36 -30 q14 6 28 0" stroke="' + ink + '" stroke-width="3.4" fill="none"/><path d="M52 -36 q6 -4 12 0 q-6 4 -12 0z" fill="' + ink + '"/>';
    s += '<path d="M36 -6 q14 8 26 2 M44 22 q12 -6 22 0 M42 44 q12 -4 22 0" stroke="#5c432b" stroke-width="2.8" fill="none" opacity=".8"/>';
    /* 白须与锈融为一体 */
    s += '<path d="M28 30 C18 60 24 92 44 108 C60 88 68 62 62 36 C52 44 40 44 28 30 Z" fill="' + (BLOOD ? '#b2432e' : '#d8cdb4') + '" stroke="' + ink + '" stroke-width="4" opacity=".92"/>';
    s += '<path d="M34 50 q10 18 6 40 M46 46 q8 20 4 42 M56 44 q6 18 0 36" stroke="' + (BLOOD ? '#6a1a12' : '#8c7e64') + '" stroke-width="2.4" fill="none"/>';
    s += '</g>';
    /* 头盔裂纹（核心相更多更深） */
    s += '<path d="' + K.cracks(CORE ? 41 : BLOOD ? 42 : 43, 0, 0, CORE ? 150 : 96, CORE ? 7 : 4) + '" fill="none" stroke="' + ink + '" stroke-width="' + (CORE ? 5 : 3.4) + '" opacity=".85"/>';
    if (!SHELL) s += '<path d="' + K.cracks(CORE ? 44 : 45, 40, 20, 80, 5) + '" fill="none" stroke="' + (BLOOD ? '#ff5a40' : '#ffb35c') + '" stroke-width="3" opacity=".85"/>';
    /* 铜绿盔缝流痕 */
    if (SHELL) s += K.drip(-20, -60, 70, 10, C.patina, .55) + K.drip(88, -30, 60, 9, C.patina, .5);
    s += '</g>';

    /* 锈血相：甲缝渗出的暗红锈血藤与浮起血珠 */
    if (BLOOD) {
      s += '<g fill="none" stroke="' + C.redink + '" stroke-linecap="round" opacity=".8"><path d="M640 420 C680 470 660 540 700 600 C730 646 706 700 740 760" stroke-width="9"/><path d="M960 430 C920 480 944 546 904 604 C876 650 902 704 868 764" stroke-width="8"/><path d="M582 560 q34 20 20 64 M1020 560 q-34 20 -20 64" stroke-width="6"/></g>';
      s += K.splat(71, 800, 640, 260, 26, '#c03324', .55) + K.drip(690, 660, 140, 16, C.blood, .8) + K.drip(916, 650, 120, 14, C.blood, .8) + K.drip(804, 860, 70, 12, C.blood, .7);
    }
    /* 生铁相：剥落甲片碎屑 */
    if (CORE) {
      s += '<g fill="' + rustA + '" stroke="' + ink + '" stroke-width="4" opacity=".9"><path d="M520 690 l44 -10 l10 26 l-40 14z"/><path d="M1042 700 l40 -16 l14 22 l-38 18z"/><path d="M600 820 l30 -12 l8 20 l-30 10z"/><path d="M960 824 l34 -12 l6 22 l-30 8z"/></g>';
      s += K.splat(72, 800, 760, 240, 18, '#f0a050', .5);
    }
    s += '</g>';

    /* 底部暗角与火星 */
    if (!CALM) s += K.splat(BLOOD ? 81 : CORE ? 82 : 83, 800, 900, 420, 22, glow, .4);
    s += vignette(p);
    return wrapFull('ink-b1-svg', phase, '铜锈守门人 · ' + (phase === 'shell' ? '锈甲相' : phase === 'core' ? '生铁相' : phase === 'blood' ? '锈血相' : '安静'), s, p, { seed: 11, hatch: '#1a0f0a' });
  };

  /* ══════════════════════ 第二章 · 窑母（白垩泥塑 / 被石灰吞噬的窑工） ══════════════════════ */
  A.c2Boss = function (phase) {
    phase = (phase === 'shell' || phase === 'thirst' || phase === 'mist') ? phase : 'shell';
    const p = K.pid('b2'), ink = C.ink;
    const SHELL = phase === 'shell', THIRST = phase === 'thirst', MIST = phase === 'mist';
    const chalk = '#ddd6c2', chalk2 = '#b9b19c', chalk3 = '#8a8270', ember = '#ff9a3c';
    let s = '';
    /* 窑洞背景：砖砌窑壁拱门 + 烟道 */
    s += bgDark(p, '#15171a', '#07090a', MIST ? '#bfe0e0' : THIRST ? '#ff7a30' : '#e0c890', [800, 520, 600, 470]);
    s += '<g opacity=".95">';
    s += '<path d="M240 920 V500 C240 290 470 140 800 140 C1130 140 1360 290 1360 500 V920 Z" fill="#1d1c19" stroke="#0b0a08" stroke-width="8"/>';
    /* 拱券窑砖 */
    for (let i = 0; i < 3; i++) s += '<path d="M' + (280 - i * 40) + ' 920 V500 C' + (280 - i * 40) + ' ' + (320 - i * 30) + ' ' + (490 - i * 20) + ' ' + (180 - i * 20) + ' 800 ' + (180 - i * 20) + ' C' + (1110 + i * 20) + ' ' + (180 - i * 20) + ' ' + (1320 + i * 40) + ' ' + (320 - i * 30) + ' ' + (1320 + i * 40) + ' 500 V920" fill="none" stroke="#3a342a" stroke-width="4" opacity="' + (.7 - i * .15) + '"/>';
    for (let row = 0; row < 7; row++) for (let col = 0; col < 12; col++) {
      const bx = 170 + col * 112 + (row % 2) * 56, by = 180 + row * 108;
      const inArch = Math.pow((bx - 800) / 560, 2) + Math.pow((by - 560) / 420, 2) < 1;
      if (!inArch) s += '<rect x="' + bx + '" y="' + by + '" width="98" height="92" fill="none" stroke="#34302a" stroke-width="3" opacity="' + (0.35 + (col * 7 + row * 3) % 4 * .1) + '"/>';
    }
    /* 窑壁两侧黄符 */
    s += '<g transform="rotate(-3 300 420)"><path d="M286 346 h34 v150 h-34z" fill="#c9b176" stroke="' + ink + '" stroke-width="4"/><path d="M296 362 q10 12 4 22 q-8 10 2 22 q-6 12 2 24 q-8 14 0 26 q-6 12 2 20" stroke="' + C.cinnabar + '" stroke-width="3.6" fill="none"/></g>';
    s += '<g transform="rotate(4 1300 400)"><path d="M1284 330 h34 v150 h-34z" fill="#bfa972" stroke="' + ink + '" stroke-width="4"/><path d="M1300 346 q-8 12 2 22 q8 10 -2 22 q8 12 0 24 q6 12 -2 26" stroke="' + C.cinnabar + '" stroke-width="3.6" fill="none"/></g>';
    s += '<ellipse cx="800" cy="930" rx="500" ry="56" fill="#050505" opacity=".8"/></g>';

    /* 窑母主体 */
    s += '<g class="c2-boss-fig" filter="url(#' + p + 'rough)">';
    /* 身后烟囱/窑顶光轮（泥塑背光） */
    s += '<path d="M690 300 C610 240 560 140 590 74 C640 104 668 168 700 214 C706 150 730 96 766 62 C790 118 782 190 770 250 Z" fill="#262420" stroke="' + ink + '" stroke-width="6" opacity=".85"/>';
    s += '<path d="M910 300 C990 240 1040 140 1010 74 C960 104 932 168 900 214 C894 150 870 96 834 62 C810 118 818 190 830 250 Z" fill="#262420" stroke="' + ink + '" stroke-width="6" opacity=".85"/>';
    /* 肩背烟道口冒白汽/余烬 */
    s += '<g opacity="' + (MIST ? '.95' : '.5') + '"><ellipse cx="610" cy="400" rx="72" ry="50" fill="' + (MIST ? '#d8e6e4' : '#8c8578') + '" opacity=".22" filter="url(#' + p + 'soft)"/>' + (MIST ? K.splat(101, 610, 370, 110, 18, '#e6f2f0', .38) : '') + '</g>';

    /* 身躯：钟形泥胎（白垩窑壁像），下摆摊开在窑口 */
    s += '<path d="M800 268 C700 268 636 330 604 420 C566 520 520 640 500 812 L1100 812 C1080 640 1034 520 996 420 C964 330 900 268 800 268 Z" fill="' + chalk + '" stroke="' + ink + '" stroke-width="8" stroke-linejoin="round"/>';
    /* 泥胎侧面阴影排线 */
    s += '<path d="M996 420 C1034 520 1080 640 1100 812 L964 812 C980 660 962 520 912 400 C942 372 966 380 996 420 Z" fill="url(#' + p + 'h1)" opacity=".5"/>';
    s += '<path d="M604 420 C566 520 520 640 500 812 L640 812 C628 660 648 520 690 400 C660 380 630 384 604 420 Z" fill="url(#' + p + 'h2)" opacity=".35"/>';
    /* 泥胎开片纹（细密冰裂纹） */
    s += '<path d="' + K.cracks(201, 800, 560, 380, 16) + '" fill="none" stroke="' + chalk3 + '" stroke-width="2.6" opacity=".8"/>';
    s += '<path d="' + K.cracks(202, 800, 420, 300, 10) + '" fill="none" stroke="' + chalk3 + '" stroke-width="2" opacity=".6"/>';

    /* 剥落/裂纹（按阶段加剧） */
    if (!SHELL) {
      /* 生石灰心 / 碱雾：大片剥落露出内里窑砖与火心 */
      s += '<path d="M640 470 C680 430 760 432 796 470 C806 530 778 580 732 596 C684 600 640 566 630 520 Z" fill="' + chalk3 + '" stroke="' + ink + '" stroke-width="6"/>';
      s += '<path d="M660 486 C696 456 752 460 776 486 C780 528 760 562 724 574 C690 574 660 548 654 512 Z" fill="#2a1c12" stroke="' + ink + '" stroke-width="4"/>';
      s += '<path d="M660 512 l70 -18 l-16 36 l62 -24 l-30 52 l-56 10z" fill="#3a2a1c" stroke="#6b5136" stroke-width="3"/>';
      s += '<ellipse cx="716" cy="520" rx="42" ry="46" fill="' + ember + '" opacity=".8" filter="url(#' + p + 'soft6)"/>';
      s += '<path d="M716 482 C748 500 754 534 736 558 C720 578 692 576 680 552 C668 526 686 496 716 482 Z" fill="#ffb45c"/>';
      s += '<path d="M716 506 C734 518 736 538 724 550 C714 560 698 556 692 542 C686 526 700 510 716 506 Z" fill="#ffe7b0"/>';
      /* 右侧大裂口（露出余烬） */
      s += '<path d="M900 520 l76 -34 l-20 62 l58 -16 l-46 78 l-70 4 l22 -50 l-52 6z" fill="#241810" stroke="' + ink + '" stroke-width="5"/>';
      s += '<ellipse cx="924" cy="556" rx="34" ry="40" fill="#e87a2e" opacity=".75" filter="url(#' + p + 'soft6)"/><path d="M924 532 q22 16 12 40 q-12 22 -30 8 q-14 -18 18 -48z" fill="#ffc26c"/>';
      /* 剥落碎片悬空/掉落 */
      s += '<g fill="' + chalk2 + '" stroke="' + ink + '" stroke-width="4"><path d="M540 660 l44 -14 l12 30 l-42 18z"/><path d="M1000 690 l46 -10 l8 32 l-44 14z"/><path d="M610 800 l34 -12 l10 24 l-36 8z"/><path d="M964 810 l38 -14 l8 26 l-36 10z"/></g>';
    }
    if (MIST) {
      /* 碱雾：白雾从裂缝/烟道/口眼喷出，覆盖下半身 */
      s += '<g filter="url(#' + p + 'soft)"><ellipse cx="800" cy="760" rx="420" ry="150" fill="#d9ebe8" opacity=".35"/><ellipse cx="620" cy="600" rx="180" ry="120" fill="#cfe4e2" opacity=".3"/><ellipse cx="990" cy="560" rx="170" ry="130" fill="#dceceb" opacity=".28"/><ellipse cx="800" cy="380" rx="220" ry="110" fill="#e4f0ee" opacity=".28"/></g>';
      s += '<g fill="none" stroke="#eef7f5" stroke-width="5" opacity=".5" stroke-linecap="round"><path d="M668 640 q40 -34 80 -6 q42 30 88 -4 M612 720 q60 -44 120 -8 q64 40 132 -6 M880 620 q40 -28 84 2 M700 500 q26 -22 54 -2"/></g>';
      /* 雾里的灰白手臂（更多） */
      for (let i = 0; i < 5; i++) {
        const ax = [520, 1084, 590, 1030, 760][i], ay = [700, 690, 800, 790, 840][i];
        s += '<path d="M' + ax + ' ' + ay + ' q-24 -70 18 -120 q10 22 4 46 q18 -26 36 -22 q-10 28 -26 44 q20 -6 34 4 q-26 18 -48 22 q-8 34 4 60z" fill="#d5d8cf" stroke="' + ink + '" stroke-width="5" opacity=".9"/>';
      }
    }

    /* 胸前合十/伸出的石灰指节双手（THIRST 抓裂，MIST 张开） */
    [[672, 610, -1], [928, 610, 1]].forEach(function (h, i) {
      const dx = h[0], dy = h[1], dir = h[2];
      s += '<g transform="translate(' + dx + ' ' + dy + ') rotate(' + (dir * (THIRST ? -6 : -14)) + ')">';
      /* 掌 */
      s += '<path d="M-' + 46 + ' 70 q-16 -50 6 -96 q30 -26 68 -6 q28 34 16 92 q-46 22 -90 10z" fill="' + chalk2 + '" stroke="' + ink + '" stroke-width="6"/>';
      /* 五节指节（长骨指） */
      for (let f = 0; f < 4; f++) {
        const fx = -34 + f * 22;
        s += '<path d="M' + fx + ' -24 q-3 -40 6 -74 q6 -20 16 -6 q6 40 2 78z" fill="' + (THIRST ? '#e4dcc6' : chalk) + '" stroke="' + ink + '" stroke-width="5"/>';
        s += '<path d="M' + (fx + 6) + ' -50 h12 M' + (fx + 5) + ' -82 h12" stroke="' + ink + '" stroke-width="2.6" opacity=".7"/>';
      }
      s += '<path d="M44 22 q38 -28 54 -66 q10 -16 18 -2 q-6 40 -34 76z" fill="' + chalk + '" stroke="' + ink + '" stroke-width="5"/>';
      /* 指缝石灰浆滴落 */
      s += K.drip(-26, 40, 70, 12, MIST ? '#e6efed' : '#efe9d8', .85) + K.drip(28, 50, 54, 10, '#efe9d8', .8);
      s += '<circle cx="-18" cy="30" r="7" fill="' + C.patina + '" opacity=".25"/>';
      s += '</g>';
    });

    /* 头部：白垩泥塑面孔（低眉空眶，余烬瞳） */
    s += '<g transform="translate(800 246)">';
    /* 高髻如窑顶烟囱 + 髻饰（断砖/铁钉） */
    s += '<path d="M-58 -104 C-64 -160 -34 -196 0 -206 C34 -196 64 -160 58 -104 Z" fill="' + chalk2 + '" stroke="' + ink + '" stroke-width="7"/>';
    s += '<path d="M-40 -150 h80 M-34 -176 h68 M-30 -126 h60" stroke="' + chalk3 + '" stroke-width="3" opacity=".7"/>';
    s += '<path d="M-14 -206 l8 -34 l12 2 l-4 34z" fill="#3a342c" stroke="' + ink + '" stroke-width="4"/><path d="M14 -204 l10 -30 l10 4 l-8 30z" fill="#3a342c" stroke="' + ink + '" stroke-width="4"/>';
    /* 面庞（上宽下窄的泥胎脸） */
    s += '<path d="M0 -112 C74 -112 112 -64 110 -6 C108 56 74 108 0 118 C-74 108 -108 56 -110 -6 C-112 -64 -74 -112 0 -112 Z" fill="' + chalk + '" stroke="' + ink + '" stroke-width="8" stroke-linejoin="round"/>';
    s += '<path d="M0 -112 C74 -112 112 -64 110 -6 C108 56 74 108 0 118 L0 -112 Z" fill="url(#' + p + 'h1)" opacity=".4"/>';
    /* 泥塑开片 */
    s += '<path d="' + K.cracks(211, 0, 20, 130, 8) + '" fill="none" stroke="' + chalk3 + '" stroke-width="2.6" opacity=".8"/>';
    /* 泥塑垂眉（白垩凸棱） */
    s += '<path d="M-90 -38 C-64 -66 -24 -62 0 -46 C24 -62 64 -66 90 -38 C64 -50 26 -44 0 -30 C-26 -44 -64 -50 -90 -38 Z" fill="' + chalk2 + '" stroke="' + ink + '" stroke-width="5"/>';
    /* 空眼眶：深洞 + 余烬 */
    s += '<ellipse cx="-42" cy="-8" rx="27" ry="22" fill="#120b07" stroke="' + ink + '" stroke-width="6"/><ellipse cx="42" cy="-8" rx="27" ry="22" fill="#120b07" stroke="' + ink + '" stroke-width="6"/>';
    if (MIST) { s += '<circle cx="-42" cy="-8" r="18" fill="#bfe9e2" opacity=".35" filter="url(#' + p + 'soft6)"/><circle cx="42" cy="-8" r="18" fill="#bfe9e2" opacity=".35" filter="url(#' + p + 'soft6)"/>'; }
    s += '<ellipse cx="-42" cy="-4" rx="9" ry="7" fill="' + (MIST ? '#d9f2ee' : ember) + '" opacity=".9"/><ellipse cx="42" cy="-4" rx="9" ry="7" fill="' + (MIST ? '#d9f2ee' : ember) + '" opacity=".9"/>';
    s += '<circle cx="-40" cy="-6" r="2.6" fill="#fff"/><circle cx="44" cy="-6" r="2.6" fill="#fff"/>';
    /* 石灰泪：从空眼眶垂下的白浆 */
    s += '<path d="M-56 14 C-62 52 -54 88 -46 112 C-38 86 -36 52 -40 18 Z" fill="' + (THIRST ? '#ffd28a' : '#f0ebdc') + '" stroke="' + ink + '" stroke-width="4" opacity=".92"/>';
    s += '<path d="M56 14 C62 48 58 76 50 96 C42 76 38 48 42 18 Z" fill="' + (THIRST ? '#ffd28a' : '#f0ebdc') + '" stroke="' + ink + '" stroke-width="4" opacity=".88"/>';
    s += '<circle cx="-46" cy="44" r="4" fill="' + (THIRST ? ember : '#fff') + '" opacity=".7"/><circle cx="50" cy="40" r="3.4" fill="' + (THIRST ? ember : '#fff') + '" opacity=".7"/>';
    /* 鼻：泥塑垂柱 */
    s += '<path d="M-10 -18 C-12 14 -14 30 -18 40 C-6 48 8 48 20 40 C14 28 12 12 10 -18 Z" fill="' + chalk2 + '" stroke="' + ink + '" stroke-width="5"/>';
    /* 嘴：窑口般裂开（THIRST 大张露火光；MIST 吐雾；SHELL 抿成一道窑缝） */
    if (THIRST) {
      s += '<path d="M-62 62 C-40 46 40 46 62 62 C54 106 26 124 0 124 C-26 124 -54 106 -62 62 Z" fill="#1c0d07" stroke="' + ink + '" stroke-width="6"/>';
      s += '<ellipse cx="0" cy="92" rx="34" ry="24" fill="' + ember + '" opacity=".8" filter="url(#' + p + 'soft6)"/><path d="M-20 98 q20 -22 40 0 q-20 14 -40 0z" fill="#ffc46a"/>';
      s += '<path d="M-44 62 l8 16 l10 -12 l8 16 l10 -14 l8 14 l10 -18" fill="none" stroke="' + chalk + '" stroke-width="5" stroke-linejoin="round"/>';
      s += '<path d="M-30 104 l6 18 l8 -14 l8 16 l8 -16 l8 12 l8 -16" fill="none" stroke="' + chalk + '" stroke-width="4" stroke-linejoin="round"/>';
    } else if (MIST) {
      s += '<ellipse cx="0" cy="78" rx="36" ry="38" fill="#10110f" stroke="' + ink + '" stroke-width="6"/>';
      s += '<g opacity=".85"><ellipse cx="0" cy="84" rx="22" ry="26" fill="#d6e9e7"/><ellipse cx="-20" cy="120" rx="30" ry="24" fill="#e2f0ee" opacity=".5"/><ellipse cx="24" cy="136" rx="34" ry="26" fill="#e2f0ee" opacity=".45"/></g>';
    } else {
      s += '<path d="M-50 70 C-24 62 24 62 50 70 C30 82 -30 82 -50 70 Z" fill="#1a1510" stroke="' + ink + '" stroke-width="5"/>';
      s += '<path d="M-30 74 l2 8 M-14 72 l1 8 M2 72 v8 M18 72 l-1 8 M34 74 l-2 8" stroke="' + chalk2 + '" stroke-width="3"/>';
    }
    /* 额心朱砂点（泥塑窑神妆） */
    s += '<circle cx="0" cy="-74" r="9" fill="' + C.cinnabar + '" opacity=".8"/><path d="M-22 -84 q22 -14 44 0" stroke="' + C.cinnabar + '" stroke-width="3.4" fill="none" opacity=".65"/>';
    /* 面颊剥落（THIRST/MIST） */
    if (!SHELL) s += '<path d="M70 -44 l34 10 l-16 28 l-26 -12z" fill="' + chalk3 + '" stroke="' + ink + '" stroke-width="4"/><path d="M-78 -34 l-26 14 l14 22 l24 -16z" fill="' + chalk3 + '" stroke="' + ink + '" stroke-width="4"/>';
    s += '</g>';

    /* 浑身白垩粉尘（飘落） */
    const rg = K.rng(THIRST ? 221 : MIST ? 222 : 223);
    for (let i = 0; i < (MIST ? 46 : THIRST ? 34 : 24); i++) {
      const x = 300 + rg() * 1000, y = 220 + rg() * 650, rr = 1.2 + rg() * 3.2;
      s += '<circle cx="' + N(x) + '" cy="' + N(y) + '" r="' + N(rr) + '" fill="' + (MIST ? '#e8f3f1' : '#f0ead9') + '" opacity="' + N(.15 + rg() * .4) + '"/>';
    }
    if (THIRST) s += K.splat(231, 800, 760, 300, 20, ember, .45);
    s += '</g>';
    s += vignette(p);
    return wrapFull('c2-boss-svg ink-c2-svg', phase, '窑母 · ' + (SHELL ? '白垩壳' : THIRST ? '生石灰心' : '碱雾'), s, p, { seed: 23, hatch: '#2a231a' });
  };
})();
