/* 第三至十章 · 答错惊跳（突脸）新增 8 张脸：酸雾、镜面、晶面、钟面、盐井、花房、香料、炉塔
   与第一夜同规格：整屏 SVG（1600×1000 slice 裁切），主体居中，竖屏可见 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  A.face = A.face || {};
  let uid = 0;
  function wrap(inner, label) {
    return '<svg class="js-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-face-art="' + label + '">' + inner + '</svg>';
  }
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function defs(p, bg1, bg2, glow) {
    return '<defs>' +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="78%"><stop offset="0" stop-color="' + bg1 + '"/><stop offset=".55" stop-color="' + bg2 + '"/><stop offset="1" stop-color="#010203"/></radialGradient>' +
      '<radialGradient id="' + p + 'gl" cx="50%" cy="48%" r="52%"><stop offset="0" stop-color="' + glow + '" stop-opacity=".55"/><stop offset=".6" stop-color="' + glow + '" stop-opacity=".12"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'vig" cx="50%" cy="47%" r="72%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity=".46"/><stop offset="1" stop-color="#000" stop-opacity=".93"/></radialGradient>' +
      '<filter id="' + p + 'b10" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>' +
      '<filter id="' + p + 'b24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24"/></filter>' +
      '</defs>';
  }
  function frame(p, glow) {
    return '<rect x="4" y="6" width="1592" height="988" fill="none" stroke="' + glow + '" stroke-opacity=".2" stroke-width="2" stroke-dasharray="2 14"/><rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
  }
  function eyesOff(cx, cy, gap, col, r, lx, ly) {
    lx = lx === undefined ? -7 : lx; ly = ly === undefined ? 5 : ly;
    return '<ellipse cx="' + (cx - gap) + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 1.3) + '" fill="' + col + '"/><ellipse cx="' + (cx + gap) + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 1.3) + '" fill="' + col + '"/>' +
      '<circle cx="' + (cx - gap + lx) + '" cy="' + (cy + ly) + '" r="' + (r * 0.24) + '" fill="#050607"/><circle cx="' + (cx + gap + lx) + '" cy="' + (cy + ly) + '" r="' + (r * 0.24) + '" fill="#050607"/>';
  }

  /* 1. 酸雾：防毒面具般的瓷脸，眼洞漏黄绿雾，嘴被封条糊住 */
  A.face.acid = function () {
    const p = 'gf' + (++uid) + '_', r = rng(3301);
    let s = defs(p, '#2a3414', '#0a1007', '#c9d94a');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    for (let i = 0; i < 9; i++) s += '<ellipse cx="' + (400 + r() * 800).toFixed(0) + '" cy="' + (300 + r() * 500).toFixed(0) + '" rx="' + (120 + r() * 200).toFixed(0) + '" ry="' + (40 + r() * 70).toFixed(0) + '" fill="#c9d94a" opacity="' + (0.04 + r() * 0.07).toFixed(2) + '" filter="url(#' + p + 'b24)"/>';
    s += '<ellipse cx="800" cy="520" rx="250" ry="330" fill="#d8dcc0" stroke="#8a9a52" stroke-width="8"/>';
    s += '<path d="M600 420q200 -130 400 0" fill="none" stroke="#6d7a40" stroke-width="10" opacity=".7"/>';
    s += '<ellipse cx="680" cy="450" rx="72" ry="86" fill="#070b05" stroke="#7f8f46" stroke-width="10"/><ellipse cx="920" cy="450" rx="72" ry="86" fill="#070b05" stroke="#7f8f46" stroke-width="10"/>';
    s += '<circle cx="684" cy="456" r="20" fill="#d6ea58"/><circle cx="916" cy="456" r="20" fill="#d6ea58"/>';
    for (let i = 0; i < 26; i++) s += '<circle cx="' + (620 + r() * 360).toFixed(0) + '" cy="' + (420 + r() * 480).toFixed(0) + '" r="' + (3 + r() * 7).toFixed(1) + '" fill="#d6ea58" opacity="' + (0.2 + r() * 0.45).toFixed(2) + '"/>';
    s += '<rect x="640" y="610" width="320" height="116" fill="#c9c79a" transform="rotate(-2 800 668)"/>';
    s += '<text x="800" y="688" text-anchor="middle" font-family="serif" font-size="56" font-weight="700" fill="#25300f" letter-spacing="6" transform="rotate(-2 800 668)">你选错了</text>';
    s += '<path d="M560 760q240 70 480 -10v120H560z" fill="#1a2210"/>';
    s += '<path d="M540 300q-30 140 12 250M1060 300q30 140 -12 250" stroke="#c9d94a" stroke-opacity=".5" stroke-width="6" fill="none"/>';
    return wrap(s + frame(p, '#c9d94a'), 'acid');
  };

  /* 2. 镜面：左右两半错位的自己，右脸慢半拍地笑 */
  A.face.mirror = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#1c2a3a', '#070b10', '#d7e0e8');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    /* 左半脸 */
    s += '<g><path d="M800 170C640 170 560 300 560 480C560 690 670 840 800 850Z" fill="#c9d2d8" stroke="#7f8f9c" stroke-width="8"/>';
    s += '<ellipse cx="690" cy="450" rx="64" ry="40" fill="#f4f7fa"/><circle cx="684" cy="452" r="20" fill="#0a0d10"/>';
    s += '<path d="M610 610q90 34 180 6" stroke="#3a444c" stroke-width="12" fill="none"/></g>';
    /* 右半脸（低一点、歪一点） */
    s += '<g transform="translate(0 46)"><path d="M800 214C960 214 1044 340 1040 520C1036 720 920 860 800 866Z" fill="#9fb0bd" stroke="#c7d5e0" stroke-width="8"/>';
    s += '<ellipse cx="912" cy="486" rx="64" ry="44" fill="#eef4f8"/><circle cx="922" cy="492" r="24" fill="#10151a"/><circle cx="930" cy="486" r="6" fill="#9fd8ff"/>';
    s += '<path d="M838 646q92 40 170 -24" stroke="#0b1015" stroke-width="14" fill="none"/></g>';
    /* 镜缝与碎镜 */
    s += '<path d="M800 60V940" stroke="#e8f2fa" stroke-width="6" opacity=".8"/><path d="M800 130l-36 90 48 60 -38 120 46 90 -30 130 40 100" stroke="#e8f2fa" stroke-width="3" fill="none" opacity=".6"/>';
    s += '<g fill="#c7d5e0" opacity=".22"><path d="M150 160l120 40l-60 110z"/><path d="M1330 200l130 -40l-30 130z"/><path d="M220 840l110 -30l10 110z"/><path d="M1270 800l110 50l-90 70z"/></g>';
    s += '<text x="800" y="960" text-anchor="middle" font-family="serif" font-size="30" fill="#d7e0e8" opacity=".65" letter-spacing="8">别让它换过去</text>';
    return wrap(s + frame(p, '#d7e0e8'), 'mirror');
  };

  /* 3. 晶面：无数晶格拼成的一张脸，每一格都睁一只眼 */
  A.face.facet = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#241a3a', '#0a0714', '#c3b4ff');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    const cols = ['#c3b4ff', '#76e2e6', '#ff9ad5', '#9f8cff', '#d9ccff'];
    const cx = 800, cy = 500;
    for (let ring = 0; ring < 4; ring++) {
      const rad = 110 + ring * 110, n = 6 + ring * 6;
      for (let k = 0; k < n; k++) {
        const a0 = k / n * Math.PI * 2 + ring * 0.3, a1 = (k + 1) / n * Math.PI * 2 + ring * 0.3;
        const x0 = cx + Math.cos(a0) * rad, y0 = cy + Math.sin(a0) * rad * 0.86;
        const x1 = cx + Math.cos(a1) * rad, y1 = cy + Math.sin(a1) * rad * 0.86;
        const xm = cx + Math.cos((a0 + a1) / 2) * (rad + 60), ym = cy + Math.sin((a0 + a1) / 2) * (rad + 60) * 0.86;
        const col = cols[(k + ring) % cols.length];
        s += '<path d="M' + (cx + Math.cos(a0) * (rad - 60)).toFixed(0) + ' ' + (cy + Math.sin(a0) * (rad - 60) * 0.86).toFixed(0) + 'L' + x0.toFixed(0) + ' ' + y0.toFixed(0) + 'L' + xm.toFixed(0) + ' ' + ym.toFixed(0) + 'L' + x1.toFixed(0) + ' ' + y1.toFixed(0) + 'Z" fill="' + col + '" opacity="' + (0.1 + (ring % 2) * 0.05) + '" stroke="' + col + '" stroke-opacity=".55" stroke-width="2"/>';
        if ((k + ring) % 3 === 0) s += '<circle cx="' + x0.toFixed(0) + '" cy="' + y0.toFixed(0) + '" r="7" fill="#0a0714"/><circle cx="' + (x0 - 2).toFixed(0) + '" cy="' + (y0 - 1).toFixed(0) + '" r="2.5" fill="' + col + '"/>';
      }
    }
    /* 正中的脸由大块晶面切割 */
    s += '<path d="M800 150L990 350L920 640L800 850L680 640L610 350Z" fill="#d9ccff" opacity=".16" stroke="#c3b4ff" stroke-width="5"/>';
    s += '<path d="M800 150V850M610 350L800 470L990 350M680 640L800 470L920 640" stroke="#76e2e6" stroke-opacity=".5" stroke-width="3" fill="none"/>';
    s += '<path d="M690 430l80 -30 40 60 -90 30z" fill="#0a0714"/><path d="M830 430l80 30 -30 60 -60 -60z" fill="#0a0714"/>';
    s += '<circle cx="740" cy="445" r="13" fill="#76e2e6"/><circle cx="872" cy="458" r="13" fill="#76e2e6"/>';
    s += '<path d="M730 690l70 -30 70 30 -70 60z" fill="#0a0714"/>';
    return wrap(s + frame(p, '#c3b4ff'), 'facet');
  };

  /* 4. 钟面：表盘即脸，指针停在 3:07 挡住眼，摆锤是舌头 */
  A.face.clock = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#3a2a16', '#0c0805', '#e2ab52');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    s += '<circle cx="800" cy="490" r="330" fill="#efe2c4" stroke="#8a6428" stroke-width="18"/><circle cx="800" cy="490" r="296" fill="none" stroke="#b08a44" stroke-width="4"/>';
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += '<line x1="' + (800 + Math.cos(a) * 250).toFixed(0) + '" y1="' + (490 + Math.sin(a) * 250).toFixed(0) + '" x2="' + (800 + Math.cos(a) * 286).toFixed(0) + '" y2="' + (490 + Math.sin(a) * 286).toFixed(0) + '" stroke="#3a2410" stroke-width="10"/>'; }
    /* 眼洞藏在表盘里 */
    s += '<ellipse cx="690" cy="430" rx="50" ry="34" fill="#120a05"/><ellipse cx="910" cy="430" rx="50" ry="34" fill="#120a05"/><circle cx="694" cy="434" r="11" fill="#ffb84a"/><circle cx="906" cy="434" r="11" fill="#ffb84a"/>';
    /* 指针 */
    s += '<path d="M800 490L590 560" stroke="#1a0f06" stroke-width="16" stroke-linecap="round"/><path d="M800 490L930 300" stroke="#5a1c10" stroke-width="10" stroke-linecap="round"/><circle cx="800" cy="490" r="22" fill="#8a6428"/>';
    /* 裂口嘴与摆锤舌 */
    s += '<path d="M650 660q150 80 300 0" fill="none" stroke="#3a1a10" stroke-width="16"/><path d="M800 660V880" stroke="#b08a44" stroke-width="8"/><circle cx="800" cy="900" r="42" fill="#c98a32" stroke="#4a2c10" stroke-width="8"/>';
    s += '<path d="M640 310q160 -100 330 0" fill="none" stroke="#6b4a1e" stroke-width="5" opacity=".6" stroke-dasharray="14 10"/>';
    s += '<g stroke="#e2ab52" stroke-opacity=".35" stroke-width="4" fill="none"><path d="M300 240h160M300 260v-40M1140 760h160M1300 780v-40"/></g>';
    return wrap(s + frame(p, '#e2ab52'), 'clock');
  };

  /* 5. 盐井：被水泡胀的脸，水线横过鼻梁，井水从嘴里淌出 */
  A.face.brine = function () {
    const p = 'gf' + (++uid) + '_', r = rng(7701);
    let s = defs(p, '#0d2e34', '#031014', '#8fd8d2');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    s += '<ellipse cx="800" cy="500" rx="270" ry="340" fill="#bfd6d0" stroke="#5c8a88" stroke-width="8"/>';
    /* 乱发 */
    for (let i = 0; i < 16; i++) { const x = 560 + i * 32; s += '<path d="M' + x + ' 170q' + (i % 2 ? 30 : -30) + ' 160 ' + (i % 2 ? -10 : 16) + ' 300" stroke="#0d1e22" stroke-width="9" fill="none" opacity=".7"/>'; }
    /* 水线 */
    s += '<path d="M460 520q170 46 340 0t340 0v220q-170 40 -340 0t-340 0z" fill="#4fb6b0" opacity=".22"/>';
    s += '<path d="M460 520q170 46 340 0t340 0" fill="none" stroke="#8fd8d2" stroke-width="6" opacity=".7"/>';
    /* 眼与嘴 */
    s += '<ellipse cx="690" cy="440" rx="60" ry="46" fill="#0a1416"/><ellipse cx="910" cy="440" rx="60" ry="46" fill="#0a1416"/><circle cx="690" cy="444" r="20" fill="#eaf2e8"/><circle cx="910" cy="444" r="20" fill="#eaf2e8"/><circle cx="690" cy="444" r="9" fill="#031014"/><circle cx="910" cy="444" r="9" fill="#031014"/>';
    s += '<ellipse cx="800" cy="700" rx="92" ry="70" fill="#041014"/><ellipse cx="800" cy="716" rx="64" ry="34" fill="#2a7c80" opacity=".7"/>';
    for (let i = 0; i < 9; i++) s += '<circle cx="' + (700 + r() * 200).toFixed(0) + '" cy="' + (600 + r() * 260).toFixed(0) + '" r="' + (4 + r() * 8).toFixed(1) + '" fill="#8fd8d2" opacity="' + (0.25 + r() * 0.4).toFixed(2) + '"/>';
    /* 按在颊上的手印 */
    s += '<g fill="#eaf2e8" opacity=".4" transform="translate(600 640) rotate(-18)"><ellipse rx="26" ry="34"/><rect x="-24" y="-68" width="9" height="42" rx="4"/><rect x="-11" y="-78" width="9" height="50" rx="4"/><rect x="2" y="-76" width="9" height="48" rx="4"/><rect x="15" y="-66" width="9" height="38" rx="4"/></g>';
    s += '<g fill="#eaf2e8" opacity=".4" transform="translate(1000 660) rotate(22)"><ellipse rx="26" ry="34"/><rect x="-24" y="-68" width="9" height="42" rx="4"/><rect x="-11" y="-78" width="9" height="50" rx="4"/><rect x="2" y="-76" width="9" height="48" rx="4"/><rect x="15" y="-66" width="9" height="38" rx="4"/></g>';
    return wrap(s + frame(p, '#8fd8d2'), 'brine');
  };

  /* 6. 花房：过分甜美的瓷笑脸，花瓣是睫毛，藤蔓从腮穿出 */
  A.face.bloom = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#4a2430', '#1a0c12', '#ffb0c0');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    /* 花冠 */
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += '<ellipse cx="' + (800 + Math.cos(a) * 300).toFixed(0) + '" cy="' + (480 + Math.sin(a) * 300).toFixed(0) + '" rx="140" ry="78" fill="' + (k % 2 ? '#ff9db0' : '#ffd0d8') + '" opacity=".62" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + (800 + Math.cos(a) * 300).toFixed(0) + ' ' + (480 + Math.sin(a) * 300).toFixed(0) + ')"/>'; }
    s += '<ellipse cx="800" cy="490" rx="230" ry="290" fill="#fff0e6" stroke="#e8a0a8" stroke-width="8"/>';
    /* 眼：蜜色的、太小的瞳 */
    s += '<path d="M640 430q60 -56 130 0q-70 40 -130 0z" fill="#2a1018"/><path d="M830 430q60 -56 130 0q-70 40 -130 0z" fill="#2a1018"/>';
    s += '<circle cx="704" cy="428" r="12" fill="#ffd9a6"/><circle cx="896" cy="428" r="12" fill="#ffd9a6"/>';
    /* 腮红与藤 */
    s += '<ellipse cx="650" cy="560" rx="54" ry="34" fill="#ff9db0" opacity=".5"/><ellipse cx="950" cy="560" rx="54" ry="34" fill="#ff9db0" opacity=".5"/>';
    /* 永不收起的笑 */
    s += '<path d="M650 630q150 130 300 0q-150 50 -300 0z" fill="#7a2038"/><path d="M680 642q120 60 240 0" stroke="#fff0e6" stroke-width="10" fill="none"/>';
    for (let i = 0; i < 5; i++) s += '<circle cx="' + (700 + i * 50) + '" cy="' + (652 + (i % 2) * 4) + '" r="11" fill="#fff0e6"/>';
    s += '<path d="M560 660q-90 60 -40 190q70 -20 90 -90M1040 660q90 60 40 190q-70 -20 -90 -90" fill="none" stroke="#8fbf7a" stroke-width="10"/>';
    s += '<path d="M540 760q40 -50 90 -20M1060 760q-40 -50 -90 -20" fill="none" stroke="#8fbf7a" stroke-width="6" opacity=".7"/>';
    return wrap(s + frame(p, '#ff9db0'), 'bloom');
  };

  /* 7. 香料：瓷片拼成的脸，从每道缝里渗出不同的香油，嘴是一把锁孔 */
  A.face.attar = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#34210f', '#0d0704', '#e2a75c');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    s += '<path d="M800 150C620 150 560 300 560 480C560 700 660 860 800 870C940 860 1040 700 1040 480C1040 300 980 150 800 150Z" fill="#ead9bc" stroke="#8a5a26" stroke-width="8"/>';
    /* 瓷片拼缝 */
    s += '<g stroke="#8a5a26" stroke-width="4" fill="none" opacity=".8"><path d="M570 380L800 330L1030 390M560 560L770 520L1040 570M620 720L800 680L980 730M800 150V870M650 190L700 520L640 800M950 190L900 520L960 800"/></g>';
    for (let i = 0; i < 8; i++) { const x = 640 + (i * 53) % 320, y = 360 + (i * 71) % 380; s += '<path d="M' + x + ' ' + y + 'q8 30 0 44q-8 -14 0 -44z" fill="' + ['#e2a75c', '#b44c5c', '#d9b25a', '#8fbf7a'][i % 4] + '" opacity=".7"/>'; }
    /* 闭合的眼：两条油亮的缝 */
    s += '<path d="M640 420q60 30 120 0" stroke="#231207" stroke-width="12" fill="none"/><path d="M840 420q60 30 120 0" stroke="#231207" stroke-width="12" fill="none"/>';
    s += '<circle cx="700" cy="444" r="7" fill="#e2a75c"/><circle cx="900" cy="444" r="7" fill="#e2a75c"/>';
    /* 锁孔嘴 */
    s += '<circle cx="800" cy="640" r="46" fill="#140b05"/><path d="M800 640l-26 92h52z" fill="#140b05"/>';
    s += '<rect x="660" y="780" width="280" height="64" rx="6" fill="#3a2110" stroke="#e2a75c" stroke-width="3" transform="rotate(-2 800 812)"/>';
    s += '<text x="800" y="824" text-anchor="middle" font-family="serif" font-size="36" fill="#e2a75c" letter-spacing="8" transform="rotate(-2 800 812)">第 七 味</text>';
    return wrap(s + frame(p, '#e2a75c'), 'attar');
  };

  /* 8. 炉塔：由炉栅与管道拼成的巨脸，三层炉口是双眼与嘴，底下是深井 */
  A.face.tower = function () {
    const p = 'gf' + (++uid) + '_';
    let s = defs(p, '#2a1c12', '#080605', '#e27c3c');
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><rect width="1600" height="1000" fill="url(#' + p + 'gl)"/>';
    /* 管道框 */
    s += '<g stroke="#6a4a2e" stroke-width="16" fill="none" opacity=".85"><path d="M500 120V900M1100 120V900M500 200H1100M500 800H1100"/></g>';
    s += '<path d="M560 180Q800 60 1040 180V720Q800 900 560 720Z" fill="#2a2420" stroke="#e27c3c" stroke-width="8"/>';
    /* 双眼炉口 */
    s += '<path d="M620 380q80 -100 160 0q-80 60 -160 0z" fill="#080605" stroke="#e27c3c" stroke-width="6"/><path d="M820 380q80 -100 160 0q-80 60 -160 0z" fill="#080605" stroke="#e27c3c" stroke-width="6"/>';
    s += '<ellipse cx="700" cy="382" rx="42" ry="22" fill="#ff9a3c" opacity=".8"/><ellipse cx="900" cy="382" rx="42" ry="22" fill="#ff9a3c" opacity=".8"/>';
    s += '<circle cx="700" cy="382" r="14" fill="#0a0503"/><circle cx="900" cy="382" r="14" fill="#0a0503"/>';
    /* 嘴炉口与栅齿 */
    s += '<path d="M620 600q180 170 360 0q-180 80 -360 0z" fill="#080605" stroke="#7fd2e2" stroke-width="7"/>';
    for (let i = 0; i < 8; i++) s += '<path d="M' + (670 + i * 36) + ' 622l14 46l14 -44z" fill="#e27c3c" opacity=".85"/>';
    s += '<path d="M690 670q110 40 220 0" stroke="#7fd2e2" stroke-width="5" fill="none" opacity=".6"/>';
    /* 铆钉与裂纹 */
    for (let i = 0; i < 14; i++) s += '<circle cx="' + (580 + (i * 67) % 440) + '" cy="' + (200 + (i * 97) % 500) + '" r="6" fill="#8a6a44"/>';
    /* 塔底深渊与爬出的手 */
    s += '<path d="M300 1000Q800 820 1300 1000Z" fill="#010203"/>';
    for (let i = 0; i < 5; i++) { const x = 560 + i * 120; s += '<g transform="translate(' + x + ' ' + (880 + (i % 2) * 26) + ')" fill="#d8c8b0" opacity=".5"><ellipse rx="18" ry="24"/><rect x="-18" y="-50" width="8" height="34" rx="4"/><rect x="-8" y="-58" width="8" height="40" rx="4"/><rect x="2" y="-56" width="8" height="38" rx="4"/><rect x="12" y="-48" width="8" height="32" rx="4"/></g>'; }
    return wrap(s + frame(p, '#e27c3c'), 'tower');
  };
})();
