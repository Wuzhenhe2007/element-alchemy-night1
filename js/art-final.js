/* 恐怖试玩章 · 回魂灯、章末钩子、晨雾、惊吓特写，以及试剂瓶/图标等 UI 美术 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const U = A._util;
  const { P, rng, rainSvg, rustPatches, rustSpecks, rivets, paperAt, paperFigure, lanternAt, vtext } = U;
  const FONT = 'KaiTi,STKaiti,STSong,serif';

  function defs(p) {
    return `
      <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2bb73"/><stop offset=".45" stop-color="#8e6a34"/><stop offset="1" stop-color="#4a3316"/></linearGradient>
      <linearGradient id="${p}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e0cd"/><stop offset=".55" stop-color="#cfc6b2"/><stop offset="1" stop-color="#a79d88"/></linearGradient>
      <radialGradient id="${p}lit" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f0a94a"/><stop offset="1" stop-color="#9a4a1a"/></radialGradient>
      <radialGradient id="${p}warm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset=".4" stop-color="#ef9d45" stop-opacity=".42"/><stop offset="1" stop-color="#ef9d45" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}cool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4fc3b2" stop-opacity=".45"/><stop offset="1" stop-color="#4fc3b2" stop-opacity="0"/></radialGradient>
      <filter id="${p}b6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${p}b16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
      <filter id="${p}b30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 .5 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    `;
  }
  function wrap(inner, vb, label) {
    return `<svg class="art" viewBox="${vb || '0 0 1600 1000'}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
  }
  function rain(p, n, seed, x0, y0, x1, y1) { return `<g>${rainSvg(p, n, seed, x0, x1, y0, y1)}</g>`; }

  /* ══════════════════ 回魂三问 · 三盏灯 ══════════════════ */
  function lampRitual(p, x, y, lit, scale) {
    const g = `<g transform="translate(${x} ${y}) scale(${scale || 1.25})" class="quiz-lamp${lit ? ' lit' : ''}">
      ${lit ? `<circle cx="0" cy="-152" r="150" fill="url(#${p}warm)" opacity=".95"/><ellipse cx="0" cy="-4" rx="150" ry="24" fill="#ffbf66" opacity=".16"/>` : ''}
      <ellipse cx="0" cy="0" rx="66" ry="14" fill="#000" opacity=".5"/>
      <path d="M-50 0 Q0 18 50 0 L42 -14 Q0 0 -42 -14Z" fill="url(#${p}brass)" stroke="#1f130a" stroke-width="4"/>
      <path d="M-12 -14 L-16 -64 L16 -64 L12 -14Z" fill="url(#${p}brass)" stroke="#1f130a" stroke-width="3.5"/>
      <ellipse cx="0" cy="-64" rx="40" ry="10" fill="url(#${p}brass)" stroke="#1f130a" stroke-width="3.5"/>
      <path d="M-44 -66 Q-48 -96 -34 -108 L34 -108 Q48 -96 44 -66 Q0 -50 -44 -66Z" fill="#3a2513" stroke="url(#${p}brass)" stroke-width="5"/>
      <ellipse cx="0" cy="-108" rx="34" ry="8" fill="#1c1109" stroke="url(#${p}brass)" stroke-width="3.5"/>
      <path d="M0 -108 Q-5 -118 0 -132" stroke="#1c1109" stroke-width="5" stroke-linecap="round"/>
      ${lit
        ? `<path class="qflame" d="M0 -112 C-22 -136 -16 -172 0 -202 C4 -178 24 -160 14 -134 C10 -122 6 -116 0 -112Z" fill="#ff9a3c"/><path d="M0 -116 C-12 -134 -8 -156 0 -176 C4 -158 14 -146 8 -128 C6 -120 2 -116 0 -116Z" fill="#ffe6a3"/><path d="M0 -120 Q-4 -138 0 -154 Q4 -138 0 -120Z" fill="#fffbea"/>`
        : `<path d="M0 -114 C8 -124 4 -136 -4 -142 C10 -140 12 -122 2 -112Z" fill="none" stroke="rgba(200,215,210,.28)" stroke-width="3.5" stroke-linecap="round"/>`}
      <path d="M-34 -86 Q0 -76 34 -86" fill="none" stroke="rgba(255,225,170,.18)" stroke-width="4"/>
    </g>`;
    return g;
  }
  A.quiz = function (lit) {
    const p = P(), r = rng(1101);
    lit = lit || [false, false, false];
    let s = `<defs>${defs(p)}
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d181b"/><stop offset=".6" stop-color="#172528"/><stop offset="1" stop-color="#0a1113"/></linearGradient>
      <linearGradient id="${p}win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2a32"/><stop offset="1" stop-color="#1d4a50"/></linearGradient>
      <linearGradient id="${p}table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2317"/><stop offset=".25" stop-color="#24140d"/><stop offset="1" stop-color="#0d0705"/></linearGradient>
      <linearGradient id="${p}cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1c16"/><stop offset="1" stop-color="#230b09"/></linearGradient>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}wall)"/>`;
    for (let i = 0; i < 8; i++) s += `<rect x="${i * 220}" y="0" width="5" height="800" fill="#050b0c" opacity=".6"/>`;
    s += `<rect x="0" y="0" width="1600" height="76" fill="#070c0d"/><rect x="0" y="76" width="1600" height="12" fill="#1c2b2d"/>`;
    /* 左侧雨窗 */
    s += `<g transform="translate(70 140)"><rect x="-16" y="-16" width="356" height="430" fill="#0b0705" stroke="#2a1a12" stroke-width="8"/><rect width="324" height="398" fill="url(#${p}win)"/><path d="M20 250 Q160 190 304 240 L304 398 L20 398Z" fill="#07161a" opacity=".7"/><g opacity=".6">${rainSvg(p, 30, 111, 0, 324, 0, 398)}</g><path d="M162 0 V398 M0 199 H324" stroke="#150c08" stroke-width="13"/><path d="M166 0 V398 M0 203 H324" stroke="#4a2e1e" stroke-width="3" opacity=".7"/></g>`;
    /* 条案后的供桌与牌位 */
    s += `<g transform="translate(700 260)"><rect x="-150" y="0" width="300" height="20" fill="#2a1810"/><rect x="-120" y="20" width="14" height="150" fill="#1b0f0a"/><rect x="106" y="20" width="14" height="150" fill="#1b0f0a"/>`;
    s += `<rect x="-34" y="-72" width="68" height="140" rx="4" fill="#24130d" stroke="#4e3220" stroke-width="4"/><text x="0" y="-22" text-anchor="middle" font-family="${FONT}" font-size="34" fill="#c9a35f">顾</text><text x="0" y="16" text-anchor="middle" font-family="${FONT}" font-size="22" fill="#a5844a">氏</text><text x="0" y="48" text-anchor="middle" font-family="${FONT}" font-size="22" fill="#a5844a">位</text>`;
    /* 香炉与三炷香 */
    s += `<g transform="translate(0 150)"><path d="M-40 0 Q-46 34 0 38 Q46 34 40 0Z" fill="#3a3026" stroke="#120c08" stroke-width="4"/><path d="M-46 0 h92" stroke="#6a5a42" stroke-width="6"/><g stroke="#6b3a26" stroke-width="3"><path d="M-18 0 v-64"/><path d="M0 0 v-78"/><path d="M18 0 v-64"/></g><g fill="#ff9a3c"><circle cx="-18" cy="-64" r="3"/><circle cx="0" cy="-78" r="3"/><circle cx="18" cy="-64" r="3"/></g><g fill="none" stroke="rgba(230,225,215,.3)" stroke-width="3" stroke-linecap="round"><path d="M-18 -68 q-8 -22 2 -40"/><path d="M0 -82 q8 -24 -2 -46"/><path d="M18 -68 q6 -20 -2 -36"/></g></g>`;
    s += `</g>`;
    /* 符纸悬幡 */
    s += `<g transform="translate(1000 90) rotate(2)"><rect x="0" y="0" width="48" height="200" fill="#c7a858" opacity=".85"/><g fill="none" stroke="#8e2c1e" stroke-width="4" stroke-linecap="round"><path d="M24 20 v26 M12 34 h24 M14 54 q10 12 0 22 M34 54 q-10 12 0 22 M24 88 v26 M14 100 h20 M24 126 v32 M14 140 h20 M24 160 v24"/></g></g>`;
    /* 供桌：桌面、红布、暗纹 */
    s += `<path d="M180 610 L1120 610 L1180 700 L120 700Z" fill="url(#${p}table)" stroke="#0c0705" stroke-width="6"/>`;
    s += `<path d="M120 700 L1180 700 L1210 1000 L70 1000Z" fill="url(#${p}cloth)"/>`;
    s += `<path d="M120 700 L1180 700 L1184 724 L116 724Z" fill="#7a2a1e" opacity=".7"/>`;
    s += `<g fill="none" stroke="#c99a52" stroke-width="3" opacity=".28"><path d="M100 790 H1190 M88 900 H1200"/><path d="M240 760 l30 26 l-30 26 l-30 -26z M560 770 l26 22 l-26 22 l-26 -22z M880 770 l26 22 l-26 22 l-26 -22z M1080 860 l24 22 l-24 22 l-24 -22z M380 860 l24 22 l-24 22 l-24 -22z M720 860 l24 22 l-24 22 l-24 -22z"/></g>`;
    /* 三盏青铜回魂灯 */
    s += lampRitual(p, 500, 610, !!lit[0], 1.18);
    s += lampRitual(p, 690, 610, !!lit[1], 1.28);
    s += lampRitual(p, 880, 610, !!lit[2], 1.18);
    /* 空中的暖光与冷雾 */
    const anyLit = lit[0] || lit[1] || lit[2];
    s += `<ellipse cx="690" cy="420" rx="660" ry="420" fill="url(#${p}warm)" opacity="${anyLit ? '.32' : '.06'}"/>`;
    s += `<ellipse cx="1190" cy="260" rx="420" ry="420" fill="url(#${p}cool)" opacity=".22"/>`;
    /* 右侧木架（被问答面板遮住大半） */
    s += `<g opacity=".8"><rect x="1240" y="230" width="360" height="18" fill="#26170f"/><rect x="1240" y="430" width="360" height="18" fill="#26170f"/><g fill="#33474a"><rect x="1280" y="140" width="54" height="90" rx="8"/><rect x="1360" y="164" width="44" height="66" rx="6" fill="#4b3f30"/><rect x="1440" y="120" width="62" height="110" rx="8" fill="#2a3f3c"/><rect x="1530" y="158" width="40" height="72" rx="6"/></g><g fill="#5a3c26"><rect x="1286" y="130" width="42" height="12"/><rect x="1364" y="154" width="36" height="12"/><rect x="1450" y="110" width="42" height="12"/><rect x="1534" y="148" width="32" height="12"/></g></g>`;
    /* 前景压暗 */
    s += `<rect x="0" y="880" width="1600" height="120" fill="#040404" opacity=".55"/>`;
    /* 浮尘 */
    s += `<g fill="#ffd58a" opacity=".5"><circle cx="420" cy="360" r="3"/><circle cx="580" cy="300" r="2.4"/><circle cx="760" cy="340" r="3.2"/><circle cx="900" cy="270" r="2.2"/><circle cx="330" cy="470" r="2.6"/></g>`;
    return wrap(s, '0 0 1600 1000', '供桌上的三盏回魂灯');
  };

  /* ══════════════════ 第一章章末钩子：纸人白头，白垩村的信 ══════════════════ */
  A.hook = function () {
    const p = P(), r = rng(1201);
    let s = `<defs>${defs(p)}
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03080c"/><stop offset=".4" stop-color="#081a21"/><stop offset=".75" stop-color="#0d2b2f"/><stop offset="1" stop-color="#07161a"/></linearGradient>
      <linearGradient id="${p}gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e0b"/><stop offset=".5" stop-color="#3d1e14"/><stop offset="1" stop-color="#1c0d09"/></linearGradient>
      <linearGradient id="${p}roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1418"/><stop offset="1" stop-color="#030709"/></linearGradient>
      <linearGradient id="${p}ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2429"/><stop offset="1" stop-color="#040b0e"/></linearGradient>
      <linearGradient id="${p}page" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe3c6"/><stop offset="1" stop-color="#c5b28d"/></linearGradient>
      <linearGradient id="${p}copper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf96"/><stop offset=".4" stop-color="#e06e3a"/><stop offset="1" stop-color="#8f2f19"/></linearGradient>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset=".35" stop-color="#ef9a42" stop-opacity=".48"/><stop offset="1" stop-color="#ef9a42" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}seam" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff7a45" stop-opacity=".8"/><stop offset=".5" stop-color="#b3271e" stop-opacity=".3"/><stop offset="1" stop-color="#b3271e" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}teal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fb3a5" stop-opacity=".38"/><stop offset="1" stop-color="#3fb3a5" stop-opacity="0"/></radialGradient>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}sky)"/>`;
    s += `<g filter="url(#${p}b30)" opacity=".8"><ellipse cx="300" cy="110" rx="480" ry="100" fill="#123038"/><ellipse cx="1180" cy="80" rx="520" ry="110" fill="#112b33"/></g>`;
    /* 远处屋顶与围墙 */
    s += `<g fill="#050d11"><path d="M0 430 L0 330 Q140 300 250 326 Q420 280 560 330 L560 430Z"/><path d="M1020 420 Q1180 300 1400 330 Q1500 286 1600 320 L1600 430Z"/></g>`;
    /* 铁门（略偏左，门缝里透出铜红的光） */
    s += `<g>`;
    s += `<rect x="380" y="360" width="96" height="500" fill="#0f1c20"/><rect x="944" y="350" width="96" height="510" fill="#0d181c"/>`;
    s += `<rect x="476" y="386" width="242" height="460" fill="url(#${p}gate)"/><rect x="726" y="386" width="242" height="460" fill="url(#${p}gate)"/>`;
    s += `<rect x="470" y="380" width="504" height="12" fill="#0a0504"/>`;
    s += `<path d="M300 356 Q720 258 1164 336 L1164 382 Q720 310 300 402Z" fill="url(#${p}roof)"/><path d="M300 402 Q720 310 1164 382 L1158 396 Q720 328 306 416Z" fill="#020507"/>`;
    /* 门楼匾额 */
    s += `<rect x="640" y="316" width="180" height="60" rx="4" fill="#0e0a08" stroke="#4a3722" stroke-width="5"/><text x="730" y="357" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="#b08e52" letter-spacing="7">熄炉巷</text>`;
    /* 门钉与锈 */
    s += rivets(121, 3, 4, 520, 450, 72, 96, 9, '#2a1810'); s += rivets(122, 3, 4, 760, 450, 72, 96, 9, '#2a1810');
    s += rustPatches(p, 123, 18, 486, 400, 960, 840);
    /* 门缝红光 */
    s += `<ellipse cx="726" cy="600" rx="140" ry="300" fill="url(#${p}seam)" opacity=".8" filter="url(#${p}b16)"/>`;
    s += `<rect x="722" y="390" width="12" height="452" fill="#080303"/><rect x="725" y="392" width="6" height="448" fill="#f08a4a" opacity=".75"/>`;
    /* 门缝里渗出的铜红字：“林昭” */
    s += `<g opacity=".92"><text x="726" y="590" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="700" fill="#ffb06a" filter="url(#${p}b6)">林</text><text x="726" y="590" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="700" fill="#ffcf96">林</text><text x="726" y="676" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="700" fill="#ffb06a" filter="url(#${p}b6)">昭</text><text x="726" y="676" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="700" fill="#ffcf96">昭</text></g>`;
    /* 门环 */
    s += `<g transform="translate(830 610)"><circle cx="0" cy="-12" r="14" fill="url(#${p}brass)" stroke="#24150c" stroke-width="4"/><circle cx="0" cy="20" r="32" fill="none" stroke="url(#${p}brass)" stroke-width="10"/></g>`;
    s += `</g>`;
    /* 地面 */
    s += `<rect x="0" y="840" width="1600" height="160" fill="url(#${p}ground)"/>`;
    s += `<g opacity=".55" fill="#1a3a3d"><ellipse cx="720" cy="900" rx="300" ry="38"/><ellipse cx="320" cy="940" rx="220" ry="30"/><ellipse cx="1280" cy="920" rx="260" ry="34"/></g>`;
    s += `<ellipse cx="1050" cy="900" rx="360" ry="60" fill="#ef9a42" opacity=".14" filter="url(#${p}b16)"/>`;
    /* 路灯 */
    s += `<g><rect x="1204" y="190" width="16" height="680" fill="#070d0f"/><path d="M1212 196 Q1212 132 1136 140 L1088 140" fill="none" stroke="#070d0f" stroke-width="14" stroke-linecap="round"/><path d="M1128 140 L1128 180" stroke="#070d0f" stroke-width="6"/></g>`;
    s += `<ellipse cx="1128" cy="238" rx="360" ry="330" fill="url(#${p}lamp)" opacity=".82"/>`;
    s += `<g transform="translate(1128 236)"><path d="M-32 -46 Q0 -62 32 -46 L40 -6 Q0 10 -40 -6Z" fill="#181009" stroke="#4c3521" stroke-width="4"/><path d="M-30 -6 Q0 8 30 -6 L22 28 Q0 40 -22 28Z" fill="#120c08" opacity=".9"/><ellipse cx="0" cy="-8" rx="26" ry="10" fill="#ffd27a"/><path d="M0 -32 Q-14 -10 0 8 Q14 -10 0 -32Z" fill="#fff0b8"/><path d="M-18 28 L-22 44 M18 28 L22 44 M0 36 V52" stroke="#120c08" stroke-width="5" stroke-linecap="round"/></g>`;

    /* 三个纸人：全转过来了 */
    s += `<g class="hook-figures">`;
    s += `<ellipse cx="800" cy="928" rx="150" ry="24" fill="#000" opacity=".55"/><ellipse cx="1030" cy="932" rx="180" ry="26" fill="#000" opacity=".6"/><ellipse cx="1290" cy="930" rx="140" ry="22" fill="#000" opacity=".55"/>`;
    s += paperAt(p, 800, 646, 1.5, 1, { tilt: -5, lantern: true, lit: false });
    s += paperAt(p, 1040, 578, 1.92, 1, { tilt: 2, lantern: true, lit: false });
    s += paperAt(p, 1300, 664, 1.44, 1, { tilt: 8, lantern: true, lit: false });
    s += `</g>`;
    /* 纸人怀里的灯是灭的：黑芯 */
    s += `<g fill="#ffe0a0" opacity=".2"><circle cx="1040" cy="990" r="46"/><circle cx="1300" cy="960" r="36"/></g>`;
    /* 前景左下：翻开的第七页（窗台） */
    s += `<g transform="translate(56 744) rotate(-4)">`;
    s += `<rect x="0" y="0" width="470" height="240" rx="8" fill="#0d0705" opacity=".7"/>`;
    s += `<path d="M18 10 Q120 -8 232 14 Q346 -8 450 10 L466 214 Q350 196 240 220 Q128 198 4 218Z" fill="#2a1b12"/>`;
    s += `<path d="M26 18 Q124 2 232 24 Q342 2 442 18 L456 204 Q346 188 240 210 Q132 188 14 206Z" fill="url(#${p}page)"/>`;
    s += `<path d="M236 22 V208" stroke="#a38a63" stroke-width="4"/>`;
    s += `<g fill="none" stroke="#705a3f" stroke-width="3" opacity=".55"><path d="M44 48 q84 -10 172 6 M46 76 q82 -10 168 6 M48 104 q76 -8 162 6 M48 132 q74 -8 158 6 M52 162 q70 -8 150 6 M262 48 q80 -10 160 4 M264 78 q72 -8 154 4 M264 108 q78 -10 156 4 M266 140 q64 -6 140 6"/></g>`;
    s += `<text x="262" y="52" font-family="${FONT}" font-size="26" font-weight="700" fill="#5a2a1a" opacity=".8">第七页</text>`;
    s += `<g class="hook-writing" font-family="${FONT}" font-weight="700">`;
    s += `<text x="298" y="118" font-size="46" fill="#c2572a" opacity=".5" filter="url(#${p}b6)">白垩村，窑哑了三天</text>`;
    s += `<text x="298" y="118" font-size="46" fill="url(#${p}copper)">白垩村，窑哑了三天</text>`;
    s += `<text x="370" y="184" font-size="30" fill="#8a3a20">—— 顾长庚</text>`;
    s += `</g>`;
    s += `<g transform="translate(430 172) rotate(6)"><rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#9c2c1f" stroke-width="3.5"/><text x="0" y="8" text-anchor="middle" font-family="${FONT}" font-size="20" fill="#9c2c1f">夜</text></g>`;
    s += `</g>`;
    /* 纸人身上落的白垩粉与贴地白雾 */
    s += `<g fill="#eef1ea" opacity=".5">${Array.from({ length: 46 }, function () { const x = 640 + r() * 800, y = 560 + r() * 360; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1 + r() * 3.2).toFixed(1)}" opacity="${(.2 + r() * .5).toFixed(2)}"/>`; }).join('')}</g>`;
    s += `<g filter="url(#${p}b30)" opacity=".42"><ellipse cx="860" cy="930" rx="520" ry="70" fill="#dfe8e0"/><ellipse cx="1320" cy="960" rx="360" ry="54" fill="#d5dfd6"/></g>`;
    /* 雨与雾 */
    s += `<g opacity=".75">${rainSvg(p, 130, 125, 0, 1600, 0, 1000)}</g>`;
    s += `<g filter="url(#${p}b30)" opacity=".55"><ellipse cx="480" cy="860" rx="420" ry="60" fill="#2a5f62"/><ellipse cx="1220" cy="880" rx="420" ry="70" fill="#12363a"/></g>`;
    s += `<ellipse cx="800" cy="1020" rx="900" ry="180" fill="#020608" opacity=".7" filter="url(#${p}b30)"/>`;
    return wrap(s, '0 0 1600 1000', '章末钩子：纸人披着白垩粉，第七页浮出“白垩村，窑哑了三天”');
  };

  /* ══════════════════ 天亮（安全收束） ══════════════════ */
  A.dawn = function () {
    const p = P(), r = rng(1301);
    let s = `<defs>
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38505b"/><stop offset=".35" stop-color="#7a918f"/><stop offset=".62" stop-color="#c9b88f"/><stop offset=".8" stop-color="#e8c58e"/><stop offset="1" stop-color="#7f8d82"/></linearGradient>
      <radialGradient id="${p}sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2c9" stop-opacity=".95"/><stop offset=".35" stop-color="#f6d28f" stop-opacity=".5"/><stop offset="1" stop-color="#f6d28f" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3b40"/><stop offset="1" stop-color="#172528"/></linearGradient>
      <linearGradient id="${p}gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b352c"/><stop offset=".5" stop-color="#6a4432"/><stop offset="1" stop-color="#38251e"/></linearGradient>
      <linearGradient id="${p}ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b756c"/><stop offset=".4" stop-color="#3e4d4c"/><stop offset="1" stop-color="#19272a"/></linearGradient>
      <radialGradient id="${p}puddle" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#f0d7a4" stop-opacity=".85"/><stop offset=".5" stop-color="#9fa78f" stop-opacity=".35"/><stop offset="1" stop-color="#3a5458" stop-opacity=".25"/></radialGradient>
      <filter id="${p}b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="${p}b20" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="${p}b40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}sky)"/>`;
    s += `<circle cx="1120" cy="360" r="420" fill="url(#${p}sun)"/>`;
    /* 云层 */
    s += `<g filter="url(#${p}b20)" opacity=".6"><ellipse cx="360" cy="180" rx="420" ry="46" fill="#d9d2bc"/><ellipse cx="1240" cy="150" rx="380" ry="40" fill="#e7dcc2"/><ellipse cx="820" cy="250" rx="300" ry="26" fill="#f3e4c2"/></g>`;
    /* 远处屋顶 */
    s += `<g fill="#425a5e" opacity=".75"><path d="M0 470 L0 380 Q160 350 310 392 Q450 350 590 400 L590 470Z"/><path d="M1040 470 Q1220 356 1420 392 Q1510 366 1600 380 L1600 470Z"/></g>`;
    s += `<g fill="#2c4348" opacity=".85"><path d="M0 520 L0 446 Q170 414 340 456 Q480 424 620 464 L620 520Z"/><path d="M980 520 Q1160 432 1340 458 Q1480 430 1600 452 L1600 520Z"/></g>`;
    /* 巷尾铁门（安静了） */
    s += `<g>`;
    s += `<rect x="470" y="390" width="100" height="440" fill="#465b5c"/><rect x="1030" y="384" width="100" height="446" fill="#3e5254"/>`;
    s += `<rect x="570" y="420" width="230" height="400" fill="url(#${p}gate)"/><rect x="806" y="420" width="230" height="400" fill="url(#${p}gate)"/>`;
    s += `<rect x="570" y="420" width="466" height="400" fill="none" stroke="#241712" stroke-width="8"/>`;
    [470, 580, 700, 800].forEach(function (y) { s += `<rect x="570" y="${y}" width="466" height="14" fill="#2a1a14" opacity=".8"/>`; });
    s += rivets(131, 5, 3, 614, 500, 92, 122, 7, '#2f1e16');
    s += rustPatches(p, 133, 18, 590, 440, 1020, 820, ['#8a4a2c', '#a05a34', '#6e3a22', '#b06a3e']);
    /* 门缝：安静的暖光 */
    s += `<rect x="798" y="424" width="10" height="396" fill="#120c09"/><rect x="784" y="428" width="8" height="388" fill="#ffdca0" opacity=".38" filter="url(#${p}b8)"/>`;
    /* 门楣、瓦顶、匾额 */
    s += `<rect x="540" y="398" width="526" height="34" fill="#2f211a"/><path d="M380 396 Q800 300 1224 374 L1224 414 Q800 348 380 436Z" fill="url(#${p}roof)"/><path d="M380 436 Q800 348 1224 414 L1218 426 Q800 364 386 450Z" fill="#0f1a1d"/>`;
    s += `<path d="M380 396 Q344 380 322 348 Q366 370 420 376Z" fill="#1a292c"/><path d="M1224 374 Q1262 356 1286 326 Q1240 348 1184 356Z" fill="#1a292c"/>`;
    s += `<rect x="714" y="356" width="160" height="52" rx="4" fill="#231812" stroke="#6a5436" stroke-width="4"/><text x="794" y="393" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#c8ad78" letter-spacing="6">熄炉巷</text>`;
    /* 对联褪色 */
    s += vtext('长明照夜路', 520, 466, 34, `font-family="${FONT}" font-weight="700" fill="#7c3a2a" opacity=".72"`);
    s += vtext('重锈锁归人', 1078, 466, 34, `font-family="${FONT}" font-weight="700" fill="#7c3a2a" opacity=".72"`);
    /* 熄灭的长明灯 */
    s += `<g opacity=".85" transform="translate(1150 430)"><path d="M0 -60 V-24" stroke="#1e1611" stroke-width="4"/><path d="M-22 -24 Q0 -38 22 -24 L26 8 Q0 20 -26 8Z" fill="#241a12" stroke="#4e3a26" stroke-width="3"/><path d="M-18 8 L-22 20 M18 8 L22 20 M0 18 V30" stroke="#1e1611" stroke-width="4"/><g fill="none" stroke="rgba(240,235,225,.35)" stroke-width="3.5" stroke-linecap="round"><path d="M0 -44 q-10 -16 2 -30 q10 -12 0 -26"/></g></g>`;
    /* 门环铜锁 */
    s += `<g transform="translate(930 640)"><circle cx="0" cy="-10" r="12" fill="#7a5a2c"/><circle cx="0" cy="16" r="28" fill="none" stroke="#87622f" stroke-width="9"/></g>`;
    s += `</g>`;
    /* 晨雾与飞鸟 */
    s += `<g filter="url(#${p}b20)" opacity=".65"><ellipse cx="800" cy="640" rx="620" ry="60" fill="#e6dfcc"/><ellipse cx="420" cy="560" rx="360" ry="40" fill="#dbd8c8"/><ellipse cx="1240" cy="580" rx="380" ry="46" fill="#e4d8be"/></g>`;
    s += `<g fill="none" stroke="#2a3c42" stroke-width="3.5" stroke-linecap="round" opacity=".7"><path d="M400 220 q12 -10 24 0 q12 -10 24 0"/><path d="M470 190 q9 -8 18 0 q9 -8 18 0"/><path d="M1180 240 q8 -7 16 0 q8 -7 16 0"/></g>`;
    /* 湿地、台阶、水洼 */
    s += `<rect x="0" y="820" width="1600" height="180" fill="url(#${p}ground)"/>`;
    s += `<rect x="520" y="830" width="570" height="20" fill="#55655f"/><rect x="492" y="850" width="630" height="22" fill="#44554f"/><rect x="520" y="830" width="570" height="4" fill="rgba(255,235,200,.3)"/>`;
    s += `<ellipse cx="380" cy="930" rx="280" ry="48" fill="url(#${p}puddle)"/><ellipse cx="380" cy="926" rx="220" ry="30" fill="none" stroke="rgba(255,245,220,.35)" stroke-width="3"/>`;
    s += `<ellipse cx="1230" cy="946" rx="240" ry="38" fill="url(#${p}puddle)" opacity=".7"/>`;
    s += `<g opacity=".6" fill="#213438"><ellipse cx="700" cy="960" rx="80" ry="8"/><ellipse cx="920" cy="912" rx="60" ry="6"/><ellipse cx="1060" cy="972" rx="90" ry="9"/></g>`;
    s += `<g opacity=".8">${Array.from({ length: 20 }, function () { const x = r() * 1600, y = 840 + r() * 140; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + r() * 4).toFixed(1)}" fill="#f6d7a0" opacity=".35"/>`; }).join('')}</g>`;
    s += `<ellipse cx="800" cy="560" rx="520" ry="260" fill="#ffe2ad" opacity=".16" filter="url(#${p}b40)"/>`;
    return wrap(s, '0 0 1600 1000', '雨停天亮，熄炉巷的铁门安静下来');
  };

  /* ══════════════════ 惊吓特写（别回头） ══════════════════ */
  A.scare = function () {
    const p = P(), r = rng(1401);
    let s = `<defs>
      <radialGradient id="${p}bg" cx="50%" cy="46%" r="60%"><stop offset="0" stop-color="#3a1710"/><stop offset=".45" stop-color="#120b09"/><stop offset="1" stop-color="#030404"/></radialGradient>
      <linearGradient id="${p}skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9cdb8"/><stop offset=".5" stop-color="#a99b86"/><stop offset="1" stop-color="#5c5348"/></linearGradient>
      <linearGradient id="${p}rust" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a4526"/><stop offset=".4" stop-color="#5a2816"/><stop offset=".8" stop-color="#32160d"/><stop offset="1" stop-color="#7a3a20"/></linearGradient>
      <linearGradient id="${p}mask" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c06a3c"/><stop offset=".45" stop-color="#6e331b"/><stop offset="1" stop-color="#26110b"/></linearGradient>
      <radialGradient id="${p}amber" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0c2"/><stop offset=".35" stop-color="#ffb347"/><stop offset=".7" stop-color="#d94a1e" stop-opacity=".6"/><stop offset="1" stop-color="#d94a1e" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}seam" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb05a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff5a2a" stop-opacity=".6"/><stop offset="1" stop-color="#b3271e" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3b2" stop-opacity=".5"/><stop offset="1" stop-color="#1a5c55" stop-opacity="0"/></linearGradient>
      <filter id="${p}b6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${p}b16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="14" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.48  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    </defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}bg)"/>`;
    /* 外圈门框与瓦当 */
    s += `<g fill="#0b0706"><rect x="0" y="0" width="1600" height="90"/><rect x="0" y="0" width="120" height="1000"/><rect x="1480" y="0" width="120" height="1000"/></g>`;
    s += `<g fill="none" stroke="#31160d" stroke-width="8"><path d="M0 90 H1600 M120 0 V1000 M1480 0 V1000"/></g>`;
    s += rivets(141, 8, 1, 160, 44, 180, 0, 18, '#2a130b'); s += rivets(142, 1, 6, 58, 150, 0, 130, 16, '#2a130b'); s += rivets(143, 1, 6, 1540, 150, 0, 130, 16, '#2a130b');
    /* 背后巨大锈轮/门环 */
    s += `<g opacity=".55" transform="translate(800 520)"><circle r="430" fill="none" stroke="#3d1b10" stroke-width="46"/><circle r="430" fill="none" stroke="#8a4225" stroke-width="10" stroke-dasharray="40 120"/><circle r="360" fill="none" stroke="#2a120b" stroke-width="18"/></g>`;
    /* 头部底形 */
    s += `<ellipse cx="800" cy="520" rx="410" ry="470" fill="#1c0d08"/>`;
    /* 左半人脸（顾伯） */
    s += `<path d="M800 84 C650 84 510 190 490 380 C474 520 520 690 618 800 C680 868 744 900 800 904 Z" fill="url(#${p}skin)"/>`;
    /* 皱纹与阴影 */
    s += `<g fill="none" stroke="#5c5044" stroke-linecap="round" opacity=".55"><path d="M560 262 Q660 232 786 264" stroke-width="9"/><path d="M590 302 Q680 286 780 306" stroke-width="5"/><path d="M520 470 Q560 520 600 610" stroke-width="6"/><path d="M566 646 Q620 700 688 716" stroke-width="7"/><path d="M610 754 Q684 782 752 770" stroke-width="6"/><path d="M540 390 Q580 366 618 388" stroke-width="5"/></g>`;
    s += `<path d="M500 420 C520 390 620 380 678 420 C690 520 666 606 602 646 C540 626 500 540 500 420Z" fill="#6e6254" opacity=".38"/>`;
    /* 左眼：瞪大 */
    s += `<ellipse cx="620" cy="446" rx="78" ry="52" fill="#17100c" opacity=".7"/>`;
    s += `<path d="M540 446 Q618 392 700 446 Q620 502 540 446Z" fill="#efe4cf" stroke="#2a1a12" stroke-width="7"/>`;
    s += `<circle cx="626" cy="446" r="34" fill="#5f7468"/><circle cx="626" cy="446" r="34" fill="none" stroke="#2d3b34" stroke-width="5"/><circle cx="626" cy="446" r="14" fill="#0a0705"/><circle cx="614" cy="432" r="8" fill="#fff8e6" opacity=".9"/>`;
    s += `<g fill="none" stroke="#b13a2a" stroke-width="3.4" opacity=".7" stroke-linecap="round"><path d="M556 446 l22 6 M572 466 l20 -8 M690 448 l-20 8 M674 426 l-18 8 M692 462 l-14 -6"/></g>`;
    /* 左眉、鼻、半张嘴、胡须 */
    s += `<path d="M532 388 Q616 356 702 396" fill="none" stroke="#d8d3c8" stroke-width="14" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M760 440 Q744 530 732 600 Q746 634 792 630" fill="none" stroke="#5a4f44" stroke-width="9" stroke-linecap="round" opacity=".7"/>`;
    s += `<path d="M690 722 Q744 702 800 716 L800 806 Q736 800 696 752Z" fill="#120907" stroke="#3a2620" stroke-width="6"/>`;
    s += `<path d="M708 738 Q752 726 792 738" fill="none" stroke="#d8d3c8" stroke-width="12" stroke-linecap="round" opacity=".75"/>`;
    s += `<path d="M690 812 Q740 838 800 834" fill="none" stroke="#d8d3c8" stroke-width="16" stroke-linecap="round" opacity=".8"/>`;
    /* 左眼流下的锈泪 */
    s += `<path d="M602 498 C590 560 606 620 588 700 C580 730 588 752 582 780" fill="none" stroke="#8f3a20" stroke-width="10" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M640 502 C648 546 636 588 646 630" fill="none" stroke="#b5532c" stroke-width="7" stroke-linecap="round" opacity=".75"/>`;
    /* 右半：锈铁面甲 */
    s += `<path d="M800 84 C950 84 1086 184 1110 372 C1128 512 1080 692 986 804 C926 872 864 902 800 904 Z" fill="url(#${p}mask)"/>`;
    s += `<g filter="url(#${p}rough)" opacity=".65"><path d="M800 84 C950 84 1086 184 1110 372 C1128 512 1080 692 986 804 C926 872 864 902 800 904 Z" fill="#a04a24"/></g>`;
    /* 甲片分层 */
    s += `<g fill="none" stroke="#2e130a" stroke-width="9" opacity=".85"><path d="M812 180 Q940 170 1082 260"/><path d="M812 288 Q960 286 1102 360"/><path d="M820 560 Q960 582 1104 536"/><path d="M836 664 Q960 692 1068 646"/><path d="M860 770 Q956 788 1020 754"/></g>`;
    s += `<g fill="none" stroke="rgba(240,170,110,.25)" stroke-width="4"><path d="M840 200 Q960 198 1070 274"/><path d="M840 310 Q962 310 1088 376"/></g>`;
    /* 铆钉 */
    s += rivets(145, 4, 5, 870, 200, 62, 140, 11, '#2d140b');
    /* 右眼：燃烧的竖瞳 */
    s += `<ellipse cx="986" cy="446" rx="118" ry="92" fill="url(#${p}amber)" opacity=".92" filter="url(#${p}b16)"/>`;
    s += `<path d="M894 446 Q988 378 1082 446 Q986 514 894 446Z" fill="#180b07" stroke="#3a170c" stroke-width="9"/>`;
    s += `<path d="M912 446 Q988 396 1064 446 Q986 496 912 446Z" fill="#ffd27a"/>`;
    s += `<ellipse cx="992" cy="446" rx="17" ry="40" fill="#160805"/><ellipse cx="992" cy="446" rx="8" ry="30" fill="#3a0e06"/>`;
    s += `<circle cx="956" cy="432" r="7" fill="#fff6d8" opacity=".85"/>`;
    /* 右脸锈泪与面甲裂纹 */
    s += `<g fill="none" stroke="#2f9a8a" stroke-width="9" stroke-linecap="round" opacity=".7"><path d="M1010 510 C1030 566 1010 620 1034 686"/><path d="M946 512 C952 560 942 606 950 650"/></g>`;
    s += `<g fill="none" stroke="#1a0b07" stroke-width="7" stroke-linecap="round"><path d="M1080 500 l-42 30 l24 36 l-36 28"/><path d="M918 660 l30 22 l-18 30"/></g>`;
    /* 中缝：裂开的门缝与光 */
    s += `<rect x="788" y="40" width="24" height="920" fill="#0a0504"/>`;
    s += `<ellipse cx="800" cy="500" rx="130" ry="420" fill="url(#${p}seam)" opacity=".75" filter="url(#${p}b16)"/>`;
    s += `<path d="M792 60 L808 160 L790 250 L812 352 L794 450 L814 548 L792 650 L812 742 L794 838 L806 940" fill="none" stroke="#ff8a45" stroke-width="7" stroke-linecap="round" opacity=".85"/>`;
    s += `<path d="M798 60 L802 940" stroke="#ffd9a0" stroke-width="2.5" opacity=".8"/>`;
    /* 牙关般的门齿（下半部） */
    s += `<g fill="#2a160e" stroke="#0a0504" stroke-width="5">`;
    for (let i = 0; i < 6; i++) s += `<rect x="${760 + i * 26}" y="836" width="20" height="${34 + (i % 2) * 12}" rx="3"/>`;
    s += `</g>`;
    /* 头顶门神冠与符纸 */
    s += `<g><path d="M540 120 Q800 20 1060 120 L1050 170 Q800 86 550 170Z" fill="#2a140c" stroke="#5e2c16" stroke-width="8"/>`;
    s += `<path d="M640 96 L660 34 L700 88 L740 20 L800 82 L860 20 L900 88 L940 34 L960 96" fill="#3a1a0f" stroke="#7a3a1e" stroke-width="7" stroke-linejoin="round"/>`;
    s += rivets(146, 5, 1, 620, 122, 90, 0, 12, '#5c2c16'); s += `</g>`;
    /* 左右垂下的黄符 */
    s += `<g transform="translate(210 150) rotate(4)"><rect x="-34" y="0" width="68" height="270" fill="#c7a655" opacity=".9"/><g fill="none" stroke="#8e2c1e" stroke-width="6" stroke-linecap="round"><path d="M0 24 v40 M-18 44 h36 M-16 74 q16 18 0 34 M16 74 q-16 18 0 34 M0 134 v38 M-16 152 h32 M-10 188 q10 16 20 0 M0 216 v36"/></g></g>`;
    s += `<g transform="translate(1390 170) rotate(-5)"><rect x="-34" y="0" width="68" height="250" fill="#b8944a" opacity=".85"/><g fill="none" stroke="#8e2c1e" stroke-width="6" stroke-linecap="round"><path d="M0 26 v36 M-16 44 h32 M-14 72 q14 16 0 30 M14 72 q-14 16 0 30 M0 128 v36 M-14 146 h28 M0 192 v34"/></g></g>`;
    /* 前景暗角与锈屑 */
    s += `<g opacity=".85">${rustSpecks(147, 90, 0, 0, 1600, 1000)}</g>`;
    s += `<rect x="0" y="0" width="1600" height="1000" fill="none"/>`;
    s += `<ellipse cx="800" cy="520" rx="880" ry="560" fill="none" stroke="#050303" stroke-width="190" opacity=".72"/>`;
    return wrap(s, '0 0 1600 1000', '锈蚀守门人的脸：半张人脸，半张锈面');
  };

  /* ══════════════════ 试剂瓶（UI 小图） ══════════════════ */
  A.bottleSVG = function (key) {
    const R = (H.data && H.data.reagents[key]) || { color: 'clear', f: key };
    const p = P();
    let liquid = '', extra = '';
    if (key === 'Fe') {
      extra = `<rect x="17" y="52" width="30" height="30" rx="5" fill="#2e3237"/><g fill="#4b5057"><circle cx="24" cy="58" r="3"/><circle cx="34" cy="64" r="3.6"/><circle cx="42" cy="56" r="2.6"/><circle cx="28" cy="72" r="3"/><circle cx="40" cy="74" r="3.4"/></g><rect x="24" y="12" width="16" height="14" fill="#7a6a52" opacity=".6"/>`;
    } else {
      const col = { clear: 'rgba(185,230,235,.26)', blue: '#2e7cc4', green: '#7fb89d', yellow: '#dcc57c' }[R.color] || 'rgba(185,230,235,.26)';
      liquid = `<path d="M19 50 Q18 76 26 80 L38 80 Q46 76 45 50Z" fill="${col}"/><path d="M19 50 Q32 45 45 50" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2"/>`;
      if (R.color === 'clear') liquid += `<path d="M22 56 Q22 76 30 79" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    return `<svg class="bottle-svg" viewBox="0 0 64 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
      <linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(225,245,245,.35)"/><stop offset=".5" stop-color="rgba(150,195,200,.12)"/><stop offset="1" stop-color="rgba(20,40,45,.35)"/></linearGradient>
    </defs>
    <rect x="24" y="12" width="16" height="18" fill="rgba(190,225,230,.2)"/><rect x="21" y="5" width="22" height="11" rx="3" fill="#8a6c46"/><rect x="23" y="4" width="18" height="4" rx="2" fill="#b89464"/>
    <rect x="15" y="27" width="34" height="62" rx="9" fill="url(#${p}g)" stroke="rgba(210,240,240,.55)" stroke-width="2"/>
    ${liquid}${extra}
    <rect x="21" y="46" width="22" height="22" rx="2" fill="#e9dfc6" opacity=".9"/><path d="M24 53 h16 M24 59 h11" stroke="#6a5a44" stroke-width="2" opacity=".65"/>
    <path d="M21 34 Q22 62 24 80" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  };

  /* ══════════════════ 线描小图标 ══════════════════ */
  const ICONS = {
    lamp: '<path d="M12 3v3M7 8h10l2 5H5zM12 13v5M8 21h8"/><path d="M12 5c-1.5 1.6-1.5 3 0 4 1.5-1 1.5-2.4 0-4z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
    paper: '<circle cx="12" cy="8" r="4"/><path d="M7 12l-2 8h14l-2-8M10 8h.01M14 8h.01M9 12c1 1 5 1 6 0"/>',
    puddle: '<path d="M3 16c3-2 6-2 9 0s6 2 9 0M6 20c2-1 4-1 6 0s4 1 6 0"/><path d="M12 4c-1 2.5-2.5 4-2.5 6a2.5 2.5 0 0 0 5 0c0-2-1.5-3.5-2.5-6z"/>',
    rust: '<path d="M4 6l16 2-2 12-14-2z"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="11" r="1.2" fill="currentColor" stroke="none"/><path d="M7 15l4 1M12 16l5-1"/>',
    drop: '<path d="M12 3c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
    tablet: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z"/>',
    note: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
    mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    hint: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    hand: '<path d="M8 12V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2 7-6 7-3 0-5-2-7-5l-2-3a1.5 1.5 0 0 1 2.6-1.4L8 15"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    rewind: '<path d="M4 5v6h6M4.6 11a8 8 0 1 1 1.8 7"/>',
    voice: '<path d="M4 9v6h3l4.2 3.6V5.4L7 9z"/><path d="M14.6 9.2a4 4 0 0 1 0 5.6M17.4 6.6a7.6 7.6 0 0 1 0 10.8"/>',
    voiceOff: '<path d="M4 9v6h3l4.2 3.6V5.4L7 9z"/><path d="M15 9.5l5 5M20 9.5l-5 5"/>',
    music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    musicOff: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><path d="M3 3l18 18"/>',
    chapters: '<path d="M4 5h9M4 10h9M4 15h6"/><path d="M15.5 12.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM17 13l2.5-2.2M15 20h5"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/><path d="M8 13h8"/>'
  };
  A.icon = function (name) {
    return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.note}</svg>`;
  };
})();
