/* 第三至十章 · 程序化手绘风 SVG 美术（每章独立主色与母题：酸雾 / 镜厅 / 水晶 / 钟楼 / 盐井 / 温室 / 地窖 / 炉塔） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const D = H.data;

  const ST = {
    3: { bg: ['#1c2614', '#080c06', '#2c3a1a'], a: '#c9d94a', b: '#e6f0a2', d: '#0a0f07', label: '酸雾高地' },
    4: { bg: ['#0c141d', '#04070b', '#1d2a39'], a: '#d7e0e8', b: '#86b4d8', d: '#030507', label: '银光矿洞' },
    5: { bg: ['#181128', '#070510', '#2c2344'], a: '#c3b4ff', b: '#76e2e6', d: '#05040b', label: '水晶回廊' },
    6: { bg: ['#1f1810', '#080604', '#35271a'], a: '#e2ab52', b: '#cc6f3c', d: '#070503', label: '永动钟楼' },
    7: { bg: ['#07161a', '#02090c', '#0f2c33'], a: '#8fd8d2', b: '#eaf2e8', d: '#020607', label: '无眠盐井' },
    8: { bg: ['#f4cfc6', '#e6a2ad', '#f8e6cc'], a: '#ff8ea2', b: '#8fbf7a', d: '#3a1c24', label: '果香温室' },
    9: { bg: ['#1b120b', '#0b0704', '#33210f'], a: '#e2a75c', b: '#b44c5c', d: '#050302', label: '香料地窖' },
    10: { bg: ['#0d1215', '#040607', '#1e282e'], a: '#e27c3c', b: '#7fd2e2', d: '#020304', label: '无底净炉塔' }
  };
  A.GSTYLE = ST;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function wrapSvg(ch, w, h, cls, label, inner, style) {
    return '<svg class="art g-art ' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg"' + (style || '') + '>' + inner + '</svg>';
  }
  function defs(ch, s) {
    return '<defs>' +
      '<linearGradient id="g' + ch + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.bg[1] + '"/><stop offset=".55" stop-color="' + s.bg[0] + '"/><stop offset="1" stop-color="' + s.d + '"/></linearGradient>' +
      '<radialGradient id="g' + ch + 'glow" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="' + s.a + '" stop-opacity=".42"/><stop offset=".5" stop-color="' + s.b + '" stop-opacity=".13"/><stop offset="1" stop-color="' + s.d + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="g' + ch + 'fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.b + '" stop-opacity="0"/><stop offset=".55" stop-color="' + s.a + '" stop-opacity=".17"/><stop offset="1" stop-color="' + s.d + '" stop-opacity=".62"/></linearGradient>' +
      '<radialGradient id="g' + ch + 'vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="' + s.d + '" stop-opacity="0"/><stop offset="1" stop-color="' + s.d + '" stop-opacity=".85"/></radialGradient>' +
      '</defs>';
  }
  function frameLine(ch, s) {
    return '<rect x="0" y="0" width="1600" height="1000" fill="url(#' + ch + 'vig)"/>' +
      '<g fill="none" stroke="' + s.a + '" stroke-opacity=".22" stroke-width="1.5"><path d="M26 46V26h60M1514 26h60v20M26 954v20h60M1514 974h60v-20"/></g>';
  }

  /* ───────── 各章背景母题（1600×1000） ───────── */
  function motif(ch, mode) {
    const s = ST[ch];
    if (ch === 3) {
      /* 酸雾高地：歪斜厂房、烟囱、脏玻璃窗、屋檐滴酸 */
      let g = '<rect width="1600" height="1000" fill="url(#g3sky)"/><rect width="1600" height="1000" fill="url(#g3glow)"/>';
      for (let i = 0; i < 5; i++) { const x = 170 + i * 310, y = 330 + (i % 2) * 60; g += '<g opacity=".85"><rect x="' + (x - 46) + '" y="' + (y - 250) + '" width="92" height="330" fill="#111a0c" stroke="' + s.a + '" stroke-opacity=".25"/><path d="M' + (x - 60) + ' ' + (y - 250) + 'h120l-14 -26h-92z" fill="#0b1208"/>' + (mode === 'intro' || mode === 'card' ? '' : '<ellipse cx="' + (x + 20) + '" cy="' + (y - 290) + '" rx="90" ry="42" fill="' + s.a + '" opacity=".1"/>') + '</g>'; }
      /* 斜厂房与脏玻璃窗 */
      g += '<path d="M-40 1000L0 520l520 -90 60 570z" fill="#0d150a" stroke="' + s.a + '" stroke-opacity=".2"/>';
      g += '<path d="M1080 1000l40 -420 480 -30v450z" fill="#0c1309" stroke="' + s.a + '" stroke-opacity=".2"/>';
      g += '<g transform="translate(560 300) skewX(-4)"><rect x="0" y="0" width="500" height="360" fill="#131d10" stroke="' + s.b + '" stroke-opacity=".35" stroke-width="3"/><g stroke="' + s.a + '" stroke-opacity=".28" stroke-width="6">';
      for (let i = 1; i < 4; i++) g += '<path d="M' + (i * 125) + ' 0v360"/>';
      for (let j = 1; j < 3; j++) g += '<path d="M0 ' + (j * 120) + 'h500"/>';
      g += '</g>';
      /* 玻璃上歪掉的人影 */
      g += '<ellipse cx="250" cy="190" rx="86" ry="128" fill="' + s.b + '" opacity=".16"/><ellipse cx="242" cy="160" rx="34" ry="44" fill="' + s.b + '" opacity=".28"/><circle cx="228" cy="152" r="7" fill="' + s.d + '"/><circle cx="256" cy="150" r="7" fill="' + s.d + '"/><path d="M230 176q18 10 34 -2" stroke="' + s.d + '" stroke-width="5" fill="none"/>';
      g += '</g>';
      /* 酸液滴落 */
      for (let i = 0; i < 16; i++) { const x = 90 + (i * 97) % 1480, y = 120 + (i * 131) % 700; g += '<path d="M' + x + ' ' + y + 'q-9 22 0 30q9 -8 0 -30z" fill="' + s.b + '" opacity="' + (0.18 + (i % 4) * 0.1) + '"/>'; }
      /* 地面酸水洼与倒影 */
      g += '<ellipse cx="800" cy="930" rx="620" ry="80" fill="' + s.a + '" opacity=".1"/><ellipse cx="800" cy="936" rx="400" ry="40" fill="' + s.b + '" opacity=".12"/>';
      g += '<rect width="1600" height="1000" fill="url(#g3fog)"/>';
      return g;
    }
    if (ch === 4) {
      /* 银光矿洞：对称镜厅、镜面倒影错位、银矿脉 */
      let g = '<rect width="1600" height="1000" fill="url(#g4sky)"/><rect width="1600" height="1000" fill="url(#g4glow)"/>';
      g += '<g stroke="' + s.a + '" stroke-opacity=".22" fill="#0a1017">';
      for (let i = 0; i < 4; i++) { const x = 40 + i * 390; g += '<rect x="' + x + '" y="90" width="330" height="660" rx="165"/>'; }
      g += '</g>';
      g += '<path d="M0 760Q400 690 800 760T1600 760V1000H0z" fill="#0a1119"/>';
      g += '<ellipse cx="800" cy="850" rx="640" ry="120" fill="' + s.b + '" opacity=".13"/><ellipse cx="800" cy="846" rx="470" ry="80" fill="' + s.a + '" opacity=".1"/>';
      /* 镜中倒影（左右不对称、早半秒的那个人） */
      g += '<g fill="' + s.d + '" stroke="' + s.a + '" stroke-opacity=".38"><ellipse cx="360" cy="470" rx="40" ry="52"/><path d="M300 760q0 -190 60 -220q60 30 60 220z"/></g>';
      g += '<g fill="' + s.d + '" stroke="' + s.b + '" stroke-opacity=".45" transform="translate(856 0) scale(1 0.96)"><ellipse cx="360" cy="450" rx="40" ry="52"/><path d="M300 740q0 -190 60 -220q60 30 60 220z"/></g>';
      /* 银矿脉 */
      for (let i = 0; i < 9; i++) { const x = 80 + i * 180; g += '<path d="M' + x + ' 1000q' + (30 - i * 8) + ' -220 ' + (i % 2 ? -50 : 50) + ' -420" stroke="' + s.a + '" stroke-opacity=".2" fill="none" stroke-width="' + (2 + (i % 3)) + '"/>'; }
      for (let i = 0; i < 22; i++) { const x = 60 + (i * 173) % 1500, y = 80 + (i * 211) % 780; g += '<circle cx="' + x + '" cy="' + y + '" r="' + (1.5 + i % 3) + '" fill="' + s.a + '" opacity="' + (0.15 + (i % 5) * 0.08) + '"/>'; }
      g += '<rect width="1600" height="1000" fill="url(#g4fog)" opacity=".6"/>';
      return g;
    }
    if (ch === 5) {
      /* 水晶回廊：晶面、棱柱、无数个“你”的碎片 */
      let g = '<rect width="1600" height="1000" fill="url(#g5sky)"/><rect width="1600" height="1000" fill="url(#g5glow)"/>';
      g += '<path d="M0 1000L700 330h200l700 670z" fill="#120c22" opacity=".8"/>';
      const cols = ['#c3b4ff', '#76e2e6', '#ff9ad5', '#9f8cff', '#b7f0e0'];
      for (let i = 0; i < 26; i++) {
        const x = 40 + (i * 197) % 1540, y = 50 + (i * 137) % 880, w = 50 + (i * 37) % 120, h = 80 + (i * 53) % 220;
        g += '<path d="M' + x + ' ' + y + 'l' + w + ' ' + (h * 0.3).toFixed(0) + 'l' + (-w * 0.35).toFixed(0) + ' ' + h + 'l' + (-w * 0.8).toFixed(0) + ' ' + (-h * 0.35).toFixed(0) + 'z" fill="' + cols[i % cols.length] + '" opacity="' + (0.05 + (i % 5) * 0.035) + '" stroke="' + cols[i % cols.length] + '" stroke-opacity=".22"/>';
        if (i % 4 === 0) g += '<circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="10" fill="' + cols[i % cols.length] + '" opacity=".45"/><circle cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" r="3" fill="' + s.d + '"/>';
      }
      /* 正中的棱镜与轴 */
      g += '<g transform="translate(800 500)"><circle r="230" fill="none" stroke="' + s.a + '" stroke-opacity=".25" stroke-dasharray="4 10"/><path d="M0 -300L150 150L-150 150z" fill="none" stroke="' + s.b + '" stroke-opacity=".5" stroke-width="2"/><path d="M0 300L-150 -150L150 -150z" fill="none" stroke="' + s.a + '" stroke-opacity=".35" stroke-width="2"/><circle r="42" fill="' + s.b + '" opacity=".22"/></g>';
      g += '<rect width="1600" height="1000" fill="url(#g5fog)" opacity=".55"/>';
      return g;
    }
    if (ch === 6) {
      /* 永动钟楼：停在同一数字的无数只钟、齿轮、摆锤 */
      let g = '<rect width="1600" height="1000" fill="url(#g6sky)"/><rect width="1600" height="1000" fill="url(#g6glow)"/>';
      const dials = [[800, 360, 250], [320, 300, 140], [1280, 300, 140], [520, 700, 110], [1090, 690, 120], [150, 720, 80], [1480, 700, 86]];
      dials.forEach(function (d, i) {
        g += '<g transform="translate(' + d[0] + ' ' + d[1] + ')"><circle r="' + d[2] + '" fill="#15100a" stroke="' + s.a + '" stroke-opacity="' + (i ? 0.28 : 0.5) + '" stroke-width="' + (i ? 3 : 6) + '"/>';
        for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; g += '<line x1="' + (Math.cos(an) * d[2] * 0.82).toFixed(1) + '" y1="' + (Math.sin(an) * d[2] * 0.82).toFixed(1) + '" x2="' + (Math.cos(an) * d[2] * 0.94).toFixed(1) + '" y2="' + (Math.sin(an) * d[2] * 0.94).toFixed(1) + '" stroke="' + s.a + '" stroke-opacity=".55" stroke-width="' + (i ? 2 : 4) + '"/>'; }
        /* 永远停在 3:07 */
        const ha = (3 + 7 / 60) * Math.PI / 6 - Math.PI / 2, ma = 7 * Math.PI / 30 - Math.PI / 2;
        g += '<line x1="0" y1="0" x2="' + (Math.cos(ha) * d[2] * 0.5).toFixed(1) + '" y2="' + (Math.sin(ha) * d[2] * 0.5).toFixed(1) + '" stroke="' + s.a + '" stroke-width="' + (i ? 4 : 8) + '" stroke-linecap="round"/>';
        g += '<line x1="0" y1="0" x2="' + (Math.cos(ma) * d[2] * 0.78).toFixed(1) + '" y2="' + (Math.sin(ma) * d[2] * 0.78).toFixed(1) + '" stroke="' + s.b + '" stroke-width="' + (i ? 2.5 : 5) + '" stroke-linecap="round"/>';
        g += '<circle r="' + (d[2] * 0.05) + '" fill="' + s.a + '"/></g>';
      });
      /* 齿轮 */
      [[170, 470, 120], [1420, 480, 130], [800, 890, 170]].forEach(function (d) {
        g += '<g transform="translate(' + d[0] + ' ' + d[1] + ')" fill="none" stroke="' + s.b + '" stroke-opacity=".3" stroke-width="4"><circle r="' + d[2] + '"/><circle r="' + (d[2] * 0.55) + '"/>';
        for (let k = 0; k < 16; k++) { const an = k * Math.PI / 8; g += '<line x1="' + (Math.cos(an) * d[2]).toFixed(0) + '" y1="' + (Math.sin(an) * d[2]).toFixed(0) + '" x2="' + (Math.cos(an) * (d[2] + 16)).toFixed(0) + '" y2="' + (Math.sin(an) * (d[2] + 16)).toFixed(0) + '"/>'; }
        g += '</g>';
      });
      g += '<path d="M800 610v250" stroke="' + s.a + '" stroke-opacity=".4" stroke-width="5"/><circle cx="800" cy="866" r="46" fill="#1a120a" stroke="' + s.a + '" stroke-opacity=".6" stroke-width="6"/>';
      g += '<rect width="1600" height="1000" fill="url(#g6fog)" opacity=".5"/>';
      return g;
    }
    if (ch === 7) {
      /* 无眠盐井：井壁盐环、水位、手印、绳梯 */
      let g = '<rect width="1600" height="1000" fill="url(#g7sky)"/>';
      g += '<ellipse cx="800" cy="520" rx="560" ry="640" fill="#03161a"/>';
      for (let i = 0; i < 12; i++) { const r = 90 + i * 78; g += '<ellipse cx="800" cy="' + (520 + i * 14) + '" rx="' + r + '" ry="' + (r * 0.42).toFixed(0) + '" fill="none" stroke="' + (i % 3 === 0 ? s.b : s.a) + '" stroke-opacity="' + (0.12 + (i % 4) * 0.05) + '" stroke-width="' + (2 + (i % 3)) + '"/>'; }
      /* 井水 */
      g += '<ellipse cx="800" cy="860" rx="520" ry="170" fill="#041317"/><ellipse cx="800" cy="850" rx="420" ry="120" fill="' + s.b + '" opacity=".1"/><ellipse cx="800" cy="846" rx="300" ry="70" fill="' + s.a + '" opacity=".12"/>';
      /* 水中手印 */
      for (let i = 0; i < 7; i++) { const x = 260 + i * 185, y = 640 + (i % 2) * 70; g += '<g transform="translate(' + x + ' ' + y + ') rotate(' + (i * 17 - 40) + ')" fill="' + s.b + '" opacity="' + (0.16 + (i % 3) * 0.08) + '"><ellipse rx="22" ry="28"/><rect x="-20" y="-56" width="8" height="34" rx="4"/><rect x="-9" y="-64" width="8" height="40" rx="4"/><rect x="2" y="-62" width="8" height="38" rx="4"/><rect x="13" y="-52" width="8" height="30" rx="4"/></g>'; }
      /* 井壁手印与滴盐 */
      for (let i = 0; i < 18; i++) { const x = 140 + (i * 89) % 1320, y = 80 + (i * 151) % 520; g += '<circle cx="' + x + '" cy="' + y + '" r="' + (2 + i % 4) + '" fill="' + s.b + '" opacity=".28"/>'; }
      /* 绳梯 */
      g += '<g stroke="' + s.a + '" stroke-opacity=".4" stroke-width="5" fill="none"><path d="M700 60v860M760 60v860"/>';
      for (let i = 0; i < 12; i++) g += '<path d="M700 ' + (110 + i * 68) + 'h60"/>';
      g += '</g>';
      g += '<rect width="1600" height="1000" fill="url(#g7fog)" opacity=".55"/>';
      return g;
    }
    if (ch === 8) {
      /* 果香温室：暖桃粉、玻璃花房、朝你转来的满室花 */
      let g = '<rect width="1600" height="1000" fill="url(#g8sky)"/><rect width="1600" height="1000" fill="url(#g8glow)"/>';
      g += '<g stroke="' + s.b + '" stroke-opacity=".5" stroke-width="6" fill="none"><path d="M800 30L80 1000M800 30L1520 1000M800 30v970"/><path d="M230 320h1140M120 610h1360"/></g>';
      g += '<rect x="0" y="880" width="1600" height="120" fill="#c98f86" opacity=".55"/>';
      /* 花：花瓣朝观者，花心像瞳孔 */
      function flower(x, y, r, col, cy) {
        let f = '<g transform="translate(' + x + ' ' + y + ')">';
        for (let k = 0; k < 7; k++) { const an = k * Math.PI * 2 / 7; f += '<ellipse cx="' + (Math.cos(an) * r * 0.55).toFixed(0) + '" cy="' + (Math.sin(an) * r * 0.55).toFixed(0) + '" rx="' + (r * 0.42).toFixed(0) + '" ry="' + (r * 0.26).toFixed(0) + '" transform="rotate(' + (an * 180 / Math.PI).toFixed(0) + ' ' + (Math.cos(an) * r * 0.55).toFixed(0) + ' ' + (Math.sin(an) * r * 0.55).toFixed(0) + ')" fill="' + col + '" opacity=".8"/>'; }
        f += '<circle r="' + (r * 0.3).toFixed(0) + '" fill="' + cy + '"/><circle r="' + (r * 0.17).toFixed(0) + '" fill="' + s.d + '"/><circle cx="' + (r * 0.06).toFixed(0) + '" cy="' + (-r * 0.05).toFixed(0) + '" r="' + (r * 0.045).toFixed(0) + '" fill="' + s.b + '"/></g>';
        return f;
      }
      const cols = ['#ff9db0', '#ffc0cb', '#f7a6d0', '#ffd9a6', '#e98fa8', '#ffb3b3'];
      [[170, 760, 86], [390, 820, 74], [600, 760, 90], [1010, 770, 84], [1230, 800, 78], [1440, 750, 88], [800, 850, 70]].forEach(function (f, i) { g += flower(f[0], f[1], f[2], cols[i % cols.length], i % 3 === 0 ? '#5b2030' : '#7a2a3c'); });
      [[90, 500, 46], [300, 540, 52], [520, 480, 44], [1080, 490, 50], [1300, 530, 46], [1500, 480, 42]].forEach(function (f, i) { g += flower(f[0], f[1], f[2], cols[(i + 2) % cols.length], '#6a2434'); });
      /* 藤蔓 */
      for (let i = 0; i < 6; i++) { const x = 60 + i * 300; g += '<path d="M' + x + ' 1000q40 -300 -30 -520" stroke="' + s.b + '" stroke-opacity=".4" fill="none" stroke-width="6"/>'; }
      g += '<rect width="1600" height="1000" fill="url(#g8fog)" opacity=".3"/>';
      return g;
    }
    if (ch === 9) {
      /* 香料地窖：木架、瓶罐、吊挂香料、层叠的暗脸 */
      let g = '<rect width="1600" height="1000" fill="url(#g9sky)"/><rect width="1600" height="1000" fill="url(#g9glow)"/>';
      for (let r = 0; r < 4; r++) {
        const y = 120 + r * 210;
        g += '<rect x="60" y="' + (y + 150) + '" width="1480" height="18" fill="#2a1a0c" stroke="' + s.a + '" stroke-opacity=".25"/>';
        for (let c = 0; c < 14; c++) {
          const x = 90 + c * 104, hh = 60 + (c * 37 + r * 53) % 76;
          g += '<g><rect x="' + x + '" y="' + (y + 150 - hh) + '" width="52" height="' + hh + '" rx="9" fill="' + (c % 3 === 0 ? '#5a2a1c' : c % 3 === 1 ? '#3c2a10' : '#4a1622') + '" stroke="' + s.a + '" stroke-opacity=".3"/>';
          g += '<rect x="' + (x + 4) + '" y="' + (y + 168 - hh) + '" width="44" height="26" fill="' + s.b + '" opacity=".3"/><rect x="' + (x + 12) + '" y="' + (y + 136 - hh) + '" width="28" height="12" rx="3" fill="#1a1008"/>';
          /* 每一层藏一张脸 */
          if ((c + r) % 5 === 0) g += '<circle cx="' + (x + 26) + '" cy="' + (y + 190 - hh) + '" r="9" fill="' + s.a + '" opacity=".5"/><circle cx="' + (x + 22) + '" cy="' + (y + 188 - hh) + '" r="2.4" fill="' + s.d + '"/><circle cx="' + (x + 31) + '" cy="' + (y + 188 - hh) + '" r="2.4" fill="' + s.d + '"/>';
          g += '</g>';
        }
      }
      /* 吊灯与干花束 */
      g += '<path d="M800 0v120" stroke="' + s.a + '" stroke-opacity=".5" stroke-width="4"/><circle cx="800" cy="150" r="42" fill="' + s.a + '" opacity=".28"/><circle cx="800" cy="150" r="16" fill="' + s.a + '" opacity=".7"/>';
      for (let i = 0; i < 9; i++) { const x = 120 + i * 170; g += '<path d="M' + x + ' 0v' + (70 + i % 4 * 24) + '" stroke="' + s.b + '" stroke-opacity=".4" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (86 + i % 4 * 24) + '" rx="18" ry="26" fill="' + s.b + '" opacity=".35"/>'; }
      g += '<rect width="1600" height="1000" fill="url(#g9fog)" opacity=".6"/>';
      return g;
    }
    /* ch 10 无底净炉塔 */
    let g = '<rect width="1600" height="1000" fill="url(#g10sky)"/><rect width="1600" height="1000" fill="url(#g10glow)"/>';
    /* 塔内竖井、管道与三层炉口 */
    g += '<path d="M420 1000V0h760v1000z" fill="#0a0f12" stroke="' + s.a + '" stroke-opacity=".2"/>';
    for (let i = 0; i < 6; i++) { const x = 120 + i * 270; g += '<rect x="' + x + '" y="0" width="26" height="1000" fill="#121a1e" stroke="' + s.b + '" stroke-opacity=".18"/>'; }
    for (let i = 0; i < 3; i++) {
      const y = 250 + i * 210;
      g += '<g><path d="M610 ' + (y + 120) + 'q190 -170 380 0z" fill="#050809" stroke="' + (i === 1 ? s.b : s.a) + '" stroke-opacity=".55" stroke-width="4"/><ellipse cx="800" cy="' + (y + 96) + '" rx="120" ry="26" fill="' + (i === 1 ? s.b : s.a) + '" opacity=".28"/><ellipse cx="800" cy="' + (y + 90) + '" rx="66" ry="14" fill="' + s.a + '" opacity=".5"/></g>';
      g += '<rect x="380" y="' + (y + 128) + '" width="840" height="12" fill="#1a2429" stroke="' + s.b + '" stroke-opacity=".25"/>';
      for (let k = 0; k < 7; k++) g += '<line x1="' + (430 + k * 120) + '" y1="' + (y + 140) + '" x2="' + (430 + k * 120) + '" y2="' + (y + 200) + '" stroke="' + s.a + '" stroke-opacity=".25" stroke-width="3"/>';
    }
    /* 底部深渊与梯子 */
    g += '<path d="M480 1000q320 -160 640 0z" fill="#010203"/><path d="M680 720v280M760 720v280" stroke="' + s.a + '" stroke-opacity=".3" stroke-width="5"/>';
    for (let i = 0; i < 6; i++) g += '<path d="M680 ' + (760 + i * 44) + 'h80" stroke="' + s.a + '" stroke-opacity=".3" stroke-width="4"/>';
    g += '<rect width="1600" height="1000" fill="url(#g10fog)" opacity=".5"/>';
    return g;
  }

  function base(ch, mode) {
    const s = ST[ch];
    return '<rect width="1600" height="1000" fill="url(#' + ch + 'sky)"/>' + defs(ch, s) + motif(ch, mode) + frameLine(ch, s);
  }
  /* defs 必须先于引用：重排 base */
  function sceneWrap(ch, mode, inner) {
    const s = ST[ch];
    return defs(ch, s) + '<rect width="1600" height="1000" fill="url(#' + ch + 'sky)"/>' + inner + frameLine(ch, s);
  }
  function bg(ch, mode) {
    let inner = defs(ch, ST[ch]) + motif(ch, mode);
    if (mode === 'dawn') {
      inner += '<rect width="1600" height="1000" fill="#fff3d6" opacity=".13"/><path d="M0 0L520 0L220 1000L0 1000z" fill="#ffe9bd" opacity=".12"/>';
    }
    if (mode === 'card') {
      inner += '<path d="M0 0h1600v1000H0z" fill="' + ST[ch].d + '" opacity=".34"/><rect x="70" y="60" width="1460" height="880" fill="none" stroke="' + ST[ch].a + '" stroke-opacity=".35" stroke-width="2"/><rect x="86" y="76" width="1428" height="848" fill="none" stroke="' + ST[ch].a + '" stroke-opacity=".16"/>';
    }
    return inner;
  }

  A.gCard = function (ch) {
    const s = ST[ch], c = D.chapters[ch];
    const inner = bg(ch, 'card') +
      '<text x="800" y="205" text-anchor="middle" font-family="serif" font-size="150" font-weight="700" fill="' + s.a + '" opacity=".1" letter-spacing="18">' + ['三', '四', '五', '六', '七', '八', '九', '十'][ch - 3] + '</text>' +
      '<g opacity=".95"><rect x="1180" y="760" width="250" height="104" fill="none" stroke="' + s.a + '" stroke-opacity=".55"/><text x="1305" y="806" text-anchor="middle" font-family="serif" font-size="26" fill="' + s.a + '" letter-spacing="6">' + esc(s.label) + '</text><text x="1305" y="842" text-anchor="middle" font-family="serif" font-size="17" fill="' + s.b + '" opacity=".8" letter-spacing="3">第 ' + ['三', '四', '五', '六', '七', '八', '九', '十'][ch - 3] + ' 夜</text></g>';
    return wrapSvg(ch, 1600, 1000, 'g-card-art g-card-' + ch, c ? c.title : s.label, inner);
  };

  A.gHall = function (ch, mode) {
    return wrapSvg(ch, 1600, 1000, 'g-hall-art g-hall-' + ch, ST[ch].label + ' · 现场', bg(ch, mode || 'hall'));
  };

  /* ───────── 细看：每章五个母题小景（按热点序号） ───────── */
  const VIGN = {
    3: ['<rect x="250" y="130" width="300" height="360" fill="#101a0c" stroke="COL2" stroke-width="4"/><path d="M250 130h300v360H250z" fill="COL1" opacity=".12"/><ellipse cx="400" cy="300" rx="80" ry="110" fill="COL2" opacity=".25"/><circle cx="372" cy="282" r="10" fill="DARK"/><circle cx="428" cy="278" r="10" fill="DARK"/><path d="M366 334q34 18 66 -4" stroke="DARK" stroke-width="7" fill="none"/><path d="M300 130v90M500 130v140" stroke="COL1" stroke-width="3" opacity=".5"/>',
        '<path d="M330 470V210l70 -50 70 50v260z" fill="#0d150a" stroke="COL2" stroke-width="4"/><circle cx="400" cy="300" r="34" fill="COL1" opacity=".55"/><path d="M400 250v-50M400 350v50M350 300h-50M450 300h50" stroke="COL1" stroke-width="4"/><ellipse cx="400" cy="150" rx="80" ry="26" fill="COL1" opacity=".18"/>',
        '<rect x="220" y="190" width="360" height="240" rx="6" fill="#0f170b" stroke="COL2" stroke-width="4"/><text x="400" y="268" text-anchor="middle" font-family="serif" font-size="34" fill="COL1" letter-spacing="8">你刚才选错了</text><text x="400" y="330" text-anchor="middle" font-family="serif" font-size="22" fill="COL2" opacity=".7">墨迹未干 · 不是你的字</text><path d="M250 372q60 22 120 -6t150 8" stroke="COL2" fill="none" opacity=".5"/>',
        '<rect x="290" y="380" width="220" height="120" rx="10" fill="#101a0c" stroke="COL2" stroke-width="4"/><circle cx="340" cy="360" r="24" fill="COL1" opacity=".45"/><circle cx="400" cy="336" r="26" fill="COL1" opacity=".55"/><circle cx="460" cy="360" r="24" fill="COL1" opacity=".45"/><path d="M290 440h220" stroke="COL1" stroke-width="3" opacity=".4"/>',
        '<circle cx="400" cy="300" r="120" fill="none" stroke="COL2" stroke-width="5" stroke-dasharray="10 14"/><path d="M300 300q100 -70 200 0q-100 70 -200 0z" fill="COL1" opacity=".2"/><circle cx="400" cy="300" r="28" fill="COL1" opacity=".6"/><circle cx="400" cy="300" r="10" fill="DARK"/>'],
    4: ['<rect x="150" y="120" width="500" height="380" rx="8" fill="#0a1119" stroke="COL2" stroke-width="5"/><path d="M400 120v380" stroke="COL2" opacity=".4"/><ellipse cx="280" cy="300" rx="40" ry="60" fill="COL1" opacity=".2"/><ellipse cx="520" cy="292" rx="40" ry="60" fill="COL1" opacity=".34"/><circle cx="268" cy="280" r="6" fill="DARK"/><circle cx="508" cy="272" r="6" fill="DARK"/>',
        '<ellipse cx="400" cy="310" rx="170" ry="110" fill="#0a1119" stroke="COL1" stroke-width="4"/><path d="M300 310q100 40 200 0" stroke="COL2" stroke-width="4" fill="none"/><circle cx="400" cy="250" r="22" fill="COL2" opacity=".4"/><path d="M380 350q20 -30 40 0" stroke="DARK" stroke-width="8" fill="none"/>',
        '<path d="M260 420l70 -200 70 60 60 -110 70 250z" fill="#101a24" stroke="COL2" stroke-width="4"/><path d="M320 300l30 -40 30 30" stroke="COL1" fill="none" stroke-width="4" opacity=".6"/>',
        '<rect x="250" y="220" width="300" height="190" fill="#0c141c" stroke="COL2" stroke-width="4"/><path d="M290 250l50 -50 50 50zM430 260l40 -40 40 40z" fill="none" stroke="COL1" stroke-width="21" opacity=".6"/>',
        '<circle cx="400" cy="300" r="90" fill="none" stroke="COL1" stroke-width="6"/><path d="M400 210v180M310 300h180" stroke="COL2" stroke-width="4" opacity=".6"/><circle cx="400" cy="300" r="18" fill="COL2"/><path d="M280 400l240 -200" stroke="COL1" stroke-width="4" opacity=".4"/>'],
    5: ['<path d="M400 100l130 220H270z" fill="COL1" opacity=".16" stroke="COL2" stroke-width="4"/><path d="M400 100v440" stroke="COL2" opacity=".4"/><circle cx="400" cy="230" r="44" fill="COL2" opacity=".25"/>',
        '<g stroke="COL2" stroke-width="3" fill="none"><circle cx="400" cy="300" r="40"/><ellipse cx="400" cy="300" rx="40" ry="16"/><ellipse cx="400" cy="300" rx="16" ry="40"/></g><path d="M400 120v120M400 360v150" stroke="COL1" opacity=".5"/>',
        '<path d="M180 440l90 -280 260 60 90 220z" fill="#120c22" stroke="COL2" stroke-width="4"/><path d="M270 160l130 260M530 220L340 440" stroke="COL1" stroke-width="3" opacity=".5"/><circle cx="400" cy="300" r="14" fill="COL1"/>',
        '<g fill="none" stroke="COL1" stroke-width="4"><rect x="250" y="170" width="120" height="120" transform="rotate(45 310 230)"/><rect x="430" y="320" width="120" height="120" transform="rotate(45 490 380)" stroke="COL2"/><path d="M310 290v90l90 90"/></g>',
        '<g stroke="COL2" fill="none" stroke-width="3"><path d="M220 300h360M400 120v360"/><path d="M260 180l280 240M540 180L260 420"/><circle cx="400" cy="300" r="160"/></g><circle cx="400" cy="300" r="30" fill="COL1" opacity=".5"/>'],
    6: ['<circle cx="400" cy="300" r="160" fill="#15100a" stroke="COL2" stroke-width="6"/><g stroke="COL1" stroke-width="5"><path d="M400 300l90 -110M400 300l-80 60"/></g><circle cx="400" cy="300" r="14" fill="COL1"/><text x="400" y="215" text-anchor="middle" font-family="serif" font-size="44" fill="COL1">3:07</text>',
        '<g fill="none" stroke="COL2" stroke-width="6"><circle cx="400" cy="300" r="130"/><circle cx="400" cy="300" r="62"/></g><g stroke="COL2" stroke-width="8">' + Array.from({ length: 12 }).map(function (_, k) { const a = k * Math.PI / 6; return '<path d="M' + (400 + Math.cos(a) * 130).toFixed(0) + ' ' + (300 + Math.sin(a) * 130).toFixed(0) + 'L' + (400 + Math.cos(a) * 154).toFixed(0) + ' ' + (300 + Math.sin(a) * 154).toFixed(0) + '"/>'; }).join('') + '</g>',
        '<path d="M400 90v300" stroke="COL2" stroke-width="8"/><circle cx="400" cy="420" r="64" fill="#1a120a" stroke="COL1" stroke-width="6"/><path d="M300 90h200" stroke="COL1" stroke-width="10"/>',
        '<rect x="250" y="170" width="300" height="260" fill="#0f0b07" stroke="COL2" stroke-width="4"/><path d="M250 300h300M330 170v260M470 170v260" stroke="COL1" opacity=".4"/><circle cx="400" cy="300" r="18" fill="COL1"/>',
        '<path d="M220 380q180 -140 360 0" fill="none" stroke="COL2" stroke-width="6"/><path d="M260 400q140 -80 280 0" fill="none" stroke="COL1" stroke-width="4" opacity=".6"/><circle cx="400" cy="250" r="26" fill="COL2" opacity=".4"/>'],
    7: ['<ellipse cx="400" cy="310" rx="180" ry="120" fill="#041317" stroke="COL2" stroke-width="4"/><ellipse cx="400" cy="310" rx="110" ry="62" fill="COL1" opacity=".14"/><g fill="COL2" opacity=".45"><ellipse cx="350" cy="320" rx="18" ry="24"/><rect x="335" y="270" width="7" height="30" rx="3"/><rect x="345" y="262" width="7" height="34" rx="3"/><rect x="355" y="264" width="7" height="32" rx="3"/><rect x="365" y="272" width="7" height="26" rx="3"/></g>',
        '<path d="M220 140h360M220 460h360" stroke="COL2" stroke-width="5"/><ellipse cx="400" cy="300" rx="150" ry="110" fill="none" stroke="COL1" stroke-width="4" stroke-dasharray="8 10"/><circle cx="400" cy="300" r="46" fill="COL2" opacity=".25"/><circle cx="400" cy="300" r="16" fill="COL1"/>',
        '<rect x="330" y="100" width="140" height="400" fill="#0a1e22" stroke="COL2" stroke-width="4"/><path d="M330 180h140M330 260h140M330 340h140M330 420h140" stroke="COL1" opacity=".4"/><path d="M400 100v400" stroke="COL2" opacity=".3"/>',
        '<path d="M260 430V150M320 460V180M380 470V200" stroke="COL2" stroke-width="5"/><circle cx="260" cy="140" r="16" fill="COL1" opacity=".5"/><circle cx="320" cy="170" r="12" fill="COL1" opacity=".4"/>',
        '<ellipse cx="400" cy="420" rx="190" ry="60" fill="COL1" opacity=".14"/><path d="M280 420q120 -120 240 0" fill="none" stroke="COL2" stroke-width="5"/><circle cx="400" cy="240" r="30" fill="COL2" opacity=".35"/><path d="M400 270v150" stroke="COL1" stroke-width="4"/>'],
    8: ['<g transform="translate(400 300)"><g fill="COL1" opacity=".8">' + Array.from({ length: 7 }).map(function (_, k) { const a = k * Math.PI * 2 / 7; return '<ellipse cx="' + (Math.cos(a) * 86).toFixed(0) + '" cy="' + (Math.sin(a) * 86).toFixed(0) + '" rx="62" ry="36" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + (Math.cos(a) * 86).toFixed(0) + ' ' + (Math.sin(a) * 86).toFixed(0) + ')"/>'; }).join('') + '</g><circle r="42" fill="#5b2030"/><circle r="22" fill="DARK"/><circle cx="8" cy="-6" r="6" fill="COL2"/></g>',
        '<path d="M240 460q160 -280 320 0" fill="none" stroke="COL2" stroke-width="8"/><g fill="COL1" opacity=".8"><ellipse cx="300" cy="260" rx="40" ry="26" transform="rotate(-30 300 260)"/><ellipse cx="500" cy="260" rx="40" ry="26" transform="rotate(30 500 260)"/></g><circle cx="400" cy="210" r="26" fill="#ffd9a6"/><circle cx="392" cy="206" r="5" fill="DARK"/><circle cx="408" cy="206" r="5" fill="DARK"/>',
        '<rect x="230" y="150" width="340" height="300" rx="8" fill="#fbe6da" stroke="COL2" stroke-width="5"/><path d="M230 230h340M230 310h340" stroke="COL2" opacity=".5"/><ellipse cx="320" cy="190" rx="34" ry="18" fill="COL1" opacity=".5"/><ellipse cx="470" cy="270" rx="34" ry="18" fill="COL1" opacity=".5"/>',
        '<path d="M300 470q0 -200 50 -240q50 40 50 240z" fill="#f7d9cf" stroke="COL2" stroke-width="4"/><path d="M400 470q10 -170 60 -210q40 50 30 210z" fill="#f3c4c6" stroke="COL2" stroke-width="4"/><circle cx="360" cy="190" r="24" fill="#ffd9a6"/><circle cx="476" cy="196" r="20" fill="#ffd9a6"/>',
        '<rect x="260" y="230" width="280" height="180" rx="10" fill="#fbe6da" stroke="COL2" stroke-width="5"/><text x="400" y="320" text-anchor="middle" font-family="serif" font-size="46" fill="#b4536a" letter-spacing="10">留 下</text><text x="400" y="366" text-anchor="middle" font-family="serif" font-size="20" fill="#3a1c24">小燧 · 用你认得的声音</text>'],
    9: ['<rect x="260" y="150" width="280" height="330" rx="10" fill="#2a180c" stroke="COL2" stroke-width="5"/><rect x="290" y="200" width="220" height="80" fill="COL1" opacity=".35"/><circle cx="400" cy="350" r="40" fill="COL2" opacity=".35"/><circle cx="386" cy="344" r="7" fill="DARK"/><circle cx="414" cy="344" r="7" fill="DARK"/><path d="M382 368q18 12 36 0" stroke="DARK" stroke-width="5" fill="none"/>',
        '<g fill="COL1" opacity=".55"><rect x="250" y="200" width="50" height="240" rx="8"/><rect x="320" y="160" width="50" height="280" rx="8"/><rect x="390" y="230" width="50" height="210" rx="8"/><rect x="460" y="180" width="50" height="260" rx="8"/></g><path d="M230 440h320" stroke="COL2" stroke-width="6"/><path d="M400 100v60" stroke="COL2" stroke-width="4"/>',
        '<path d="M260 420q140 -220 280 0" fill="none" stroke="COL2" stroke-width="6"/><g fill="COL1" opacity=".7"><circle cx="320" cy="330" r="20"/><circle cx="400" cy="280" r="24"/><circle cx="480" cy="330" r="20"/></g><path d="M300 400q100 30 200 0" stroke="DARK" stroke-width="6" fill="none"/>',
        '<rect x="240" y="160" width="320" height="280" fill="#150d07" stroke="COL2" stroke-width="4"/><g stroke="COL1" stroke-width="3" opacity=".55"><path d="M240 230h320M240 300h320M240 370h320M320 160v120M400 230v110M480 300v140"/></g><circle cx="400" cy="300" r="16" fill="COL1"/>',
        '<path d="M300 440V210q100 -100 200 0v230" fill="none" stroke="COL2" stroke-width="6"/><ellipse cx="400" cy="300" rx="70" ry="90" fill="COL1" opacity=".16"/><circle cx="376" cy="286" r="9" fill="DARK"/><circle cx="424" cy="286" r="9" fill="DARK"/><path d="M372 340q28 16 56 0" stroke="DARK" stroke-width="6" fill="none"/>'],
    10: ['<path d="M240 460V160h120v300M440 460V160h120v300" fill="#0c1215" stroke="COL2" stroke-width="5"/><path d="M360 160q60 -60 120 0" fill="none" stroke="COL1" stroke-width="4"/><rect x="280" y="240" width="40" height="90" fill="COL1" opacity=".4"/><rect x="480" y="240" width="40" height="90" fill="COL2" opacity=".4"/>',
        '<path d="M180 440l80 -120h100l40 120z" fill="#0c1215" stroke="COL2" stroke-width="5"/><path d="M380 440l90 -130h90l60 130z" fill="#0c1215" stroke="COL1" stroke-width="5"/><path d="M300 320h120M470 310h120" stroke="COL2" stroke-width="4"/>',
        '<path d="M400 110l140 220H260z" fill="#0c1215" stroke="COL2" stroke-width="5"/><circle cx="400" cy="260" r="34" fill="COL1" opacity=".55"/><path d="M400 310v130M320 400h160" stroke="COL1" stroke-width="5"/>',
        '<rect x="260" y="180" width="280" height="280" fill="#0c1215" stroke="COL2" stroke-width="5"/><path d="M300 230h200M300 300h200M300 370h140" stroke="COL1" opacity=".55" stroke-width="5"/><circle cx="480" cy="400" r="18" fill="COL1" opacity=".5"/>',
        '<path d="M220 430q180 -300 360 0" fill="none" stroke="COL2" stroke-width="6"/><path d="M300 430q100 -180 200 0" fill="none" stroke="COL1" stroke-width="5"/><circle cx="400" cy="240" r="30" fill="COL2" opacity=".45"/><circle cx="400" cy="240" r="10" fill="DARK"/>']
  };
  A.gDetail = function (ch, kind) {
    const s = ST[ch], g = (D.g && D.g[ch]) || null;
    let idx = 0;
    if (g && g.hall && g.hall.hotspots) { const k = g.hall.hotspots.findIndex(function (h) { return h.id === kind || h.detail === kind; }); if (k >= 0) idx = k; }
    let inner = VIGN[ch][idx % 5] || '';
    inner = inner.replace(/COL1/g, s.a).replace(/COL2/g, s.b).replace(/DARK/g, s.d);
    const svg = '<rect width="800" height="600" fill="' + s.bg[1] + '"/><rect width="800" height="600" fill="url(#gd' + ch + 'g)" opacity=".7"/>' +
      '<defs><radialGradient id="gd' + ch + 'g" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="' + s.bg[2] + '"/><stop offset="1" stop-color="' + s.d + '"/></radialGradient></defs>' +
      inner + '<rect x="18" y="18" width="764" height="564" fill="none" stroke="' + s.a + '" stroke-opacity=".35" stroke-width="2"/><path d="M18 54V18h36M746 18h36v36M18 546v36h36M746 582h36v-36" fill="none" stroke="' + s.a + '" stroke-opacity=".5" stroke-width="3"/>';
    return '<svg class="art g-detail-art" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="细看">' + svg + '</svg>';
  };

  /* ───────── 实验台：烧瓶 / 试管 / 电解或滴定架 ───────── */
  A.gLab = function (ch, idx, stage, done) {
    const s = ST[ch];
    const liq = [s.a, s.b, '#f0e6c8'][idx % 3];
    const level = done ? 250 : [200, 230, 210][Math.min(2, stage)];
    let g = '<rect width="1200" height="800" fill="' + s.bg[1] + '"/>' +
      '<defs><radialGradient id="gl' + ch + '" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="' + s.bg[2] + '"/><stop offset="1" stop-color="' + s.d + '"/></radialGradient>' +
      '<linearGradient id="glq' + ch + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + liq + '" stop-opacity=".85"/><stop offset="1" stop-color="' + liq + '" stop-opacity=".45"/></linearGradient></defs>' +
      '<rect width="1200" height="800" fill="url(#gl' + ch + ')"/>' +
      '<rect x="0" y="600" width="1200" height="200" fill="#0a0d0c"/><path d="M0 600h1200" stroke="' + s.a + '" stroke-opacity=".35" stroke-width="4"/>';
    /* 实验架与背景瓶 */
    for (let i = 0; i < 5; i++) { const x = 90 + i * 230; g += '<rect x="' + x + '" y="250" width="60" height="350" rx="10" fill="' + (i % 2 ? '#1a2420' : '#241a12') + '" opacity=".55" stroke="' + s.b + '" stroke-opacity=".18"/>'; }
    if (idx === 0) {
      /* 烧瓶 */
      g += '<path d="M480 210h80M505 210v90l-140 250q-20 60 45 60h220q65 0 45 -60l-140 -250v-90" fill="rgba(210,230,230,.08)" stroke="' + s.b + '" stroke-width="6"/>';
      g += '<path d="M405 430h230l55 100q14 46 -35 46h-270q-49 0 -35 -46z" fill="url(#glq' + ch + ')" opacity=".85"/>';
      for (let i = 0; i < 9; i++) g += '<circle cx="' + (450 + (i * 63) % 150) + '" cy="' + (480 + (i * 37) % 80) + '" r="' + (4 + i % 5) + '" fill="' + s.b + '" opacity=".45"/>';
      g += '<ellipse cx="520" cy="545" rx="150" ry="30" fill="none" stroke="' + s.a + '" stroke-opacity=".4" stroke-width="3"/>';
    } else if (idx === 1) {
      /* 试管排 */
      for (let i = 0; i < 4; i++) {
        const x = 300 + i * 150;
        g += '<path d="M' + (x - 34) + ' 180v300q0 50 34 50t34 -50V180" fill="rgba(210,230,230,.07)" stroke="' + s.b + '" stroke-width="5"/>';
        const hgt = i <= stage + (done ? 2 : 0) ? 190 : 80;
        g += '<path d="M' + (x - 28) + ' ' + (470 - hgt) + 'h56v' + (hgt - 40) + 'q0 40 -28 40t-28 -40z" fill="url(#glq' + ch + ')" opacity="' + (i <= stage + (done ? 2 : 0) ? '.9' : '.45') + '"/>';
        for (let b = 0; b < 4; b++) g += '<circle cx="' + (x - 14 + (b * 11) % 28) + '" cy="' + (330 + b * 22) + '" r="' + (3 + b % 3) + '" fill="' + s.b + '" opacity=".4"/>';
      }
      g += '<rect x="220" y="520" width="560" height="26" rx="10" fill="#1a201c" stroke="' + s.a + '" stroke-opacity=".3"/>';
    } else {
      /* 原电池 / 滴定架 */
      g += '<rect x="300" y="140" width="600" height="16" fill="#1a201c" stroke="' + s.a + '" stroke-opacity=".4"/>';
      g += '<path d="M600 156v340" stroke="' + s.b + '" stroke-width="8" opacity=".7"/><rect x="570" y="490" width="60" height="26" fill="#1a201c"/>';
      g += '<path d="M600 260v160" stroke="' + s.a + '" stroke-width="4"/><ellipse cx="600" cy="430" rx="12" ry="18" fill="' + liq + '"/>';
      for (let i = 0; i < 2; i++) {
        const x = 360 + i * 420;
        g += '<rect x="' + (x - 70) + '" y="330" width="140" height="200" rx="14" fill="rgba(210,230,230,.06)" stroke="' + s.b + '" stroke-width="5"/>';
        g += '<rect x="' + (x - 62) + '" y="' + (440 - (done ? 30 : 0)) + '" width="124" height="' + (82 + (done ? 30 : 0)) + '" rx="8" fill="url(#glq' + ch + ')" opacity=".8"/>';
        g += '<rect x="' + (x - 12) + '" y="370" width="24" height="120" fill="#1c2622" stroke="' + s.a + '" stroke-opacity=".5"/>';
      }
      g += '<path d="M360 370q130 -120 420 0" fill="none" stroke="' + s.a + '" stroke-width="5" stroke-dasharray="12 8"/>';
    }
    g += '<rect width="1200" height="800" fill="none"/>';
    return wrapSvg(ch, 1200, 800, 'g-lab-art g-lab-' + ch + (done ? ' done' : ''), ST[ch].label + ' · 实验台', g);
  };

  /* ───────── 峰值：背景 + 巨脸 / 无数倒影 ───────── */
  A.gPeak = function (ch) {
    const s = ST[ch];
    let g = bg(ch, 'peak');
    if (ch === 8) g += '<rect width="1600" height="1000" fill="' + s.d + '" opacity=".25"/>';
    else g += '<rect width="1600" height="1000" fill="#020304" opacity=".42"/>';
    if (ch === 3) {
      /* 雾里巨大的、由窗格拼成的脸 */
      g += '<g transform="translate(800 470)" opacity=".78"><ellipse rx="250" ry="310" fill="' + s.b + '" opacity=".1"/><ellipse cx="-88" cy="-60" rx="46" ry="60" fill="' + s.d + '"/><ellipse cx="88" cy="-60" rx="46" ry="60" fill="' + s.d + '"/><circle cx="-80" cy="-54" r="18" fill="' + s.a + '"/><circle cx="96" cy="-54" r="18" fill="' + s.a + '"/><path d="M-130 70q130 90 260 0" stroke="' + s.d + '" stroke-width="30" fill="none"/><text x="0" y="150" text-anchor="middle" font-family="serif" font-size="52" fill="' + s.a + '" letter-spacing="16" opacity=".85">你选错了</text></g>';
    } else if (ch === 4) {
      for (let i = 0; i < 7; i++) { const x = 180 + i * 200; g += '<g transform="translate(' + x + ' ' + (300 + (i % 2) * 40) + ')" opacity=".72"><ellipse rx="44" ry="58" fill="' + s.d + '" stroke="' + s.a + '" stroke-width="3"/><path d="M-66 250q0 -180 66 -200q66 20 66 200z" fill="' + s.d + '" stroke="' + s.a + '" stroke-width="3"/><circle cx="-16" cy="-12" r="6" fill="' + s.b + '"/><circle cx="16" cy="-12" r="6" fill="' + s.b + '"/></g>'; }
      g += '<text x="800" y="900" text-anchor="middle" font-family="serif" font-size="46" fill="' + s.a + '" letter-spacing="12" opacity=".8">别让它换过去</text>';
    } else if (ch === 5) {
      for (let i = 0; i < 12; i++) { const x = 120 + (i * 173) % 1400, y = 160 + (i * 131) % 620; g += '<path d="M' + x + ' ' + y + 'l46 60l-30 84l-64 0l-26 -80z" fill="' + s.b + '" opacity=".14" stroke="' + s.a + '" stroke-opacity=".5"/><circle cx="' + x + '" cy="' + (y + 70) + '" r="7" fill="' + s.a + '"/>'; }
    } else if (ch === 6) {
      g += '<g transform="translate(800 430)"><circle r="300" fill="#0f0b07" stroke="' + s.a + '" stroke-width="10"/><text x="0" y="-40" text-anchor="middle" font-family="serif" font-size="150" fill="' + s.a + '" letter-spacing="10">3:07</text><circle cx="-70" cy="90" r="30" fill="' + s.d + '"/><circle cx="70" cy="90" r="30" fill="' + s.d + '"/><circle cx="-62" cy="86" r="10" fill="' + s.b + '"/><circle cx="78" cy="86" r="10" fill="' + s.b + '"/></g>';
    } else if (ch === 7) {
      g += '<g transform="translate(800 780)"><ellipse rx="360" ry="160" fill="' + s.d + '" opacity=".8"/><ellipse cx="0" cy="20" rx="250" ry="100" fill="' + s.b + '" opacity=".12"/><circle cx="-90" cy="-10" r="26" fill="' + s.a + '" opacity=".55"/><circle cx="90" cy="-10" r="26" fill="' + s.a + '" opacity=".55"/><path d="M-120 70q120 80 240 0" stroke="' + s.d + '" stroke-width="20" fill="none"/>';
      for (let i = 0; i < 5; i++) g += '<g transform="translate(' + (-260 + i * 130) + ' -200) rotate(' + (i * 12 - 20) + ')" fill="' + s.b + '" opacity=".55"><ellipse rx="22" ry="28"/><rect x="-20" y="-60" width="8" height="40" rx="4"/><rect x="-9" y="-68" width="8" height="46" rx="4"/><rect x="2" y="-66" width="8" height="44" rx="4"/><rect x="13" y="-56" width="8" height="34" rx="4"/></g>';
      g += '</g>';
    } else if (ch === 8) {
      g += '<g transform="translate(800 420)"><circle r="250" fill="#fff3e0" opacity=".35"/>';
      for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g += '<ellipse cx="' + (Math.cos(a) * 170).toFixed(0) + '" cy="' + (Math.sin(a) * 170).toFixed(0) + '" rx="120" ry="64" fill="' + (k % 2 ? '#ff9db0' : '#ffc0cb') + '" opacity=".7" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + (Math.cos(a) * 170).toFixed(0) + ' ' + (Math.sin(a) * 170).toFixed(0) + ')"/>'; }
      g += '<circle r="94" fill="#5b2030"/><circle r="52" fill="' + s.d + '"/><circle cx="18" cy="-12" r="14" fill="' + s.b + '"/></g>';
    } else if (ch === 9) {
      for (let i = 0; i < 6; i++) { const x = 250 + i * 220; g += '<g transform="translate(' + x + ' ' + (360 + (i % 3) * 60) + ')" opacity=".7"><rect x="-70" y="-90" width="140" height="180" rx="12" fill="#1a0f08" stroke="' + s.a + '" stroke-opacity=".5"/><circle cx="-22" cy="-10" r="12" fill="' + s.a + '" opacity=".8"/><circle cx="22" cy="-10" r="12" fill="' + s.a + '" opacity=".8"/><path d="M-26 40q26 20 52 0" stroke="' + s.a + '" stroke-width="6" fill="none"/></g>'; }
    } else {
      /* 塔：三层炉口与无数上来的影子 */
      for (let i = 0; i < 8; i++) { const x = 140 + i * 190; g += '<g fill="' + s.d + '" stroke="' + (i % 2 ? s.a : s.b) + '" stroke-opacity=".45"><ellipse cx="' + x + '" cy="640" rx="30" ry="38"/><path d="M' + (x - 46) + ' 900q0 -150 46 -172q46 22 46 172z"/><circle cx="' + (x - 10) + '" cy="636" r="4" fill="' + s.b + '"/><circle cx="' + (x + 10) + '" cy="636" r="4" fill="' + s.b + '"/></g>'; }
      g += '<text x="800" y="200" text-anchor="middle" font-family="serif" font-size="56" fill="' + s.a + '" letter-spacing="16" opacity=".75">没有安全答案</text>';
    }
    return wrapSvg(ch, 1600, 1000, 'g-peak-art g-peak-' + ch, ST[ch].label + ' · 名场面', g);
  };

  /* ───────── Boss：按章母题拼出的巨像（三相换色换形） ───────── */
  A.gBoss = function (ch, phase) {
    const s = ST[ch], g = (D.g && D.g[ch]) || null;
    const keys = g ? g.boss.phases.map(function (p) { return p.key; }) : ['a', 'b', 'c'];
    const pi = Math.max(0, keys.indexOf(phase));
    const phaseColors = [s.a, s.b, '#f0e6c8'];
    const col = phaseColors[pi] || s.a, col2 = pi === 0 ? s.b : s.a;
    const after = phase === 'after';
    let inner = defs(ch, s) + '<rect width="1600" height="1000" fill="' + s.bg[1] + '"/>' +
      '<defs><radialGradient id="gb' + ch + '" cx=".5" cy=".4" r=".72"><stop offset="0" stop-color="' + (after ? s.bg[2] : col) + '" stop-opacity="' + (after ? '.4' : '.34') + '"/><stop offset=".55" stop-color="' + s.bg[0] + '" stop-opacity=".7"/><stop offset="1" stop-color="' + s.d + '"/></radialGradient></defs>' +
      '<rect width="1600" height="1000" fill="url(#gb' + ch + ')"/>' +
      '<rect width="1600" height="1000" fill="' + s.d + '" opacity=".25"/>';
    /* 背景母题（裁切淡化） */
    inner += '<g opacity=".32" transform="translate(800 500) scale(.92) translate(-800 -500)">' + motif(ch, 'hall') + '</g>';
    /* 地面 */
    inner += '<ellipse cx="800" cy="910" rx="560" ry="90" fill="' + s.d + '" opacity=".75"/><ellipse cx="800" cy="910" rx="360" ry="46" fill="' + col + '" opacity=".14"/>';
    /* 巨像：长袍、双手、头、胸口炉心 */
    inner += '<g transform="translate(800 0)"><g class="g-boss-fig">';
    inner += '<path d="M0 320C-210 420 -300 650 -330 900H330C300 650 210 420 0 320Z" fill="' + s.d + '" stroke="' + col + '" stroke-opacity=".55" stroke-width="5"/>';
    inner += '<path d="M0 320C-120 440 -160 680 -180 900M0 320C120 440 160 680 180 900" stroke="' + col2 + '" stroke-opacity=".25" fill="none" stroke-width="3"/>';
    /* 双手 */
    inner += '<g stroke="' + col + '" stroke-opacity=".65" stroke-width="6" fill="' + s.d + '"><path d="M-330 560L-470 640L-430 740L-310 700Z"/><path d="M330 560L470 640L430 740L310 700Z"/></g>';
    for (let i = 0; i < 4; i++) inner += '<path d="M' + (-462 + i * 10) + ' ' + (658 + i * 16) + 'l-56 22" stroke="' + col + '" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="M' + (462 - i * 10) + ' ' + (658 + i * 16) + 'l56 22" stroke="' + col + '" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/>';
    /* 头：不同章不同冠饰 */
    inner += '<ellipse cx="0" cy="240" rx="118" ry="140" fill="' + s.d + '" stroke="' + col + '" stroke-width="6"/>';
    inner += '<ellipse cx="-42" cy="226" rx="20" ry="28" fill="' + col + '"/><ellipse cx="42" cy="226" rx="20" ry="28" fill="' + col + '"/><ellipse cx="-42" cy="226" rx="6" ry="22" fill="' + s.d + '"/><ellipse cx="42" cy="226" rx="6" ry="22" fill="' + s.d + '"/>';
    inner += '<path d="M-52 304Q0 344 52 304" stroke="' + s.d + '" stroke-width="14" fill="none"/><path d="M-52 304Q0 344 52 304" stroke="' + col + '" stroke-opacity=".5" stroke-width="4" fill="none"/>';
    /* 胸口炉心 / 核心 */
    inner += '<circle cx="0" cy="560" r="84" fill="' + s.d + '" stroke="' + col + '" stroke-width="5"/><circle cx="0" cy="560" r="46" fill="' + col + '" opacity=".55"/><circle cx="0" cy="560" r="18" fill="' + s.b + '"/>';
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; inner += '<path d="M' + (Math.cos(a) * 60).toFixed(0) + ' ' + (560 + Math.sin(a) * 60).toFixed(0) + 'L' + (Math.cos(a) * 82).toFixed(0) + ' ' + (560 + Math.sin(a) * 82).toFixed(0) + '" stroke="' + col2 + '" stroke-opacity=".55" stroke-width="4"/>'; }
    /* 章母题冠饰 */
    if (ch === 3) inner += '<path d="M-118 160q118 -150 236 0" fill="none" stroke="' + col + '" stroke-width="6" opacity=".6"/><g fill="' + col2 + '" opacity=".55"><circle cx="-130" cy="180" r="8"/><circle cx="-150" cy="240" r="5"/><circle cx="132" cy="170" r="7"/><circle cx="156" cy="230" r="5"/><circle cx="0" cy="84" r="10"/></g>';
    else if (ch === 4) inner += '<g stroke="' + col + '" stroke-width="5" fill="none" opacity=".65"><rect x="-190" y="120" width="90" height="200" rx="45"/><rect x="100" y="120" width="90" height="200" rx="45"/></g>';
    else if (ch === 5) inner += '<g fill="' + col + '" opacity=".3" stroke="' + col2 + '" stroke-width="3"><path d="M0 50l52 70l-24 74h-56L-52 120z"/><path d="M-190 220l40 50l-30 66h-50l-24 -60z"/><path d="M190 220l40 50l-30 66h-50l-24 -60z"/></g>';
    else if (ch === 6) inner += '<g transform="translate(0 110)" fill="none" stroke="' + col + '" stroke-width="5" opacity=".75"><circle r="64"/><path d="M0 0V-40M0 0L30 16"/></g>' + '<g stroke="' + col2 + '" stroke-width="6" opacity=".6"><path d="M-230 480V700M230 480V700"/></g>';
    else if (ch === 7) inner += '<g fill="' + col2 + '" opacity=".3">' + Array.from({ length: 7 }).map(function (_, k) { return '<ellipse cx="' + (-220 + k * 74) + '" cy="' + (120 + (k % 2) * 26) + '" rx="30" ry="16"/>'; }).join('') + '</g><path d="M-160 150q160 -90 320 0" fill="none" stroke="' + col + '" stroke-width="5" opacity=".55"/>';
    else if (ch === 8) inner += '<g opacity=".75">' + Array.from({ length: 9 }).map(function (_, k) { const a = k * Math.PI * 2 / 9; return '<ellipse cx="' + (Math.cos(a) * 130).toFixed(0) + '" cy="' + (190 + Math.sin(a) * 66).toFixed(0) + '" rx="52" ry="28" fill="' + (k % 2 ? '#ff9db0' : '#ffd0d8') + '" opacity=".65"/>'; }).join('') + '</g><path d="M-200 700q40 -200 90 -220M200 700q-40 -200 -90 -220" stroke="#8fbf7a" stroke-width="12" fill="none" opacity=".7"/>';
    else if (ch === 9) inner += '<g fill="' + s.d + '" stroke="' + col + '" stroke-width="4" opacity=".85"><rect x="-150" y="80" width="70" height="120" rx="10"/><rect x="80" y="80" width="70" height="120" rx="10"/><rect x="-35" y="54" width="70" height="120" rx="10" fill="' + col + '" opacity=".45"/></g>';
    else inner += '<g stroke="' + col + '" stroke-width="7" fill="none" opacity=".6"><path d="M-150 130h300M-120 130V40M120 130V40"/></g><path d="M-210 820q210 -120 420 0" stroke="' + col2 + '" stroke-width="10" fill="none" opacity=".5"/>';
    inner += '</g></g>';
    /* 前景雾与暗角 */
    inner += '<rect y="760" width="1600" height="240" fill="url(#g' + ch + 'fog)"/><rect width="1600" height="1000" fill="url(#' + ch + 'vig)"/>';
    inner += '<g fill="none" stroke="' + col + '" stroke-opacity=".28" stroke-width="2"><path d="M30 60V30h50M1520 30h50v30M30 940v30h50M1520 970h50v-30"/></g>';
    return wrapSvg(ch, 1600, 1000, 'art boss-svg g-boss-svg g-boss-' + ch + (after ? ' is-after' : ''), (g ? g.boss.name + ' · ' + (phase || '') : ST[ch].label), inner, ' data-phase="' + esc(phase || '') + '"');
  };

  /* ───────── 结局（天亮 / 天亮前的尾声） ───────── */
  A.gEnd = function (ch) {
    return wrapSvg(ch, 1600, 1000, 'g-end-art g-end-' + ch, ST[ch].label + ' · 天亮', bg(ch, 'dawn'));
  };
})();
