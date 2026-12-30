/* 序章《烧杯里的火》—— 手写 SVG 场景：雨夜三足屋、冷炉内景、细看图、烧杯取火实验 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let _uid = 0;
  const P = () => 'p0' + (++_uid) + '_';

  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function wrap(inner, vb, label) {
    return '<svg class="art" viewBox="' + (vb || '0 0 1600 1000') + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-art="' + (label || 'p0') + '">' + inner + '</svg>';
  }
  function rain(seed, n, x0, x1, y0, y1, op) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), len = 22 + r() * 46;
      s += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - len * 0.16).toFixed(0) + '" y2="' + (y + len).toFixed(0) + '" stroke="#bfe3e6" stroke-width="' + (0.8 + r() * 1.2).toFixed(1) + '" opacity="' + ((op || 0.16) + r() * (op || 0.16)).toFixed(2) + '" stroke-linecap="round"/>';
    }
    return s;
  }
  function commonDefs(p) {
    return '<radialGradient id="' + p + 'vig" cx="50%" cy="50%" r="72%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".84" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient>' +
      '<filter id="' + p + 'b6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="' + p + 'b14" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="15"/></filter>' +
      '<filter id="' + p + 'b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>';
  }

  /* ══════════════ 1. 雨夜三足屋（外景 / 开场对话底图） ══════════════ */
  A.p0Exterior = function () {
    const p = P(), r = rng(4111);
    let s = '<defs>' + commonDefs(p) +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b0e"/><stop offset=".55" stop-color="#0c181c"/><stop offset="1" stop-color="#05090a"/></linearGradient>' +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c2a2c"/><stop offset=".5" stop-color="#121c1e"/><stop offset="1" stop-color="#0a1112"/></linearGradient>' +
      '<linearGradient id="' + p + 'win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c69a"/><stop offset=".5" stop-color="#9c8452"/><stop offset="1" stop-color="#4a3a20"/></linearGradient>' +
      '<radialGradient id="' + p + 'leak" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e7b96a" stop-opacity=".85"/><stop offset=".45" stop-color="#b8833f" stop-opacity=".42"/><stop offset="1" stop-color="#b8833f" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1113"/><stop offset="1" stop-color="#020405"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'sky)"/>';
    /* 远处屋脊剪影 */
    s += '<path d="M0 430 L120 384 L260 420 L360 360 L520 410 L700 352 L900 404 L1080 366 L1280 420 L1440 372 L1600 410 L1600 560 L0 560Z" fill="#070e10" opacity=".9"/>';
    s += '<path d="M0 300 L90 280 L100 520 L0 520Z" fill="#060c0e"/><path d="M1500 260 L1600 240 L1600 540 L1490 540Z" fill="#060c0e"/>';
    /* 雨幕（后层） */
    s += rain(4112, 110, 0, 1600, 0, 760, 0.12);
    /* 三足屋主体：矮屋、瓦檐、木门、匾额 */
    s += '<g transform="translate(0 40)">';
    s += '<ellipse cx="800" cy="620" rx="640" ry="300" fill="#000" opacity=".35" filter="url(#' + p + 'b14)"/>';
    s += '<rect x="310" y="330" width="980" height="400" fill="url(#' + p + 'wall)"/>';
    /* 墙面砖缝 */
    for (let i = 0; i < 7; i++) s += '<path d="M320 ' + (380 + i * 48) + ' H1280" stroke="#060c0d" stroke-width="2" opacity=".55"/>';
    for (let i = 0; i < 12; i++) { const x = 360 + i * 78; s += '<path d="M' + x + ' 336 V' + (420 + (i % 3) * 48) + ' M' + (x + 28) + ' ' + (430 + (i % 3) * 48) + ' V620" stroke="#060c0d" stroke-width="1.6" opacity=".5"/>'; }
    /* 瓦檐 */
    s += '<path d="M236 336 L1364 336 L1318 288 L282 288 Z" fill="#0c1416" stroke="#25383a" stroke-width="3"/>';
    for (let i = 0; i < 24; i++) s += '<path d="M' + (290 + i * 45) + ' 292 L' + (268 + i * 45) + ' 332" stroke="#2a4144" stroke-width="2" opacity=".5"/>';
    s += '<path d="M262 340 Q800 372 1338 340 L1330 360 Q800 392 270 360 Z" fill="#050a0b"/>';
    /* 屋檐滴水 */
    for (let i = 0; i < 18; i++) { const x = 290 + i * 60 + r() * 14, l = 30 + r() * 70; s += '<path d="M' + x.toFixed(0) + ' 360 q-3 ' + (l * .5).toFixed(0) + ' 0 ' + l.toFixed(0) + '" fill="none" stroke="#a9d4d8" stroke-width="1.6" opacity="' + (0.16 + r() * 0.2).toFixed(2) + '"/>'; }
    /* 窗（右） */
    s += '<rect x="1010" y="400" width="190" height="150" fill="#070d0e" stroke="#2b3c3c" stroke-width="6"/>';
    s += '<rect x="1020" y="410" width="170" height="130" fill="url(#' + p + 'win)" opacity=".38"/>';
    s += '<path d="M1105 410 V540 M1020 475 H1190" stroke="#1b2829" stroke-width="6"/>';
    s += '<path d="M1020 410 L1190 410 L1190 440 L1020 470Z" fill="#0a1213" opacity=".55"/>';
    /* 木门（中，虚掩，漏出冷灰与一点余烬光） */
    s += '<rect x="706" y="424" width="212" height="300" fill="#050909" stroke="#2a3333" stroke-width="8"/>';
    s += '<path d="M712 430 L790 444 L790 724 L712 722Z" fill="#11191a" stroke="#253133" stroke-width="3"/>';
    s += '<path d="M716 438 L786 450 M716 480 L786 492 M716 522 L786 534 M716 566 L786 578 M716 608 L786 620 M716 652 L786 664 M716 694 L786 704" stroke="#1d2b2c" stroke-width="4"/>';
    s += '<rect x="790" y="444" width="122" height="278" fill="#020404"/>';
    /* 门缝里：三足炉剪影与一点暖光 */
    s += '<ellipse cx="852" cy="612" rx="86" ry="90" fill="url(#' + p + 'leak)" opacity=".85"/>';
    s += '<path d="M812 662 L818 600 Q852 574 886 600 L892 662 Z" fill="#0b0d0c"/>';
    s += '<path d="M818 660 L806 700 M852 664 L852 706 M886 660 L898 700" stroke="#0b0d0c" stroke-width="11" stroke-linecap="round"/>';
    s += '<path d="M840 650 Q852 626 864 650 Q852 644 840 650Z" fill="#e59a4c" opacity=".8"/>';
    s += '<rect x="790" y="444" width="10" height="278" fill="#9fd0cf" opacity=".25"/>';
    /* 门环与铜牌 */
    s += '<circle cx="762" cy="600" r="13" fill="none" stroke="#8a6b42" stroke-width="4"/><circle cx="762" cy="586" r="5" fill="#8a6b42"/>';
    s += '<rect x="738" y="498" width="30" height="52" rx="3" fill="#2c5a52" stroke="#8fb3a0" stroke-width="2" opacity=".85"/><text x="753" y="533" text-anchor="middle" font-size="22" font-family="KaiTi,STKaiti,serif" fill="#d8c690">顾</text>';
    /* 匾额 */
    s += '<rect x="664" y="340" width="296" height="64" rx="4" fill="#14100c" stroke="#5b4230" stroke-width="4"/>';
    s += '<text x="812" y="386" text-anchor="middle" font-size="42" font-family="KaiTi,STKaiti,serif" fill="#c8a66a" style="letter-spacing:14px">三足屋</text>';
    /* 台阶 */
    s += '<path d="M680 726 L944 726 L978 768 L646 768 Z" fill="#10191a" stroke="#263536" stroke-width="3"/>';
    s += '<path d="M640 768 L984 768 L1020 812 L604 812 Z" fill="#0a1213" stroke="#1e2c2d" stroke-width="3"/>';
    /* 门里漏在石阶上的一道光 */
    s += '<path d="M790 768 L912 768 L980 1000 L760 1000Z" fill="#d6b370" opacity=".07"/>';
    s += '</g>';
    /* 地面 */
    s += '<rect x="0" y="820" width="1600" height="180" fill="url(#' + p + 'ground)"/>';
    /* 积水倒影 */
    s += '<ellipse cx="420" cy="896" rx="200" ry="30" fill="#102022" opacity=".85"/><ellipse cx="1180" cy="930" rx="240" ry="34" fill="#0e1c1e" opacity=".85"/>';
    s += '<ellipse cx="860" cy="902" rx="150" ry="22" fill="#c79a55" opacity=".1"/>';
    /* 巷口木牌（左前） */
    s += '<path d="M170 566 L182 566 L186 930 L166 930Z" fill="#161d1c"/><rect x="110" y="596" width="136" height="178" rx="4" fill="#12100c" stroke="#3a2d20" stroke-width="3"/>';
    s += '<text x="178" y="640" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#a8905f" opacity=".85">熄炉巷</text>';
    s += '<text x="178" y="690" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#a8905f" opacity=".85">三更后</text>';
    s += '<text x="178" y="740" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#a8905f" opacity=".85">莫点灯</text>';
    /* 雨幕（前层） */
    s += rain(4113, 120, 0, 1600, 0, 1000, 0.14);
    /* 冷雾 */
    s += '<ellipse cx="800" cy="700" rx="620" ry="150" fill="#9cc7cc" opacity=".05" filter="url(#' + p + 'b14)"/>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '雨夜三足屋：虚掩的木门漏出一点余烬光');
  };

  /* ══════════════ 2. 三足屋内景（勘查底图；热点坐标与此图对应） ══════════════ */
  A.p0Room = function () {
    const p = P(), r = rng(5217);
    let s = '<defs>' + commonDefs(p) +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1719"/><stop offset=".6" stop-color="#0a1214"/><stop offset="1" stop-color="#050a0b"/></linearGradient>' +
      '<linearGradient id="' + p + 'floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1112"/><stop offset="1" stop-color="#030607"/></linearGradient>' +
      '<radialGradient id="' + p + 'win" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9fc2c4" stop-opacity=".34"/><stop offset=".55" stop-color="#4b7074" stop-opacity=".13"/><stop offset="1" stop-color="#4b7074" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'ember" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e09a4e" stop-opacity=".5"/><stop offset=".5" stop-color="#8d5a2a" stop-opacity=".18"/><stop offset="1" stop-color="#8d5a2a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3435"/><stop offset=".5" stop-color="#161d1e"/><stop offset="1" stop-color="#070b0c"/></linearGradient>' +
      '<linearGradient id="' + p + 'bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c1f"/><stop offset="1" stop-color="#17110c"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'wall)"/>';
    /* 梁与墙缝 */
    s += '<rect x="0" y="0" width="1600" height="92" fill="#050a0b"/><path d="M0 92 H1600" stroke="#22353a" stroke-width="3" opacity=".7"/>';
    s += '<path d="M0 460 H1600" stroke="#162225" stroke-width="2" opacity=".6"/>';
    /* 地板透视线 */
    s += '<path d="M0 760 H1600 L1600 1000 H0Z" fill="url(#' + p + 'floor)"/>';
    for (let i = 0; i < 9; i++) s += '<path d="M' + (i * 200) + ' 760 L' + (i * 260 - 220) + ' 1000" stroke="#0f1819" stroke-width="2.4" opacity=".8"/>';
    s += '<path d="M0 760 H1600" stroke="#223336" stroke-width="3" opacity=".7"/>';
    /* 右窗（热点 82,28） */
    s += '<g transform="translate(1312 280)">';
    s += '<circle cx="0" cy="0" r="290" fill="url(#' + p + 'win)"/>';
    s += '<rect x="-128" y="-150" width="256" height="300" fill="#071012" stroke="#2b3e41" stroke-width="8"/>';
    s += '<rect x="-116" y="-138" width="232" height="276" fill="#0f2024"/>';
    s += '<path d="M-116 -30 L-40 -138 L24 -138 L-116 90Z" fill="#1a3238" opacity=".55"/>';
    s += '<path d="M0 -138 V138 M-116 0 H116" stroke="#1d2c2f" stroke-width="9"/>';
    s += rain(5220, 34, -110, 110, -134, 130, 0.3);
    /* 窗台 */
    s += '<rect x="-150" y="150" width="300" height="22" fill="#1a2425" stroke="#2f4346" stroke-width="2"/>';
    s += '</g>';
    /* 左：桌角铜火镰与油灯（热点 22,52） */
    s += '<g transform="translate(352 520)">';
    s += '<ellipse cx="0" cy="86" rx="150" ry="26" fill="#000" opacity=".45"/>';
    s += '<path d="M-130 62 L130 62 L112 96 L-112 96Z" fill="#241a12" stroke="#3d2c1d" stroke-width="2"/>';
    /* 油灯 */
    s += '<path d="M-82 60 L-70 18 L-22 18 L-10 60Z" fill="#1b1610" stroke="#6a5333" stroke-width="3"/><rect x="-74" y="10" width="56" height="10" rx="3" fill="#3a2c1c"/><path d="M-48 10 V-8" stroke="#8b7550" stroke-width="4"/>';
    s += '<ellipse cx="-48" cy="28" rx="17" ry="12" fill="#7d6636" opacity=".8"/>';
    /* 铜火镰 */
    s += '<path d="M18 56 C34 28 74 20 102 34 C118 44 116 62 96 66 C66 72 40 72 18 56Z" fill="#7a5a34" stroke="#c8a268" stroke-width="3"/>';
    s += '<path d="M30 52 C46 36 70 30 90 38" fill="none" stroke="#f0d29c" stroke-width="2.4" opacity=".6"/>';
    s += '<path d="M10 62 Q60 84 120 62" fill="none" stroke="#3a2718" stroke-width="5"/>';
    s += '</g>';
    /* 下左：矮桌与手记（热点 28,74） */
    s += '<g transform="translate(448 742)">';
    s += '<ellipse cx="0" cy="96" rx="190" ry="30" fill="#000" opacity=".5"/>';
    s += '<path d="M-170 20 L170 20 L150 86 L-150 86Z" fill="#2b2017" stroke="#4a3624" stroke-width="3"/><path d="M-150 86 L-172 130 M150 86 L172 130" stroke="#1b130d" stroke-width="12" stroke-linecap="round"/>';
    /* 摊开的手记 */
    s += '<path d="M-96 24 L-8 10 L-4 60 L-92 70Z" fill="#d9cfb8" stroke="#8c8068" stroke-width="2"/><path d="M-8 10 L84 22 L80 68 L-4 60Z" fill="#e6dcc4" stroke="#8c8068" stroke-width="2"/>';
    s += '<path d="M-6 12 L-3 59" stroke="#8c8068" stroke-width="2"/>';
    s += '<path d="M-80 30 L-18 21 M-78 42 L-18 33 M-76 54 L-18 45" stroke="#7a6c55" stroke-width="2" opacity=".7"/>';
    s += '<path d="M6 22 L68 30 M6 34 L62 41 M6 46 L60 53" stroke="#7a6c55" stroke-width="2" opacity=".7"/>';
    /* 第七页撕口高亮 */
    s += '<path d="M70 24 L84 22 L80 68 L64 66 Z" fill="#0a0e0e" opacity=".55"/><path d="M70 24 L84 22" stroke="#e9c98d" stroke-width="2.4" opacity=".8"/>';
    s += '</g>';
    /* 三足冷炉（热点 44,50） */
    s += '<g transform="translate(704 516)">';
    s += '<ellipse cx="0" cy="212" rx="270" ry="44" fill="#000" opacity=".56"/>';
    s += '<ellipse cx="0" cy="170" rx="240" ry="52" fill="url(#' + p + 'ember)"/>';
    /* 炉身（三足鼎） */
    s += '<path d="M-176 -10 C-190 -120 -120 -190 0 -190 C120 -190 190 -120 176 -10 C166 92 90 150 0 150 C-90 150 -166 92 -176 -10Z" fill="url(#' + p + 'iron)" stroke="#3a4749" stroke-width="5"/>';
    /* 炉口 */
    s += '<ellipse cx="0" cy="-176" rx="150" ry="44" fill="#0a0f10" stroke="#44555a" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="-166" rx="120" ry="30" fill="#1a2223"/>';
    s += '<ellipse cx="0" cy="-160" rx="92" ry="22" fill="#2a3130" opacity=".9"/>';
    /* 湿灰 */
    s += '<ellipse cx="0" cy="-158" rx="72" ry="15" fill="#5b6360"/><ellipse cx="-18" cy="-161" rx="34" ry="7" fill="#7d8580" opacity=".7"/>';
    /* 炉口暖点 */
    s += '<ellipse cx="8" cy="-150" rx="12" ry="4" fill="#e7a55a" opacity=".75" filter="url(#' + p + 'b2)"/>';
    /* 炉腹炉门与三道划痕 */
    s += '<path d="M-58 12 L0 -10 L58 12 L50 94 L-50 94Z" fill="#060a0b" stroke="#3a484a" stroke-width="4"/>';
    s += '<path d="M-40 22 L-20 80 M0 10 L0 86 M40 22 L20 80" stroke="#93a3a3" stroke-width="3" opacity=".55"/>';
    /* 三足 */
    s += '<path d="M-118 118 C-144 152 -152 188 -158 214 L-118 216 C-114 186 -100 158 -84 134Z" fill="url(#' + p + 'iron)" stroke="#334144" stroke-width="3"/>';
    s += '<path d="M118 118 C144 152 152 188 158 214 L118 216 C114 186 100 158 84 134Z" fill="url(#' + p + 'iron)" stroke="#334144" stroke-width="3"/>';
    s += '<path d="M-34 138 L-40 220 L40 220 L34 138Z" fill="#0d1415" stroke="#2c3a3c" stroke-width="3"/>';
    /* 炉耳 */
    s += '<path d="M-184 -66 q-42 20 -30 56 q10 30 38 22" fill="none" stroke="#3c4b4d" stroke-width="14" stroke-linecap="round"/>';
    s += '<path d="M184 -66 q42 20 30 56 q-10 30 -38 22" fill="none" stroke="#3c4b4d" stroke-width="14" stroke-linecap="round"/>';
    s += '</g>';
    /* 右上：烧杯架（热点 66,44） */
    s += '<g transform="translate(1060 440)">';
    s += '<ellipse cx="0" cy="120" rx="200" ry="26" fill="#000" opacity=".42"/>';
    /* 架 */
    s += '<rect x="-186" y="-180" width="372" height="12" fill="#2c2017" stroke="#4c3826" stroke-width="2"/>';
    s += '<rect x="-186" y="-40" width="372" height="12" fill="#2c2017" stroke="#4c3826" stroke-width="2"/>';
    s += '<rect x="-186" y="-180" width="12" height="300" fill="#221810" stroke="#44321f" stroke-width="2"/><rect x="174" y="-180" width="12" height="300" fill="#221810" stroke="#44321f" stroke-width="2"/>';
    s += '<rect x="-186" y="108" width="372" height="18" fill="url(#' + p + 'bench)" stroke="#4a3624" stroke-width="2"/>';
    /* 烧杯们 */
    const beakers = [[-132, -172, 0.82], [-72, -172, 0.96], [-8, -172, 0.78], [52, -172, 1.0], [116, -172, 0.86]];
    beakers.forEach(function (b, i) {
      s += '<g transform="translate(' + b[0] + ' ' + b[1] + ') scale(' + b[2] + ')">';
      s += '<path d="M-26 0 L-26 86 Q-26 100 -12 100 L12 100 Q26 100 26 86 L26 0" fill="rgba(160,210,215,.1)" stroke="rgba(205,236,238,.62)" stroke-width="3"/>';
      s += '<path d="M-26 12 L-34 12 M26 12 L34 12" stroke="rgba(205,236,238,.5)" stroke-width="3"/>';
      s += '<path d="M-20 76 Q-20 96 -10 98" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-linecap="round"/>';
      s += '</g>';
    });
    /* 下层：空烧杯、瓶子、木条与半张配方 */
    s += '<g transform="translate(-110 -36)"><path d="M-22 0 L-22 68 Q-22 80 -10 80 L10 80 Q22 80 22 68 L22 0" fill="rgba(160,210,215,.08)" stroke="rgba(205,236,238,.45)" stroke-width="2.6"/></g>';
    s += '<g transform="translate(-36 -36)"><rect x="-13" y="0" width="26" height="64" rx="6" fill="rgba(150,200,205,.16)" stroke="rgba(205,236,238,.5)" stroke-width="2.4"/><rect x="-8" y="-12" width="16" height="14" rx="2" fill="#8a6c46"/><rect x="-9" y="26" width="18" height="18" fill="#e3d8bf" opacity=".75"/></g>';
    s += '<g transform="translate(24 -36)"><rect x="-13" y="0" width="26" height="64" rx="6" fill="rgba(150,200,205,.16)" stroke="rgba(205,236,238,.5)" stroke-width="2.4"/><rect x="-8" y="-12" width="16" height="14" rx="2" fill="#8a6c46"/><rect x="-9" y="26" width="18" height="18" fill="#e3d8bf" opacity=".75"/></g>';
    s += '<g transform="translate(96 -34) rotate(-8)"><rect x="-44" y="-20" width="88" height="58" fill="#d8cdb4" stroke="#8c8068" stroke-width="2"/><path d="M-32 -8 H30 M-32 4 H24 M-32 16 H12" stroke="#7a6c55" stroke-width="2.2" opacity=".7"/></g>';
    s += '</g>';
    /* 冷雾与光斑 */
    s += '<ellipse cx="800" cy="640" rx="720" ry="220" fill="#8fc0c4" opacity=".045" filter="url(#' + p + 'b14)"/>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '三足屋内景：三足冷炉、烧杯架、第七页与铜火镰');
  };

  /* ══════════════ 3. 细看图（800×520） ══════════════ */
  A.p0Detail = function (kind) {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#16262a"/><stop offset="1" stop-color="#04090a"/></radialGradient>' +
      '<linearGradient id="' + p + 'paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9dfc8"/><stop offset="1" stop-color="#bdb198"/></linearGradient>' +
      '<linearGradient id="' + p + 'iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33403f"/><stop offset="1" stop-color="#0b1112"/></linearGradient>' +
      '</defs><rect width="800" height="520" fill="url(#' + p + 'bg)"/>';
    if (kind === 'furnace') {
      s += '<ellipse cx="400" cy="440" rx="320" ry="50" fill="#000" opacity=".5"/>';
      s += '<path d="M180 420 C150 330 200 220 400 214 C600 220 650 330 620 420Z" fill="url(#' + p + 'iron)" stroke="#44555a" stroke-width="5"/>';
      s += '<ellipse cx="400" cy="242" rx="190" ry="56" fill="#0a0f10" stroke="#4b5c60" stroke-width="6"/>';
      s += '<ellipse cx="400" cy="252" rx="150" ry="38" fill="#1c2526"/>';
      s += '<ellipse cx="400" cy="258" rx="110" ry="26" fill="#4e5754"/><ellipse cx="360" cy="254" rx="48" ry="10" fill="#7c8580" opacity=".75"/><ellipse cx="446" cy="264" rx="34" ry="8" fill="#2f3634" opacity=".8"/>';
      s += '<ellipse cx="420" cy="256" rx="16" ry="5" fill="#e8a458" opacity=".9" filter="url(#' + p + 'b2)"/><ellipse cx="420" cy="256" rx="34" ry="13" fill="#e8a458" opacity=".22" filter="url(#' + p + 'b6)"/>';
      s += '<path d="M330 360 L360 300 M400 372 L400 288 M470 360 L440 300" stroke="#9fb0ae" stroke-width="4" opacity=".7" stroke-linecap="round"/>';
      s += '<text x="400" y="486" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">湿灰底下，还留着一点温</text>';
    } else if (kind === 'bench') {
      s += '<rect x="70" y="330" width="660" height="22" fill="#2c2017" stroke="#4c3826" stroke-width="2"/>';
      for (let i = 0; i < 4; i++) {
        const x = 150 + i * 118;
        s += '<g transform="translate(' + x + ' 220)"><path d="M-40 0 L-40 104 Q-40 122 -22 122 L22 122 Q40 122 40 104 L40 0" fill="rgba(160,210,215,.1)" stroke="rgba(205,236,238,.6)" stroke-width="3"/><path d="M-40 20 H-52 M40 20 H52" stroke="rgba(205,236,238,.5)" stroke-width="3"/><path d="M-30 96 Q-30 120 -16 122" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3"/></g>';
      }
      s += '<g transform="translate(590 200) rotate(5)"><rect x="-110" y="-56" width="220" height="150" fill="url(#' + p + 'paper)" stroke="#8c8068" stroke-width="3"/><text x="0" y="-26" text-anchor="middle" font-size="22" font-family="KaiTi,STKaiti,serif" fill="#3a2f22">取火法</text><path d="M-84 -6 H82 M-84 16 H76 M-84 38 H60 M-84 60 H70" stroke="#6a5c46" stroke-width="3" opacity=".7"/><path d="M56 24 q22 10 6 30" fill="none" stroke="#a3452f" stroke-width="3"/></g>';
      s += '<text x="400" y="486" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">“寻能放出氧气之物，佐以引子，以火星试之。”</text>';
    } else if (kind === 'page') {
      s += '<ellipse cx="400" cy="300" rx="320" ry="180" fill="#000" opacity=".4" filter="url(#' + p + 'b14)"/>';
      s += '<path d="M150 120 L440 96 L462 420 L172 448Z" fill="url(#' + p + 'paper)" stroke="#8c8068" stroke-width="3"/>';
      s += '<path d="M440 96 L470 112 L486 420 L462 420Z" fill="#9c9078"/>';
      s += '<path d="M206 170 H400 M206 208 H392 M206 246 H400 M206 284 H360 M206 322 H396 M206 360 H330" stroke="#6f614c" stroke-width="3" opacity=".6"/>';
      /* 撕口 */
      s += '<path d="M462 96 L470 150 L458 196 L472 240 L460 292 L474 340 L462 420" fill="#0a0f10" stroke="#d8c690" stroke-width="3" stroke-dasharray="7 6"/>';
      s += '<g transform="translate(540 240) rotate(6)"><path d="M-64 -30 L62 -44 L70 196 L-58 206Z" fill="#0a1011" stroke="#2c3a3c" stroke-width="3"/><path d="M-42 -6 H48 M-40 44 H40 M-38 92 H34" stroke="#8d7c60" stroke-width="3" opacity=".55"/><text x="0" y="156" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">三足屋的火，</text><text x="0" y="188" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">连着别处。</text></g>';
      s += '<text x="400" y="486" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">第七页被齐整地撕走，只剩页脚一行铅笔字</text>';
    } else if (kind === 'flint') {
      s += '<ellipse cx="400" cy="420" rx="300" ry="46" fill="#000" opacity=".5"/>';
      s += '<path d="M120 360 L680 360 L660 420 L140 420Z" fill="#241a12" stroke="#3d2c1d" stroke-width="3"/>';
      /* 油灯 */
      s += '<g transform="translate(270 330)"><path d="M-96 22 L-78 -64 L24 -64 L42 22Z" fill="#1b1610" stroke="#6a5333" stroke-width="4"/><rect x="-88" y="-82" width="100" height="18" rx="5" fill="#3a2c1c"/><path d="M-38 -82 V-116" stroke="#8b7550" stroke-width="6"/><ellipse cx="-38" cy="-44" rx="30" ry="18" fill="#7d6636" opacity=".85"/><ellipse cx="-38" cy="-64" rx="16" ry="6" fill="#c8a66a" opacity=".5"/></g>';
      /* 铜火镰 */
      s += '<g transform="translate(470 310)"><path d="M-130 34 C-96 -46 30 -70 108 -34 C146 -14 142 40 92 54 C14 76 -80 76 -130 34Z" fill="#7a5a34" stroke="#c8a268" stroke-width="5"/><path d="M-100 26 C-62 -18 10 -36 66 -14" fill="none" stroke="#f0d29c" stroke-width="4" opacity=".65"/><path d="M-150 44 Q-10 100 134 44" fill="none" stroke="#3a2718" stroke-width="9"/><circle cx="-92" cy="34" r="7" fill="#3a2718"/><circle cx="88" cy="30" r="7" fill="#3a2718"/></g>';
      s += '<text x="400" y="486" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">灯油是满的，灯芯却是干的</text>';
    } else {
      /* window */
      s += '<rect x="110" y="56" width="580" height="400" fill="#0c1a1e" stroke="#2c3e41" stroke-width="10"/>';
      s += '<path d="M400 56 V456 M110 256 H690" stroke="#1e2e31" stroke-width="10"/>';
      s += rain(7721, 60, 120, 680, 66, 446, 0.34);
      s += '<path d="M190 90 q-14 70 8 128 t-6 120" fill="none" stroke="#cfe6e6" stroke-width="3" opacity=".5"/>';
      s += '<path d="M250 96 q-18 90 6 150 t-8 110" fill="none" stroke="#cfe6e6" stroke-width="2.4" opacity=".35"/>';
      s += '<path d="M520 250 q-10 60 6 96 t-4 70 M560 240 q-8 50 4 84" fill="none" stroke="#cfe6e6" stroke-width="3" opacity=".5"/>';
      /* 指甲划痕 */
      s += '<path d="M462 300 q20 -18 34 2 M470 318 q22 -16 36 4 M478 336 q20 -14 32 4" fill="none" stroke="#e8f2ee" stroke-width="3" opacity=".8" stroke-linecap="round"/>';
      s += '<text x="400" y="486" text-anchor="middle" font-size="24" font-family="KaiTi,STKaiti,serif" fill="#c9b489">雨痕拐得很慢，像指甲一笔一笔划过</text>';
    }
    return wrap(s, '0 0 800 520', '细看：' + kind);
  };

  /* ══════════════ 4. 烧杯里的火（实验台：按步骤变化） ══════════════ */
  A.p0Lab = function (st) {
    st = st || {};
    const stage = st.stage || 0;      /* 0 初始 / 1 已取液 / 2 已加引子 / 3 已试气（火起） */
    const done = !!st.done;
    const fail = !!st.fail;
    const p = P(), r = rng(6611);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="72%"><stop offset="0" stop-color="#101d20"/><stop offset=".6" stop-color="#070d0f"/><stop offset="1" stop-color="#020405"/></radialGradient>' +
      '<radialGradient id="' + p + 'warm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f0a552" stop-opacity=".5"/><stop offset=".5" stop-color="#a3622a" stop-opacity=".16"/><stop offset="1" stop-color="#a3622a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'blue" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#bfeaff" stop-opacity=".95"/><stop offset=".28" stop-color="#5fb6f2" stop-opacity=".62"/><stop offset=".62" stop-color="#2b6fd0" stop-opacity=".24"/><stop offset="1" stop-color="#2b6fd0" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#33261a"/><stop offset="1" stop-color="#140e09"/></linearGradient>' +
      '<linearGradient id="' + p + 'glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(220,245,245,.22)"/><stop offset=".45" stop-color="rgba(180,225,230,.08)"/><stop offset="1" stop-color="rgba(120,170,180,.2)"/></linearGradient>' +
      '<linearGradient id="' + p + 'liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0d8" stop-opacity=".55"/><stop offset="1" stop-color="#3e7f8c" stop-opacity=".72"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 炉台背景：砖墙 + 冷炉剪影（左） */
    for (let i = 0; i < 6; i++) s += '<path d="M0 ' + (120 + i * 78) + ' H1600" stroke="#0b1415" stroke-width="3" opacity=".8"/>';
    s += '<g opacity=".92" transform="translate(280 470)">';
    s += '<path d="M-210 0 C-230 -120 -160 -210 0 -210 C160 -210 230 -120 210 0 C200 110 110 178 0 178 C-110 178 -200 110 -210 0Z" fill="#0f1718" stroke="#25383a" stroke-width="5"/>';
    s += '<ellipse cx="0" cy="-196" rx="176" ry="50" fill="#060b0c" stroke="#2b3f42" stroke-width="6"/>';
    s += '<ellipse cx="0" cy="-186" rx="140" ry="36" fill="#131c1d"/>';
    s += '<ellipse cx="0" cy="-182" rx="60" ry="14" fill="#d08a48" opacity="' + (done ? '.45' : '.18') + '" filter="url(#' + p + 'b6)"/>';
    s += '<path d="M-60 30 L0 6 L60 30 L52 120 L-52 120Z" fill="#050909" stroke="#1f2f31" stroke-width="4"/><path d="M-116 140 L-150 230 M116 140 L150 230 M-34 160 L-38 236 M34 160 L38 236" stroke="#0e1718" stroke-width="18" stroke-linecap="round"/>';
    s += '</g>';
    /* 炉台 */
    s += '<path d="M0 760 L1600 760 L1600 1000 L0 1000Z" fill="url(#' + p + 'bench)"/>';
    s += '<path d="M0 760 H1600" stroke="#5a4330" stroke-width="5" opacity=".7"/>';
    s += '<ellipse cx="800" cy="790" rx="330" ry="34" fill="#000" opacity=".55"/>';
    /* 大烧杯（中心 800, 470→740） */
    const bx = 800, by = 330, bw = 210, bh = 380;
    if (done) {
      s += '<ellipse cx="' + bx + '" cy="560" rx="330" ry="260" fill="url(#' + p + 'blue)" opacity=".9"/>';
      s += '<ellipse cx="' + bx + '" cy="640" rx="420" ry="120" fill="url(#' + p + 'warm)" opacity=".35"/>';
    }
    s += '<path d="M' + (bx - bw / 2) + ' ' + by + ' L' + (bx - bw / 2) + ' ' + (by + bh - 34) + ' Q' + (bx - bw / 2) + ' ' + (by + bh) + ' ' + (bx - bw / 2 + 34) + ' ' + (by + bh) + ' L' + (bx + bw / 2 - 34) + ' ' + (by + bh) + ' Q' + (bx + bw / 2) + ' ' + (by + bh) + ' ' + (bx + bw / 2) + ' ' + (by + bh - 34) + ' L' + (bx + bw / 2) + ' ' + by + '" fill="url(#' + p + 'glass)" stroke="rgba(208,240,240,.72)" stroke-width="6"/>';
    s += '<path d="M' + (bx - bw / 2) + ' ' + (by + 26) + ' h-26 M' + (bx + bw / 2) + ' ' + (by + 26) + ' h26" stroke="rgba(208,240,240,.6)" stroke-width="6"/>';
    /* 刻度 */
    for (let i = 0; i < 5; i++) s += '<path d="M' + (bx + bw / 2 - 44) + ' ' + (by + 90 + i * 52) + ' h30" stroke="rgba(230,248,248,.45)" stroke-width="4"/>';
    /* 液体 */
    if (stage >= 1) {
      s += '<path d="M' + (bx - bw / 2 + 8) + ' ' + (by + 190) + ' Q' + bx + ' ' + (by + 176) + ' ' + (bx + bw / 2 - 8) + ' ' + (by + 190) + ' L' + (bx + bw / 2 - 8) + ' ' + (by + bh - 40) + ' Q' + (bx + bw / 2 - 8) + ' ' + (by + bh - 8) + ' ' + (bx + bw / 2 - 38) + ' ' + (by + bh - 8) + ' L' + (bx - bw / 2 + 38) + ' ' + (by + bh - 8) + ' Q' + (bx - bw / 2 + 8) + ' ' + (by + bh - 8) + ' ' + (bx - bw / 2 + 8) + ' ' + (by + bh - 40) + 'Z" fill="url(#' + p + 'liq)"/>';
      s += '<ellipse cx="' + bx + '" cy="' + (by + 186) + '" rx="' + (bw / 2 - 12) + '" ry="15" fill="#b6e4e8" opacity=".5"/>';
    }
    /* 黑色粉末（MnO2） */
    if (stage >= 2) {
      s += '<path d="M' + (bx - 78) + ' ' + (by + bh - 12) + ' Q' + bx + ' ' + (by + bh - 60) + ' ' + (bx + 78) + ' ' + (by + bh - 12) + 'Z" fill="#0c0f10"/>';
    }
    /* 气泡（加引子后大量） */
    if (stage >= 2) {
      for (let i = 0; i < 26; i++) {
        const gx = bx - 70 + r() * 140, gy = by + 240 + r() * 230, gr = 3 + r() * 7;
        s += '<circle cx="' + gx.toFixed(0) + '" cy="' + gy.toFixed(0) + '" r="' + gr.toFixed(1) + '" fill="none" stroke="rgba(225,248,255,.75)" stroke-width="2" opacity="' + (0.45 + r() * 0.45).toFixed(2) + '"/>';
      }
      /* 杯口逸出的气泡/白汽 */
      for (let i = 0; i < 9; i++) s += '<circle cx="' + (bx - 70 + r() * 140).toFixed(0) + '" cy="' + (by - 10 - r() * 110).toFixed(0) + '" r="' + (2 + r() * 4).toFixed(1) + '" fill="#dff4f6" opacity="' + (0.25 + r() * 0.3).toFixed(2) + '"/>';
    }
    /* 木条（带火星） */
    if (stage >= 3 || done) {
      s += '<g transform="translate(' + (bx + 60) + ' ' + (by - 30) + ') rotate(-28)"><rect x="-160" y="-8" width="260" height="16" rx="4" fill="#b08a5c" stroke="#6a4c2a" stroke-width="3"/><rect x="-170" y="-5" width="26" height="10" fill="#e8b464"/><circle cx="-176" cy="0" r="14" fill="#ffb24a" opacity=".55" filter="url(#' + p + 'b6)"/><circle cx="-176" cy="0" r="6" fill="#fff0c4"/></g>';
    }
    if (done) {
      /* 蓝焰：从杯口升起 */
      s += '<g class="p0-flame">';
      s += '<path d="M800 322 C742 262 772 190 800 120 C826 180 862 244 800 322Z" fill="#56aef2" opacity=".78"/>';
      s += '<path d="M800 318 C770 274 786 214 800 168 C814 214 830 270 800 318Z" fill="#bfeaff" opacity=".9"/>';
      s += '<path d="M800 314 C786 284 792 248 800 218 C808 248 814 284 800 314Z" fill="#ffffff" opacity=".92"/>';
      s += '<path d="M742 300 C716 262 722 214 742 186 C748 222 764 262 742 300Z" fill="#4a9ae8" opacity=".55"/>';
      s += '<path d="M858 300 C884 262 878 214 858 186 C852 222 836 262 858 300Z" fill="#4a9ae8" opacity=".55"/>';
      /* 小燧人形：由蓝焰凝成（c20 墨线分层蓝焰＋金心） */
      if (typeof A.inkSui === 'function') {
        const inkS0 = A.inkSui('wry').replace('class="ink-art ink-sui-svg"', '').replace('<svg ', '<svg x="-86" y="-158" width="172" height="198" preserveAspectRatio="xMidYMid meet" ');
        s += '<g transform="translate(800 238)" class="p0-sui-ink">' + inkS0 + '</g>';
      } else {
      s += '<g transform="translate(800 150)">';
      s += '<circle cx="0" cy="-34" r="30" fill="#bfeaff" opacity=".22" filter="url(#' + p + 'b14)"/>';
      s += '<path d="M0 -58 C-14 -44 -20 -26 -14 -8 C-20 10 -16 34 0 46 C16 34 20 10 14 -8 C20 -26 14 -44 0 -58Z" fill="#9fd6ff" opacity=".85"/>';
      s += '<path d="M0 -46 C-9 -36 -12 -22 -8 -8 C-12 6 -9 24 0 34 C9 24 12 6 8 -8 C12 -22 9 -36 0 -46Z" fill="#ffffff" opacity=".8"/>';
      s += '<circle cx="-29" cy="6" r="10" fill="#7cc4ff" opacity=".7"/><circle cx="29" cy="6" r="10" fill="#7cc4ff" opacity=".7"/>';
      s += '<circle cx="-9" cy="-30" r="3.4" fill="#0c2a44"/><circle cx="9" cy="-30" r="3.4" fill="#0c2a44"/><circle cx="-8" cy="-31" r="1.3" fill="#fff"/><circle cx="10" cy="-31" r="1.3" fill="#fff"/>';
      s += '</g>';
      }
      s += '</g>';
    }
    if (fail) {
      s += '<ellipse cx="' + bx + '" cy="' + (by + bh - 30) + '" rx="150" ry="40" fill="#7a2a1c" opacity=".35" filter="url(#' + p + 'b14)"/>';
    }
    /* 台面上的瓶子与药包 */
    s += '<g transform="translate(360 760)">';
    s += '<rect x="-108" y="-64" width="40" height="74" rx="8" fill="rgba(150,200,205,.18)" stroke="rgba(205,236,238,.55)" stroke-width="3"/><rect x="-102" y="-78" width="28" height="16" rx="3" fill="#8a6c46"/>';
    s += '<rect x="-46" y="-64" width="40" height="74" rx="8" fill="rgba(150,200,205,.18)" stroke="rgba(205,236,238,.55)" stroke-width="3"/><rect x="-40" y="-78" width="28" height="16" rx="3" fill="#8a6c46"/>';
    s += '<rect x="16" y="-64" width="40" height="74" rx="8" fill="rgba(150,200,205,.18)" stroke="rgba(205,236,238,.55)" stroke-width="3"/><rect x="22" y="-78" width="28" height="16" rx="3" fill="#8a6c46"/>';
    s += '<path d="M84 -6 q34 -30 68 0 q-34 20 -68 0Z" fill="#d9d2c0" opacity=".85"/><path d="M166 -2 q26 -24 52 0 q-26 16 -52 0Z" fill="#20262a" opacity=".9"/>';
    s += '</g>';
    /* 雾 */
    s += '<ellipse cx="800" cy="600" rx="640" ry="180" fill="#8fc0c4" opacity=".045" filter="url(#' + p + 'b14)"/>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
    return wrap(s, '0 0 1600 1000', '烧杯里的火：' + (done ? '蓝焰升起，小燧显形' : stage >= 2 ? '杯中翻起细密气泡' : stage >= 1 ? '双氧水入杯' : '冷炉前的烧杯与试剂'));
  };
})();
