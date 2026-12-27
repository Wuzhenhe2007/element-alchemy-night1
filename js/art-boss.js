/* 恐怖试玩章 · Boss「铜锈守门人」三阶段 + 安息相（手写 SVG） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const U = A._util;
  const { P, rng, vtext, rustPatches, rustSpecks, rivets } = U;
  const FONT = 'KaiTi,STKaiti,STSong,serif';
  const CX = 800;

  function shadePaths(p) {
    return `
      <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05090b"/><stop offset=".55" stop-color="#0d1214"/><stop offset="1" stop-color="#030506"/></linearGradient>
      <linearGradient id="${p}wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#17100d"/><stop offset=".5" stop-color="#2a1811"/><stop offset="1" stop-color="#120c0a"/></linearGradient>
      <linearGradient id="${p}arch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060809"/><stop offset=".5" stop-color="#101416"/><stop offset="1" stop-color="#050708"/></linearGradient>
      <linearGradient id="${p}doorleaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e0a"/><stop offset=".5" stop-color="#2c1710"/><stop offset="1" stop-color="#120907"/></linearGradient>
      <linearGradient id="${p}rustA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b85c30"/><stop offset=".45" stop-color="#8a3f22"/><stop offset="1" stop-color="#4a1f12"/></linearGradient>
      <linearGradient id="${p}rustB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f4223"/><stop offset=".55" stop-color="#612a16"/><stop offset="1" stop-color="#35140c"/></linearGradient>
      <linearGradient id="${p}rustC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d07a44"/><stop offset=".4" stop-color="#9a4826"/><stop offset="1" stop-color="#572413"/></linearGradient>
      <linearGradient id="${p}iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4c5a63"/><stop offset=".35" stop-color="#2a343b"/><stop offset=".75" stop-color="#161c21"/><stop offset="1" stop-color="#0c1114"/></linearGradient>
      <linearGradient id="${p}ironL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d7f89"/><stop offset=".4" stop-color="#39454d"/><stop offset="1" stop-color="#13191d"/></linearGradient>
      <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2bd75"/><stop offset=".45" stop-color="#93703a"/><stop offset="1" stop-color="#4c3618"/></linearGradient>
      <linearGradient id="${p}copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd09a"/><stop offset=".35" stop-color="#e8844a"/><stop offset=".75" stop-color="#a34526"/><stop offset="1" stop-color="#5c2112"/></linearGradient>
      <linearGradient id="${p}bloodArmor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2c1e"/><stop offset=".45" stop-color="#481510"/><stop offset="1" stop-color="#1e0807"/></linearGradient>
      <linearGradient id="${p}bloodMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b22b20" stop-opacity=".75"/><stop offset=".55" stop-color="#7a1614" stop-opacity=".5"/><stop offset="1" stop-color="#3a090a" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0cfb4"/><stop offset=".55" stop-color="#b59f84"/><stop offset="1" stop-color="#6e5e4e"/></linearGradient>
      <linearGradient id="${p}skinRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6bfa8"/><stop offset=".55" stop-color="#b17f6d"/><stop offset="1" stop-color="#6a3a32"/></linearGradient>
      <linearGradient id="${p}hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4e0d8"/><stop offset="1" stop-color="#8e8b86"/></linearGradient>
      <linearGradient id="${p}spirit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d0" stop-opacity=".95"/><stop offset=".55" stop-color="#f3c885" stop-opacity=".72"/><stop offset="1" stop-color="#9ed8c8" stop-opacity=".25"/></linearGradient>
      <linearGradient id="${p}copperLine" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a3a20"/><stop offset=".6" stop-color="#d97745"/><stop offset="1" stop-color="#ffd2a0"/></linearGradient>
      <radialGradient id="${p}fire" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".22" stop-color="#ffc464"/><stop offset=".55" stop-color="#ff7a2a" stop-opacity=".75"/><stop offset="1" stop-color="#c42e1a" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}bloodGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff7a5a" stop-opacity=".85"/><stop offset=".4" stop-color="#c42a20" stop-opacity=".45"/><stop offset="1" stop-color="#5a0e0e" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}amber" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff4cc"/><stop offset=".3" stop-color="#ffb54a"/><stop offset=".7" stop-color="#d94a1e" stop-opacity=".7"/><stop offset="1" stop-color="#d94a1e" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}calmGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3d4" stop-opacity=".9"/><stop offset=".4" stop-color="#f0c07c" stop-opacity=".45"/><stop offset="1" stop-color="#f0c07c" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}tealGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7fe0cf" stop-opacity=".55"/><stop offset="1" stop-color="#7fe0cf" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}slash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#ff8a45" stop-opacity=".2"/></linearGradient>
      <filter id="${p}b4" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="${p}b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter>
      <filter id="${p}b24" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="${p}blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.6"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="17" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.24  0 0 0 0 0.12  0 0 0 .62 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    `;
  }

  function studCircle(x, y, r, fill, glow) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || 'url(#brass)'}" stroke="#1a0f09" stroke-width="3"/><circle cx="${x - r * .3}" cy="${y - r * .32}" r="${r * .32}" fill="rgba(255,236,200,.35)"/>${glow ? `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="url(#${glow})" opacity=".7"/>` : ''}`;
  }

  function bigPanel(p, side, ph) {
    const isL = side === 'L';
    const tx = isL ? 0 : 1180, sx = isL ? 1 : -1;
    let g = `<g transform="translate(${tx} 0) scale(${sx} 1)">`;
    g += `<rect x="0" y="36" width="440" height="900" fill="url(#${p}doorleaf)" stroke="#080403" stroke-width="10"/>`;
    g += `<rect x="16" y="52" width="408" height="868" fill="none" stroke="rgba(190,120,75,.18)" stroke-width="3"/>`;
    g += `<g fill="none" stroke="#090504" stroke-width="5" opacity=".8"><path d="M0 230 H440 M0 440 H440 M0 650 H440 M220 36 V936"/></g>`;
    const studFill = ph === 'calm' ? '#5b7a70' : 'url(#' + p + 'brass)';
    for (let c = 0; c < 5; c++) for (let r = 0; r < 7; r++) {
      const x = 54 + c * 84, y = 112 + r * 124;
      if (Math.abs(x - 140) < 50 && Math.abs(y - 570) < 70) continue;
      g += `<circle cx="${x}" cy="${y}" r="15" fill="${studFill}" stroke="#120a07" stroke-width="4"/><circle cx="${x - 4}" cy="${y - 5}" r="4.5" fill="rgba(255,230,190,.3)"/>`;
    }
    /* 兽首门环 */
    g += `<g transform="translate(140 570)"><circle r="56" fill="#120b08" stroke="#3a2517" stroke-width="5"/><circle cx="-22" cy="-14" r="7" fill="${ph === 'calm' ? '#4f7a70' : '#ffb347'}"/><circle cx="22" cy="-14" r="7" fill="${ph === 'calm' ? '#4f7a70' : '#ffb347'}"/><path d="M-36 8 Q0 32 36 8" fill="none" stroke="#3a2517" stroke-width="6"/><path d="M-16 20 l-6 22 M16 20 l6 22" stroke="#9c8c74" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="78" r="44" fill="none" stroke="${studFill}" stroke-width="13"/><circle cx="0" cy="78" r="44" fill="none" stroke="rgba(50,150,135,.4)" stroke-width="5" stroke-dasharray="26 22"/></g>`;
    /* 锈斑与铜绿 */
    g += rustPatches(p, isL ? 211 : 212, 14, 14, 560, 426, 910, ph === 'calm' ? ['#2f7f72', '#256b62', '#b06a40', '#3d9486'] : ['#8a3b20', '#6b2a16', '#ad5630', '#3d8f82']);
    if (ph === 'calm') g += `<g fill="none" stroke="#3fa393" stroke-width="10" stroke-linecap="round" opacity=".4"><path d="M60 880 C90 780 66 700 110 610 C140 548 110 480 160 420"/><path d="M330 890 C300 800 340 730 310 650"/></g>`;
    /* 黄符 */
    g += `<g transform="translate(310 300) rotate(${isL ? 4 : -4})"><rect x="-26" y="0" width="52" height="150" fill="#c2a154" opacity=".8"/><g fill="none" stroke="#8e2c1e" stroke-width="4" stroke-linecap="round"><path d="M0 14 v24 M-11 26 h22 M-10 44 q10 12 0 22 M10 44 q-10 12 0 22 M0 74 v26 M-9 84 h18 M0 114 v22"/></g></g>`;
    g += `</g>`;
    return g;
  }

  function copperTree(p, x, y, ang, len, depth, rnd) {
    if (depth <= 0 || len < 8) return '';
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    const mx = (x + x2) / 2 + (rnd() - .5) * len * .35, my = (y + y2) / 2 + (rnd() - .5) * len * .35;
    let s = `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="url(#${p}copperLine)" stroke-width="${(depth * 2.1 + 1).toFixed(1)}" stroke-linecap="round" opacity="${(.45 + depth * .08).toFixed(2)}"/>`;
    if (rnd() > 0.45) s += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${(2 + rnd() * 4).toFixed(1)}" fill="#ffcf9a" opacity=".55"/>`;
    const n = depth > 3 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const a2 = ang + (i - (n - 1) / 2) * (0.55 + rnd() * 0.35) + (rnd() - .5) * 0.22;
      s += copperTree(p, x2, y2, a2, len * (0.68 + rnd() * 0.16), depth - 1, rnd);
    }
    return s;
  }

  function backdrop(p, ph, rnd) {
    let s = `<rect width="1600" height="1000" fill="url(#${p}bg)"/>`;
    /* 远墙 */
    s += `<rect x="390" y="40" width="820" height="880" fill="url(#${p}wall)"/>`;
    s += `<g opacity=".55">${rustPatches(p, ph === 'calm' ? 301 : 302, 22, 0, 40, 1600, 900, ph === 'blood' ? ['#5c1c15', '#7a241a', '#3a0f0c', '#a03624'] : ['#162a2c', '#1c3336', '#3a1c12', '#2b1210'])}</g>`;
    /* 神龛拱门 */
    s += `<path d="M420 910 L420 340 Q420 70 800 70 Q1180 70 1180 340 L1180 910 Z" fill="#170d09" stroke="#3b2417" stroke-width="14"/>`;
    s += `<path d="M466 910 L466 346 Q466 112 800 112 Q1134 112 1134 346 L1134 910 Z" fill="url(#${p}arch)"/>`;
    /* 拱内壁的旧彩绘与铜锈 */
    s += `<g fill="none" stroke="#3a4a46" stroke-width="2" opacity=".5"><path d="M486 900 V350 Q486 132 800 132 Q1114 132 1114 350 V900"/><path d="M506 900 V356 Q506 152 800 152 Q1094 152 1094 356 V900"/></g>`;
    s += `<g opacity=".5">${rustPatches(p, 305, 16, 470, 100, 1130, 880, ph === 'calm' ? ['#2a6f66', '#3a877b', '#7a4a2e', '#1f5a54'] : ['#4a1c13', '#6e2a1a', '#1b3436', '#2e7470'])}</g>`;
    /* 后壁法轮般的圆光 */
    s += `<g transform="translate(800 360)" opacity="${ph === 'blood' ? '.85' : '.5'}"><circle r="270" fill="none" stroke="${ph === 'blood' ? '#a03a28' : '#6a5434'}" stroke-width="10"/><circle r="232" fill="none" stroke="${ph === 'blood' ? '#c25a3a' : '#4a3c28'}" stroke-width="4" stroke-dasharray="26 18"/><circle r="300" fill="none" stroke="${ph === 'blood' ? '#7a2a20' : '#3e3222'}" stroke-width="3" stroke-dasharray="8 22"/></g>`;
    /* 大幡：守夜 / 听名 */
    s += `<g opacity=".9"><path d="M60 0 H190 L176 470 L146 430 L124 482 L104 436 L76 470Z" fill="${ph === 'blood' ? '#4a100e' : '#23140f'}" stroke="#0b0605" stroke-width="5"/><path d="M72 80 H178 M70 440 H180" stroke="rgba(210,160,90,.2)" stroke-width="4"/>${vtext('守夜', 125, 168, 74, `font-family="${FONT}" font-weight="700" fill="${ph === 'calm' ? '#7fb8a8' : '#b9925a'}" opacity=".62"`)}<path d="M1420 0 H1550 L1534 470 L1508 432 L1488 482 L1466 436 L1436 470Z" fill="${ph === 'blood' ? '#4a100e' : '#23140f'}" stroke="#0b0605" stroke-width="5"/>${vtext('听名', 1484, 168, 74, `font-family="${FONT}" font-weight="700" fill="${ph === 'calm' ? '#7fb8a8' : '#b9925a'}" opacity=".62"`)}</g>`;
    /* 两侧巨大门板 */
    s += bigPanel(p, 'L', ph) + bigPanel(p, 'R', ph);
    /* 地面 */
    s += `<path d="M0 900 L1600 900 L1600 1000 L0 1000Z" fill="#060a0c"/>`;
    s += `<path d="M0 900 H1600" stroke="#3a2a1e" stroke-width="5" opacity=".7"/>`;
    s += `<ellipse cx="800" cy="932" rx="430" ry="62" fill="#000" opacity=".65"/>`;
    /* 台阶 */
    s += `<path d="M380 900 L1220 900 L1260 936 L340 936Z" fill="#141a1c" stroke="#070a0b" stroke-width="5"/><path d="M340 936 L1260 936 L1300 976 L300 976Z" fill="#0d1214" stroke="#050708" stroke-width="5"/>`;
    /* 两侧白烛 */
    function candles(x, y, sc) {
      return `<g transform="translate(${x} ${y}) scale(${sc})">
        <ellipse cx="0" cy="4" rx="120" ry="34" fill="url(#${p}calmGlow)" opacity=".5"/>
        <rect x="-58" y="-74" width="18" height="76" rx="4" fill="#d9cdb4"/><path d="M-49 -88 Q-42 -102 -49 -114 Q-56 -102 -49 -88Z" fill="#ffd27a"/><circle cx="-49" cy="-94" r="30" fill="url(#${p}amber)" opacity=".75"/>
        <rect x="-26" y="-46" width="22" height="48" rx="4" fill="#c8bca2"/><path d="M-15 -58 Q-8 -72 -15 -84 Q-22 -72 -15 -58Z" fill="#ffd27a"/><circle cx="-15" cy="-64" r="32" fill="url(#${p}amber)" opacity=".75"/>
        <rect x="16" y="-84" width="20" height="86" rx="4" fill="#e1d5bd"/><path d="M26 -98 Q34 -112 26 -126 Q18 -112 26 -98Z" fill="#ffe0a0"/><circle cx="26" cy="-104" r="34" fill="url(#${p}amber)" opacity=".8"/>
        <rect x="46" y="-50" width="16" height="52" rx="4" fill="#bfb298"/><circle cx="54" cy="-54" r="20" fill="url(#${p}amber)" opacity=".55"/>
      </g>`;
    }
    s += candles(360, 904, 1.12) + candles(1240, 906, 1.12);
    return s;
  }

  /* ───────── 相一：锈甲相 ───────── */
  function lamellarRows(p, cx, top, rows, w0, shrink) {
    let s = '';
    for (let r = 0; r < rows; r++) {
      const y = top + r * 55, w = w0 - r * shrink, x0 = cx - w / 2, n = 5;
      const sag = 26;
      const topArc = `M${x0} ${y} Q${cx} ${y + sag} ${x0 + w} ${y}`;
      const botArc = `Q${cx} ${y + sag + 58} ${x0 + w} ${y + 58}`;
      s += `<path d="M${x0} ${y} Q${cx} ${y + sag} ${x0 + w} ${y} L${x0 + w} ${y + 58} Q${cx} ${y + sag + 58} ${x0} ${y + 58} Z" fill="url(#${p}${r % 2 ? 'rustB' : 'rustA'})" stroke="#27110a" stroke-width="5"/>`;
      s += `<path d="${topArc}" fill="none" stroke="rgba(255,196,130,.22)" stroke-width="4"/>`;
      for (let c = 1; c < n; c++) {
        const t = c / n, x = x0 + w * t, yy = y + sag * 2 * t * (1 - t) * 1.0;
        s += `<path d="M${x.toFixed(1)} ${yy.toFixed(1)} L${x.toFixed(1)} ${(yy + 58).toFixed(1)}" stroke="#2a120b" stroke-width="4" opacity=".8"/>`;
        s += `<circle cx="${(x - 12).toFixed(1)}" cy="${(yy + 16).toFixed(1)}" r="5" fill="rgba(255,210,160,.28)"/><circle cx="${(x + 12).toFixed(1)}" cy="${(yy + 16).toFixed(1)}" r="4" fill="#2a120b"/>`;
      }
      s += `<path d="M${x0 + 18} ${y + 34} q${w * .18} 14 ${w * .34} 14 M${cx + 20} ${y + 42} q${w * .14} 8 ${w * .28} 4" fill="none" stroke="rgba(255,180,110,.28)" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
    }
    return s;
  }
  function beastPauldron(p, side) {
    const isL = side === 'L';
    const tx = isL ? 556 : 1044, sx = isL ? 1 : -1;
    return `<g transform="translate(${tx} 356) scale(${sx} 1)">
      <ellipse cx="0" cy="8" rx="146" ry="106" fill="url(#${p}rustB)" stroke="#24100a" stroke-width="7"/>
      <path d="M-146 6 C-136 -84 -54 -132 26 -122 C104 -112 150 -58 146 10 C108 -22 40 -44 -34 -32 C-86 -24 -122 -8 -146 6Z" fill="url(#${p}rustA)" stroke="#2a120b" stroke-width="6"/>
      <path d="M-118 -18 C-94 -74 -28 -102 28 -90 C82 -78 112 -42 122 -4" fill="none" stroke="rgba(255,190,120,.26)" stroke-width="6"/>
      <path d="M-102 -40 C-72 -66 -24 -74 20 -62" fill="none" stroke="#2a120b" stroke-width="5" opacity=".8"/>
      <!-- 兽面 -->
      <path d="M-84 6 C-70 -30 -28 -46 0 -38 C30 -46 74 -30 88 8 C74 44 36 62 0 56 C-36 62 -74 44 -84 6Z" fill="#2e140c" stroke="#7a3c20" stroke-width="5"/>
      <path d="M-64 -14 L-28 -4 L-40 10 Z" fill="#ffb347"/><path d="M64 -14 L28 -4 L40 10 Z" fill="#ffb347"/>
      <circle cx="-46" cy="-4" r="8" fill="#1a0b06"/><circle cx="46" cy="-4" r="8" fill="#1a0b06"/>
      <path d="M-16 -8 L0 10 L16 -8 L8 26 L-8 26 Z" fill="url(#${p}brass)" stroke="#1c100a" stroke-width="4"/>
      <path d="M-40 30 L-26 50 L-14 32 M40 30 L26 50 L14 32" fill="#d9c9a8" stroke="#2a160c" stroke-width="3"/>
      <path d="M-22 42 Q0 54 22 42" fill="none" stroke="#a4763e" stroke-width="7" stroke-linecap="round"/>
      <circle cx="0" cy="72" r="30" fill="none" stroke="url(#${p}brass)" stroke-width="10"/>
      <!-- 铜绿 -->
      <g fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".65"><path d="M-128 18 C-112 46 -84 62 -50 68"/><path d="M116 -6 C102 30 84 44 56 52"/><path d="M-58 74 q10 26 2 44"/></g>
      <g fill="#8fe0cf"><circle cx="-112" cy="34" r="5"/><circle cx="-36" cy="96" r="5"/><circle cx="98" cy="30" r="4"/></g>
    </g>`;
  }
  function phaseShell(p, rnd) {
    let s = `<g class="boss-figure boss-shell">`;
    /* 背光 */
    s += `<ellipse cx="800" cy="500" rx="480" ry="430" fill="url(#${p}bloodGlow)" opacity=".25"/>`;
    /* 脚 */
    s += `<path d="M640 690 C610 760 596 840 590 912 L748 924 C752 850 746 770 740 700 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="7"/>`;
    s += `<path d="M960 690 C990 760 1004 840 1010 912 L852 924 C848 850 854 770 860 700 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="7"/>`;
    s += `<path d="M600 892 Q670 866 748 896 L756 930 Q680 946 590 920Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="6"/><path d="M1000 892 Q930 866 852 896 L844 930 Q920 946 1010 920Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="6"/>`;
    s += `<g fill="none" stroke="#2a110a" stroke-width="5"><path d="M606 806 Q670 836 748 806 M1010 806 Q950 836 852 806 M620 864 Q680 884 746 862 M980 864 Q920 884 854 862"/></g>`;
    /* 膝甲 */
    s += `<path d="M630 706 Q686 648 746 706 L732 778 Q688 798 644 778Z" fill="url(#${p}rustC)" stroke="#24100a" stroke-width="6"/><path d="M970 706 Q914 648 854 706 L868 778 Q912 798 956 778Z" fill="url(#${p}rustC)" stroke="#24100a" stroke-width="6"/>`;
    s += `<g fill="#3b1a0f">${[[668, 706], [710, 700], [690, 748], [880, 700], [920, 706], [900, 748]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="6"/>`).join('')}</g>`;
    /* 裙甲七片 */
    let strips = '';
    for (let i = 0; i < 7; i++) {
      const cx = 566 + i * 78, top = 618, bot = 724 + (i % 2) * 34, w = 66;
      strips += `<path d="M${cx - w / 2} ${top} L${cx + w / 2} ${top} L${cx + w / 2 - 8} ${bot} L${cx} ${bot + 34} L${cx - w / 2 + 8} ${bot} Z" fill="url(#${p}${i % 2 ? 'rustA' : 'rustB'})" stroke="#24100a" stroke-width="5"/>`;
      strips += `<path d="M${cx - w / 2 + 8} ${top + 14} H${cx + w / 2 - 8}" stroke="rgba(255,190,120,.25)" stroke-width="4"/>`;
      strips += `<circle cx="${cx - 14}" cy="${top + 32}" r="5" fill="rgba(255,210,160,.3)"/><circle cx="${cx + 14}" cy="${top + 32}" r="5" fill="#2a120b"/>`;
      strips += `<path d="M${cx - 12} ${top + 50} l6 34 M${cx + 14} ${top + 58} l-4 24" stroke="#3aa898" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
    }
    s += `<path d="M600 606 L1000 606 L1030 696 L570 696 Z" fill="#2e150d" stroke="#1c0c08" stroke-width="6"/>` + strips;
    /* 躯干 */
    s += `<path d="M590 380 C560 452 578 552 618 652 L982 652 C1022 552 1040 452 1010 380 C936 330 664 330 590 380 Z" fill="url(#${p}rustB)" stroke="#1e0d08" stroke-width="8"/>`;
    s += lamellarRows(p, 800, 398, 4, 420, 24);
    /* 甲缝里的暗火 */
    s += `<g fill="none" stroke="#ff8a3a" stroke-linecap="round" opacity=".75" class="boss-cracks"><path d="M612 480 l26 14 l-8 24 l22 18" stroke-width="6"/><path d="M988 500 l-24 12 l6 26 l-20 18" stroke-width="5"/><path d="M700 640 l16 -24 l-8 -22 M900 640 l-14 -20 l10 -24" stroke-width="5"/></g>`;
    /* 胸口铜环 */
    s += `<circle cx="800" cy="535" r="118" fill="url(#${p}bloodGlow)" opacity=".4"/>`;
    s += `<g transform="translate(800 505)"><path d="M-76 -10 C-70 -52 -30 -66 0 -58 C32 -66 72 -52 78 -10 C66 26 34 42 0 38 C-34 42 -66 26 -76 -10Z" fill="#2b130b" stroke="#6e361c" stroke-width="6"/><circle cx="-34" cy="-14" r="9" fill="#ffb347"/><circle cx="34" cy="-14" r="9" fill="#ffb347"/><path d="M-12 -14 L0 8 L12 -14 L6 26 L-6 26Z" fill="url(#${p}brass)" stroke="#1a0d08" stroke-width="4"/><path d="M-30 26 l10 18 l8 -16 M30 26 l-10 18 l-8 -16" fill="#d9c9a8" stroke="#2a160c" stroke-width="3"/></g>`;
    s += `<circle cx="800" cy="556" r="62" fill="none" stroke="url(#${p}brass)" stroke-width="20"/><circle cx="800" cy="556" r="62" fill="none" stroke="rgba(50,160,140,.5)" stroke-width="8" stroke-dasharray="34 30"/>`;
    s += `<g fill="none" stroke="#3aa898" stroke-linecap="round" opacity=".7"><path d="M748 602 q10 24 2 46 M806 622 q8 26 20 44 M844 520 q20 12 22 34" stroke-width="6"/></g>`;
    /* 手臂：左 */
    s += `<path d="M500 430 C440 500 424 594 420 676 C420 726 440 766 470 792 L546 762 C514 716 506 668 520 606 C540 536 570 472 590 430 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="7"/>`;
    s += `<g fill="none" stroke="#2a110a" stroke-width="5"><path d="M430 596 Q478 616 524 590 M420 676 Q470 700 534 674 M430 742 Q478 760 540 738"/></g>`;
    s += `<path d="M420 662 Q470 690 536 662 L548 742 Q490 768 438 746 Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="6"/>`;
    s += `<path d="M454 764 C426 800 428 852 452 884 C464 852 474 836 494 816 Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="6"/>`;
    s += `<path d="M494 770 C486 820 500 868 530 900 C536 856 540 822 554 792 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="6"/><path d="M528 760 C540 800 566 840 600 860 C594 820 588 784 578 752 Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="6"/>`;
    /* 手臂：右（提巨环） */
    s += `<path d="M1100 430 C1160 500 1176 594 1180 676 C1180 726 1160 766 1130 792 L1054 762 C1086 716 1094 668 1080 606 C1060 536 1030 472 1010 430 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="7"/>`;
    s += `<g fill="none" stroke="#2a110a" stroke-width="5"><path d="M1170 596 Q1122 616 1076 590 M1180 676 Q1130 700 1066 674 M1170 742 Q1122 760 1060 738"/></g>`;
    s += `<path d="M1180 662 Q1130 690 1064 662 L1052 742 Q1110 768 1162 746 Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="6"/>`;
    s += `<g transform="translate(1128 842)"><circle r="78" fill="none" stroke="url(#${p}rustC)" stroke-width="22"/><circle r="78" fill="none" stroke="#2a120b" stroke-width="6" stroke-dasharray="40 30"/><circle r="96" fill="none" stroke="rgba(63,180,160,.35)" stroke-width="7" stroke-dasharray="26 34"/></g>`;
    s += `<path d="M1070 768 C1048 800 1052 838 1078 856 C1084 836 1098 820 1112 806" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="6"/><path d="M1118 778 C1124 814 1142 842 1168 856 C1168 832 1174 810 1186 792" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="6"/>`;
    /* 肩上兽面 */
    s += beastPauldron(p, 'L') + beastPauldron(p, 'R');
    /* 兜鍪 */
    s += `<g transform="translate(800 262)">`;
    s += `<path d="M-96 76 C-112 24 -92 -44 -58 -78 L-78 -134 L-40 -104 C-14 -116 14 -116 40 -104 L78 -134 L58 -78 C92 -44 112 24 96 76 C64 116 -64 116 -96 76 Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="8"/>`;
    s += `<path d="M-92 18 C-88 -30 -62 -68 -26 -86 M92 18 C88 -30 62 -68 26 -86" fill="none" stroke="rgba(255,196,130,.25)" stroke-width="6"/>`;
    s += `<path d="M-104 52 C-130 34 -140 6 -148 -22 C-122 -4 -104 0 -86 4Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="6"/><path d="M104 52 C130 34 140 6 148 -22 C122 -4 104 0 86 4Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="6"/>`;
    /* 面甲 */
    s += `<path d="M-82 8 C-78 -36 -40 -58 0 -58 C40 -58 78 -36 82 8 L74 66 L36 96 L-36 96 L-74 66 Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="7"/>`;
    s += `<path d="M-82 8 L-40 0 L-22 26 L0 16 L22 26 L40 0 L82 8 L66 26 L0 46 L-66 26 Z" fill="url(#${p}rustC)" stroke="#2a110a" stroke-width="5"/>`;
    /* 独眼横缝 */
    s += `<rect x="-66" y="24" width="132" height="30" rx="14" fill="#080403" stroke="#2a110a" stroke-width="5"/>`;
    s += `<ellipse cx="0" cy="39" rx="46" ry="28" fill="url(#${p}bloodGlow)" opacity=".85"/>`;
    s += `<ellipse cx="2" cy="39" rx="22" ry="13" fill="#ffc968"/><ellipse cx="2" cy="39" rx="6.5" ry="13" fill="#170705"/><circle cx="-6" cy="35" r="3.4" fill="#fff6dc"/>`;
    s += `<g fill="none" stroke="#4a1f12" stroke-linecap="round"><path d="M-70 68 Q0 92 70 68" stroke-width="4"/></g>`;
    /* 竖缝与门齿 */
    s += `<path d="M0 -58 V16 M0 46 V96" stroke="#1a0b07" stroke-width="8"/><path d="M0 -58 V16" stroke="#ff8a45" stroke-width="3" opacity=".8"/>`;
    for (let i = 0; i < 5; i++) s += `<rect x="${-36 + i * 15}" y="68" width="11" height="${20 + (i % 2) * 8}" rx="2" fill="#d6c5a4" stroke="#2a160c" stroke-width="2.5"/>`;
    /* 铜绿泪痕与锈须 */
    s += `<g fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M-36 50 C-46 82 -34 106 -46 132"/><path d="M32 52 C40 84 28 114 40 144"/></g>`;
    s += `<g fill="none" stroke="#8f3f22" stroke-linecap="round" opacity=".9"><path d="M-58 92 C-66 128 -48 156 -62 188" stroke-width="9"/><path d="M58 92 C68 126 52 160 66 190" stroke-width="9"/><path d="M-30 100 C-36 132 -22 154 -32 178" stroke-width="7"/><path d="M30 100 C38 132 24 156 34 182" stroke-width="7"/><path d="M0 100 C-4 126 4 150 0 172" stroke-width="6"/></g>`;
    s += `<g fill="#3b1a0f"><circle cx="-58" cy="-6" r="7"/><circle cx="58" cy="-6" r="7"/><circle cx="-68" cy="54" r="6"/><circle cx="68" cy="54" r="6"/><circle cx="-42" cy="-30" r="6"/><circle cx="42" cy="-30" r="6"/></g>`;
    s += `</g>`;
    /* 从肩背爬向拱壁的锈丝 */
    s += `<g fill="none" stroke="#8f3f22" stroke-linecap="round" opacity=".75"><path d="M446 354 C380 320 342 252 300 196" stroke-width="12"/><path d="M398 322 C360 334 322 330 286 300" stroke-width="6"/><path d="M1154 354 C1220 320 1258 252 1300 196" stroke-width="12"/><path d="M1202 322 C1240 334 1278 330 1314 300" stroke-width="6"/></g>`;
    s += `</g>`;
    /* 岩屑/飞灰由 CSS 粒子负责 */
    return s;
  }

  /* ───────── 相二：生铁相 ───────── */
  function phaseCore(p, rnd) {
    let s = `<g class="boss-figure boss-core">`;
    s += `<ellipse cx="800" cy="500" rx="470" ry="440" fill="url(#${p}fire)" opacity=".14"/>`;
    s += `<ellipse cx="800" cy="470" rx="280" ry="250" fill="url(#${p}fire)" opacity=".3"/>`;
    /* 腿：裸铁 */
    s += `<path d="M662 690 C638 762 624 840 616 914 L750 926 C752 850 748 770 742 700 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<path d="M938 690 C962 762 976 840 984 914 L850 926 C848 850 852 770 858 700 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<path d="M630 898 Q684 874 750 900 L756 932 Q690 948 620 924Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="6"/><path d="M970 898 Q916 874 850 900 L844 932 Q910 948 980 924Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="6"/>`;
    s += `<g fill="none" stroke="rgba(160,190,205,.25)" stroke-width="5" stroke-linecap="round"><path d="M660 760 Q690 782 724 760 M940 760 Q910 782 876 760 M648 852 Q686 866 736 850 M952 852 Q914 866 864 850"/></g>`;
    s += `<g fill="none" stroke="#ff8a3a" stroke-width="5.5" stroke-linecap="round" opacity=".9" class="boss-cracks"><path d="M690 706 l14 30 l-8 26 l18 34 M910 706 l-16 28 l10 26 l-14 32 M660 918 l22 -10 l18 8"/></g>`;
    /* 腰与残甲 */
    s += `<path d="M646 610 L954 610 L986 700 L614 700Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<path d="M620 618 L690 600 L700 660 L640 738 L604 690Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="5"/><path d="M980 618 L910 600 L900 660 L960 738 L996 690Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="5"/>`;
    s += `<g fill="none" stroke="#3aa898" stroke-linecap="round" opacity=".55"><path d="M646 640 l10 44 M954 640 l-10 44" stroke-width="5"/></g>`;
    /* 腹部铁肌与肋条 */
    s += `<path d="M630 372 C592 446 612 560 654 660 L946 660 C988 560 1008 446 970 372 C900 336 700 336 630 372 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="8"/>`;
    s += `<g fill="none" stroke-linecap="round"><path d="M680 520 Q800 570 920 520" stroke="rgba(160,195,210,.3)" stroke-width="7"/><path d="M666 574 Q800 626 934 574" stroke="rgba(160,195,210,.24)" stroke-width="7"/><path d="M662 626 Q800 678 938 626" stroke="rgba(160,195,210,.18)" stroke-width="7"/></g>`;
    /* 胸肋铁条 */
    s += `<g fill="none" stroke="url(#${p}ironL)" stroke-width="16" stroke-linecap="round"><path d="M672 420 Q712 446 756 448"/><path d="M928 420 Q888 446 844 448"/><path d="M656 488 Q704 520 762 520"/><path d="M944 488 Q896 520 838 520"/><path d="M664 558 Q708 592 760 590"/><path d="M936 558 Q892 592 840 590"/></g>`;
    s += `<g fill="none" stroke="rgba(210,235,245,.22)" stroke-width="4" stroke-linecap="round"><path d="M670 412 Q712 438 756 440"/><path d="M654 480 Q704 512 762 512"/></g>`;
    /* 胸腔里的火核 */
    s += `<g class="boss-corefire"><circle cx="800" cy="490" r="92" fill="url(#${p}fire)"/><circle cx="800" cy="490" r="40" fill="#ffd88a"/><circle cx="800" cy="490" r="22" fill="#fff6dc"/><g fill="none" stroke="#ffb057" stroke-width="6" stroke-linecap="round" opacity=".85"><path d="M800 490 l-56 -64 M800 490 l60 -52 M800 490 l-48 68 M800 490 l58 62"/></g></g>`;
    /* 铁裂纹从火核蔓延 */
    s += `<g fill="none" stroke="#ffa24e" stroke-linecap="round" class="boss-cracks"><path d="M760 470 L700 420 L670 430 L640 396" stroke-width="7"/><path d="M840 470 L900 422 L930 428 L962 394" stroke-width="7"/><path d="M792 530 L764 600 L778 650" stroke-width="6"/><path d="M812 530 L846 596 L832 650" stroke-width="6"/><path d="M684 470 L660 520 L642 528" stroke-width="5"/><path d="M916 470 L938 516" stroke-width="5"/></g>`;
    s += `<g fill="none" stroke="#ffe0a8" stroke-linecap="round" opacity=".7"><path d="M760 470 L700 420 M840 470 L900 422 M792 530 L764 600" stroke-width="2.5"/></g>`;
    /* 残留锈甲片：左肩、右肋、下摆 */
    s += `<path d="M548 370 C522 320 540 262 590 252 C628 246 656 276 650 322 C626 356 590 378 548 370Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="6"/><path d="M620 340 q30 14 58 6" fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".65"/>`;
    s += `<path d="M952 600 L1016 566 L1040 630 L1000 686 L952 660Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="5"/><path d="M630 610 L672 588 L680 640 L646 660Z" fill="url(#${p}rustC)" stroke="#1c0c08" stroke-width="5"/>`;
    /* 左臂（垂） */
    s += `<path d="M566 414 C502 478 474 576 466 664 C460 726 478 780 510 808 L584 776 C552 730 550 674 566 612 C586 540 612 474 628 424 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<g fill="none" stroke="rgba(160,195,210,.28)" stroke-width="6" stroke-linecap="round"><path d="M494 560 Q538 584 584 560 M476 650 Q524 676 582 650 M482 732 Q530 752 582 730"/></g>`;
    s += `<g fill="none" stroke="#ff8a3a" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M510 520 l24 18 l14 -12 l24 16 M486 706 l20 18 l-4 22"/></g>`;
    /* 左爪 */
    s += `<path d="M492 790 C464 824 460 876 484 910 C498 876 512 858 534 836 Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="6"/><path d="M536 794 C524 846 538 894 570 924 C574 880 580 844 596 812 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="6"/><path d="M574 780 C586 822 612 858 648 878 C640 838 632 804 622 772 Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="6"/>`;
    /* 右臂（抬起，抓向半空） */
    s += `<path d="M1006 408 C1076 388 1134 346 1168 288 L1110 252 C1080 298 1040 330 988 352 Z" fill="url(#${p}iron)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<path d="M1166 290 C1192 250 1214 214 1230 186 L1174 160 C1158 198 1134 232 1112 254 Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="7"/>`;
    s += `<g fill="none" stroke="rgba(160,195,210,.28)" stroke-width="6" stroke-linecap="round"><path d="M1020 372 Q1060 356 1100 322 M1100 272 Q1132 252 1164 224"/></g>`;
    /* 右肩残甲 */
    s += `<path d="M958 384 C958 322 1000 268 1064 252 C1100 280 1110 334 1086 386 C1046 406 998 404 958 384Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="7"/><path d="M980 360 C988 318 1016 286 1054 272" fill="none" stroke="rgba(255,196,130,.3)" stroke-width="6"/>`;
    s += `<g fill="none" stroke="#3aa898" stroke-width="6" stroke-linecap="round" opacity=".65"><path d="M1082 342 q18 18 14 42"/></g>`;
    /* 张开的铁爪之手 */
    s += `<g transform="translate(1226 154)" fill="none" stroke-linecap="round">`;
    s += `<path d="M-44 34 C-4 8 34 4 58 26 C34 54 -4 64 -38 58Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="7"/>`;
    const fingers = [[-20, 8, -74, -40, -94, -86], [2, 0, -22, -70, -14, -122], [26, 2, 34, -64, 54, -112], [48, 16, 86, -34, 114, -70], [52, 40, 98, 24, 132, 8]];
    fingers.forEach(function (f, i) {
      s += `<path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="#070b0d" stroke-width="${20 - i}" fill="none"/><path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="${i % 2 ? 'url(#' + p + 'ironL)' : 'url(#' + p + 'iron)'}" stroke-width="${13 - i}" fill="none"/>`;
    });
    s += `<path d="M-34 42 Q-58 26 -70 0 M0 14 Q-10 -22 -2 -52" stroke="#ff8a3a" stroke-width="4" opacity=".7"/>`;
    s += `</g>`;
    /* 头部：半人半铁 */
    s += `<g transform="translate(800 268)">`;
    /* 左半人脸（观者左） */
    s += `<path d="M0 -102 C-58 -102 -94 -58 -92 4 C-90 62 -56 104 0 112 Z" fill="url(#${p}skin)" stroke="#1c0c08" stroke-width="6"/>`;
    s += `<g fill="none" stroke="#6a5a4a" stroke-linecap="round" opacity=".65"><path d="M-70 -42 Q-38 -54 -8 -42" stroke-width="6"/><path d="M-78 16 Q-68 32 -54 42" stroke-width="4"/><path d="M-42 64 Q-24 72 -8 68" stroke-width="4"/></g>`;
    s += `<path d="M-74 2 Q-44 -12 -18 2" fill="none" stroke="#3a2a20" stroke-width="6" stroke-linecap="round"/><path d="M-68 6 Q-44 -4 -24 6" fill="none" stroke="#7a604c" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path d="M-74 -20 Q-46 -30 -18 -18" fill="none" stroke="url(#${p}hair)" stroke-width="11" stroke-linecap="round"/>`;
    s += `<path d="M0 -18 Q-22 4 -14 28 Q-6 34 0 30" fill="none" stroke="#6a594a" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M-44 66 Q-22 74 0 70" fill="none" stroke="#3a2218" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M-52 78 Q-26 94 0 88" fill="none" stroke="url(#${p}hair)" stroke-width="10" stroke-linecap="round" opacity=".9"/>`;
    /* 左鬓白发 */
    s += `<g fill="none" stroke="url(#${p}hair)" stroke-width="9" stroke-linecap="round"><path d="M-92 -30 C-112 -52 -118 -82 -108 -108"/><path d="M-84 -64 C-98 -88 -94 -116 -80 -134"/><path d="M-60 -92 C-66 -118 -52 -138 -34 -146"/></g>`;
    /* 右半铁面（观者右） */
    s += `<path d="M0 -102 C58 -102 94 -58 92 4 C90 62 56 104 0 112 Z" fill="url(#${p}ironL)" stroke="#070b0d" stroke-width="6"/>`;
    s += `<path d="M0 -102 C40 -100 72 -76 84 -40 L64 -24 L76 8 L58 22 L70 54 L46 64 L34 96 L0 112 Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="5"/>`;
    /* 右眼火 */
    s += `<ellipse cx="42" cy="-2" rx="40" ry="30" fill="url(#${p}fire)" opacity=".8"/>`;
    s += `<path d="M12 -2 Q44 -26 78 -2 Q44 20 12 -2Z" fill="#1a0a06" stroke="#0a0504" stroke-width="4"/><ellipse cx="46" cy="-2" rx="16" ry="10" fill="#ffd27a"/><ellipse cx="46" cy="-2" rx="5" ry="10" fill="#160604"/><circle cx="40" cy="-5" r="2.6" fill="#fff6dc"/>`;
    s += `<g fill="#2a130b">${[[56, -48], [72, -22], [28, -62], [64, 38], [40, 70], [72, 24]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[0] % 2 ? 5 : 6}"/>`).join('')}</g>`;
    s += `<path d="M12 44 L30 52 L44 46 L58 54 L70 48" fill="none" stroke="#1c0c08" stroke-width="5" stroke-linecap="round"/>`;
    /* 右额铁角与铜绿 */
    s += `<path d="M52 -92 C84 -118 108 -150 120 -188 C98 -152 72 -132 34 -114Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="6"/><path d="M72 12 C86 34 80 60 66 82" fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
    /* 中缝与兜帽边 */
    s += `<path d="M0 -102 V112" stroke="#0c0706" stroke-width="7"/><path d="M0 -70 V40" stroke="#ff8a3a" stroke-width="3" opacity=".8"/>`;
    s += `<path d="M-94 6 C-102 -56 -64 -114 0 -118 C64 -114 102 -56 94 6" fill="none" stroke="#0a0504" stroke-width="16" stroke-linecap="round"/><path d="M-94 6 C-102 -56 -64 -114 0 -118" fill="none" stroke="#5a2c1b" stroke-width="5" stroke-linecap="round"/>`;
    s += `</g>`;
    s += `</g>`;
    return s;
  }

  /* ───────── 相三：锈血相 ───────── */
  function bloodMist(p, rnd) {
    let s = `<g class="boss-mist">`;
    s += `<ellipse cx="800" cy="720" rx="420" ry="250" fill="url(#${p}bloodGlow)" opacity=".65"/>`;
    const blobs = [[800, 820, 250, 150], [600, 880, 200, 110], [1000, 880, 210, 120], [800, 930, 320, 110], [470, 760, 130, 100], [1130, 760, 130, 100]];
    blobs.forEach(function (b) { s += `<ellipse cx="${b[0]}" cy="${b[1]}" rx="${b[2]}" ry="${b[3]}" fill="url(#${p}bloodMist)" opacity=".8"/>`; });
    s += `<g fill="none" stroke="#c23a2a" stroke-linecap="round" opacity=".5">`;
    for (let i = 0; i < 9; i++) {
      const x0 = 520 + rnd() * 560, y0 = 690 + rnd() * 60;
      s += `<path d="M${x0.toFixed(0)} ${y0.toFixed(0)} C${(x0 - 80 + rnd() * 160).toFixed(0)} ${(y0 + 90).toFixed(0)} ${(x0 - 120 + rnd() * 240).toFixed(0)} ${(y0 + 160).toFixed(0)} ${(x0 - 70 + rnd() * 140).toFixed(0)} 1000" stroke-width="${(8 + rnd() * 16).toFixed(1)}"/>`;
    }
    s += `</g></g>`;
    return s;
  }
  function phaseBlood(p, rnd) {
    let s = `<g class="boss-figure boss-blood">`;
    /* 背后的门叶双翼 */
    s += `<g opacity=".92">`;
    s += `<g transform="translate(520 300) rotate(-13)"><rect x="-250" y="-170" width="250" height="540" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="9"/><rect x="-236" y="-156" width="222" height="512" fill="none" stroke="rgba(255,120,80,.28)" stroke-width="3"/>`;
    for (let c = 0; c < 3; c++) for (let r = 0; r < 5; r++) s += studCircle(-200 + c * 72, -112 + r * 100, 13, 'url(#' + p + 'brass)');
    s += `<circle cx="-120" cy="40" r="48" fill="none" stroke="url(#${p}brass)" stroke-width="12"/><circle cx="-120" cy="40" r="48" fill="none" stroke="#ff8a5a" stroke-width="5" stroke-dasharray="24 22" opacity=".7"/></g>`;
    s += `<g transform="translate(1080 300) rotate(13)"><rect x="0" y="-170" width="250" height="540" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="9"/><rect x="14" y="-156" width="222" height="512" fill="none" stroke="rgba(255,120,80,.28)" stroke-width="3"/>`;
    for (let c = 0; c < 3; c++) for (let r = 0; r < 5; r++) s += studCircle(56 + c * 72, -112 + r * 100, 13, 'url(#' + p + 'brass)');
    s += `<circle cx="120" cy="40" r="48" fill="none" stroke="url(#${p}brass)" stroke-width="12"/><circle cx="120" cy="40" r="48" fill="none" stroke="#ff8a5a" stroke-width="5" stroke-dasharray="24 22" opacity=".7"/></g>`;
    s += `</g>`;
    /* 头部后的光轮门钉 */
    s += `<g>`;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, x = 800 + Math.cos(a) * 238, y = 258 + Math.sin(a) * 232;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="34" fill="url(#${p}bloodGlow)" opacity=".7"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="20" fill="url(#${p}brass)" stroke="#1a0b07" stroke-width="4"/><circle cx="${(x - 5).toFixed(0)}" cy="${(y - 6).toFixed(0)}" r="6" fill="rgba(255,230,190,.4)"/>`;
    }
    s += `<circle cx="800" cy="258" r="238" fill="none" stroke="rgba(210,100,60,.4)" stroke-width="5"/>`;
    s += `</g>`;
    /* 红雾下摆 */
    s += bloodMist(p, rnd);
    /* 披风般的血锈丝 */
    s += `<g fill="none" stroke-linecap="round" opacity=".8"><path d="M660 520 C540 610 500 720 520 860" stroke="#7a1e18" stroke-width="34"/><path d="M940 520 C1060 610 1100 720 1080 860" stroke="#7a1e18" stroke-width="34"/><path d="M600 470 C470 560 430 660 440 780" stroke="#a02a20" stroke-width="12"/><path d="M1000 470 C1130 560 1170 660 1160 780" stroke="#a02a20" stroke-width="12"/></g>`;
    /* 双臂张开 */
    s += `<path d="M622 404 C540 372 462 328 372 288 L334 356 C430 398 514 448 590 486 Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    s += `<path d="M348 300 C290 278 238 244 190 204 L154 262 C208 306 260 336 322 358 Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    s += `<path d="M978 404 C1060 372 1138 328 1228 288 L1266 356 C1170 398 1086 448 1010 486 Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    s += `<path d="M1252 300 C1310 278 1362 244 1410 204 L1446 262 C1392 306 1340 336 1278 358 Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    /* 手臂上铜红裂纹 */
    s += `<g fill="none" stroke="#ff7a52" stroke-linecap="round" class="boss-cracks"><path d="M560 394 l-34 26 l10 28 l-40 18" stroke-width="6"/><path d="M1040 394 l34 26 l-10 28 l40 18" stroke-width="6"/><path d="M334 356 l24 -26 l26 8" stroke-width="5"/><path d="M1266 356 l-24 -26 l-26 8" stroke-width="5"/></g>`;
    /* 左手爪 */
    s += `<g transform="translate(168 214) rotate(-34)" fill="none" stroke-linecap="round">`;
    s += `<path d="M-34 30 C-10 4 26 0 50 18 C30 48 -8 58 -34 50Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    [[-18, 6, -74, 6, -112, 44], [0, 0, -58, -34, -96, -14], [22, 2, -18, -52, -44, -64], [40, 14, 24, -48, 12, -86], [46, 34, 64, -12, 80, -40]].forEach(function (f, i) {
      s += `<path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="#160605" stroke-width="${19 - i}" fill="none"/><path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="url(#${p}bloodArmor)" stroke-width="${12 - i}" fill="none"/>`;
    });
    s += `</g>`;
    /* 右手爪 */
    s += `<g transform="translate(1432 214) rotate(34) scale(-1 1)" fill="none" stroke-linecap="round">`;
    s += `<path d="M-34 30 C-10 4 26 0 50 18 C30 48 -8 58 -34 50Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="7"/>`;
    [[-18, 6, -74, 6, -112, 44], [0, 0, -58, -34, -96, -14], [22, 2, -18, -52, -44, -64], [40, 14, 24, -48, 12, -86], [46, 34, 64, -12, 80, -40]].forEach(function (f, i) {
      s += `<path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="#160605" stroke-width="${19 - i}" fill="none"/><path d="M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}" stroke="url(#${p}bloodArmor)" stroke-width="${12 - i}" fill="none"/>`;
    });
    s += `</g>`;
    /* 躯干：甲胄融进红雾 */
    s += `<path d="M640 380 C598 446 606 566 656 700 C700 760 900 760 944 700 C994 566 1002 446 960 380 C900 340 700 340 640 380 Z" fill="url(#${p}bloodArmor)" stroke="#160605" stroke-width="8"/>`;
    s += `<g fill="none" stroke="#ff7a52" stroke-width="5" stroke-linecap="round" opacity=".65"><path d="M644 470 Q718 492 770 470 M630 548 Q708 574 772 548 M640 626 Q720 654 780 628 M956 470 Q882 492 830 470 M970 548 Q892 574 828 548 M960 626 Q880 654 820 628"/></g>`;
    /* 胸口裂口与锈血核心 */
    s += `<g><ellipse cx="800" cy="520" rx="116" ry="150" fill="#1a0606"/><ellipse cx="800" cy="520" rx="86" ry="128" fill="url(#${p}bloodGlow)"/><path d="M766 420 C744 470 748 560 782 628 C806 640 826 630 838 608 C868 552 860 468 834 420 C814 406 786 406 766 420Z" fill="url(#${p}fire)" opacity=".92"/><path d="M792 440 Q776 510 800 600 Q820 516 808 442Z" fill="#fff2d2"/><g fill="none" stroke="#ff8a5a" stroke-linecap="round" opacity=".85"><path d="M774 452 C724 414 688 424 660 392" stroke-width="7"/><path d="M828 452 C878 414 914 424 942 392" stroke-width="7"/><path d="M760 522 C706 528 676 552 636 546" stroke-width="6"/><path d="M840 522 C894 528 924 552 964 546" stroke-width="6"/><path d="M786 640 C764 676 760 704 738 730" stroke-width="6"/><path d="M814 640 C836 676 840 704 862 730" stroke-width="6"/></g></g>`;
    /* 胸甲裂口边缘的铁片 */
    s += `<g fill="url(#${p}rustB)" stroke="#160605" stroke-width="5"><path d="M730 398 L764 420 L748 480 L706 462Z"/><path d="M870 398 L836 420 L852 480 L894 462Z"/><path d="M712 560 L748 552 L752 622 L718 606Z"/><path d="M888 560 L852 552 L848 622 L882 606Z"/></g>`;
    /* 肩甲：锈铜兽面 */
    s += `<g transform="translate(618 388) rotate(-8)"><path d="M-116 30 C-126 -50 -72 -102 -4 -98 C38 -96 72 -72 82 -34 C42 -52 -26 -42 -68 -8 C-88 10 -102 24 -116 30Z" fill="url(#${p}rustC)" stroke="#160605" stroke-width="7"/><path d="M-88 16 L-36 0 L-46 28 L-70 36Z" fill="#ffb347"/><path d="M-60 -36 C-30 -64 12 -68 40 -50" fill="none" stroke="rgba(255,190,140,.3)" stroke-width="6"/><path d="M-102 34 q20 28 48 34" fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".65"/></g>`;
    s += `<g transform="translate(982 388) rotate(8) scale(-1 1)"><path d="M-116 30 C-126 -50 -72 -102 -4 -98 C38 -96 72 -72 82 -34 C42 -52 -26 -42 -68 -8 C-88 10 -102 24 -116 30Z" fill="url(#${p}rustC)" stroke="#160605" stroke-width="7"/><path d="M-88 16 L-36 0 L-46 28 L-70 36Z" fill="#ffb347"/><path d="M-60 -36 C-30 -64 12 -68 40 -50" fill="none" stroke="rgba(255,190,140,.3)" stroke-width="6"/><path d="M-102 34 q20 28 48 34" fill="none" stroke="#3aa898" stroke-width="7" stroke-linecap="round" opacity=".65"/></g>`;
    /* 头：半人半锈，悲恸的脸 */
    s += `<g transform="translate(800 268)">`;
    /* 乱发与锈冠 */
    s += `<g fill="none" stroke="url(#${p}hair)" stroke-width="10" stroke-linecap="round" opacity=".9"><path d="M-74 -96 C-112 -114 -136 -146 -144 -186"/><path d="M-50 -112 C-76 -140 -86 -176 -80 -206"/><path d="M74 -96 C112 -114 136 -146 144 -186"/><path d="M50 -112 C76 -140 86 -176 80 -206"/><path d="M-92 -56 C-128 -66 -154 -88 -168 -122"/><path d="M92 -56 C128 -66 154 -88 168 -122"/></g>`;
    s += `<path d="M-70 -96 C-88 -140 -56 -164 -24 -142 L-30 -108Z" fill="url(#${p}rustC)" stroke="#160605" stroke-width="5"/><path d="M70 -96 C88 -140 56 -164 24 -142 L30 -108Z" fill="url(#${p}rustC)" stroke="#160605" stroke-width="5"/><path d="M0 -120 L-16 -160 L0 -196 L16 -160Z" fill="url(#${p}rustB)" stroke="#160605" stroke-width="5"/>`;
    /* 脸 */
    s += `<path d="M0 -108 C-60 -108 -96 -62 -94 4 C-92 64 -58 110 0 120 C58 110 92 64 94 4 C96 -62 60 -108 0 -108 Z" fill="url(#${p}skinRed)" stroke="#1a0a08" stroke-width="7"/>`;
    /* 裂纹与熔光 */
    s += `<g fill="none" stroke="#ff8a5a" stroke-width="4" stroke-linecap="round" opacity=".85"><path d="M-72 -38 l20 18 l-10 24 l18 16" /><path d="M66 22 l-18 18 l8 24 l-22 14"/><path d="M-34 84 l14 -18 l16 8"/></g>`;
    /* 眉与眼 */
    s += `<path d="M-76 -26 Q-44 -46 -10 -28" fill="none" stroke="#d9d4ca" stroke-width="11" stroke-linecap="round"/><path d="M76 -26 Q44 -46 10 -28" fill="none" stroke="#d9d4ca" stroke-width="11" stroke-linecap="round"/>`;
    s += `<g><ellipse cx="-40" cy="2" rx="30" ry="21" fill="#1a0a07" opacity=".8"/><path d="M-68 2 Q-40 -20 -12 2 Q-40 24 -68 2Z" fill="#f3dcc0"/><circle cx="-38" cy="2" r="12" fill="#c23a2a"/><circle cx="-38" cy="2" r="5" fill="#2a0605"/><circle cx="-43" cy="-2" r="3" fill="#ffe9d6"/></g>`;
    s += `<g><ellipse cx="40" cy="2" rx="30" ry="21" fill="#1a0a07" opacity=".8"/><path d="M12 2 Q40 -20 68 2 Q40 24 12 2Z" fill="#f3dcc0"/><circle cx="38" cy="2" r="12" fill="#c23a2a"/><circle cx="38" cy="2" r="5" fill="#2a0605"/><circle cx="33" cy="-2" r="3" fill="#ffe9d6"/></g>`;
    /* 鼻、张开的嘴（无声的喊） */
    s += `<path d="M0 6 Q-10 34 -6 48 Q0 54 6 48 Q10 34 0 6" fill="none" stroke="#7a3c32" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M-22 74 Q0 62 22 74 Q20 104 0 106 Q-20 104 -22 74Z" fill="#200707" stroke="#4a1a16" stroke-width="5"/>`;
    s += `<path d="M-12 104 Q0 110 12 104" fill="none" stroke="#d9d4ca" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
    /* 锈泪（从眼角流下） */
    s += `<g fill="none" stroke="#8f3a20" stroke-width="8" stroke-linecap="round" opacity=".85"><path d="M-24 26 C-32 48 -22 66 -30 88 C-34 98 -30 108 -32 116"/><path d="M24 26 C32 48 22 66 30 88 C34 98 30 108 32 116"/></g>`;
    /* 中缝与鬓边灰发 */
    s += `<path d="M0 -108 V-60 M0 60 V120" stroke="#2a0d0a" stroke-width="5" opacity=".7"/>`;
    s += `<g fill="none" stroke="url(#${p}hair)" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M-92 -18 C-112 10 -108 38 -124 62"/><path d="M92 -18 C112 10 108 38 124 62"/></g>`;
    s += `</g>`;
    /* 飘散的红雾 */
    s += `<g fill="none" stroke-width="7" stroke-linecap="round" opacity=".5" class="boss-mist-lines"><path d="M480 900 C420 840 340 850 290 790" stroke="#a02a20"/><path d="M1120 900 C1180 840 1260 850 1310 790" stroke="#a02a20"/><path d="M600 960 C520 930 470 950 420 980" stroke="#c23a2a"/><path d="M1000 960 C1080 930 1130 950 1180 980" stroke="#c23a2a"/></g>`;
    s += `</g>`;
    return s;
  }

  /* ───────── 安息：顾伯的影子与铜树 ───────── */
  function spiritFigure(p) {
    /* 盘坐的老人影子 */
    return `<g class="boss-figure boss-calm" transform="translate(800 780)">
      <ellipse cx="0" cy="90" rx="230" ry="38" fill="#000" opacity=".4"/>
      <ellipse cx="0" cy="-40" rx="300" ry="300" fill="url(#${p}calmGlow)" opacity=".8"/>
      <!-- 盘腿 -->
      <path d="M-168 60 C-152 16 -70 0 0 0 C70 0 152 16 168 60 C146 96 70 110 0 110 C-70 110 -146 96 -168 60Z" fill="url(#${p}spirit)" opacity=".55"/>
      <path d="M-150 58 Q0 34 150 58 M-110 84 Q0 66 110 84" fill="none" stroke="rgba(255,238,200,.45)" stroke-width="4"/>
      <!-- 棉袄身躯 -->
      <path d="M-106 44 C-122 -54 -92 -150 -40 -176 L40 -176 C92 -150 122 -54 106 44 C70 74 -70 74 -106 44Z" fill="url(#${p}spirit)" opacity=".88"/>
      <!-- 棉袄盘扣 -->
      <g fill="none" stroke="rgba(80,50,30,.5)" stroke-width="4" stroke-linecap="round"><path d="M0 -158 V0"/><path d="M-26 -128 H26 M-26 -100 H26 M-26 -72 H26 M-26 -44 H26"/></g>
      <!-- 袖子与手 -->
      <path d="M-102 -40 C-142 -20 -142 34 -96 46 C-70 50 -52 38 -44 20" fill="none" stroke="url(#${p}spirit)" stroke-width="30" stroke-linecap="round" opacity=".75"/>
      <path d="M102 -40 C142 -20 142 34 96 46 C70 50 52 38 44 20" fill="none" stroke="url(#${p}spirit)" stroke-width="30" stroke-linecap="round" opacity=".75"/>
      <ellipse cx="-34" cy="30" rx="18" ry="13" fill="#ffe8c2" opacity=".8"/><ellipse cx="34" cy="30" rx="18" ry="13" fill="#ffe8c2" opacity=".8"/>
      <!-- 脖子与头 -->
      <path d="M-20 -184 L-18 -214 L18 -214 L20 -184 Z" fill="#f0d2a4" opacity=".8"/>
      <ellipse cx="0" cy="-258" rx="62" ry="74" fill="#f4dcb2" opacity=".95"/>
      <!-- 灰白头发与发髻 -->
      <path d="M-64 -262 C-66 -318 -34 -340 0 -340 C34 -340 66 -318 64 -262 C42 -292 -42 -292 -64 -262Z" fill="url(#${p}hair)" opacity=".95"/>
      <circle cx="0" cy="-348" r="22" fill="#d8d5cf"/>
      <!-- 眉眼与慈祥的皱纹 -->
      <g fill="none" stroke="#6a4c36" stroke-width="4.5" stroke-linecap="round"><path d="M-42 -270 Q-26 -282 -10 -270"/><path d="M10 -270 Q26 -282 42 -270"/><path d="M-40 -256 Q-26 -248 -12 -256"/><path d="M12 -256 Q26 -248 40 -256"/><path d="M-32 -286 Q-20 -292 -10 -286"/><path d="M10 -286 Q20 -292 32 -286"/></g>
      <path d="M-16 -250 Q0 -242 16 -250" fill="none" stroke="#6a4c36" stroke-width="4" stroke-linecap="round"/>
      <path d="M-22 -228 Q0 -212 22 -228" fill="none" stroke="#7a4a34" stroke-width="5" stroke-linecap="round"/>
      <!-- 白胡须 -->
      <g fill="none" stroke="#ece8df" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M-30 -214 Q-34 -196 -26 -182"/><path d="M-14 -208 Q-16 -188 -10 -172"/><path d="M4 -208 Q6 -188 2 -170"/><path d="M22 -214 Q28 -196 20 -180"/></g>
      <!-- 衣摆与光点 -->
      <g fill="#ffe0a0"><circle cx="-150" cy="-130" r="4" opacity=".7"/><circle cx="136" cy="-170" r="3" opacity=".6"/><circle cx="170" cy="-60" r="3.4" opacity=".65"/><circle cx="-178" cy="-30" r="3" opacity=".5"/><circle cx="70" cy="-230" r="3" opacity=".6"/><circle cx="-102" cy="-220" r="2.6" opacity=".6"/></g>
    </g>
    `;
  }
  function calmBackdrop(p, rnd) {
    let s = backdrop(p, 'calm', rnd);
    /* 铜树从地底长出，爬满拱壁 */
    s += `<g class="copper-tree" opacity=".82">`;
    s += copperTree(p, 800, 900, -Math.PI / 2, 150, 6, rnd);
    s += copperTree(p, 800, 860, -Math.PI / 2 - .85, 140, 5, rnd);
    s += copperTree(p, 800, 860, -Math.PI / 2 + .85, 140, 5, rnd);
    s += `</g>`;
    /* 光柱与尘 */
    s += `<path d="M650 80 L520 900 L980 900 L860 80Z" fill="url(#${p}calmGlow)" opacity=".24" filter="url(#${p}b24)"/>`;
    s += `<g fill="#ffe8ba">${Array.from({ length: 30 }, function () { return `<circle cx="${(480 + rnd() * 640).toFixed(0)}" cy="${(150 + rnd() * 700).toFixed(0)}" r="${(1.5 + rnd() * 3.4).toFixed(1)}" opacity="${(.25 + rnd() * .5).toFixed(2)}"/>`; }).join('')}</g>`;
    /* 散落的锈甲残片 */
    s += `<g opacity=".9" transform="translate(300 860)"><path d="M0 40 C-30 0 0 -40 46 -46 C86 -50 110 -20 102 14 C80 44 36 54 0 40Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="5"/><path d="M18 22 C30 -4 54 -18 78 -16" fill="none" stroke="#3aa898" stroke-width="6" stroke-linecap="round" opacity=".65"/></g>`;
    s += `<g opacity=".9" transform="translate(1210 860)"><path d="M0 30 C0 -16 44 -48 92 -36 C118 -18 110 22 74 44 C44 60 14 52 0 30Z" fill="url(#${p}rustA)" stroke="#1c0c08" stroke-width="5"/><circle cx="52" cy="6" r="22" fill="none" stroke="url(#${p}brass)" stroke-width="8"/><path d="M26 28 q10 14 30 16" fill="none" stroke="#3aa898" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`;
    s += `<g opacity=".85" transform="translate(1130 930)"><path d="M-40 0 C-44 -36 -12 -62 20 -50 C42 -40 44 -10 22 8 C2 24 -28 22 -40 0Z" fill="url(#${p}rustB)" stroke="#1c0c08" stroke-width="4"/><circle cx="-40" cy="-70" r="24" fill="none" stroke="url(#${p}brass)" stroke-width="8"/></g>`;
    return s;
  }

  A.boss = function (phase) {
    phase = phase || 'shell';
    const p = P(), rnd = rng(phase === 'core' ? 9202 : phase === 'blood' ? 9203 : 9201);
    let s = `<defs>${shadePaths(p)}</defs>`;
    if (phase === 'calm') {
      s += calmBackdrop(p, rnd);
      s += spiritFigure(p);
    } else {
      s += backdrop(p, phase, rnd);
      if (phase === 'shell') s += phaseShell(p, rnd);
      else if (phase === 'core') s += phaseCore(p, rnd);
      else if (phase === 'blood') s += phaseBlood(p, rnd);
    }
    /* 前景暗角 */
    s += `<ellipse cx="800" cy="500" rx="980" ry="640" fill="none" stroke="#020303" stroke-width="170" opacity=".55"/>`;
    return `<svg class="art boss-svg" data-phase="${phase}" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="铜锈守门人 · ${phase}">${s}</svg>`;
  };
})();
