/* 恐怖试玩章 · 室内与实验场景（屏息铜锁、除锈实验台、三足屋、守夜窗、听名门铁牌） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const U = A._util;
  const { P, rng, rainSvg, rustPatches, rustSpecks, rivets, paperAt, paperFigure, lanternAt, lockCore, vtext } = U;
  const FONT = 'KaiTi,STKaiti,STSong,serif';

  function baseDefs(p) {
    return `
      <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8b06a"/><stop offset=".45" stop-color="#8e6a34"/><stop offset="1" stop-color="#4a3316"/></linearGradient>
      <linearGradient id="${p}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2316"/><stop offset="1" stop-color="#1d100b"/></linearGradient>
      <linearGradient id="${p}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e0cd"/><stop offset=".55" stop-color="#cfc6b2"/><stop offset="1" stop-color="#a79d88"/></linearGradient>
      <radialGradient id="${p}lit" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f0a94a"/><stop offset="1" stop-color="#9a4a1a"/></radialGradient>
      <radialGradient id="${p}warm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".4"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}teal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4fc3b2" stop-opacity=".5"/><stop offset="1" stop-color="#4fc3b2" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}copper" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ffcf9a" stop-opacity=".8"/><stop offset=".5" stop-color="#cf6a3c" stop-opacity=".35"/><stop offset="1" stop-color="#cf6a3c" stop-opacity="0"/></radialGradient>
      <filter id="${p}b6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${p}b16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
      <filter id="${p}b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.22  0 0 0 0 0.1  0 0 0 .6 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    `;
  }
  function svgWrap(inner, vb, label, cls) {
    return `<svg class="art ${cls || ''}" viewBox="${vb || '0 0 1600 1000'}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
  }

  /* ══════════════════ 屏息近锁（第三幕） ══════════════════ */
  A.lockClose = function () {
    const p = P(), r = rng(501);
    let s = `<defs>${baseDefs(p)}
      <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030a0d"/><stop offset=".5" stop-color="#0a1a1e"/><stop offset="1" stop-color="#050d10"/></linearGradient>
      <linearGradient id="${p}door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22120d"/><stop offset=".5" stop-color="#432216"/><stop offset="1" stop-color="#1c0e0a"/></linearGradient>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".38"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}bg)"/>`;
    /* 背景铁门木板 */
    s += `<g transform="rotate(-2 800 500)"><rect x="-40" y="-60" width="1700" height="1120" fill="url(#${p}door)"/>`;
    for (let i = 0; i < 9; i++) s += `<rect x="${40 + i * 190}" y="-60" width="6" height="1120" fill="#0b0605" opacity=".7"/><rect x="${128 + i * 190}" y="-60" width="3" height="1120" fill="rgba(210,130,80,.1)"/>`;
    s += `<rect x="-40" y="130" width="1700" height="56" fill="#130a07"/><rect x="-40" y="132" width="1700" height="6" fill="rgba(220,140,90,.16)"/>`;
    s += rivets(51, 9, 2, 110, 100, 180, 0, 22, '#2a1710');
    s += rustPatches(p, 55, 28, 0, 0, 1600, 1000);
    s += rustSpecks(56, 140, 0, 0, 1600, 1000);
    s += `</g>`;
    /* 暖灯与冷雨 */
    s += `<ellipse cx="180" cy="120" rx="420" ry="360" fill="url(#${p}lamp)" opacity=".55"/>`;
    s += `<g opacity=".55">${rainSvg(p, 36, 58, 0, 1600, 0, 1000)}</g>`;
    s += `<ellipse cx="1060" cy="640" rx="460" ry="340" fill="url(#${p}teal)" opacity=".5"/>`;
    /* 锈丝朝锁缝汇聚 */
    s += `<g fill="none" stroke="#a54a26" stroke-linecap="round" opacity=".5">`;
    for (let i = 0; i < 16; i++) {
      const a = r() * Math.PI * 2, x0 = 810 + Math.cos(a) * (300 + r() * 260), y0 = 545 + Math.sin(a) * (210 + r() * 160);
      s += `<path d="M${x0.toFixed(0)} ${y0.toFixed(0)} Q${(x0 + (810 - x0) * .4 + (r() - .5) * 90).toFixed(0)} ${(y0 + (545 - y0) * .4 + (r() - .5) * 70).toFixed(0)} ${(810 + (x0 - 810) * .28).toFixed(0)} ${(545 + (y0 - 545) * .24).toFixed(0)}" stroke-width="${(2 + r() * 4).toFixed(1)}"/>`;
    }
    s += `</g>`;
    /* 大铜锁 */
    s += `<g class="patina-glow"><circle cx="820" cy="540" r="430" fill="url(#${p}teal)" opacity=".65"/></g>`;
    s += `<g class="lock-close-fx" transform="translate(820 548) scale(2.56)">`;
    s += `<ellipse cx="20" cy="110" rx="150" ry="30" fill="#000" opacity=".45"/>`;
    s += `<g class="patina-wrap">${lockCore(p, { engrave: false })}</g>`;
    /* 往手背方向爬的绿锈藤（屏息时缩回） */
    s += `<g class="creep" fill="none" stroke-linecap="round">`;
    s += `<path d="M84 40 C150 70 190 128 280 150 C340 166 372 208 430 232" stroke="#2f9a8a" stroke-width="15" opacity=".85"/>`;
    s += `<path d="M84 58 C140 96 170 140 240 176 C292 204 314 234 360 272" stroke="#3aa898" stroke-width="9" opacity=".8"/>`;
    s += `<path d="M74 24 C130 28 176 54 224 62 C260 68 292 84 320 106" stroke="#257f73" stroke-width="8" opacity=".75"/>`;
    s += `<path d="M280 150 C300 128 322 120 350 122 M430 232 C454 220 480 224 498 240 M240 176 C252 204 250 226 236 250 M320 106 C340 90 362 86 386 92" stroke="#58c0ae" stroke-width="5" opacity=".8"/>`;
    s += `<path d="M120 120 C160 150 186 182 222 196 M180 36 C204 68 232 84 270 90" stroke="#1f6c64" stroke-width="4" opacity=".7"/>`;
    s += `</g>`;
    s += `<g class="creep-dots" fill="#9be6d6"><circle cx="498" cy="240" r="7"/><circle cx="430" cy="232" r="6"/><circle cx="386" cy="92" r="5"/><circle cx="360" cy="272" r="6"/><circle cx="236" cy="250" r="5"/><circle cx="224" cy="62" r="5"/></g>`;
    /* 锁孔里的冷光 */
    s += `<circle cx="0" cy="30" r="44" fill="none" stroke="rgba(120,220,200,.25)" stroke-width="4" class="lock-breathe"/>`;
    s += `</g>`;
    /* 画框四周暗角 */
    s += `<rect width="1600" height="1000" fill="none"/>`;
    s += `<ellipse cx="800" cy="1040" rx="900" ry="240" fill="#020608" opacity=".6" filter="url(#${p}b30)"/>`;
    return svgWrap(s, '0 0 1600 1000', '长满铜绿的铜锁特写');
  };

  /* ══════════════════ 铜锁除锈实验台 ══════════════════ */
  A.lockBench = function () {
    const p = P(), r = rng(601);
    let s = `<defs>${baseDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1c20"/><stop offset=".6" stop-color="#162629"/><stop offset="1" stop-color="#0a1416"/></linearGradient>
      <linearGradient id="${p}table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2719"/><stop offset=".2" stop-color="#2a1a11"/><stop offset="1" stop-color="#140c08"/></linearGradient>
      <linearGradient id="${p}win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c242b"/><stop offset="1" stop-color="#1b4046"/></linearGradient>
      <linearGradient id="${p}iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b3322"/><stop offset=".5" stop-color="#2c1a12"/><stop offset="1" stop-color="#40241a"/></linearGradient>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset=".45" stop-color="#ef9d45" stop-opacity=".4"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}wall)"/>`;
    /* 背景墙板 */
    for (let i = 0; i < 8; i++) s += `<rect x="${i * 210}" y="0" width="6" height="690" fill="#050c0e" opacity=".7"/><rect x="${i * 210 + 90}" y="0" width="3" height="690" fill="rgba(140,190,190,.06)"/>`;
    s += `<rect x="0" y="0" width="1600" height="90" fill="#060d0f"/><rect x="0" y="84" width="1600" height="12" fill="#1c2e30"/>`;
    /* 左侧雨窗 */
    s += `<g><rect x="42" y="130" width="310" height="360" fill="url(#${p}win)" stroke="#0a1416" stroke-width="16"/><rect x="42" y="130" width="310" height="360" fill="none" stroke="#2a4144" stroke-width="3"/>`;
    s += `<path d="M197 130 V490 M42 310 H352" stroke="#0a1416" stroke-width="14"/><path d="M197 134 V486 M46 310 H348" stroke="#2e4a4c" stroke-width="2"/>`;
    s += `<g opacity=".65">${rainSvg(p, 26, 61, 50, 346, 136, 484)}</g><path d="M58 150 L120 190 M250 330 L298 366" stroke="rgba(220,245,245,.2)" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M56 140 C78 190 60 250 74 310 C84 360 70 420 82 474" fill="none" stroke="rgba(200,235,235,.12)" stroke-width="4"/></g>`;
    /* 墙上工具剪影 */
    s += `<g fill="#050b0d" opacity=".9"><path d="M430 130 h24 v210 h-24z"/><path d="M406 130 h72 v28 h-72z"/><path d="M470 190 l52 -26 l8 14 l-52 28z"/><path d="M500 300 q24 34 0 66 q-24 -32 0 -66z"/><circle cx="900" cy="190" r="58" fill="none" stroke="#071012" stroke-width="12"/><path d="M900 132 v-44" stroke="#071012" stroke-width="10"/></g>`;
    /* 吊灯 */
    s += `<g><path d="M700 0 V120" stroke="#0a0705" stroke-width="6"/><path d="M640 160 Q700 110 760 160 L740 190 Q700 176 660 190Z" fill="#18100b" stroke="#3f2c1b" stroke-width="3"/><ellipse cx="700" cy="196" rx="80" ry="70" fill="url(#${p}lamp)" opacity=".9"/><path d="M690 190 Q700 170 710 190 Q708 206 700 214 Q692 206 690 190Z" fill="#ffd27a"/></g>`;
    s += `<ellipse cx="680" cy="480" rx="560" ry="380" fill="url(#${p}lamp)" opacity=".38"/>`;
    /* 木案 */
    s += `<rect x="0" y="640" width="1600" height="360" fill="url(#${p}table)"/>`;
    s += `<rect x="0" y="640" width="1600" height="16" fill="#5a3b25"/><rect x="0" y="656" width="1600" height="8" fill="#1a0d08"/>`;
    for (let i = 0; i < 14; i++) s += `<path d="M0 ${690 + i * 22} Q400 ${680 + i * 22 + r() * 10} 1600 ${694 + i * 22}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`;
    /* 案上木托与铁砧阴影 */
    s += `<ellipse cx="610" cy="846" rx="360" ry="70" fill="#000" opacity=".5"/>`;
    s += `<g transform="rotate(-3 590 740)"><rect x="250" y="800" width="700" height="70" rx="8" fill="#1a0f0a"/><rect x="250" y="800" width="700" height="14" rx="4" fill="#3d2a1c"/><path d="M300 870 l-20 70 h40z M900 870 l20 70 h-40z" fill="#120b07"/></g>`;
    /* 铜锁主体：.lock-fx 控制溶解、刻字、气泡 */
    s += `<g class="lock-fx" id="lockFx" transform="translate(592 598) rotate(-3) scale(2.28)">`;
    s += `<g class="patina-wrap">${lockCore(p, { engrave: true })}</g>`;
    /* 气泡（溶解时出现） */
    s += `<g class="bubs">`;
    for (let i = 0; i < 22; i++) {
      const bx = -100 + r() * 200, by = -110 + r() * 210, br = 3 + r() * 8;
      s += `<circle class="bub" cx="${bx.toFixed(0)}" cy="${by.toFixed(0)}" r="${br.toFixed(1)}" fill="rgba(190,240,232,.28)" stroke="rgba(225,255,250,.75)" stroke-width="1.6" style="animation-delay:${(r() * .8).toFixed(2)}s"/>`;
    }
    s += `</g>`;
    s += `<g class="steam-lines" fill="none" stroke="rgba(225,240,230,.45)" stroke-width="5" stroke-linecap="round"><path d="M-70 -120 q-20 -40 4 -74 q22 -30 0 -58"/><path d="M14 -128 q-24 -38 2 -70 q20 -28 0 -52"/><path d="M92 -108 q-16 -36 6 -66"/></g>`;
    s += `</g>`;
    /* 大小烧杯与旧工具（右下留给UI暗区） */
    s += `<g opacity=".75"><rect x="1000" y="700" width="150" height="190" rx="10" fill="rgba(120,190,190,.1)" stroke="#3f6668" stroke-width="4"/><rect x="1010" y="800" width="130" height="84" rx="4" fill="rgba(80,170,160,.25)"/><rect x="1000" y="700" width="150" height="12" fill="#3f6668"/><path d="M1020 780 h110" stroke="#d7ecea" stroke-width="2" opacity=".5"/></g>`;
    s += `<rect x="0" y="900" width="1600" height="100" fill="#040809" opacity=".55"/>`;
    s += `<g opacity=".7">${rustSpecks(62, 70, 0, 660, 1600, 1000)}</g>`;
    return svgWrap(s, '0 0 1600 1000', '摆着铜锁与药瓶的木案', 'lock-bench-svg');
  };

  /* ══════════════════ 三足屋 · 炉边（安全锚） ══════════════════ */
  function suiSprite(p, x, y, s, happy) {
    /* c20：优先使用墨线分层蓝焰小燧（art-ink-people.js），旧版火滴仅作兜底 */
    if (typeof A.inkSui === 'function') {
      const inkS = A.inkSui(happy ? 'warm' : 'wry').replace('class="ink-art ink-sui-svg"', '').replace('<svg ', '<svg x="-130" y="-166" width="260" height="300" preserveAspectRatio="xMidYMid meet" ');
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="sui-sprite">' + inkS + '</g></g>';
    }
    /* 小燧：原创火灵小精灵 */
    return `<g transform="translate(${x} ${y}) scale(${s})"><g class="sui-sprite">
      <circle cx="0" cy="10" r="120" fill="url(#${p}warm)" opacity=".8"/>
      <path d="M0 -112 C26 -64 68 -46 72 6 C76 56 44 92 0 92 C-44 92 -76 56 -72 6 C-68 -30 -40 -42 -22 -70 C-18 -50 -8 -50 0 -112Z" fill="url(#${p}sui)"/>
      <path d="M0 -70 C12 -36 38 -26 40 8 C42 38 22 58 0 58 C-22 58 -42 38 -40 8 C-38 -12 -18 -22 -10 -42 C-6 -30 0 -34 0 -70Z" fill="#ffe08a" opacity=".85"/>
      <path d="M-80 36 C-100 24 -112 28 -124 12 C-116 38 -104 52 -84 58Z" fill="#ff9a3c" opacity=".8"/>
      <path d="M78 40 C100 30 112 34 126 20 C118 44 104 56 84 62Z" fill="#ff9a3c" opacity=".8"/>
      <ellipse cx="-26" cy="6" rx="17" ry="21" fill="#fffaf0"/><ellipse cx="26" cy="6" rx="17" ry="21" fill="#fffaf0"/>
      <circle cx="-22" cy="10" r="9.5" fill="#3a1608"/><circle cx="22" cy="10" r="9.5" fill="#3a1608"/>
      <circle cx="-18" cy="5" r="4" fill="#fff"/><circle cx="26" cy="5" r="4" fill="#fff"/>
      ${happy ? `<path d="M-18 36 Q0 56 18 36 Q0 44 -18 36Z" fill="#7a2412" stroke="#3a1408" stroke-width="3"/><circle cx="-44" cy="28" r="9" fill="#ff8a5a" opacity=".55"/><circle cx="44" cy="28" r="9" fill="#ff8a5a" opacity=".55"/>` : `<path d="M-14 40 Q0 50 14 40" fill="none" stroke="#3a1408" stroke-width="4.5" stroke-linecap="round"/><circle cx="-46" cy="30" r="8" fill="#ff8a5a" opacity=".45"/><circle cx="46" cy="30" r="8" fill="#ff8a5a" opacity=".45"/>`}
      <circle cx="-58" cy="-36" r="5" fill="#ffd27a" opacity=".8"/><circle cx="66" cy="-28" r="4" fill="#ffd27a" opacity=".8"/><circle cx="-74" cy="4" r="3.4" fill="#ffb347" opacity=".8"/><circle cx="82" cy="-2" r="3" fill="#ffb347" opacity=".8"/>
    </g></g>`;
  }
  A.safeRoom = function (variant) {
    const p = P(), r = rng(701), v2 = variant === 2;
    let s = `<defs>${baseDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12"/><stop offset=".55" stop-color="#1e130e"/><stop offset="1" stop-color="#0f0907"/></linearGradient>
      <linearGradient id="${p}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1810"/><stop offset="1" stop-color="#0c0705"/></linearGradient>
      <linearGradient id="${p}win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081c23"/><stop offset=".6" stop-color="#12333a"/><stop offset="1" stop-color="#0a1d22"/></linearGradient>
      <radialGradient id="${p}warm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".4"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}hearth" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff8a2e" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}sui" cx="50%" cy="62%" r="60%"><stop offset="0" stop-color="#fff4c9"/><stop offset=".4" stop-color="#ffc04d"/><stop offset=".8" stop-color="#f0761f"/><stop offset="1" stop-color="#c34514"/></radialGradient>
      <linearGradient id="${p}pot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a3226"/><stop offset=".5" stop-color="#2a1a12"/><stop offset="1" stop-color="#160d09"/></linearGradient>
      <linearGradient id="${p}table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a25"/><stop offset=".25" stop-color="#40281a"/><stop offset="1" stop-color="#1c0f09"/></linearGradient>
      <linearGradient id="${p}page" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0e4c8"/><stop offset="1" stop-color="#cdbb96"/></linearGradient>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}wall)"/>`;
    /* 灰泥墙斑驳 */
    s += `<g opacity=".35">${rustPatches(p, 71, 16, 0, 0, 1600, 700, ['#3a2418', '#2a1a12', '#4a2c1c', '#20120c'])}</g>`;
    /* 木梁 */
    s += `<rect x="0" y="0" width="1600" height="74" fill="#1a0f0a"/><rect x="0" y="74" width="1600" height="16" fill="#0d0705"/><rect x="0" y="90" width="1600" height="5" fill="rgba(220,150,90,.15)"/>`;
    for (let i = 0; i < 7; i++) s += `<rect x="${i * 250 + 30}" y="0" width="24" height="108" fill="#0e0705"/><rect x="${i * 250 + 34}" y="0" width="4" height="108" fill="rgba(200,130,80,.16)"/>`;
    s += `<rect x="0" y="668" width="1600" height="14" fill="#0e0705"/><rect x="0" y="682" width="1600" height="318" fill="url(#${p}floor)"/>`;
    /* 木地板缝 */
    for (let i = 0; i < 7; i++) s += `<path d="M0 ${740 + i * 44} Q400 ${728 + i * 44 + r() * 14} 1600 ${748 + i * 44}" fill="none" stroke="rgba(0,0,0,.32)" stroke-width="3"/>`;
    /* 大暖光 */
    s += `<ellipse cx="380" cy="640" rx="640" ry="480" fill="url(#${p}hearth)" opacity="${v2 ? .62 : .8}"/>`;
    /* 右侧雨窗 */
    s += `<g transform="translate(1090 120)">`;
    s += `<rect x="-18" y="-18" width="404" height="400" fill="#120b08" stroke="#2c1b12" stroke-width="6"/>`;
    s += `<rect x="0" y="0" width="368" height="364" fill="url(#${p}win)"/>`;
    /* 窗外远景：铁门屋脊剪影 */
    s += `<path d="M30 300 L30 250 Q110 214 186 238 Q262 210 340 250 L340 300 Z" fill="#061114" opacity=".9"/><path d="M80 252 L80 300 M130 240 L130 300 M230 240 L230 300 M286 250 L286 300" stroke="#061114" stroke-width="6"/>`;
    s += `<rect x="180" y="170" width="22" height="34" fill="#c98a3e" opacity=".2" filter="url(#${p}b6)"/>`;
    s += `<g opacity=".7">${rainSvg(p, 34, 72, 4, 364, 4, 360)}</g>`;
    /* 窗棂 */
    s += `<path d="M184 0 V364 M0 182 H368 M92 0 V364 M276 0 V364" stroke="#1b0f0a" stroke-width="12"/><path d="M188 2 V362 M2 186 H366 M96 2 V362 M280 2 V362" stroke="#513422" stroke-width="2.5" opacity=".8"/>`;
    /* 窗上水汽 */
    s += `<path d="M10 16 Q70 6 130 20 L138 168 Q70 190 14 170Z" fill="rgba(190,225,220,.08)"/>`;
    s += `<g class="safe-window-shadow" opacity="${v2 ? '.36' : '0'}"><path d="M208 40 C190 70 196 110 184 150 L232 150 C222 110 228 70 210 40Z" fill="#061012"/><circle cx="208" cy="32" r="16" fill="#061012"/></g>`;
    s += `<rect x="330" y="300" width="10" height="34" fill="#2a1810"/><rect x="322" y="294" width="26" height="12" fill="#2a1810"/>`;
    s += `</g>`;
    /* 窗边旧布帘 */
    s += `<path d="M1046 92 Q1020 250 1040 520 L1112 520 Q1084 300 1110 92Z" fill="#2b1b14"/><path d="M1062 96 Q1050 300 1066 516" fill="none" stroke="#4a2c1e" stroke-width="4" opacity=".7"/>`;
    /* 墙上挂物：干货、葫芦、黄纸符、红纸“炉” */
    s += `<g transform="translate(560 130)"><path d="M-90 0 V70 M20 0 V54 M110 0 V86" stroke="#0d0806" stroke-width="4"/>`;
    s += `<g fill="none" stroke="#6e5a32" stroke-width="4" stroke-linecap="round"><path d="M-110 70 q-18 30 -4 66 M-86 70 q16 26 4 60 M-90 70 q-6 34 2 78"/><path d="M-150 84 q-8 34 -20 50 M-122 78 q-18 32 -34 42" stroke="#876d3b"/></g>`;
    s += `<g fill="#7e2b1e" opacity=".9"><circle cx="-108" cy="148" r="7"/><circle cx="-94" cy="160" r="6"/><circle cx="-82" cy="140" r="6"/><circle cx="-68" cy="158" r="6"/><circle cx="-138" cy="142" r="5"/></g>`;
    s += `<path d="M22 58 q26 -8 30 26 q-8 20 -26 14 q10 -8 6 -18 q-8 8 -14 2 q-4 -16 4 -24Z" fill="#8a6a3a"/><path d="M24 56 q12 -14 20 -2" fill="none" stroke="#6b4c24" stroke-width="4"/>`;
    /* 葫芦 */
    s += `<circle cx="112" cy="66" r="18" fill="#a8713a"/><circle cx="112" cy="104" r="28" fill="#b87c3f"/><path d="M112 44 q-6 -12 4 -20" fill="none" stroke="#5a3a1c" stroke-width="4"/><path d="M94 88 q18 12 36 0" fill="none" stroke="#6a431f" stroke-width="3" opacity=".7"/>`;
    s += `</g>`;
    /* 黄纸符 */
    s += `<g transform="translate(950 170) rotate(3)"><rect x="-26" y="0" width="52" height="150" fill="#c9aa5c" opacity=".9"/><g fill="none" stroke="#8e2c1e" stroke-width="4" stroke-linecap="round"><path d="M0 14 v26 M-12 26 h24 M-10 44 q10 12 0 22 M10 44 q-10 12 0 22 M0 74 v26 M-10 84 h20 M-8 100 q8 12 16 0 M0 114 v22"/></g></g>`;
    s += `<g transform="translate(1010 190) rotate(-4)"><rect x="-20" y="0" width="40" height="112" fill="#b89a4e" opacity=".8"/><path d="M0 12 v22 M-9 26 h18 M-8 44 q8 10 0 18 M8 44 q-8 10 0 18 M0 74 v24" fill="none" stroke="#7c261a" stroke-width="3.5" stroke-linecap="round"/></g>`;
    /* 三足炉（泥炉） */
    s += `<g transform="translate(360 760)">`;
    s += `<ellipse cx="0" cy="150" rx="250" ry="50" fill="#000" opacity=".5"/>`;
    /* 三足 */
    s += `<path d="M-84 60 Q-114 114 -104 156 L-64 156 Q-64 104 -44 70Z" fill="#2b1a12"/><path d="M84 60 Q114 114 104 156 L64 156 Q64 104 44 70Z" fill="#2b1a12"/><path d="M-22 84 L-14 168 L14 168 L22 84Z" fill="#1c100b"/>`;
    /* 炉身 */
    s += `<path d="M-146 -34 C-146 70 -86 112 0 112 C86 112 146 70 146 -34Z" fill="url(#${p}pot)" stroke="#120a07" stroke-width="6"/>`;
    s += `<path d="M-132 -24 C-120 40 -70 72 0 74 C70 72 120 40 132 -24" fill="none" stroke="rgba(255,180,100,.2)" stroke-width="4"/>`;
    /* 炉口火光与炭 */
    s += `<ellipse cx="0" cy="-34" rx="144" ry="30" fill="#150b07"/><ellipse cx="0" cy="-36" rx="118" ry="22" fill="#3a1208"/>`;
    s += `<g fill="#1a0b06"><ellipse cx="-64" cy="-40" rx="26" ry="11"/><ellipse cx="8" cy="-46" rx="32" ry="12"/><ellipse cx="70" cy="-38" rx="24" ry="10"/><ellipse cx="-10" cy="-34" rx="24" ry="9"/></g>`;
    s += `<g class="embers"><circle cx="-46" cy="-44" r="6" fill="#ffb347"/><circle cx="30" cy="-48" r="5" fill="#ff7a2a"/><circle cx="66" cy="-42" r="4" fill="#ffd27a"/><circle cx="-8" cy="-40" r="4" fill="#ff8a3c"/></g>`;
    /* 炉上的大陶壶 */
    s += `<path d="M-86 -36 C-112 -84 -80 -138 0 -138 C80 -138 112 -84 86 -36 Z" fill="#33241c" stroke="#140c08" stroke-width="5"/>`;
    s += `<path d="M-66 -58 C-80 -88 -56 -118 -14 -122" fill="none" stroke="rgba(255,190,120,.28)" stroke-width="7" stroke-linecap="round"/>`;
    s += `<ellipse cx="0" cy="-138" rx="52" ry="12" fill="#1c110c" stroke="#493024" stroke-width="4"/><ellipse cx="0" cy="-142" rx="16" ry="6" fill="#5c3c2a"/>`;
    s += `<path d="M86 -76 C132 -76 134 -44 96 -38" fill="none" stroke="#33241c" stroke-width="14" stroke-linecap="round"/><path d="M-86 -88 C-136 -96 -146 -54 -100 -44" fill="none" stroke="#2e2018" stroke-width="14" stroke-linecap="round"/>`;
    /* 蒸汽 */
    s += `<g class="steam" fill="none" stroke="rgba(255,235,210,.32)" stroke-width="7" stroke-linecap="round"><path d="M-18 -158 C-38 -196 -2 -214 -18 -252 C-30 -282 -8 -298 -12 -320"/><path d="M18 -156 C2 -188 34 -206 20 -240 C10 -264 26 -282 22 -300"/></g>`;
    /* 炉腹火缝 */
    s += `<path d="M-74 26 Q0 64 74 26" fill="none" stroke="#ff8a2e" stroke-width="5" opacity=".75"/><ellipse cx="0" cy="22" rx="90" ry="30" fill="url(#${p}hearth)" opacity=".55"/>`;
    s += `</g>`;
    /* 小燧 */
    s += suiSprite(p, 592, 578, .92, !v2);
    /* 墙上小搁架（左边） */
    s += `<g transform="translate(96 360)"><rect x="0" y="150" width="270" height="18" fill="#2c1b11"/><rect x="0" y="168" width="270" height="6" fill="#0e0806"/>`;
    s += `<g><rect x="20" y="96" width="42" height="54" rx="6" fill="#2f4a44" opacity=".85"/><rect x="24" y="88" width="34" height="10" fill="#5a3a24"/><rect x="82" y="108" width="36" height="42" rx="5" fill="#4a3a5a" opacity=".8"/><rect x="86" y="100" width="28" height="10" fill="#5a3a24"/><rect x="150" y="88" width="52" height="62" rx="8" fill="#3f5b52" opacity=".85"/><rect x="160" y="80" width="32" height="10" fill="#6b4a2a"/><path d="M226 150 q0 -40 20 -40 q20 0 20 40Z" fill="#5c4630"/></g></g>`;
    /* 长桌（前景右侧） */
    s += `<g transform="translate(760 720)">`;
    s += `<path d="M30 120 L760 86 L820 240 L60 280Z" fill="#000" opacity=".45"/>`;
    s += `<path d="M-10 80 L790 42 L850 186 L56 246 Z" fill="url(#${p}table)" stroke="#120a06" stroke-width="6"/>`;
    s += `<path d="M-10 80 L790 42 L794 58 L-8 98Z" fill="#7a5236" opacity=".7"/>`;
    s += `<path d="M-10 240 L56 246 L850 186 L840 250 L60 310 L-10 300Z" fill="#24140c"/>`;
    /* 打开的手记 */
    s += `<g transform="translate(250 64) rotate(-3)"><path d="M-170 0 Q-80 -18 0 4 Q86 -18 178 0 L190 124 Q90 106 0 128 Q-86 106 -182 124Z" fill="#2a1a10"/><path d="M-162 4 Q-78 -12 0 10 Q86 -12 170 4 L180 116 Q88 98 0 120 Q-86 98 -172 116Z" fill="url(#${p}page)"/><path d="M0 10 V120" stroke="#9e8864" stroke-width="3"/>`;
    s += `<g fill="none" stroke="#6a543a" stroke-width="3" opacity=".65"><path d="M-142 34 q46 -8 100 4 M-144 54 q44 -8 102 4 M-146 74 q50 -8 104 4 M-144 94 q40 -6 92 4 M18 36 q46 -8 104 4 M16 56 q52 -8 110 4 M14 76 q44 -6 92 4 M14 96 q50 -8 108 4"/></g>`;
    s += `<circle cx="-124" cy="108" r="11" fill="none" stroke="#8e2c1e" stroke-width="2.5" opacity=".65"/><path d="M130 106 q10 -8 20 0" fill="none" stroke="#8e2c1e" stroke-width="3" opacity=".6"/></g>`;
    /* 茶壶 */
    s += `<g transform="translate(560 40)"><ellipse cx="0" cy="68" rx="82" ry="20" fill="#000" opacity=".45"/><path d="M-56 24 C-66 -26 66 -26 56 24 C52 54 34 68 0 68 C-34 68 -52 54 -56 24Z" fill="#3c4a4e" stroke="#131c1e" stroke-width="4"/><path d="M-40 8 C-38 -8 -18 -14 0 -14" fill="none" stroke="rgba(210,235,235,.3)" stroke-width="6" stroke-linecap="round"/><path d="M54 18 C96 18 96 48 64 52" fill="none" stroke="#3c4a4e" stroke-width="11" stroke-linecap="round"/><path d="M-52 30 C-88 22 -104 40 -116 26" fill="none" stroke="#3c4a4e" stroke-width="11" stroke-linecap="round"/><path d="M-34 -20 Q0 -36 34 -20" fill="none" stroke="#223034" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-28" r="8" fill="#223034"/><path d="M-4 -36 q-8 -14 2 -26" fill="none" stroke="rgba(240,230,215,.45)" stroke-width="4" stroke-linecap="round" class="steam"/></g>`;
    /* 两只粗陶杯 */
    s += `<g transform="translate(680 92)"><ellipse cx="0" cy="30" rx="30" ry="8" fill="#000" opacity=".4"/><path d="M-20 -10 L-16 26 Q0 34 16 26 L20 -10Z" fill="#5c4634" stroke="#1d120c" stroke-width="3"/><ellipse cx="0" cy="-10" rx="20" ry="7" fill="#2c1c12"/><ellipse cx="0" cy="-9" rx="15" ry="4.5" fill="#a8703a" opacity=".8"/><path d="M-4 -22 q-8 -12 2 -22 M6 -24 q6 -10 -2 -18" fill="none" stroke="rgba(240,230,215,.35)" stroke-width="3.5" stroke-linecap="round" class="steam"/></g>`;
    s += `<g transform="translate(120 96)"><ellipse cx="0" cy="26" rx="24" ry="7" fill="#000" opacity=".4"/><path d="M-16 -8 L-13 22 Q0 28 13 22 L16 -8Z" fill="#4c3a2c" stroke="#1d120c" stroke-width="3"/><ellipse cx="0" cy="-8" rx="16" ry="6" fill="#a8703a" opacity=".75"/></g>`;
    /* 小油灯 */
    s += `<g transform="translate(420 30)"><ellipse cx="0" cy="52" rx="34" ry="9" fill="#000" opacity=".4"/><path d="M-20 34 L-12 14 L12 14 L20 34Z" fill="#5a4428" stroke="#20150b" stroke-width="3"/><ellipse cx="0" cy="14" rx="26" ry="7" fill="#2a1c10"/><path d="M0 12 C-10 -6 10 -18 2 -36 C12 -22 16 -4 8 12Z" fill="#ffd27a"/><circle cx="2" cy="0" r="58" fill="url(#${p}warm)" opacity=".55"/></g>`;
    s += `</g>`;
    /* 近景压暗 + 漂浮火星 */
    s += `<rect x="0" y="900" width="1600" height="100" fill="#050302" opacity=".55"/>`;
    s += `<g class="sparks" fill="#ffbf66"><circle cx="300" cy="560" r="4" opacity=".7"/><circle cx="470" cy="470" r="3" opacity=".6"/><circle cx="520" cy="330" r="3.4" opacity=".5"/><circle cx="240" cy="380" r="2.6" opacity=".55"/><circle cx="650" cy="420" r="2.4" opacity=".6"/><circle cx="410" cy="250" r="2.2" opacity=".4"/></g>`;
    return svgWrap(s, '0 0 1600 1000', '三足屋：炉火、陶壶与小燧', 'safe-room-svg');
  };

  /* ══════════════════ 守夜棚的窗（血手印显影 + 倒影） ══════════════════ */
  function handprintPath() {
    return `
      <path d="M-24 6 C-38 -12 -32 -42 -10 -48 C14 -54 36 -38 36 -10 L38 22 C40 52 22 72 -4 72 C-28 72 -42 52 -38 28Z"/>
      <rect x="-42" y="-108" width="18" height="76" rx="9" transform="rotate(-11 -33 -70)"/>
      <rect x="-22" y="-122" width="18" height="88" rx="9" transform="rotate(-2 -13 -78)"/>
      <rect x="0" y="-118" width="18" height="84" rx="9" transform="rotate(7 9 -76)"/>
      <rect x="21" y="-98" width="16" height="66" rx="8" transform="rotate(17 29 -65)"/>
      <path d="M32 22 C52 10 72 22 66 44 C60 58 44 56 34 42Z" transform="rotate(-18 47 34)"/>
    `;
  }
  A.windowScene = function () {
    const p = P(), r = rng(801);
    let s = `<defs>${baseDefs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b181c"/><stop offset=".6" stop-color="#132529"/><stop offset="1" stop-color="#081114"/></linearGradient>
      <linearGradient id="${p}glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c252d"/><stop offset=".5" stop-color="#1b4148"/><stop offset="1" stop-color="#102a31"/></linearGradient>
      <radialGradient id="${p}fog" cx="45%" cy="44%" r="60%"><stop offset="0" stop-color="#b7d6d2" stop-opacity=".26"/><stop offset=".55" stop-color="#7ba9a8" stop-opacity=".12"/><stop offset="1" stop-color="#7ba9a8" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}red" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#ff5a46" stop-opacity=".75"/><stop offset=".5" stop-color="#b51f1f" stop-opacity=".45"/><stop offset="1" stop-color="#7a1010" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}blood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e23a2e"/><stop offset=".5" stop-color="#a51a1c"/><stop offset="1" stop-color="#6e0e12"/></linearGradient>
      <linearGradient id="${p}sill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#402a1b"/><stop offset="1" stop-color="#150d09"/></linearGradient>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".38"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
      <filter id="${p}soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="${p}blurred" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".8"/></filter>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}wall)"/>`;
    for (let i = 0; i < 7; i++) s += `<rect x="${i * 250}" y="0" width="5" height="820" fill="#050c0e" opacity=".65"/>`;
    s += `<rect x="0" y="0" width="1600" height="70" fill="#060d0f"/><rect x="0" y="70" width="1600" height="12" fill="#1c2f31"/>`;
    /* 窗框 */
    s += `<g transform="translate(92 92)">`;
    s += `<rect x="-26" y="-26" width="884" height="700" fill="#0c0705" stroke="#291a12" stroke-width="8"/>`;
    s += `<rect x="-10" y="-10" width="852" height="668" fill="#1b0f0a"/>`;
    /* 四块玻璃 */
    [[0, 0, 410, 324], [426, 0, 416, 324], [0, 340, 410, 318], [426, 340, 416, 318]].forEach(function (g) {
      s += `<rect x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}" fill="url(#${p}glass)"/>`;
      s += `<rect x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}" fill="url(#${p}fog)"/>`;
    });
    /* 窗外：雨夜与铁门屋檐剪影（在玻璃后） */
    s += `<g opacity=".55"><path d="M40 240 Q210 170 420 226 Q620 180 820 240 L820 330 L40 330Z" fill="#07171b"/><path d="M120 250 L120 324 M260 222 L260 324 M480 214 L480 324 M620 220 L620 324 M750 236 L750 324" stroke="#07171b" stroke-width="10"/><circle cx="640" cy="318" r="26" fill="url(#${p}lamp)" opacity=".7"/></g>`;
    /* 雨痕与水流 */
    s += `<g opacity=".6">${rainSvg(p, 44, 81, 0, 840, 0, 650)}</g>`;
    s += `<g fill="none" stroke="rgba(200,235,235,.22)" stroke-width="4" stroke-linecap="round"><path d="M110 20 C122 100 104 180 118 270 C128 340 112 430 124 620"/><path d="M306 10 C298 90 318 170 308 250"/><path d="M560 12 C574 110 552 180 564 300 C574 380 558 500 570 640"/><path d="M760 20 C748 120 766 210 752 330 C744 430 758 520 748 630"/><path d="M800 40 C790 140 804 200 796 300"/></g>`;
    /* 水珠 */
    s += `<g fill="rgba(220,245,245,.28)">${Array.from({ length: 26 }, function () { return `<circle cx="${(r() * 850).toFixed(0)}" cy="${(r() * 660).toFixed(0)}" r="${(1.5 + r() * 4).toFixed(1)}"/>`; }).join('')}</g>`;
    /* 窗上的手印（显影后） */
    s += `<g class="handprint" transform="translate(342 220) rotate(-7) scale(1.28)">`;
    s += `<circle cx="0" cy="-6" r="150" fill="url(#${p}red)"/>`;
    s += `<g fill="url(#${p}blood)" filter="url(#${p}soft)" opacity=".92">${handprintPath()}</g>`;
    s += `<g fill="#c22a24" opacity=".8"><path d="M70 122 C76 156 70 196 80 228 C86 196 84 158 86 128Z"/><path d="M-74 118 C-80 148 -74 172 -82 190 C-66 168 -64 144 -60 120Z"/><path d="M-4 140 C0 168 6 190 -2 214 C10 190 12 166 14 138Z"/></g>`;
    /* 指纹细线 */
    s += `<g fill="none" stroke="rgba(255,180,150,.28)" stroke-width="2.2" stroke-linecap="round"><path d="M-22 2 q22 -18 42 0 q16 18 2 38 M-14 8 q16 -12 28 0 q10 12 0 26 M-26 26 q8 14 22 18 M66 -92 l12 46 M2 -114 l6 44 M-36 -100 l8 46 M34 -78 l10 32"/></g>`;
    s += `</g>`;
    /* 玻璃里多出来的“影子”（选择时出现） */
    s += `<g class="glass-figure" transform="translate(640 560)">`;
    s += `<g filter="url(#${p}blurred)">`;
    s += `<path d="M-132 150 C-138 70 -108 10 -64 -22 L-50 -70 Q0 -104 50 -70 L64 -22 C108 10 138 70 132 150Z" fill="#061113" opacity=".82"/>`;
    s += `<path d="M-70 -28 C-92 -76 -62 -142 -14 -150 L14 -150 C62 -142 92 -76 70 -28 L58 4 Q0 24 -58 4Z" fill="#071315" opacity=".92"/>`;
    /* 锈甲片层 */
    s += `<g fill="none" stroke="rgba(160,72,40,.55)" stroke-width="4"><path d="M-102 26 Q0 54 102 26 M-110 62 Q0 92 110 62 M-104 100 Q0 132 104 100"/><path d="M-56 -96 Q0 -120 56 -96"/><path d="M-36 -124 L-42 -70 M36 -124 L42 -70"/></g>`;
    /* 半张脸与一只眼 */
    s += `<path d="M-26 -88 Q0 -106 26 -88 L34 -36 Q10 -14 -24 -24 L-38 -56Z" fill="#a99a86" opacity=".78"/>`;
    s += `<ellipse cx="2" cy="-62" rx="13" ry="8" fill="#f2dcb4" opacity=".95"/><circle cx="4" cy="-62" r="5" fill="#1a100c"/>`;
    s += `<path d="M26 -90 Q42 -62 30 -34 L48 -46 L54 -78Z" fill="#5a2a1a" opacity=".9"/>`;
    s += `<ellipse cx="46" cy="-58" rx="9" ry="5" fill="#ffb347" opacity=".9"/>`;
    s += `</g>`;
    s += `<path d="M96 30 q26 18 22 52" fill="none" stroke="rgba(130,60,34,.45)" stroke-width="5" stroke-linecap="round"/></g>`;
    /* 木窗棂 */
    s += `<path d="M418 0 V658 M0 332 H836" stroke="#1a0e09" stroke-width="22"/><path d="M422 0 V658 M0 336 H836" stroke="#4a2d1c" stroke-width="4" opacity=".8"/>`;
    s += `<rect x="-10" y="-10" width="852" height="668" fill="none" stroke="#1a0e09" stroke-width="14"/>`;
    /* 窗台 */
    s += `<rect x="-50" y="650" width="950" height="46" fill="url(#${p}sill)" stroke="#0c0705" stroke-width="6"/><rect x="-50" y="650" width="950" height="8" fill="#6a462d" opacity=".55"/>`;
    s += `</g>`;
    /* 右侧墙面：旧守夜棚陈设 */
    s += `<g><rect x="1050" y="120" width="510" height="740" fill="#0a1417" opacity=".65"/><rect x="1050" y="120" width="14" height="740" fill="#1c2e30"/>`;
    /* 挂着的斗笠与蓑衣 */
    s += `<g transform="translate(1260 320)"><path d="M-150 20 Q0 -120 150 20 Q0 54 -150 20Z" fill="#3b3020" stroke="#14100a" stroke-width="5"/><path d="M-110 22 Q0 -70 110 22 Q0 46 -110 22Z" fill="none" stroke="#6d5a38" stroke-width="3" opacity=".7"/><path d="M-70 26 Q0 -20 70 26" fill="none" stroke="#6d5a38" stroke-width="3" opacity=".6"/><path d="M0 -72 L0 -96" stroke="#2a1d12" stroke-width="6"/><circle cx="0" cy="-100" r="9" fill="#8a6a3a"/></g>`;
    s += `<g transform="translate(1260 360)" opacity=".8"><path d="M-130 130 C-150 240 -170 360 -150 480 L150 480 C170 360 150 240 130 130 L60 110 L0 180 L-60 110Z" fill="#2a261e"/><g fill="none" stroke="#5a513e" stroke-width="3" opacity=".6"><path d="M-100 180 l-16 260 M-50 196 l-8 260 M0 190 l0 266 M50 196 l8 260 M100 180 l16 260"/></g></g>`;
    /* 架上的瓶罐 */
    s += `<g transform="translate(1060 538)"><rect x="0" y="0" width="240" height="16" fill="#2b1b11"/><rect x="30" y="-64" width="40" height="64" rx="6" fill="#33484a" opacity=".85"/><rect x="34" y="-72" width="32" height="10" fill="#5a3c26"/><rect x="92" y="-48" width="48" height="48" rx="6" fill="#4b4030" opacity=".85"/><rect x="98" y="-56" width="36" height="10" fill="#5a3c26"/><rect x="160" y="-80" width="42" height="80" rx="8" fill="#2a3f3c" opacity=".85"/><rect x="166" y="-88" width="30" height="10" fill="#5a3c26"/></g>`;
    /* 悬挂黄符与铜铃 */
    s += `<g transform="translate(1480 120)"><path d="M0 0 V90" stroke="#0a0705" stroke-width="4"/><path d="M-30 90 h60 l-8 32 h-44z" fill="#7a5a26" stroke="#2a1c0b" stroke-width="3"/><circle cx="0" cy="138" r="12" fill="#b48a42"/><path d="M0 150 v18" stroke="#7a2a1a" stroke-width="5"/><rect x="14" y="92" width="38" height="132" fill="#c5a656" opacity=".85" transform="rotate(4 33 158)"/><g transform="rotate(4 33 158)" fill="none" stroke="#8e2c1e" stroke-width="3.6" stroke-linecap="round"><path d="M33 108 v20 M24 118 h18 M25 136 q8 10 0 18 M41 136 q-8 10 0 18 M33 164 v22 M26 174 h14 M33 186 q8 10 0 18"/></g></g>`;
    s += `</g>`;
    /* 右侧暖灯（很低的灯，冷暖对比） */
    s += `<ellipse cx="1530" cy="740" rx="300" ry="250" fill="url(#${p}lamp)" opacity=".35"/>`;
    s += `<g transform="translate(1510 760)"><path d="M0 -90 L0 -36" stroke="#0c0806" stroke-width="5"/><path d="M-22 -36 L22 -36 L28 -2 L-28 -2Z" fill="#181008" stroke="#46301c" stroke-width="3"/><path d="M0 -30 Q-8 -14 0 -6 Q8 -14 0 -30Z" fill="#ffcf7a"/><circle cx="0" cy="-16" r="64" fill="url(#${p}lamp)" opacity=".6"/></g>`;
    /* 前景：窗台/桌面 */
    s += `<rect x="0" y="790" width="1600" height="210" fill="url(#${p}sill)"/><rect x="0" y="790" width="1600" height="12" fill="#6a462d" opacity=".6"/><rect x="0" y="802" width="1600" height="10" fill="#0c0705" opacity=".7"/>`;
    s += `<path d="M0 880 Q420 850 900 892 Q1220 920 1600 880" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="4"/>`;
    /* 手印慢慢滑落的淡红水痕 */
    s += `<g class="drip-trail" fill="none" stroke="rgba(160,30,30,.42)" stroke-width="7" stroke-linecap="round"><path d="M486 505 C494 560 480 626 492 700 C496 734 490 760 494 792"/><path d="M428 528 C424 586 432 640 426 704"/></g>`;
    return svgWrap(s, '0 0 1600 1000', '守夜棚的窗：雨夜、水汽，与窗上的血手印');
  };

  /* ══════════════════ 听名门 · 铁牌显字实验台 ══════════════════ */
  A.cuBench = function () {
    const p = P(), r = rng(901);
    let s = `<defs>${baseDefs(p)}
      <linearGradient id="${p}hall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05090b"/><stop offset=".55" stop-color="#0d1719"/><stop offset="1" stop-color="#050a0b"/></linearGradient>
      <linearGradient id="${p}door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#18100c"/><stop offset=".5" stop-color="#2a1a12"/><stop offset="1" stop-color="#140d09"/></linearGradient>
      <linearGradient id="${p}iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3e474d"/><stop offset=".35" stop-color="#222a2f"/><stop offset=".7" stop-color="#161c20"/><stop offset="1" stop-color="#2b2522"/></linearGradient>
      <linearGradient id="${p}copperTxt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0aa"/><stop offset=".35" stop-color="#e8844a"/><stop offset=".75" stop-color="#b64726"/><stop offset="1" stop-color="#7a2a16"/></linearGradient>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".38"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}redseam" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff6a3a" stop-opacity=".8"/><stop offset=".5" stop-color="#b3271e" stop-opacity=".32"/><stop offset="1" stop-color="#b3271e" stop-opacity="0"/></radialGradient>
      <filter id="${p}b4" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="${p}b14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}hall)"/>`;
    /* 通道石墙 */
    for (let i = 0; i < 6; i++) s += `<rect x="${i * 270}" y="0" width="5" height="780" fill="#030708" opacity=".7"/>`;
    s += `<g opacity=".5">${rustPatches(p, 91, 16, 0, 0, 1600, 760, ['#10262b', '#0b1b1f', '#173337', '#0a1518'])}</g>`;
    /* 两侧垂落的旧幡 */
    s += `<g fill="#2a1712" opacity=".85"><path d="M24 0 L104 0 L94 380 L74 350 L60 390 L42 346 L28 376Z"/><path d="M1290 0 L1362 0 L1354 310 L1332 280 L1316 318 L1298 286Z"/></g>`;
    s += `<g fill="none" stroke="#8a2e20" stroke-width="4" opacity=".55"><path d="M44 60 q30 20 0 46 q30 24 0 54 M62 210 v90 M1312 50 q-24 18 0 38 q-24 22 0 44"/></g>`;
    /* 听名门（右侧背景） */
    s += `<g transform="translate(1010 74)">`;
    s += `<rect x="0" y="0" width="560" height="810" fill="#080605" stroke="#241811" stroke-width="12"/>`;
    s += `<rect x="18" y="26" width="252" height="770" fill="url(#${p}door)"/><rect x="290" y="26" width="252" height="770" fill="url(#${p}door)"/>`;
    /* 门缝红光 */
    s += `<rect x="270" y="26" width="20" height="770" fill="#050303"/><rect x="272" y="26" width="16" height="770" fill="url(#${p}redseam)" opacity=".8"/>`;
    s += `<ellipse cx="280" cy="420" rx="150" ry="300" fill="url(#${p}redseam)" opacity=".35" filter="url(#${p}b14)"/>`;
    /* 门钉 */
    s += rivets(93, 4, 7, 54, 80, 62, 104, 12, '#2a1b12'); s += rivets(94, 4, 7, 378, 80, 62, 104, 12, '#2a1b12');
    /* 兽面门环 */
    s += `<g transform="translate(280 420)"><circle cx="0" cy="0" r="38" fill="#1b110b" stroke="#3d2a1b" stroke-width="4"/><circle cx="0" cy="0" r="58" fill="none" stroke="url(#${p}brass)" stroke-width="14"/><circle cx="0" cy="0" r="58" fill="none" stroke="rgba(70,170,150,.4)" stroke-width="5" stroke-dasharray="28 26"/></g>`;
    /* 匾额：听名 */
    s += `<rect x="142" y="-58" width="276" height="84" rx="5" fill="#0d0907" stroke="#4e3a24" stroke-width="6"/><rect x="152" y="-50" width="256" height="68" fill="none" stroke="#705632" stroke-width="2"/>`;
    s += `<text x="270" y="6" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="700" fill="#c8a35d" letter-spacing="28">听名</text>`;
    s += `</g>`;
    s += `<g opacity=".4">${rustSpecks(95, 40, 1040, 100, 1550, 780)}</g>`;
    /* 左侧长明壁灯 */
    s += `<ellipse cx="150" cy="150" rx="360" ry="320" fill="url(#${p}lamp)" opacity=".62"/>`;
    s += `<g transform="translate(148 160)"><path d="M0 -120 V-42" stroke="#0b0705" stroke-width="6"/><path d="M-36 -42 L36 -42 L44 8 L-44 8Z" fill="#17100b" stroke="#4a3421" stroke-width="4"/><path d="M-36 -42 Q0 -58 36 -42" fill="none" stroke="#5e452c" stroke-width="4"/><path d="M0 -36 Q-18 -8 0 12 Q18 -8 0 -36Z" fill="#ffce76"/><circle cx="0" cy="-8" r="88" fill="url(#${p}lamp)" opacity=".85"/></g>`;
    /* 地面与暗角 */
    s += `<rect x="0" y="760" width="1600" height="240" fill="#040809"/>`;
    s += `<path d="M0 880 Q400 850 800 890 Q1200 920 1600 876 L1600 1000 L0 1000Z" fill="#070d0f"/>`;
    /* 前景：木案与铁牌支架 */
    s += `<ellipse cx="530" cy="890" rx="520" ry="80" fill="#000" opacity=".55"/>`;
    s += `<g transform="translate(0 40)">`;
    /* 支架（木架） */
    s += `<path d="M160 260 L830 230 L858 300 L190 332Z" fill="#1c110b"/><path d="M180 780 L220 780 L220 930 L180 930Z" fill="#150d09"/><path d="M760 760 L800 760 L800 930 L760 930Z" fill="#150d09"/>`;
    /* 大铁牌，略微后仰 */
    s += `<g transform="translate(150 230) rotate(-3)">`;
    s += `<rect x="16" y="22" width="680" height="588" rx="16" fill="#050809"/>`;
    s += `<rect x="0" y="0" width="680" height="584" rx="16" fill="url(#${p}iron)" stroke="#0a0d0f" stroke-width="10"/>`;
    s += `<rect x="14" y="14" width="652" height="556" rx="9" fill="none" stroke="rgba(200,220,225,.15)" stroke-width="3"/>`;
    /* 金属拉丝与划痕 */
    s += `<g fill="none" stroke="rgba(220,235,240,.07)" stroke-width="3">${Array.from({ length: 14 }, function () { const y = 30 + r() * 520; return `<path d="M24 ${y.toFixed(0)} Q340 ${(y - 8 + r() * 16).toFixed(0)} 656 ${(y + r() * 8).toFixed(0)}"/>`; }).join('')}</g>`;
    s += `<g fill="none" stroke="rgba(220,235,240,.16)" stroke-width="2"><path d="M86 90 l56 20 M560 120 l44 -18 M110 480 l70 14 M520 500 l62 -12"/></g>`;
    /* 四角铆钉 */
    s += `<g>${[[34, 34], [646, 34], [34, 550], [646, 550]].map(function (c) { return `<circle cx="${c[0]}" cy="${c[1]}" r="12" fill="#1b2226" stroke="#070a0b" stroke-width="3"/><circle cx="${c[0] - 3}" cy="${c[1] - 3}" r="4" fill="rgba(200,230,230,.3)"/>`; }).join('')}</g>`;
    /* 蓝色药水晕染（只在实验时出现） */
    s += `<g class="cu-blue"><path d="M90 150 Q300 100 560 170 Q620 300 580 470 Q380 530 150 470 Q70 330 90 150Z" fill="#2a6fb0" opacity=".38"/><path d="M120 190 Q310 140 540 210" fill="none" stroke="rgba(140,205,255,.35)" stroke-width="16" stroke-linecap="round"/></g>`;
    /* 凹槽（名字的三道浅槽） */
    s += `<g fill="none" stroke="rgba(0,0,0,.55)" stroke-width="9" stroke-linecap="round"><path d="M150 150 V470 M340 138 V482 M530 150 V470"/></g>`;
    /* 铁牌上的“鬼影字”非常浅 */
    s += `<g class="cu-ghost" fill="none" stroke="rgba(175,195,200,.16)" stroke-width="5" stroke-linejoin="round"><text x="226" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700">顾</text><text x="416" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700">长</text><text x="606" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700">庚</text></g>`;
    /* 铜红字（成功后依次亮起） */
    s += `<g class="cu-red" filter="url(#${p}b4)" opacity=".5"><text x="226" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="#e8652e">顾</text><text x="416" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="#e8652e">长</text><text x="606" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="#e8652e">庚</text></g>`;
    s += `<g class="cu-red-main"><text class="cr cr1" x="226" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="url(#${p}copperTxt)" stroke="#ffd9a2" stroke-width="2.4">顾</text><text class="cr cr2" x="416" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="url(#${p}copperTxt)" stroke="#ffd9a2" stroke-width="2.4">长</text><text class="cr cr3" x="606" y="396" text-anchor="middle" font-family="${FONT}" font-size="184" font-weight="700" fill="url(#${p}copperTxt)" stroke="#ffd9a2" stroke-width="2.4">庚</text></g>`;
    /* 铜层斑（成功后亮） */
    s += `<g class="cu-bloom"><ellipse cx="226" cy="330" rx="120" ry="150" fill="url(#${p}redseam)" opacity=".5"/><ellipse cx="416" cy="330" rx="110" ry="160" fill="url(#${p}redseam)" opacity=".45"/><ellipse cx="606" cy="330" rx="120" ry="150" fill="url(#${p}redseam)" opacity=".5"/><g fill="#c86a3a" opacity=".6">${Array.from({ length: 24 }, function () { return `<circle cx="${(110 + r() * 520).toFixed(0)}" cy="${(130 + r() * 330).toFixed(0)}" r="${(1.5 + r() * 5).toFixed(1)}"/>`; }).join('')}</g></g>`;
    s += `</g>`;
    /* 铁牌前的木托/铜盆影子 */
    s += `<path d="M120 850 Q480 820 860 846 L880 890 Q480 916 110 892Z" fill="#0e0906"/><path d="M120 850 Q480 820 860 846" fill="none" stroke="rgba(210,150,90,.22)" stroke-width="5"/>`;
    s += `</g>`;
    /* 右侧压暗让 UI 可读 */
    s += `<rect x="900" y="0" width="700" height="1000" fill="url(#${p}hall)" opacity=".25"/>`;
    s += `<g opacity=".55">${rustSpecks(96, 60, 0, 700, 1600, 1000)}</g>`;
    return svgWrap(s, '0 0 1600 1000', '听名门前的铁牌与铜红字');
  };

  A._util2 = { baseDefs, svgWrap, suiSprite };
})();
