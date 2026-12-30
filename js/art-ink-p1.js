/* c20 美术升级 · 第三至十章守关怪（全部重绘，旧纸墨线 + 淡彩；每章独立剪影、脸与化学母题）
   3 三雾 / 4 早半秒 / 5 晶格 / 6 永动 / 7 井眠 / 8 甜笼 / 9 百味 / 10 净炉 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const D = H.data;
  const K = A.ink, C = K.C, N = K.N;

  function wrapG(ch, phase, label, inner, bg, p, after) {
    return '<svg class="art boss-svg g-boss-svg ink-g-boss ink-g' + ch + (after ? ' is-after' : '') + '" data-phase="' + K.esc(phase || '') + '" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + K.esc(label) + '">' +
      K.defs(p, { seed: 31 + ch, hatch: '#14110d' }) + bg + '<g class="g-boss-fig ink-fig"' + (after ? ' opacity=".4"' : '') + '>' + inner + '</g>' +
      '<g fill="none" stroke="#c9b48a" stroke-opacity=".24" stroke-width="2"><path d="M34 74V34h74M1492 34h74v40M34 926v40h74M1492 966h74v-40"/></g>' +
      K.grain(p, 1600, 1000, .42) + '</svg>';
  }
  function bgBase(p, c1, c2, glow, gx, gy, gr) {
    return '<defs>' +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".55" stop-color="' + c2 + '"/><stop offset="1" stop-color="#040403"/></linearGradient>' +
      '<radialGradient id="' + p + 'gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + glow + '" stop-opacity=".38"/><stop offset=".55" stop-color="' + glow + '" stop-opacity=".1"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'vg" cx=".5" cy=".5" r=".75"><stop offset=".52" stop-color="#030302" stop-opacity="0"/><stop offset="1" stop-color="#030302" stop-opacity=".9"/></radialGradient>' +
      '</defs><rect width="1600" height="1000" fill="url(#' + p + 'bg)"/><ellipse cx="' + gx + '" cy="' + gy + '" rx="' + gr + '" ry="' + N(gr * .74) + '" fill="url(#' + p + 'gl)"/>';
  }
  function vig(p) { return '<rect width="1600" height="1000" fill="url(#' + p + 'vg)"/>'; }
  function hlines(x, y, w, n, gap, col, op, sw) { let o = ''; for (let i = 0; i < n; i++) o += '<path d="M' + x + ' ' + (y + i * gap) + ' q' + w / 2 + ' ' + ((i % 2 ? 6 : -6)) + ' ' + w + ' 0" fill="none" stroke="' + col + '" stroke-width="' + (sw || 3) + '" opacity="' + op + '"/>'; return o; }
  function tinyFace(p, x, y, s, col, ink, tilt) {
    /* 晶体切面上的微小错脸：两点眼 + 一道不情愿的嘴 */
    return '<g transform="translate(' + N(x) + ' ' + N(y) + ') scale(' + s + ') rotate(' + (tilt || 0) + ')">' +
      '<ellipse cx="-8" cy="-3" rx="3.4" ry="2.4" fill="' + ink + '"/><ellipse cx="8" cy="-4" rx="3" ry="2.2" fill="' + ink + '"/>' +
      '<path d="M-6 7 q6 ' + (tilt > 0 ? -5 : 5) + ' 12 -1" stroke="' + ink + '" stroke-width="2.2" fill="none" opacity=".8"/>' +
      '<circle cx="-8" cy="-3" r="1" fill="' + col + '"/><circle cx="8" cy="-4" r="1" fill="' + col + '"/></g>';
  }

  /* ══════════════ 3 酸雾高地 · 三雾 ══════════════ */
  function face3(p, kind, pi, active) {
    const ink = C.ink;
    const COL = { chlor: ['#b8c95a', '#e8f0a6', '#31401a'], sulfur: ['#ddd8bf', '#f7f2dc', '#5a5540'], nitro: ['#b96a3c', '#e8a06c', '#4a2412'] }[kind];
    const c = COL[0], c2 = COL[1], c3 = COL[2];
    let g = '';
    /* 雾团底：揪成团的酸雾（不是花） */
    if (kind === 'chlor') {
      g += '<path d="M-112 40 C-150 -20 -120 -96 -62 -120 C-46 -170 34 -180 64 -136 C128 -142 152 -72 124 -24 C156 30 118 96 62 102 C44 142 -40 150 -78 118 C-112 122 -132 86 -112 40 Z" fill="' + c3 + '" stroke="' + ink + '" stroke-width="7"/>';
      g += '<path d="M-96 30 C-124 -18 -98 -82 -50 -100 C-32 -140 28 -146 54 -112 C104 -116 124 -62 102 -22 C130 24 96 76 52 82 C34 114 -32 122 -66 96 C-94 98 -112 68 -96 30 Z" fill="' + c + '" opacity=".42"/>';
      /* 破防毒面具（瓷白面罩） */
      g += '<path d="M-78 -32 C-80 -92 -40 -122 6 -120 C56 -118 88 -84 86 -24 C84 30 56 64 6 72 C-48 72 -76 38 -78 -32 Z" fill="#c9c9ad" stroke="' + ink + '" stroke-width="6"/>';
      g += '<path d="M-78 -32 C-80 -92 -40 -122 6 -120 L6 72 C-48 72 -76 38 -78 -32 Z" fill="' + c + '" opacity=".18"/>';
      /* 双目镜片：破裂滴酸 */
      g += '<circle cx="-34" cy="-32" r="23" fill="#0b0f07" stroke="' + ink + '" stroke-width="6"/><circle cx="38" cy="-32" r="23" fill="#0b0f07" stroke="' + ink + '" stroke-width="6"/>';
      g += '<circle cx="-34" cy="-32" r="11" fill="' + c2 + '" opacity=".85"/><circle cx="38" cy="-32" r="11" fill="' + c2 + '" opacity=".85"/>';
      g += '<path d="M-46 -40 l10 12 l-6 10 M46 -28 l-12 8" stroke="' + ink + '" stroke-width="2.6" fill="none"/>';
      g += K.drip(-34, -10, 84, 12, c2, .8) + K.drip(38, -8, 60, 10, c2, .75);
      /* 呼吸滤罐（左侧破裂漏绿雾，右侧瘪罐） */
      g += '<circle cx="-72" cy="26" r="27" fill="' + c3 + '" stroke="' + ink + '" stroke-width="6"/><circle cx="-72" cy="26" r="15" fill="' + c + '" opacity=".8"/><path d="M-96 18 l14 14 l-8 12 l16 10" stroke="' + ink + '" stroke-width="3.4" fill="none"/>';
      g += '<circle cx="76" cy="30" r="21" fill="' + c3 + '" stroke="' + ink + '" stroke-width="6"/><circle cx="76" cy="30" r="9" fill="' + ink + '"/><path d="M60 40 l30 8 M58 48 l26 6" stroke="' + ink + '" stroke-width="2.6" opacity=".7"/>';
      /* 面具嘴部格栅 + 下方露出的溺雾骷髅颌 */
      g += '<path d="M-36 26 h76 l-8 30 h-60z" fill="' + c3 + '" stroke="' + ink + '" stroke-width="5"/>';
      for (let i = 0; i < 5; i++) g += '<path d="M' + (-26 + i * 14) + ' 26 v30" stroke="' + c2 + '" stroke-width="3.4" opacity=".8"/>';
      g += '<path d="M-54 60 C-40 92 34 98 58 64 C28 80 -26 78 -54 60 Z" fill="#d9d2b8" stroke="' + ink + '" stroke-width="4" opacity=".9"/>';
      g += '<path d="M-34 74 l2 12 l6 -10 l6 12 l6 -12 l6 12 l6 -12 l6 10 l4 -12" fill="none" stroke="#e6dfc8" stroke-width="4" stroke-linejoin="round"/>';
      g += K.drip(-6, 86, 70, 14, c2, .7);
    } else if (kind === 'sulfur') {
      /* 无色呛烟：漂白骷髅，烟丝作发，空洞眼窝，张口嘶声 */
      g += '<path d="M-86 30 C-120 -28 -88 -88 -46 -102 C-30 -150 52 -156 78 -108 C132 -98 142 -30 110 14 C134 62 96 108 50 108 C28 140 -38 142 -64 110 C-98 110 -112 74 -86 30 Z" fill="' + c3 + '" stroke="' + ink + '" stroke-width="7" opacity=".9"/>';
      g += '<path d="M-64 -28 C-66 -86 -26 -112 18 -110 C64 -106 90 -70 86 -16 C84 34 56 64 18 70 C-22 76 -62 40 -64 -28 Z" fill="#e7e1ca" stroke="' + ink + '" stroke-width="6"/>';
      g += '<path d="M-64 -28 C-66 -86 -26 -112 18 -110 L18 70 C-22 76 -62 40 -64 -28 Z" fill="url(#' + p + 'h1)" opacity=".22"/>';
      /* 烟丝头发（向上漂散） */
      g += '<g fill="none" stroke="#f1ecd8" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M-50 -92 C-70 -140 -50 -176 -30 -196 M-16 -108 C-22 -154 2 -186 16 -206 M24 -106 C38 -152 66 -170 88 -188 M64 -82 C90 -116 112 -128 132 -134"/></g>';
      /* 空眼窝与鼻洞（三洞） */
      g += '<ellipse cx="-28" cy="-36" rx="20" ry="24" fill="#0c0d0a" stroke="' + ink + '" stroke-width="5"/><ellipse cx="38" cy="-36" rx="20" ry="24" fill="#0c0d0a" stroke="' + ink + '" stroke-width="5"/>';
      g += '<path d="M4 -18 l-10 22 h18z" fill="#0c0d0a" stroke="' + ink + '" stroke-width="4"/>';
      /* 呛烟从眼窝口鼻冒出 */
      g += '<g fill="none" stroke="' + c2 + '" stroke-width="7" stroke-linecap="round" opacity=".65"><path d="M-28 -58 C-40 -84 -18 -100 -26 -124 M38 -58 C26 -88 50 -98 44 -126 M4 4 C-8 26 12 36 0 58"/></g>';
      /* 大张的颌：漂白牙列 */
      g += '<path d="M-46 40 C-20 28 34 28 54 42 C46 88 22 104 4 104 C-18 104 -40 86 -46 40 Z" fill="#0c0d0a" stroke="' + ink + '" stroke-width="6"/>';
      g += '<path d="M-36 44 l6 14 l8 -12 l8 14 l8 -14 l8 14 l8 -12 l8 12 l6 -14" fill="none" stroke="#f4efdc" stroke-width="5" stroke-linejoin="round"/>';
      g += '<path d="M-28 84 l6 14 l8 -12 l8 14 l8 -14 l8 12 l6 -10" fill="none" stroke="#f4efdc" stroke-width="4" stroke-linejoin="round"/>';
      g += '<path d="M-100 70 C-130 100 -110 140 -78 152 M102 66 C136 96 122 140 90 156" fill="none" stroke="#e6e0ca" stroke-width="5" opacity=".55"/>';
    } else {
      /* 红棕硝烟：灼裂的怒面，烟齿，眼洞冒火 */
      g += '<path d="M-106 36 C-142 -26 -106 -102 -48 -122 C-28 -170 50 -174 76 -126 C138 -120 154 -48 124 4 C154 52 118 108 64 112 C40 148 -40 150 -72 116 C-110 116 -130 78 -106 36 Z" fill="' + c3 + '" stroke="' + ink + '" stroke-width="7"/>';
      g += '<path d="M-88 -24 C-88 -90 -42 -118 8 -116 C62 -114 94 -76 92 -14 C90 46 60 78 10 84 C-42 84 -86 46 -88 -24 Z" fill="' + c + '" stroke="' + ink + '" stroke-width="6"/>';
      g += '<path d="' + K.cracks(301, 0, -10, 130, 9) + '" fill="none" stroke="' + ink + '" stroke-width="3.6" opacity=".8"/>';
      g += '<path d="' + K.cracks(302, 10, 0, 90, 6) + '" fill="none" stroke="' + c2 + '" stroke-width="3" opacity=".85"/>';
      /* 灼眼（斜吊火洞） */
      g += '<path d="M-72 -44 q28 -20 52 4 q-26 18 -52 -4z" fill="#160b06" stroke="' + ink + '" stroke-width="5"/><path d="M20 -40 q26 -22 54 0 q-26 18 -54 0z" fill="#160b06" stroke="' + ink + '" stroke-width="5"/>';
      g += '<circle cx="-44" cy="-38" r="9" fill="' + c2 + '"/><circle cx="48" cy="-36" r="9" fill="' + c2 + '"/><circle cx="-42" cy="-40" r="3" fill="#fff"/><circle cx="50" cy="-38" r="3" fill="#fff"/>';
      /* 被酸蚀的撕裂嘴：烟牙 */
      g += '<path d="M-64 30 C-30 16 34 16 68 34 C56 90 28 110 4 110 C-24 110 -52 86 -64 30 Z" fill="#140a06" stroke="' + ink + '" stroke-width="6"/>';
      for (let i = 0; i < 6; i++) g += '<path d="M' + (-48 + i * 18) + ' 34 l8 22 l8 -20z" fill="' + c2 + '" opacity=".85" stroke="' + ink + '" stroke-width="2.4"/>';
      for (let i = 0; i < 5; i++) g += '<path d="M' + (-40 + i * 18) + ' 84 l7 -18 l8 18z" fill="' + c2 + '" opacity=".7" stroke="' + ink + '" stroke-width="2.4"/>';
      /* 烟舌/烟流 */
      g += '<g fill="none" stroke="' + c2 + '" stroke-width="6" stroke-linecap="round" opacity=".55"><path d="M0 112 C-16 144 12 164 -4 196 M-70 94 C-100 122 -80 150 -100 176 M70 92 C102 118 86 150 108 174"/></g>';
      g += K.splat(303, 0, 0, 150, 14, c2, .45);
    }
    /* 底部雾柱（从地底升起的一股酸雾） */
    g += '<path d="M-52 110 C-84 200 -50 280 -72 380 L84 380 C60 280 86 200 50 112 Z" fill="' + c + '" opacity=".16"/>';
    g += '<path d="M-24 118 C-44 210 -20 290 -36 380 L38 380 C22 290 40 210 22 118 Z" fill="' + c2 + '" opacity=".14"/>';
    if (active) g += '<ellipse cx="0" cy="0" rx="190" ry="176" fill="' + c + '" opacity=".13" filter="url(#' + p + 'soft)"/>';
    return g;
  }
  A.gBoss = function (ch, phase) {
    ch = Number(ch);
    const g = D.g && D.g[ch];
    const keys = g && g.boss && g.boss.phases ? g.boss.phases.map(function (x) { return x.key; }) : ['a', 'b', 'c'];
    const pi = Math.max(0, keys.indexOf(phase));
    const after = phase === 'after';
    const p = K.pid('gb' + ch);
    let inner = '', bg = '';
    if (ch === 3) {
      bg = bgBase(p, '#141c0f', '#070a05', '#c9d94a', 800, 430, 560);
      /* 歪厂房剪影 + 酸液瀑布 */
      bg += '<g fill="#070b05" opacity=".9"><path d="M0 700 L0 380 l210 -40 l60 60 l160 -110 l80 40 l0 370z"/><path d="M1040 700 l20 -340 l150 -30 l70 60 l130 -90 l190 20 l0 380z"/><rect x="330" y="230" width="46" height="300"/><rect x="1140" y="200" width="52" height="320"/></g>';
      bg += '<path d="M0 690 q400 40 800 0 t800 0 v310 H0z" fill="#0a0f08"/>';
      bg += '<ellipse cx="800" cy="880" rx="470" ry="44" fill="#c9d94a" opacity=".1"/>';
      /* 三张鬼面：当前相居中放大，另两相退到两侧暗处 */
      const ord = [['chlor', 'sulfur', 'nitro'], ['sulfur', 'nitro', 'chlor'], ['nitro', 'chlor', 'sulfur']][pi];
      const pos = [[800, 400, 1.2], [524, 470, .8], [1076, 470, .8]];
      /* 先画两侧暗的 */
      for (let k = 2; k >= 1; k--) {
        inner += '<g transform="translate(' + pos[k][0] + ' ' + pos[k][1] + ') scale(' + pos[k][2] + ')" opacity=".42">' + face3(p, ord[k], pi, false) + '</g>';
      }
      /* 三股雾拧成的结 */
      inner += '<g fill="none" stroke-linecap="round" opacity=".7"><path d="M544 520 C620 580 700 480 800 540 C900 600 980 500 1056 540" stroke="#b8c95a" stroke-width="12"/><path d="M544 556 C620 616 700 520 800 580 C900 640 980 540 1056 580" stroke="#ddd8bf" stroke-width="9" opacity=".6"/><path d="M544 500 C620 552 700 452 800 512 C900 572 980 472 1056 512" stroke="#b96a3c" stroke-width="9" opacity=".6"/></g>';
      inner += '<g transform="translate(' + pos[0][0] + ' ' + pos[0][1] + ') scale(' + pos[0][2] + ')">' + face3(p, ord[0], pi, true) + '</g>';
      /* 雾电/酸滴 */
      inner += '<g fill="none" stroke="#e6f0a2" stroke-width="4" opacity=".55"><path d="M600 420 l14 -24 l10 18 l16 -26 l10 20 l18 -18 M980 420 l-14 -24 l-10 18 l-16 -26 l-10 20 l-18 -18"/></g>';
    }
    else if (ch === 4) {
      /* 镜厅：碎镜、冷银、镜中林昭与镜骨多手 */
      const dbl = pi === 2, pat = pi >= 1;
      bg = bgBase(p, '#0b1420', '#04070c', '#bcd8ee', 800, 440, 600);
      bg += '<g fill="#060b12" stroke="#9fb8c9" stroke-opacity=".22" stroke-width="4">';
      for (let i = 0; i < 4; i++) bg += '<path d="M' + (60 + i * 400) + ' 900 V330 A165 165 0 0 1 ' + (390 + i * 400) + ' 330 V900 Z"/>';
      bg += '</g>';
      /* 悬吊裂镜与银矿晶簇 */
      for (let i = 0; i < 6; i++) {
        const x = 120 + i * 270, y = 60 + (i % 2) * 40;
        bg += '<path d="M' + x + ' ' + y + ' l52 -14 l-4 150 l-52 10z" fill="#0b1622" stroke="#b9d2e2" stroke-opacity=".3" stroke-width="3"/>';
      }
      bg += '<g fill="#1a2634" stroke="#bcd8ee" stroke-width="3" opacity=".75"><path d="M120 850 l34 -120 l30 20 l-10 100z"/><path d="M180 860 l10 -150 l34 30 l-6 120z"/><path d="M1350 850 l-34 -120 l-30 20 l10 100z"/><path d="M1470 852 l26 -112 l22 26 l-10 86z"/></g>';
      bg += '<ellipse cx="800" cy="900" rx="520" ry="48" fill="#03070b" opacity=".85"/><ellipse cx="800" cy="888" rx="400" ry="34" fill="#bcd8ee" opacity=".12"/>';
      /* 大拱镜框（旧铜银边） */
      inner += '<path d="M604 900 V420 C604 280 690 186 800 186 C910 186 996 280 996 420 V900 Z" fill="#0d1a26" stroke="' + C.ink + '" stroke-width="10"/>';
      inner += '<path d="M632 900 V424 C632 302 706 216 800 216 C894 216 968 302 968 424 V900 Z" fill="#22313f" stroke="#9fb9c9" stroke-width="5"/>';
      /* 镜面：左半淡青银（映林昭），右半暗银（镜骨） */
      inner += '<path d="M800 222 C888 222 962 304 962 424 V894 L800 894 Z" fill="#16222e"/>';
      inner += '<path d="M800 222 C712 222 638 304 638 424 V894 L800 894 Z" fill="#b9cdd8"/>';
      inner += '<path d="M800 222 C712 222 638 304 638 424 V894 L800 894 Z" fill="url(#' + p + 'h1)" opacity=".22"/>';
      /* 左半：林昭镜像（旧毛衣、乱发、提灯倒影），一只眼被裂缝切过 */
      inner += '<g opacity=".95">';
      inner += '<path d="M660 894 C664 760 690 660 748 618 L802 618 L802 894 Z" fill="#2f4a45" stroke="' + C.ink + '" stroke-width="6"/>';
      inner += '<path d="M676 712 q30 20 62 8 M680 760 q30 16 58 6" stroke="#7fa89c" stroke-width="4" fill="none" opacity=".5"/>';
      /* 颈与脸 */
      inner += '<path d="M752 590 h44 v40 h-44z" fill="#b9976f" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<path d="M774 402 C716 402 692 448 696 500 C700 560 728 598 764 616 C780 622 796 616 806 602 L806 402 Z" fill="#e6d3b4" stroke="' + C.ink + '" stroke-width="6"/>';
      /* 发 */
      inner += '<path d="M774 388 C714 388 682 432 690 492 C698 466 712 448 730 440 C740 460 762 470 784 470 L806 470 L806 388 Z" fill="#191410" stroke="' + C.ink + '" stroke-width="6"/>';
      inner += '<path d="M696 500 C684 552 686 602 704 642 M708 494 C696 548 700 596 716 630" fill="none" stroke="#2a2119" stroke-width="4" opacity=".8"/>';
      /* 眼（左眼）：半垂、无神、瞳孔偏向一侧 */
      inner += '<path d="M720 492 q18 -12 34 -2 q-16 12 -34 2z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4.5"/><circle cx="742" cy="493" r="6" fill="#2c1e14"/><circle cx="744" cy="491" r="2" fill="#fff"/>';
      inner += '<path d="M716 470 q20 -6 38 2" fill="none" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/>';
      /* 嘴：平直冷淡 */
      inner += '<path d="M742 566 q16 -3 32 1" fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round"/>';
      inner += '<path d="M770 498 C766 520 762 536 758 546 C764 552 774 552 782 548" fill="none" stroke="' + C.ink + '" stroke-width="4"/>';
      /* 提灯倒影（左下角） */
      inner += '<g opacity=".9"><ellipse cx="690" cy="820" rx="46" ry="52" fill="#f2b355" opacity=".3"/><path d="M672 760 h36 l-6 -12 h-24z" fill="#2a2118" stroke="' + C.ink + '" stroke-width="4"/><path d="M670 760 q-6 24 2 44 h32 q8 -20 2 -44z" fill="#f5d491" fill-opacity=".5" stroke="' + C.ink + '" stroke-width="4"/><path d="M688 790 q-6 -8 0 -16 q1 5 4 -3 q5 6 -4 19z" fill="#5fb0ea"/><path d="M664 804 h52 l-4 10 h-44z" fill="#2a2118" stroke="' + C.ink + '" stroke-width="4"/></g>';
      inner += '</g>';
      /* 右半：金属镜骨——齿轮眼窝、错位侧脸轮廓、多手 */
      inner += '<g opacity=".96">';
      inner += '<path d="M802 400 C862 396 902 444 902 506 C902 570 872 614 816 622 L802 622 Z" fill="#2c3c4a" stroke="' + C.ink + '" stroke-width="6"/>';
      inner += '<circle cx="852" cy="500" r="40" fill="#0e161e" stroke="#cfd6d8" stroke-width="5"/><circle cx="852" cy="500" r="30" fill="none" stroke="#8d99a0" stroke-width="4" stroke-dasharray="6 4"/>';
      inner += '<path d="M852 474 a26 26 0 0 1 0 52 a26 26 0 0 1 0 -52" fill="none" stroke="' + C.ink + '" stroke-width="4"/><path d="M852 460 v20 M852 520 v20 M812 500 h20 M872 500 h20" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<circle cx="852" cy="500" r="7" fill="#bfe6ff"/><circle cx="854" cy="498" r="2.4" fill="#fff"/>';
      inner += '<path d="M822 580 h52 l-8 18 h-36z" fill="#0e161e" stroke="' + C.ink + '" stroke-width="4"/>';
      /* 镜骨手臂（多手）：从右侧镜框探出，一叠错位的手 */
      const hands = dbl ? 5 : pat ? 3 : 1;
      for (let i = 0; i < hands; i++) {
        const hy = 650 + i * 42, hx = 962 + (i % 2) * 14, rot = -18 - i * 12;
        inner += '<g transform="translate(' + hx + ' ' + hy + ') rotate(' + rot + ')">';
        inner += '<path d="M0 0 q-58 -22 -118 -12 l-6 30 q62 10 124 -2z" fill="#33475a" stroke="' + C.ink + '" stroke-width="5"/>';
        for (let f = 0; f < 4; f++) inner += '<path d="M-118 ' + (-10 + f * 8) + ' q-42 ' + (-10 + f * 5) + ' -70 ' + (-14 + f * 12) + '" stroke="' + C.ink + '" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M-118 ' + (-10 + f * 8) + ' q-42 ' + (-10 + f * 5) + ' -70 ' + (-14 + f * 12) + '" stroke="#cfd6d8" stroke-width="5" stroke-linecap="round" fill="none"/>';
        inner += '</g>';
      }
      /* 齿轮镜片嵌在右半镜面 */
      for (let i = 0; i < 3; i++) {
        const gx = 826 + i * 46, gy = 700 + (i % 2) * 40, gr = 20 - i * 3;
        inner += '<g transform="translate(' + gx + ' ' + gy + ')"><circle r="' + gr + '" fill="none" stroke="' + C.ink + '" stroke-width="6"/><circle r="' + (gr - 4) + '" fill="none" stroke="#8d99a0" stroke-width="3"/>';
        for (let t = 0; t < 8; t++) { const a = t * Math.PI / 4; inner += '<line x1="' + N(Math.cos(a) * gr) + '" y1="' + N(Math.sin(a) * gr) + '" x2="' + N(Math.cos(a) * (gr + 8)) + '" y2="' + N(Math.sin(a) * (gr + 8)) + '" stroke="' + C.ink + '" stroke-width="4"/>'; }
        inner += '</g>';
      }
      inner += '</g>';
      /* 中央裂缝（阶段越多越碎） */
      const cr = dbl ? K.cracks(403, 800, 420, 520, 6) + K.cracks(404, 800, 560, 320, 4) : pat ? K.cracks(405, 800, 380, 470, 3) : 'M800 220 L788 342 L806 430 L790 566 L808 690 L796 800 L804 894';
      inner += '<path d="' + cr + '" fill="none" stroke="#eaf4fa" stroke-width="' + (dbl ? 4 : 6) + '" stroke-linejoin="round" opacity=".92"/>';
      inner += '<path d="' + cr + '" fill="none" stroke="#0a1218" stroke-width="1.8" transform="translate(5 4)" opacity=".8"/>';
      if (pat) {
        inner += '<g fill="#8a4a2a" opacity=".34"><ellipse cx="700" cy="820" rx="48" ry="26"/><ellipse cx="900" cy="760" rx="36" ry="20"/><ellipse cx="916" cy="620" rx="26" ry="14"/><circle cx="676" cy="440" r="20"/></g>' + K.splat(406, 800, 500, 240, 16, '#8a5a3a', .4);
      }
      if (dbl) {
        /* 双层错位倒影：左右各再叠两张偏移的侧脸轮廓 */
        inner += '<g opacity=".42" transform="translate(-46 0)"><path d="M774 402 C716 402 692 448 696 500 C700 560 728 598 764 616 C780 622 796 616 806 602 L806 402 Z" fill="none" stroke="#eaf4fa" stroke-width="5"/><path d="M720 492 q18 -12 34 -2 q-16 12 -34 2z" fill="none" stroke="#eaf4fa" stroke-width="4"/></g>';
        inner += '<g opacity=".42" transform="translate(54 8)"><path d="M802 400 C862 396 902 444 902 506 C902 570 872 614 816 622" fill="none" stroke="#eaf4fa" stroke-width="5"/><circle cx="906" cy="500" r="34" fill="none" stroke="#eaf4fa" stroke-width="4"/></g>';
        inner += '<g fill="none" stroke="#bfe6ff" stroke-width="3" opacity=".6"><path d="' + K.cracks(407, 800, 500, 430, 5) + '"/></g>';
      }
    }
    else if (ch === 5) {
      /* 晶格：多面晶体拼成的折光圣像 + 晶簇蛛足 + 中央离子核/天平 */
      const dbl = pi === 2, cov = pi === 1;
      bg = bgBase(p, '#19122b', '#07050f', '#8f7dff', 800, 440, 560);
      for (let i = 0; i < 14; i++) {
        const x = 90 + (i * 211) % 1420, y = 80 + (i * 157) % 780;
        bg += '<path d="M' + x + ' ' + y + ' l' + (30 + i % 3 * 14) + ' -28 l' + (26 + i % 2 * 10) + ' 42 l-' + (24 + i % 4 * 8) + ' 46 l-' + (30 + i % 3 * 8) + ' -18z" fill="#1e1838" stroke="#9f8ce0" stroke-opacity=".3" stroke-width="3"/>';
      }
      bg += '<ellipse cx="800" cy="900" rx="480" ry="50" fill="#04030b" opacity=".85"/>';
      const P1 = '#c6b6ff', P2 = '#6fe2e6', PD = '#2a2150', PW = '#f4ecff';
      /* 蛛足：六根六棱晶柱从腰后展开 */
      for (let i = 0; i < 6; i++) {
        const dir = i < 3 ? -1 : 1, k = i % 3;
        const bx = 800 + dir * 70, by = 600 + k * 46, ex = 800 + dir * (250 + k * 64), ey = 560 + k * 86 + (k === 1 ? -30 : 0);
        inner += '<path d="M' + (bx - 26) + ' ' + (by - 12) + ' L' + (ex - 16) + ' ' + (ey - 16) + ' L' + (ex + 26) + ' ' + (ey + 20) + ' L' + (bx + 22) + ' ' + (by + 24) + ' Z" fill="' + PD + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
        inner += '<path d="M' + (bx - 8) + ' ' + (by - 2) + ' L' + (ex - 2) + ' ' + (ey - 6) + '" stroke="' + P1 + '" stroke-width="4" opacity=".75"/><path d="M' + (ex - 18) + ' ' + (ey - 16) + ' l14 30 l12 -10z" fill="' + P2 + '" stroke="' + C.ink + '" stroke-width="4"/>';
      }
      /* 躯干：中央大六棱柱晶（离子核） */
      inner += '<path d="M800 320 L892 380 L892 620 L800 676 L708 620 L708 380 Z" fill="' + PD + '" stroke="' + C.ink + '" stroke-width="9" stroke-linejoin="round"/>';
      inner += '<path d="M800 320 L850 386 L850 612 L800 676 Z" fill="' + P1 + '" opacity=".34"/>';
      inner += '<path d="M800 320 L800 676 M708 380 L892 380 M708 620 L892 620" stroke="' + PW + '" stroke-width="3.4" opacity=".65"/>';
      inner += '<path d="' + K.cracks(501, 800, 500, 300, 8) + '" fill="none" stroke="' + PW + '" stroke-width="2.6" opacity=".6"/>';
      /* 中央离子核：发光核 + 电子轨道 />
         天平秤盘在两侧（离子/共价/分子三态变化） */
      inner += '<circle cx="800" cy="500" r="72" fill="' + P2 + '" opacity=".22" filter="url(#' + p + 'soft)"/>';
      inner += '<circle cx="800" cy="500" r="30" fill="' + (dbl ? '#ffe7a8' : P1) + '" stroke="' + C.ink + '" stroke-width="5"/><circle cx="800" cy="500" r="14" fill="#fff" opacity=".8"/>';
      for (let o = 0; o < 3; o++) {
        const rot = o * 60 + (cov ? 20 : 0);
        inner += '<g transform="rotate(' + rot + ' 800 500)"><ellipse cx="800" cy="500" rx="76" ry="26" fill="none" stroke="' + P2 + '" stroke-width="3.6" opacity=".85"/><circle cx="' + (dbl ? 724 : 876) + '" cy="500" r="7" fill="' + (dbl ? '#ffe7a8' : P2) + '" stroke="' + C.ink + '" stroke-width="3"/></g>';
      }
      if (cov) {
        /* 共价：晶柱之间共用电子对（白色短棒与双点） */
        inner += '<g stroke="' + PW + '" stroke-width="6" opacity=".8"><path d="M716 420 L640 400 M884 420 L960 400 M716 580 L630 606 M884 580 L970 606"/></g>';
        for (const q of [[678, 410], [922, 410], [672, 593], [926, 593]]) inner += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#fff"/>';
      }
      if (!cov) {
        /* 天平秤心（离子态对称；分子态失衡） */
        const tilt = dbl ? -14 : 0;
        inner += '<g transform="rotate(' + tilt + ' 800 470)"><path d="M690 470 H910" stroke="' + C.ink + '" stroke-width="6"/><path d="M690 470 v22 M910 470 v22" stroke="' + C.ink + '" stroke-width="4"/><path d="M658 492 q32 26 64 0 q-10 22 -32 22 q-22 0 -32 -22z" fill="' + P1 + '" stroke="' + C.ink + '" stroke-width="4"/><path d="M878 492 q32 26 64 0 q-10 22 -32 22 q-22 0 -32 -22z" fill="' + P1 + '" stroke="' + C.ink + '" stroke-width="4"/></g>';
      }
      /* 肩部晶簇 */
      [[672, 360, -1], [928, 360, 1]].forEach(function (s, i) {
        inner += '<g transform="translate(' + s[0] + ' ' + s[1] + ')">';
        for (let k = 0; k < 4; k++) {
          const ang = s[2] * (14 + k * 20) - 50 + k * 24;
          inner += '<g transform="rotate(' + (s[2] * (k * 22 - 8)) + ')"><path d="M-20 24 L-10 -52 L10 -64 L24 -20 L14 26 Z" fill="' + (k % 2 ? P1 : P2) + '" opacity="' + (.55 + k * .08) + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/><path d="M-4 20 L0 -44 L6 -52" stroke="' + PW + '" stroke-width="3.4" fill="none" opacity=".8"/></g>';
        }
        inner += '</g>';
      });
      /* 头部：三块主晶拼成的冠面，各映微小错脸 */
      inner += '<g transform="translate(800 250)">';
      inner += '<path d="M0 -128 L86 -78 L70 24 L0 64 L-70 24 L-86 -78 Z" fill="' + PD + '" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
      inner += '<path d="M0 -128 L86 -78 L70 24 L0 64 Z" fill="' + P1 + '" opacity=".32"/>';
      inner += '<path d="M0 -128 L0 64 M-86 -78 L86 -78 M-70 24 L70 24" stroke="' + PW + '" stroke-width="3.2" opacity=".7"/>';
      inner += '<path d="M-50 -84 L-18 -36 L-40 -6 Z" fill="' + P2 + '" opacity=".6"/><path d="M56 -74 L24 -30 L48 0 Z" fill="' + P1 + '" opacity=".5"/>';
      inner += tinyFace(p, -30, -6, 1.25, '#fff', C.ink, -8) + tinyFace(p, 26, -18, 1.1, '#fff', C.ink, 12) + tinyFace(p, 2, 26, .95, '#fff', C.ink, -4);
      /* 冠顶晶尖 */
      inner += '<path d="M-24 -116 L-8 -172 L8 -136 L22 -176 L30 -112 Z" fill="' + P2 + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
      inner += '</g>';
      /* 两臂：晶刃长臂 */
      [[650, 470, -1], [950, 470, 1]].forEach(function (a, i) {
        inner += '<g transform="translate(' + a[0] + ' ' + a[1] + ') rotate(' + (a[2] * 10) + ')"><path d="M-26 -30 L30 -44 L36 120 L-8 190 L-36 120 Z" fill="' + PD + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/><path d="M4 -36 L20 116 L-6 190 L0 30 Z" fill="' + P2 + '" opacity=".5"/><path d="M-30 124 L-50 216 L-16 190 L0 240 L16 186 L40 218 L28 120 Z" fill="' + P1 + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/></g>';
      });
      /* 裙部晶簇 & 满地碎晶 */
      inner += '<g fill="' + PD + '" stroke="' + C.ink + '" stroke-width="5"><path d="M700 650 L748 720 L730 862 L664 800 Z"/><path d="M900 650 L852 720 L870 862 L936 800 Z"/><path d="M760 676 L800 744 L846 676 L820 860 L780 860 Z"/></g>';
      inner += K.splat(p ? 503 : 503, 800, 820, 320, 26, P1, .45) + '<g fill="' + P2 + '" opacity=".8"><path d="M560 880 l14 -24 l14 20 l-10 18z"/><path d="M1010 870 l16 -22 l12 24 l-12 14z"/><path d="M660 900 l10 -16 l10 16 l-8 12z"/></g>';
      if (dbl) inner += '<g fill="none" stroke="' + PW + '" stroke-width="4" opacity=".6"><path d="M690 360 L800 280 L910 360 L910 640 L800 716 L690 640 Z"/></g>';
    }
    else if (ch === 6) {
      /* 永动：钟机巨像 */
      const eq = pi === 2, lime = pi === 1;
      bg = bgBase(p, '#1d160e', '#080604', '#e2ab52', 800, 440, 560);
      /* 钟楼内部：拱柱、悬索、大钟剪影 */
      bg += '<g fill="#0b0805" stroke="#6b4d28" stroke-opacity=".4" stroke-width="4"><rect x="120" y="120" width="110" height="780"/><rect x="1370" y="120" width="110" height="780"/><path d="M230 200 q570 -120 1140 0" fill="none"/></g>';
      bg += '<path d="M328 130 q0 120 96 140 q96 -20 96 -140z" fill="#1a130b" stroke="#8a6432" stroke-width="4" opacity=".8"/>';
      bg += '<ellipse cx="800" cy="905" rx="500" ry="48" fill="#050403" opacity=".85"/>';
      /* 钟机巨像 */
      /* 发条脊柱（背后从顶贯下） */
      inner += '<g stroke="' + C.ink + '" stroke-width="5" fill="none">';
      for (let i = 0; i < 8; i++) inner += '<ellipse cx="800" cy="' + (240 + i * 52) + '" rx="' + (22 - i * 1.4) + '" ry="12" stroke-width="9" stroke="#3a2a18"/><ellipse cx="800" cy="' + (240 + i * 52) + '" rx="' + (22 - i * 1.4) + '" ry="12" stroke="#b98535" stroke-width="3.4"/>';
      inner += '</g>';
      /* 顶部摆钟挂架 + 钟摆 */
      inner += '<path d="M800 86 L800 250" stroke="' + C.ink + '" stroke-width="9"/><path d="M720 96 h160 l-20 -34 h-120z" fill="#3a2a18" stroke="' + C.ink + '" stroke-width="6"/>';
      const sw = eq ? 0 : (lime ? 26 : -18);
      inner += '<g transform="rotate(' + sw + ' 800 250)"><path d="M800 250 V784" stroke="' + C.ink + '" stroke-width="10"/><path d="M800 250 V784" stroke="#b98535" stroke-width="4"/>';
      inner += '<circle cx="800" cy="818" r="62" fill="#8a6432" stroke="' + C.ink + '" stroke-width="8"/><circle cx="800" cy="818" r="44" fill="#c99a4a" stroke="' + C.ink + '" stroke-width="4"/><circle cx="800" cy="818" r="16" fill="' + (eq ? '#fff3c9' : '#3a2a18') + '" stroke="' + C.ink + '" stroke-width="4"/>';
      inner += '<path d="M760 788 a52 52 0 0 1 80 0" fill="none" stroke="#f0d28a" stroke-width="4" opacity=".6"/></g>';
      /* 中央大钟盘（表盘心为炉心，指针停 3:07） */
      inner += '<g transform="translate(800 454)">';
      inner += '<circle r="208" fill="#241a10" stroke="' + C.ink + '" stroke-width="10"/>';
      inner += '<circle r="188" fill="none" stroke="#b98535" stroke-width="6"/><circle r="176" fill="#2c2115" stroke="#6b4d28" stroke-width="3"/>';
      /* 齿轮外齿 */
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; inner += '<rect x="-11" y="-228" width="22" height="30" rx="3" fill="#8a6432" stroke="' + C.ink + '" stroke-width="4" transform="rotate(' + N(a * 180 / Math.PI) + ')"/>'; }
      /* 表盘刻度与罗马数字（用刻度线表示） */
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; inner += '<line x1="' + N(Math.sin(a) * 142) + '" y1="' + N(-Math.cos(a) * 142) + '" x2="' + N(Math.sin(a) * 164) + '" y2="' + N(-Math.cos(a) * 164) + '" stroke="#f0d28a" stroke-width="' + (i % 3 === 0 ? 7 : 3.4) + '" opacity=".8"/>'; }
      inner += '<circle r="116" fill="#1a120b" stroke="#8a6432" stroke-width="4"/>';
      /* 表盘心：燃烧炉心（三阶段不同） */
      inner += '<ellipse cx="0" cy="0" rx="' + (eq ? 108 : lime ? 96 : 74) + '" ry="' + (eq ? 108 : lime ? 96 : 74) + '" fill="' + (eq ? '#8fd0ff' : '#f29a3c') + '" opacity=".35" filter="url(#' + p + 'soft6)"/>';
      inner += '<circle r="76" fill="#0c0906" stroke="' + C.ink + '" stroke-width="7"/>';
      /* 炉栅 */
      for (let i = -2; i <= 2; i++) inner += '<path d="M' + (i * 24) + ' -66 V66" stroke="#3a2a18" stroke-width="7"/>';
      inner += '<path d="M0 -58 C40 -40 52 4 34 40 C20 64 -16 68 -34 44 C-54 16 -42 -28 0 -58 Z" fill="' + (eq ? '#cfeaff' : '#ffb04a') + '" stroke="' + C.ink + '" stroke-width="4"/>';
      inner += '<path d="M0 -34 C22 -22 28 4 16 28 C8 42 -12 42 -20 28 C-30 8 -20 -16 0 -34 Z" fill="' + (eq ? '#ffffff' : '#ffe7a8') + '"/>';
      /* 指针 3:07 */
      inner += '<path d="M0 0 L98 -34" stroke="' + C.ink + '" stroke-width="11" stroke-linecap="round"/><path d="M0 0 L98 -34" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/>';
      inner += '<path d="M0 0 L-14 -112" stroke="' + C.ink + '" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L-14 -112" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/>';
      inner += '<circle r="16" fill="#b98535" stroke="' + C.ink + '" stroke-width="5"/><circle r="6" fill="#fff3c9"/>';
      inner += '</g>';
      /* 两肩大齿轮 + 手臂：多节齿轮与铁锤手 */
      [[566, 360, -1], [1034, 360, 1]].forEach(function (s, si) {
        inner += '<g transform="translate(' + s[0] + ' ' + s[1] + ')">';
        const dir = s[2];
        for (let r = 0; r < 3; r++) {
          const rr = 86 - r * 22, rot = (eq ? 8 : lime ? 22 : 0) + r * 15;
          inner += '<g transform="rotate(' + (dir * rot) + ')"><circle r="' + rr + '" fill="#3a2a18" stroke="' + C.ink + '" stroke-width="7"/><circle r="' + (rr - 14) + '" fill="none" stroke="#b98535" stroke-width="5"/>';
          for (let t = 0; t < 12; t++) { const a = t * Math.PI / 6; inner += '<line x1="' + N(Math.cos(a) * rr) + '" y1="' + N(Math.sin(a) * rr) + '" x2="' + N(Math.cos(a) * (rr + 16)) + '" y2="' + N(Math.sin(a) * (rr + 16)) + '" stroke="' + C.ink + '" stroke-width="9"/>'; }
          inner += '</g>';
        }
        inner += '<circle r="24" fill="#d9a441" stroke="' + C.ink + '" stroke-width="5"/>';
        inner += '</g>';
        /* 上臂-肘齿轮-前臂-锤拳 */
        inner += '<g transform="translate(' + (s[0] + dir * 46) + ' ' + (s[1] + 116) + ') rotate(' + (dir * (lime ? 10 : 4)) + ')">';
        inner += '<path d="M-34 -16 L34 -22 L42 150 L-30 162 Z" fill="#2c2218" stroke="' + C.ink + '" stroke-width="7" stroke-linejoin="round"/>';
        for (let k = 0; k < 3; k++) inner += '<path d="M-30 ' + (10 + k * 46) + ' q32 12 66 0" stroke="#8a6432" stroke-width="4" fill="none"/><circle cx="0" cy="' + (32 + k * 46) + '" r="12" fill="#8a6432" stroke="' + C.ink + '" stroke-width="4"/><circle cx="0" cy="' + (32 + k * 46) + '" r="4" fill="#f0d28a"/>';
        inner += '<circle cx="6" cy="166" r="40" fill="#3a2a18" stroke="' + C.ink + '" stroke-width="7"/><circle cx="6" cy="166" r="24" fill="none" stroke="#b98535" stroke-width="4"/>';
        for (let t = 0; t < 8; t++) { const a = t * Math.PI / 4; inner += '<line x1="' + N(6 + Math.cos(a) * 40) + '" y1="' + N(166 + Math.sin(a) * 40) + '" x2="' + N(6 + Math.cos(a) * 54) + '" y2="' + N(166 + Math.sin(a) * 54) + '" stroke="' + C.ink + '" stroke-width="8"/>'; }
        /* 锤爪 */
        inner += '<path d="M-40 196 L-10 300 L20 250 L40 296 L44 196 Z" fill="#241c14" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
        inner += '</g>';
      });
      /* 下半身：重锤/秤砣两腿 */
      [[686, 700, -1], [914, 700, 1]].forEach(function (l, li) {
        inner += '<g transform="translate(' + l[0] + ' ' + l[1] + ')">';
        inner += '<path d="M-50 0 h100 l16 120 l-24 60 h-84 l-24 -60z" fill="#261c12" stroke="' + C.ink + '" stroke-width="7" stroke-linejoin="round"/>';
        inner += '<path d="M-44 30 h88 M-48 70 h96 M-46 108 h92" stroke="#6b4d28" stroke-width="4" opacity=".8"/>';
        inner += '<path d="M-54 180 h108 l-10 48 h-88z" fill="#3a2a18" stroke="' + C.ink + '" stroke-width="7"/><circle cx="0" cy="144" r="14" fill="#b98535" stroke="' + C.ink + '" stroke-width="4"/>';
        inner += '</g>';
      });
      /* 蒸汽/石灰尘/火花（阶段） */
      if (lime) inner += '<g fill="none" stroke="#efe6cf" stroke-width="9" opacity=".5" stroke-linecap="round" filter="url(#' + p + 'soft6)"><path d="M580 520 q-60 -40 -80 -110 M1020 520 q60 -40 80 -110 M800 150 q-30 -50 -10 -90"/></g>' + K.splat(601, 800, 500, 340, 24, '#f0e2bc', .4);
      if (eq) inner += K.splat(602, 800, 454, 260, 26, '#9fd8ff', .5) + '<g fill="none" stroke="#cfeaff" stroke-width="5" opacity=".6"><path d="' + K.cracks(603, 800, 454, 200, 5) + '"/></g>';
      if (!eq && !lime) inner += '<path d="M540 360 q30 -26 60 -10 M1000 340 q30 -18 56 6" stroke="#b98535" stroke-width="4" fill="none" opacity=".5"/>';
    }
    else if (ch === 7) {
      /* 井眠：盐蚀井灵 / 溺井巨口 */
      const agcl = pi === 2, amm = pi === 1, acid = pi === 0;
      bg = bgBase(p, '#081418', '#020709', '#7fbfc0', 800, 560, 580);
      /* 井台石圈（同心圆）与远井壁 */
      bg += '<ellipse cx="800" cy="690" rx="560" ry="230" fill="#0c1a1c" stroke="#1e3438" stroke-width="8"/>';
      bg += '<ellipse cx="800" cy="700" rx="430" ry="170" fill="#081214" stroke="#3a5a5c" stroke-width="6"/>';
      bg += '<ellipse cx="800" cy="706" rx="300" ry="118" fill="#07181b" stroke="#4a7072" stroke-width="6"/>';
      bg += '<ellipse cx="800" cy="712" rx="196" ry="76" fill="#041f24" stroke="#5a8a8c" stroke-width="5"/>';
      /* 井水波纹与冷光 */
      bg += '<ellipse cx="800" cy="716" rx="170" ry="62" fill="#1d5a60" opacity=".55"/>';
      for (let i = 0; i < 4; i++) bg += '<ellipse cx="800" cy="' + (706 + i * 6) + '" rx="' + (90 + i * 46) + '" ry="' + (26 + i * 14) + '" fill="none" stroke="#a9e0da" stroke-width="2.4" opacity="' + (.4 - i * .08) + '"/>';
      bg += '<rect y="760" width="1600" height="240" fill="#041012" opacity=".55"/>';
      /* 盐晶晶簇头发 + 人形自井口探出（半身入水） */
      inner += '<g filter="url(#' + p + 'rough)">';
      /* 后背盐壳肩线与水化开的下半身 */
      inner += '<path d="M640 690 C628 620 650 548 696 500 L904 500 C950 548 972 620 960 690 C930 734 870 748 800 748 C730 748 670 734 640 690 Z" fill="#c6cfc6" stroke="' + C.ink + '" stroke-width="8" stroke-linejoin="round"/>';
      inner += '<path d="M640 690 C628 620 650 548 696 500 L740 500 C706 560 700 640 716 736 C684 730 656 714 640 690 Z" fill="url(#' + p + 'h1)" opacity=".38"/>';
      /* 盐壳裂片与盐晶高光 */
      inner += '<path d="' + K.cracks(701, 800, 620, 260, 12) + '" fill="none" stroke="#5b7a78" stroke-width="3" opacity=".75"/>';
      inner += '<g fill="#eef4ee" stroke="' + C.ink + '" stroke-width="4" opacity=".9"><path d="M682 560 l26 -18 l14 22 l-24 18z"/><path d="M890 590 l24 -14 l12 24 l-26 12z"/><path d="M760 680 l22 -12 l10 20 l-22 10z"/></g>';
      /* 入水处融化的斜线波纹 */
      inner += '<path d="M628 716 q86 30 172 6 q86 24 172 -6" fill="none" stroke="#8fd8d2" stroke-width="5" opacity=".6"/>';
      inner += '<path d="M654 738 q72 20 146 2 q76 18 148 -4" fill="none" stroke="#d9f2ee" stroke-width="3.4" opacity=".45"/>';
      /* 头：盐晶发簇 + 空眶 + 巨口 */
      inner += '<g transform="translate(800 430)">';
      /* 盐晶发簇（一丛六棱尖晶从头后向上炸开） */
      const cry = [[-108, -80, -52], [-72, -128, -30], [-34, -158, -12], [6, -172, 4], [46, -154, 18], [84, -122, 34], [112, -78, 52]];
      cry.forEach(function (q, i) {
        inner += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')"><path d="M-18 26 L-12 -42 L0 -66 L12 -42 L18 26 Z" fill="' + (i % 2 ? '#e9f1ea' : '#cfe0da') + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/><path d="M0 -64 L0 24" stroke="#fff" stroke-width="2.4" opacity=".8"/><path d="M-8 -10 l8 -12 l8 10" stroke="#8aa9a4" stroke-width="2.4" fill="none"/></g>';
      });
      /* 脸（被盐壳包住，颧骨突出、两颊凹陷） */
      inner += '<path d="M0 -96 C62 -96 92 -54 88 -2 C84 50 56 86 0 96 C-56 86 -84 50 -88 -2 C-92 -54 -62 -96 0 -96 Z" fill="#d3dbd2" stroke="' + C.ink + '" stroke-width="7" stroke-linejoin="round"/>';
      inner += '<path d="M0 -96 C62 -96 92 -54 88 -2 C84 50 56 86 0 96 L0 -96 Z" fill="url(#' + p + 'h1)" opacity=".3"/>';
      inner += '<path d="' + K.cracks(702, 0, 0, 100, 6) + '" fill="none" stroke="#6f8d8a" stroke-width="2.6" opacity=".75"/>';
      /* 空眼眶（深洞，滴盐泪/蓝光） */
      inner += '<path d="M-62 -22 C-54 -48 -20 -50 -10 -26 C-20 -8 -52 -6 -62 -22 Z" fill="#08110f" stroke="' + C.ink + '" stroke-width="5"/><path d="M62 -22 C54 -48 20 -50 10 -26 C20 -8 52 -6 62 -22 Z" fill="#08110f" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<circle cx="-36" cy="-24" r="7" fill="' + (agcl ? '#ffffff' : '#bfe9e2') + '" opacity=".85"/><circle cx="36" cy="-24" r="7" fill="' + (agcl ? '#ffffff' : '#bfe9e2') + '" opacity=".85"/>';
      inner += K.drip(-36, -10, 60, 10, '#dff2ee', .8) + K.drip(36, -10, 44, 9, '#dff2ee', .75);
      inner += '<path d="M0 -6 C-4 8 -6 16 -6 22 C0 26 8 26 14 22 C10 12 6 2 4 -6 Z" fill="#aebbb2" stroke="' + C.ink + '" stroke-width="4"/>';
      /* 巨口：越张越大（像井口），内圈同心齿/涡 */
      const mw = agcl ? 54 : amm ? 46 : 38;
      inner += '<ellipse cx="0" cy="52" rx="' + mw + '" ry="' + (mw * 1.05) + '" fill="#050b0c" stroke="' + C.ink + '" stroke-width="6"/>';
      for (let r = 0; r < 3; r++) inner += '<ellipse cx="0" cy="52" rx="' + N(mw - 8 - r * 11) + '" ry="' + N(mw * 1.05 - 8 - r * 11) + '" fill="none" stroke="#8fd8d2" stroke-width="3" opacity="' + (.6 - r * .14) + '"/>';
      for (let t = 0; t < 10; t++) {
        const a = t * Math.PI / 5, tx = Math.cos(a) * mw * .82, ty = 52 + Math.sin(a) * mw * .86;
        inner += '<path d="M' + N(tx - 5) + ' ' + N(ty - 5) + ' l5 12 l5 -12z" fill="#e6efea" stroke="' + C.ink + '" stroke-width="2.2" transform="rotate(' + N(a * 180 / Math.PI + 90) + ' ' + N(tx) + ' ' + N(ty) + ')"/>';
      }
      inner += '</g>';
      /* 井口同心环上伸出的灰白手臂（按阶段数量增加）：长指抓沿 */
      const hands = agcl ? 7 : amm ? 5 : 3;
      for (let i = 0; i < hands; i++) {
        const ang = -Math.PI * .88 + i * (Math.PI * 1.76 / Math.max(1, hands - 1));
        const hx = 800 + Math.cos(ang) * 360, hy = 690 + Math.sin(ang) * 140;
        const sc = .78 + (i % 3) * .14, flip = Math.cos(ang) < 0 ? -1 : 1;
        inner += '<g transform="translate(' + N(hx) + ' ' + N(hy) + ') scale(' + N(flip * sc) + ' ' + N(sc) + ') rotate(' + N(Math.cos(ang) * 28) + ')">';
        inner += '<path d="M-20 30 C-44 -10 -40 -66 -12 -106 q10 -14 18 0 q-16 34 -4 64 q4 -46 14 -88 q10 -14 18 2 q-10 40 -4 82 q8 -34 14 -64 q12 -10 16 6 q-8 36 -6 70 q10 -22 24 -38 q12 -4 10 12 q-18 30 -26 66 q-18 26 -48 18z" fill="#d2dad0" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
        inner += '<path d="M-8 -36 q10 16 4 34 M12 -48 q8 18 2 36" fill="none" stroke="#6f8d8a" stroke-width="2.6" opacity=".7"/>';
        inner += K.drip(0, -80, 46, 8, '#e6f0ec', .7);
        inner += '</g>';
      }
      /* 相态差异 */
      if (acid) {
        inner += '<g fill="#a8d44a" opacity=".55">' + K.splat(711, 800, 716, 180, 18, '#b8d95a', .5) + '</g><g fill="none" stroke="#c9e86a" stroke-width="3" opacity=".6"><circle cx="700" cy="720" r="10"/><circle cx="912" cy="700" r="7"/><circle cx="770" cy="740" r="6"/><circle cx="848" cy="730" r="8"/></g>';
      } else if (amm) {
        inner += '<g filter="url(#' + p + 'soft6)" opacity=".45"><ellipse cx="800" cy="620" rx="230" ry="110" fill="#bfe4ee"/><ellipse cx="690" cy="500" rx="110" ry="80" fill="#d6eff6"/></g>' + K.splat(712, 800, 500, 200, 16, '#d9f2f6', .35);
      } else {
        inner += '<g filter="url(#' + p + 'soft)" opacity=".42"><ellipse cx="800" cy="690" rx="380" ry="150" fill="#e8f1ee"/></g><g fill="#f4f8f6" opacity=".55">' + K.splat(713, 800, 700, 330, 26, '#f4f8f6', .55) + '</g><path d="M560 740 q240 44 480 0" stroke="#f4f8f6" stroke-width="10" fill="none" opacity=".45"/>';
      }
      inner += '</g>';
      inner += '<g fill="none" stroke="#b9d8d4" stroke-width="3" opacity=".35"><path d="M624 800 q176 30 352 0 M664 840 q136 22 272 0"/></g>';
    }
    else if (ch === 8) {
      /* 甜笼：温室妖后 */
      const sugar = pi === 2, ester = pi === 1;
      bg = bgBase(p, '#3a2028', '#160b10', '#ff9aae', 800, 430, 580);
      /* 温室铁拱架与雾玻璃 */
      bg += '<g fill="none" stroke="#7a4a52" stroke-width="6" opacity=".55"><path d="M140 900 V360 C140 180 400 90 800 90 C1200 90 1460 180 1460 360 V900"/><path d="M330 900 V380 C330 220 540 130 800 130 C1060 130 1270 220 1270 380 V900"/><path d="M800 90 V900 M520 120 V900 M1080 120 V900"/></g>';
      bg += '<g fill="#2a1620" opacity=".55"><ellipse cx="800" cy="820" rx="520" ry="120"/></g>';
      bg += '<ellipse cx="800" cy="920" rx="460" ry="40" fill="#0a0508" opacity=".85"/>';
      /* 花藤王座背：盘绕藤蔓与叶 */
      inner += '<g fill="none" stroke="' + C.ink + '" stroke-linecap="round"><path d="M640 900 C560 720 610 520 680 420 M960 900 C1040 720 990 520 920 420" stroke-width="20"/><path d="M640 900 C560 720 610 520 680 420 M960 900 C1040 720 990 520 920 420" stroke="#4f3a22" stroke-width="11"/></g>';
      inner += '<g fill="#5f7d4a" stroke="' + C.ink + '" stroke-width="5" opacity=".92">';
      [[600, 700, -40], [1010, 690, 40], [632, 560, -60], [978, 556, 56], [560, 820, -20], [1050, 812, 20]].forEach(function (l) {
        inner += '<path d="M0 0 C26 -26 62 -26 84 0 C58 24 24 22 0 0 Z" fill="' + (sugar ? '#6f6a3a' : '#5f7d4a') + '" transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"/>';
      });
      inner += '</g>';
      /* 垂吊的熟透果实灯笼（3-5 个） */
      const fruits = ester || sugar ? [[560, 420, 52, 1], [1040, 430, 48, 1], [646, 310, 36, 0], [954, 300, 38, 0], [800, 250, 30, 0]] : [[580, 420, 40, 0], [1020, 424, 38, 0], [660, 326, 26, 0]];
      fruits.forEach(function (f, i) {
        const fx = f[0], fy = f[1], fr = f[2];
        inner += '<g transform="translate(' + fx + ' ' + fy + ')">';
        inner += '<path d="M0 ' + (-fr - 60) + ' V' + (-fr) + '" stroke="' + C.ink + '" stroke-width="5" fill="none"/>';
        inner += '<ellipse cx="0" cy="' + (fr * .4) + '" rx="' + fr + '" ry="' + (fr * .9) + '" fill="' + (sugar ? '#c9823a' : ester ? '#ffb04a' : '#8fae6a') + '" opacity=".28" filter="url(#' + p + 'soft6)"/>';
        inner += '<path d="M-' + fr + ' 0 C-' + fr + ' -' + fr * .9 + ' -' + fr * .5 + ' -' + fr * 1.1 + ' 0 -' + fr * 1.2 + ' C' + fr * .5 + ' -' + fr * 1.1 + ' ' + fr + ' -' + fr * .9 + ' ' + fr + ' 0 C' + fr + ' ' + fr * .8 + ' ' + fr * .5 + ' ' + fr * 1.1 + ' 0 ' + fr * 1.15 + ' C-' + fr * .5 + ' ' + fr * 1.1 + ' -' + fr + ' ' + fr * .8 + ' -' + fr + ' 0 Z" fill="' + (sugar ? '#b4642e' : ester ? '#f28a3e' : '#7f9e58') + '" stroke="' + C.ink + '" stroke-width="6"/>';
        inner += '<path d="M-' + fr * .5 + ' -' + fr * .4 + ' C-' + fr * .2 + ' -' + fr * .8 + ' ' + fr * .2 + ' -' + fr * .7 + ' ' + fr * .4 + ' -' + fr * .2 + '" stroke="#fff0c8" stroke-width="4" fill="none" opacity=".55"/>';
      inner += '<path d="M0 -' + fr * 1.15 + ' q-' + fr * .3 + ' -' + fr * .32 + ' -' + fr * .42 + ' -' + fr * .16 + ' q' + fr * .22 + ' -' + fr * .1 + ' ' + fr * .42 + ' ' + fr * .16 + ' q' + fr * .2 + ' -' + fr * .26 + ' ' + fr * .42 + ' ' + fr * .16 + ' q-' + fr * .12 + ' ' + fr * .04 + ' -' + fr * .42 + ' ' + fr * .16 + 'z" fill="#4f6b3a" stroke="' + C.ink + '" stroke-width="5"/>';
        inner += '<path d="M-' + fr * .5 + ' ' + fr * .5 + ' q' + fr * .5 + ' ' + fr * .3 + ' ' + fr + ' 0" stroke="' + (sugar ? '#3a1c10' : '#8a4a1e') + '" stroke-width="3" fill="none" opacity=".7"/>';
        if (sugar) {
          inner += '<path d="M' + (-fr * .3) + ' ' + (fr * .2) + ' l' + (fr * .28) + ' ' + (fr * .2) + ' l' + (-fr * .2) + ' ' + (fr * .2) + ' M' + (fr * .2) + ' ' + (-fr * .2) + ' l' + (fr * .2) + ' ' + (fr * .24) + '" stroke="#2c140c" stroke-width="4" fill="none"/>';
          inner += '<path d="M' + (-fr * .2) + ' ' + (fr * 1.1) + ' q' + (fr * .2) + ' ' + (fr * .5) + ' 0 ' + (fr * .8) + ' q' + (-fr * .14) + ' ' + (-fr * .4) + ' 0 ' + (-fr * .8) + 'z" fill="#c9822e" opacity=".85"/>';
        }
        inner += '</g>';
      });
      /* 身体：藤蔓束成的长裙与腰 */
      inner += '<path d="M760 660 C740 560 744 470 764 420 L836 420 C856 470 860 560 840 660 C860 760 860 850 840 900 L760 900 C740 850 740 760 760 660 Z" fill="#3f2c22" stroke="' + C.ink + '" stroke-width="8"/>';
      inner += '<g fill="none" stroke="#7a5a3a" stroke-width="5" opacity=".75"><path d="M778 430 C764 560 770 720 786 890 M800 430 V890 M822 430 C836 560 830 720 814 890"/></g>';
      inner += '<path d="M760 660 C740 700 730 800 742 892 M840 660 C860 700 870 800 858 892" fill="none" stroke="' + C.ink + '" stroke-width="16"/><path d="M760 660 C740 700 730 800 742 892 M840 660 C860 700 870 800 858 892" fill="none" stroke="#5a6b3a" stroke-width="8"/>';
      /* 藤臂：细长，叶指 */
      [[664, 470, -1], [936, 470, 1]].forEach(function (a, i) {
        const dir = a[2], bx = a[0], by = a[1];
        inner += '<g transform="translate(' + bx + ' ' + by + ')">';
        inner += '<path d="M0 0 C' + (dir * 70) + ' 10 ' + (dir * 104) + ' 80 ' + (dir * 130) + ' 150 C' + (dir * 142) + ' 190 ' + (dir * 150) + ' 220 ' + (dir * 158) + ' 250" fill="none" stroke="' + C.ink + '" stroke-width="18" stroke-linecap="round"/>';
        inner += '<path d="M0 0 C' + (dir * 70) + ' 10 ' + (dir * 104) + ' 80 ' + (dir * 130) + ' 150 C' + (dir * 142) + ' 190 ' + (dir * 150) + ' 220 ' + (dir * 158) + ' 250" fill="none" stroke="#5d7a45" stroke-width="9" stroke-linecap="round"/>';
        /* 叶指 */
        for (let f = 0; f < 4; f++) {
          const ang = dir * (18 + f * 18) + (f - 1.5) * 10, fx = dir * 158, fy = 250;
          inner += '<g transform="translate(' + fx + ' ' + fy + ') rotate(' + ang + ')"><path d="M0 0 C30 -18 74 -16 116 0 C76 16 32 16 0 0 Z" fill="' + (sugar ? '#7a7a3e' : '#7fa35c') + '" stroke="' + C.ink + '" stroke-width="5"/><path d="M8 0 H96" stroke="' + C.ink + '" stroke-width="2.4" opacity=".6"/></g>';
        }
        /* 棘刺 */
        for (let t = 0; t < 5; t++) { const px = dir * (44 + t * 22), py = 26 + t * 46; inner += '<path d="M' + px + ' ' + py + ' l' + (dir * 24) + ' -10 l' + (-dir * 14) + ' 18z" fill="#b8a46a" stroke="' + C.ink + '" stroke-width="3"/>'; }
        inner += '</g>';
      });
      /* 头颈：上半脸埋入层层花瓣，只露一双蜂蜜色眼睛；下半脸是花蕊口器 */
      inner += '<g transform="translate(800 330)">';
      /* 颈后叶领 */
      inner += '<g fill="#4f6b3a" stroke="' + C.ink + '" stroke-width="5"><path d="M-76 96 C-126 74 -152 40 -148 6 C-108 22 -74 46 -52 72 Z"/><path d="M76 96 C126 74 152 40 148 6 C108 22 74 46 52 72 Z"/><path d="M-40 112 C-70 132 -108 144 -142 140 C-112 108 -78 92 -46 88 Z"/><path d="M40 112 C70 132 108 144 142 140 C112 108 78 92 46 88 Z"/></g>';
      /* 花冠：三层花瓣（围着上半脸） */
      const bloom = ester || sugar ? 1 : .82;
      /* 后层大花瓣 */
      for (let i = 0; i < 9; i++) {
        const a = -180 + i * 22.5, rad = Math.PI / 180 * a;
        const px = Math.cos(rad) * 92 * bloom, py = -62 + Math.sin(rad) * 76 * bloom;
        inner += '<g transform="translate(' + N(px) + ' ' + N(py) + ') rotate(' + N(a + 90) + ')"><path d="M0 0 C-42 -18 -52 -78 0 -112 C52 -78 42 -18 0 0 Z" fill="' + (sugar ? '#a3625a' : i % 2 ? '#e892a2' : '#f4b7be') + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/><path d="M0 -12 V-92 M0 -40 l-18 -18 M0 -58 l16 -14" stroke="' + (sugar ? '#5a2c28' : '#b4506a') + '" stroke-width="3" fill="none" opacity=".65"/></g>';
      }
      /* 脸（下半露在花心里） */
      inner += '<path d="M-52 -36 C-46 -84 46 -84 52 -36 C58 20 42 74 0 96 C-42 74 -58 20 -52 -36 Z" fill="#f0dcc2" stroke="' + C.ink + '" stroke-width="6"/>';
      /* 中层面瓣：遮住额头与两颊，只留眼睛的缝 */
      for (let i = 0; i < 7; i++) {
        const a = -180 + i * 30, rad = Math.PI / 180 * a;
        const px = Math.cos(rad) * 62, py = -34 + Math.sin(rad) * 48;
        inner += '<g transform="translate(' + N(px) + ' ' + N(py) + ') rotate(' + N(a + 100) + ')"><path d="M0 0 C-30 -10 -38 -50 0 -72 C38 -50 30 -10 0 0 Z" fill="' + (sugar ? '#b97a6c' : '#f7cdd2') + '" stroke="' + C.ink + '" stroke-width="5"/></g>';
      }
      /* 额头垂下的内瓣（遮上半脸） */
      inner += '<path d="M-48 -62 C-20 -88 22 -88 50 -62 C40 -44 26 -42 18 -54 C8 -42 -8 -42 -18 -54 C-28 -44 -40 -46 -48 -62 Z" fill="' + (sugar ? '#c98f7a' : '#fbe3e2') + '" stroke="' + C.ink + '" stroke-width="5"/>';
      /* 蜂蜜色眼睛（从花瓣缝里看人） */
      inner += '<ellipse cx="-24" cy="-18" rx="14" ry="9" fill="#f7b23c" stroke="' + C.ink + '" stroke-width="4"/><ellipse cx="26" cy="-18" rx="14" ry="9" fill="#f7b23c" stroke="' + C.ink + '" stroke-width="4"/>';
      inner += '<ellipse cx="-22" cy="-18" rx="4" ry="8" fill="' + C.ink + '"/><ellipse cx="28" cy="-18" rx="4" ry="8" fill="' + C.ink + '"/>';
      inner += '<circle cx="-28" cy="-22" r="2.4" fill="#fff"/><circle cx="22" cy="-22" r="2.4" fill="#fff"/>';
      inner += '<path d="M-42 -32 C-32 -42 -14 -40 -8 -30 M42 -32 C32 -42 14 -40 8 -30" fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round"/>';
      /* 鼻（简）与下半脸：花蕊口器 */
      inner += '<path d="M0 -6 C-3 10 -5 18 -6 24 C0 28 6 28 12 24 C8 14 4 4 2 -6 Z" fill="#d8b79a" stroke="' + C.ink + '" stroke-width="4"/>';
      /* 口器：三片花瓣裂开 + 花蕊丝 */
      inner += '<g transform="translate(0 50)">';
      inner += '<path d="M-34 -8 C-16 -22 20 -22 36 -8 C26 22 -22 22 -34 -8 Z" fill="#7a1f2c" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<path d="M-28 -4 C-12 -12 12 -12 30 -4 C16 4 -14 4 -28 -4 Z" fill="#f0b04a" opacity=".9"/>';
      for (let t = -2; t <= 2; t++) inner += '<path d="M' + t * 9 + ' -2 C' + (t * 12) + ' 14 ' + (t * 8) + ' 24 ' + (t * 14) + ' 34" stroke="#ffd27a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="' + t * 14 + '" cy="36" r="4.4" fill="#ffe7a8" stroke="' + C.ink + '" stroke-width="2"/>';
      inner += '</g>';
      inner += '</g>';
      /* 相态差异 */
      if (!ester && !sugar) {
        inner += '<g fill="#7fa35c" stroke="' + C.ink + '" stroke-width="4" opacity=".85"><path d="M566 330 C548 280 574 244 612 238 C626 276 608 314 578 332 Z"/><path d="M1034 334 C1052 284 1026 248 988 242 C974 280 992 318 1022 336 Z"/></g>';
      }
      if (ester) {
        inner += '<g fill="none" stroke="#ffd9a8" stroke-width="6" opacity=".45" stroke-linecap="round" filter="url(#' + p + 'soft6)"><path d="M640 250 C600 310 660 380 610 450 M960 240 C1000 300 940 370 990 440 M800 140 C760 190 840 220 800 260"/></g>' + K.splat(801, 800, 320, 260, 20, '#ffd9a8', .4);
      }
      if (sugar) {
        inner += '<g fill="none" stroke="#f2c04a" stroke-width="7" opacity=".75" stroke-linecap="round">' + '<path d="M612 560 C640 640 604 700 630 800 M988 560 C960 640 996 700 970 800"/></g>';
        inner += K.splat(802, 800, 470, 220, 22, '#e0a43f', .5) + '<g fill="#ffe7a8" opacity=".8"><path d="M700 500 l8 -16 l8 16 l-8 12z"/><path d="M900 540 l7 -14 l7 14 l-7 10z"/><path d="M820 470 l6 -12 l6 12 l-6 8z"/></g>';
      }
    }
    else if (ch === 9) {
      /* 百味：千面坛母（无数香料罐/酒瓮/药坛堆成的人形） */
      const protein = pi === 2, ald = pi === 1, hal = pi === 0;
      bg = bgBase(p, '#1d130c', '#0a0604', '#c9803c', 800, 470, 560);
      /* 地窖拱顶与木架剪影、悬吊的药材 */
      bg += '<g fill="none" stroke="#5a3d22" stroke-width="4" opacity=".55"><path d="M120 920 V360 C120 200 380 120 800 120 C1220 120 1480 200 1480 360 V920"/><path d="M260 900 V380 M1340 900 V380 M132 470 H1468 M132 600 H1468" stroke-dasharray="6 8"/></g>';
      bg += '<ellipse cx="800" cy="930" rx="470" ry="46" fill="#060403" opacity=".85"/>';
      /* 脸：被药泡皱的坛口脸 */
      function jarFace(x, y, s, open, col) {
        let f = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
        f += '<ellipse cx="0" cy="0" rx="26" ry="30" fill="' + col + '" stroke="' + C.ink + '" stroke-width="4"/>';
        f += '<path d="M-18 -14 q10 -8 18 0 q8 -8 18 0" stroke="' + C.ink + '" stroke-width="5" fill="none"/><path d="M-18 -14 L-2 -9 M2 -9 L18 -14" stroke="' + C.ink + '" stroke-width="5.4" stroke-linecap="round"/>';
        f += '<path d="M-17 -2 q8 4 14 1 M3 -1 q8 3 14 -1" stroke="#6a3a22" stroke-width="2.6" fill="none" opacity=".75"/>';
        f += '<path d="M-12 -24 q10 -8 24 0 M-10 16 q10 12 22 2" stroke="#6a3a22" stroke-width="2.4" fill="none" opacity=".7"/>';
        if (open) f += '<path d="M-11 12 q11 -4 22 0 q-2 14 -11 14 q-10 0 -11 -14 Z" fill="#2a120c" stroke="' + C.ink + '" stroke-width="3"/>';
        else f += '<path d="M-11 17 q6 -4 11 1 q5 -5 11 -1" stroke="' + C.ink + '" stroke-width="4.4" fill="none" stroke-linecap="round"/>';
        f += '</g>';
        return f;
      }
      /* 底座大酒瓮 */
      inner += '<path d="M570 900 C520 800 540 700 640 680 H960 C1060 700 1080 800 1030 900 Z" fill="#5a2f1c" stroke="' + C.ink + '" stroke-width="9"/>';
      inner += '<path d="M640 680 h320" stroke="' + C.ink + '" stroke-width="7"/><ellipse cx="800" cy="676" rx="164" ry="26" fill="#2a140c" stroke="' + C.ink + '" stroke-width="7"/>';
      inner += '<path d="M574 830 q226 40 452 0" stroke="#2a140c" stroke-width="6" fill="none" opacity=".7"/>';
      inner += '<g transform="translate(800 760)"><ellipse rx="58" ry="66" fill="#c08050" stroke="' + C.ink + '" stroke-width="5"/><path d="M-40 -20 q20 -14 38 -2 M42 -20 q-20 -14 -38 -2" stroke="' + C.ink + '" stroke-width="6" fill="none"/><path d="M-36 10 q18 10 36 0 q18 10 36 0" stroke="' + C.ink + '" stroke-width="6" fill="none"/><ellipse cx="0" cy="34" rx="14" ry="12" fill="#24100a" stroke="' + C.ink + '" stroke-width="4"/><path d="M-34 -40 q14 -10 30 0 M10 -42 q16 -8 26 4" stroke="#7a4a2a" stroke-width="3" fill="none" opacity=".7"/></g>';
      inner += '<path d="' + K.cracks(901, 800, 780, 200, 6) + '" stroke="#e0a43f" stroke-width="3" fill="none" opacity=".5"/>';
      /* 躯干：纵横堆叠的坛坛罐罐（每只坛口一张脸） */
      const jars = [
        [664, 590, 62, 76, '#7a3b22', 1, 0], [800, 566, 70, 88, '#8a4a24', 1, 1], [936, 590, 62, 78, '#6a3550', 0, -1],
        [606, 470, 48, 60, '#5a3f6a', 1, -1], [704, 452, 54, 66, '#9a5a2e', 0, 0], [800, 436, 58, 72, '#74331f', 1, 1], [896, 452, 54, 66, '#8a6a3a', 1, 0], [994, 470, 48, 60, '#4a3a64', 0, 1],
        [620, 360, 40, 50, '#a0602c', 0, -1], [716, 344, 44, 54, '#6e3a56', 1, 0], [804, 332, 46, 56, '#8a3f26', 0, 0], [892, 344, 44, 54, '#7a5a34', 1, 1], [984, 360, 40, 50, '#5a3a68', 0, 1]
      ];
      jars.forEach(function (j, i) {
        const x = j[0], y = j[1], rx = j[2], ry = j[3], col = j[4], open = j[5], ph = j[6];
        const shade = protein ? '#2a2c4a' : ald ? '#3a1e12' : col;
        const body = protein ? (ph > 0 ? '#323a62' : '#4a2a3a') : ald ? (ph > 0 ? '#8a4a24' : '#6a3a2a') : (hal && i % 3 === 0 ? '#3f5a70' : col);
        inner += '<g transform="translate(' + x + ' ' + y + ')">';
        /* 坛身 */
        inner += '<path d="M-' + rx + ' ' + (-ry * .45) + ' C-' + rx + ' ' + (-ry * 1.1) + ' -' + rx * .5 + ' -' + ry + ' -' + rx * .45 + ' -' + ry + ' H' + rx * .45 + ' C' + rx * .5 + ' -' + ry + ' ' + rx + ' -' + ry * 1.1 + ' ' + rx + ' ' + (-ry * .45) + ' C' + rx * 1.04 + ' ' + ry * .5 + ' ' + rx * .6 + ' ' + ry + ' 0 ' + ry + ' C-' + rx * .6 + ' ' + ry + ' -' + rx * 1.04 + ' ' + ry * .5 + ' -' + rx + ' ' + (-ry * .45) + ' Z" fill="' + body + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
        inner += '<path d="M-' + rx * .74 + ' ' + (-ry * .3) + ' q' + rx * .2 + ' -' + ry * .4 + ' ' + rx * .5 + ' -' + ry * .42 + '" stroke="#f0c48a" stroke-width="3.4" fill="none" opacity=".4"/>';
        /* 釉纹/红纸封口/布盖 */
        inner += '<ellipse cx="0" cy="' + (-ry * .92) + '" rx="' + rx * .46 + '" ry="' + (ry * .16) + '" fill="#2a150c" stroke="' + C.ink + '" stroke-width="4"/>';
        inner += '<path d="M-' + rx * .46 + ' ' + (-ry * .98) + ' q' + rx * .46 + ' -' + ry * .16 + ' ' + rx * .92 + ' 0" fill="#c9b07a" stroke="' + C.ink + '" stroke-width="4" opacity=".9"/>';
        inner += '<path d="M-' + rx * .3 + ' ' + (-ry * 1.02) + ' v' + (ry * .22) + ' M' + rx * .3 + ' ' + (-ry * 1.02) + ' v' + (ry * .2) + '" stroke="' + C.cinnabar + '" stroke-width="4"/>';
        /* 坛口脸（压在坛身中上部） */
        inner += jarFace(0, -ry * .1, Math.min(1.05, rx / 58), open, protein ? '#c9b8a2' : '#e2c39c');
        /* 泛光裂缝（阶段） */
        if (ald || protein || hal) {
          const cc = protein ? '#8fa0e0' : ald ? '#ffb04a' : '#cfe4f0';
          inner += '<path d="' + K.cracks(910 + i, 0, 0, rx * 1.2, 2) + '" stroke="' + cc + '" stroke-width="2.6" fill="none" opacity=".55"/>';
        }
        inner += '</g>';
      });
      /* 双肩：大酒瓮 + 细颈药坛手臂 */
      [[520, 456, -1], [1080, 456, 1]].forEach(function (s, si) {
        const dir = s[2];
        inner += '<g transform="translate(' + s[0] + ' ' + s[1] + ')">';
        inner += '<path d="M-64 20 C-72 -40 -40 -84 0 -88 C40 -84 72 -40 64 20 C60 64 30 84 0 84 C-30 84 -60 64 -64 20 Z" fill="' + (protein ? '#3a3560' : ald ? '#7a3a22' : '#4f6a7a') + '" stroke="' + C.ink + '" stroke-width="7"/>';
        inner += '<path d="M-58 -40 C-70 -40 -72 -16 -58 -12 M58 -40 C70 -40 72 -16 58 -12" fill="none" stroke="' + C.ink + '" stroke-width="6"/>';
        inner += jarFace(0, 4, 1.22, 1, '#d9c2a2');
        /* 手臂：三只小坛串成的臂 + 长柄勺/夹（细长） */
        inner += '<g transform="rotate(' + (dir * 20) + ' ' + dir * 40 + ' 70)">';
        for (let k = 0; k < 3; k++) inner += '<g transform="translate(' + (dir * (70 + k * 22)) + ' ' + (90 + k * 62) + ')"><path d="M-22 -28 C-26 -52 -12 -64 0 -64 C12 -64 26 -52 22 -28 L18 26 C14 40 -14 40 -18 26 Z" fill="#6a3f2a" stroke="' + C.ink + '" stroke-width="5"/><ellipse cx="0" cy="-52" rx="13" ry="5" fill="#22120a" stroke="' + C.ink + '" stroke-width="3"/><path d="M-10 -26 q4 4 8 0 q4 4 8 0 M-8 4 q4 3 8 0 q4 3 8 0" stroke="' + C.ink + '" stroke-width="3" fill="none"/></g>';
        inner += '<path d="M' + (dir * 150) + ' 290 q' + (dir * 34) + ' 50 ' + (dir * 24) + ' 110" stroke="' + C.ink + '" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="' + (dir * 180) + '" cy="404" rx="30" ry="22" fill="#8a6a3a" stroke="' + C.ink + '" stroke-width="5" transform="rotate(' + dir * 24 + ' ' + (dir * 180) + ' 404)"/>';
        inner += '</g></g>';
      });
      /* 头：倒扣的大坛（布盖束红绳），坛底一张闭目皱纹脸 */
      inner += '<g transform="translate(800 236)">';
      inner += '<path d="M-74 60 C-100 20 -92 -60 -44 -92 L44 -92 C92 -60 100 20 74 60 C48 84 -48 84 -74 60 Z" fill="' + (protein ? '#6a3a4a' : ald ? '#8a4a26' : '#4a5a70') + '" stroke="' + C.ink + '" stroke-width="8"/>';
      inner += '<path d="M-56 -74 C-30 -128 30 -128 56 -74 C34 -96 -34 -96 -56 -74 Z" fill="#c9b07a" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<path d="M-30 -108 q30 -14 60 0 M-22 -108 l-6 24 M22 -108 l6 22" stroke="' + C.cinnabar + '" stroke-width="5" fill="none"/>';
      inner += '<ellipse cx="0" cy="-8" rx="46" ry="52" fill="#dcc09a" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<path d="M-32 -22 q14 -8 28 0 M4 -22 q14 -8 28 0" stroke="' + C.ink + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
      inner += '<path d="M-30 4 q12 8 24 0 q12 8 24 0 M-26 -40 q12 -8 26 0 M4 -40 q12 -8 24 2" stroke="' + C.ink + '" stroke-width="4.4" fill="none"/><path d="M-22 26 q22 12 44 0" stroke="' + C.ink + '" stroke-width="5" fill="none"/>';
      inner += '<path d="M-12 28 q12 8 24 0" stroke="#7a3b22" stroke-width="3" fill="none"/>';
      /* 额头封条 */
      inner += '<path d="M-16 -52 h32 v24 h-32z" fill="#d9c58f" stroke="' + C.ink + '" stroke-width="3"/><path d="M-8 -46 l16 0 M-8 -40 l16 0 M0 -48 v16" stroke="' + C.cinnabar + '" stroke-width="2.6"/>';
      inner += '</g>';
      /* 香雾（裂缝冒出，按阶段颜色/浓度） */
      const sm = protein ? '#7f8cd6' : ald ? '#f0a850' : '#cfe0e8';
      inner += '<g fill="none" stroke="' + sm + '" stroke-linecap="round" opacity="' + (protein ? '.6' : ald ? '.55' : '.4') + '">';
      inner += '<path d="M640 520 C600 470 640 420 600 370 M960 520 C1000 470 960 420 1000 370" stroke-width="' + (protein ? 18 : 12) + '" filter="url(#' + p + 'soft6)"/>';
      inner += '<path d="M700 400 C670 350 710 300 680 250 M900 400 C930 350 890 300 920 250" stroke-width="' + (protein ? 12 : 8) + '" opacity=".6"/>';
      inner += '</g>';
      inner += K.splat(protein ? 911 : ald ? 912 : 913, 800, 420, 320, 22, sm, .35);
      if (hal) inner += '<g fill="#e8f0f4" opacity=".55">' + K.splat(914, 800, 620, 300, 24, '#e8f0f4', .5) + '</g><path d="M590 700 q30 -12 52 4 M1010 690 q-30 -10 -52 6" stroke="#e8f0f4" stroke-width="6" fill="none" opacity=".5"/>';
    }
    else if (ch === 10) {
      /* 净炉：多层化工高炉 / 三管炉塔机械神明 */
      const scorch = pi === 2, chl = pi === 1, amm = pi === 0;
      bg = bgBase(p, '#11171a', '#050708', '#e27c3c', 800, 470, 560);
      /* 塔基厂房与钢架剪影、烟囱 */
      bg += '<g fill="#080b0c" stroke="#4a6068" stroke-opacity=".45" stroke-width="4"><path d="M0 900 V620 l260 -60 l260 40 l0 300z"/><path d="M1080 900 V600 l250 -50 l270 70 v280z"/><rect x="300" y="360" width="44" height="260"/><rect x="1250" y="340" width="48" height="280"/></g>';
      bg += '<g fill="none" stroke="#3a4a50" stroke-width="4" opacity=".6"><path d="M120 900 V520 H1480 V900 M180 620 H1420 M180 740 H1420 M800 200 V900" stroke-dasharray="8 8"/></g>';
      bg += '<ellipse cx="800" cy="915" rx="520" ry="48" fill="#040607" opacity=".85"/>';
      /* 管道血管（缠绕塔身） */
      inner += '<g fill="none" stroke="' + C.ink + '" stroke-linecap="round"><path d="M560 420 C440 470 480 600 560 650 C660 720 620 820 520 850" stroke-width="26"/><path d="M1040 420 C1160 470 1120 600 1040 650 C940 720 980 820 1080 850" stroke-width="26"/><path d="M620 300 C500 260 420 320 380 300" stroke-width="20"/><path d="M980 300 C1100 260 1180 320 1220 300" stroke-width="20"/></g>';
      inner += '<g fill="none" stroke="#7a4a2c" stroke-linecap="round"><path d="M560 420 C440 470 480 600 560 650 C660 720 620 820 520 850" stroke-width="14"/><path d="M1040 420 C1160 470 1120 600 1040 650 C940 720 980 820 1080 850" stroke-width="14"/><path d="M620 300 C500 260 420 320 380 300" stroke-width="10"/><path d="M980 300 C1100 260 1180 320 1220 300" stroke-width="10"/></g>';
      inner += '<g fill="none" stroke="#e0a43f" stroke-width="3.4" opacity=".55" stroke-dasharray="14 18"><path d="M560 420 C440 470 480 600 560 650 C660 720 620 820 520 850 M1040 420 C1160 470 1120 600 1040 650 C940 720 980 820 1080 850"/></g>';
      /* 塔身：多层铁壳炉膛（上中下三节鼓形，铆钉带、观察窗、梯子） */
      const tiers = [
        [800, 566, 236, 150],   /* 中段大炉膛 */
        [800, 760, 286, 130],   /* 下段基座 */
        [800, 340, 150, 126]    /* 上段 */
      ];
      inner += '<g filter="url(#' + p + 'rough)">';
      tiers.forEach(function (t, ti) {
        const cx = t[0], cy = t[1], rx = t[2], ry = t[3];
        inner += '<path d="M' + (cx - rx) + ' ' + (cy - ry * .7) + ' C' + (cx - rx) + ' ' + (cy - ry * 1.18) + ' ' + (cx - rx * .6) + ' ' + (cy - ry) + ' ' + cx + ' ' + (cy - ry) + ' C' + (cx + rx * .6) + ' ' + (cy - ry) + ' ' + (cx + rx) + ' ' + (cy - ry * 1.18) + ' ' + (cx + rx) + ' ' + (cy - ry * .7) + ' L' + (cx + rx) + ' ' + (cy + ry * .6) + ' C' + (cx + rx) + ' ' + (cy + ry * 1.04) + ' ' + (cx + rx * .6) + ' ' + (cy + ry) + ' ' + cx + ' ' + (cy + ry) + ' C' + (cx - rx * .6) + ' ' + (cy + ry) + ' ' + (cx - rx) + ' ' + (cy + ry * 1.04) + ' ' + (cx - rx) + ' ' + (cy + ry * .6) + ' Z" fill="#333c40" stroke="' + C.ink + '" stroke-width="9" stroke-linejoin="round"/>';
        inner += '<path d="M' + (cx - rx) + ' ' + (cy - ry * .7) + ' C' + (cx - rx) + ' ' + (cy - ry * 1.18) + ' ' + (cx - rx * .6) + ' ' + (cy - ry) + ' ' + cx + ' ' + (cy - ry) + ' L' + cx + ' ' + (cy + ry) + ' C' + (cx - rx * .6) + ' ' + (cy + ry) + ' ' + (cx - rx) + ' ' + (cy + ry * 1.04) + ' ' + (cx - rx) + ' ' + (cy + ry * .6) + ' Z" fill="#1f2629" opacity=".55"/>';
        /* 铜褐锈斑与铆钉带 */
        inner += '<path d="M' + (cx - rx + 10) + ' ' + (cy + ry * .32) + ' H' + (cx + rx - 10) + ' M' + (cx - rx + 10) + ' ' + (cy - ry * .32) + ' H' + (cx + rx - 10) + '" stroke="' + C.ink + '" stroke-width="12" opacity=".8"/>';
        inner += '<path d="M' + (cx - rx + 10) + ' ' + (cy + ry * .32) + ' H' + (cx + rx - 10) + ' M' + (cx - rx + 10) + ' ' + (cy - ry * .32) + ' H' + (cx + rx - 10) + '" stroke="#8a5a30" stroke-width="5" stroke-dasharray="2 20"/>';
        inner += '<circle cx="' + (cx - rx * .74) + '" cy="' + (cy - ry * .5) + '" r="9" fill="#b98545" stroke="' + C.ink + '" stroke-width="3"/><circle cx="' + (cx + rx * .74) + '" cy="' + (cy - ry * .5) + '" r="9" fill="#b98545" stroke="' + C.ink + '" stroke-width="3"/>';
      });
      /* 梯子（左侧）与压力表/阀门 */
      inner += '<path d="M582 880 V470 M622 880 V470" stroke="' + C.ink + '" stroke-width="7"/><path d="M582 880 V470 M622 880 V470" stroke="#8a5a30" stroke-width="3"/>';
      for (let i = 0; i < 9; i++) inner += '<path d="M582 ' + (500 + i * 44) + ' H622" stroke="' + C.ink + '" stroke-width="5"/>';
      [[1008, 560], [1030, 630], [984, 700]].forEach(function (q) { inner += '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><circle r="22" fill="#cfd6d8" stroke="' + C.ink + '" stroke-width="5"/><path d="M0 0 L10 -14" stroke="' + C.ink + '" stroke-width="4"/><circle r="4" fill="' + C.ink + '"/></g>'; });
      /* 三口炉：塔顶巨眼 + 胸腹双炉口（三张"口"） */
      /* 塔顶巨眼（大炉口，圆形炉膛像一只眼） */
      inner += '<g transform="translate(800 250)">';
      inner += '<circle r="112" fill="#2a1a10" stroke="' + C.ink + '" stroke-width="10"/>';
      inner += '<circle r="92" fill="#120d09" stroke="#b98545" stroke-width="7"/>';
      inner += '<ellipse cx="0" cy="0" rx="' + (scorch ? 86 : chl ? 70 : 62) + '" ry="' + (scorch ? 82 : chl ? 64 : 56) + '" fill="' + (scorch ? '#ff8a2a' : chl ? '#c9e06a' : '#ffe7a8') + '" opacity=".9"/>';
      inner += '<ellipse cx="0" cy="0" rx="' + (scorch ? 54 : 34) + '" ry="' + (scorch ? 58 : 36) + '" fill="#fff6d8" opacity=".85"/>';
      /* 眼睑铁环/齿轮虹膜 */
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; inner += '<line x1="' + N(Math.cos(a) * 92) + '" y1="' + N(Math.sin(a) * 92) + '" x2="' + N(Math.cos(a) * 106) + '" y2="' + N(Math.sin(a) * 106) + '" stroke="' + C.ink + '" stroke-width="7"/>'; }
      /* 竖瞳（炉膛火舌/铁栅） */
      inner += '<path d="M0 -46 C16 -16 16 16 0 46 C-16 16 -16 -16 0 -46 Z" fill="#1a0d07" stroke="' + C.ink + '" stroke-width="5"/>';
      inner += '<path d="M0 -24 C6 -8 6 8 0 24 C-6 8 -6 -8 0 -24 Z" fill="' + (scorch ? '#fff6d8' : '#ffd27a') + '"/>';
      inner += '</g>';
      /* 帽檐/塔冠（铆钉尖顶） */
      inner += '<path d="M690 150 L800 66 L910 150 Z" fill="#3a4448" stroke="' + C.ink + '" stroke-width="8"/><path d="M800 66 V24" stroke="' + C.ink + '" stroke-width="8"/><circle cx="800" cy="20" r="10" fill="' + (chl ? '#d8f090' : '#f0b45a') + '" stroke="' + C.ink + '" stroke-width="4"/>';
      /* 胸腹双炉口（左/右，各带铁栅与火光） */
      [[650, 590, -1], [950, 590, 1]].forEach(function (m, i) {
        inner += '<g transform="translate(' + m[0] + ' ' + m[1] + ')">';
        inner += '<path d="M-74 26 C-78 -34 -44 -74 0 -74 C44 -74 78 -34 74 26 Z" fill="#1a1310" stroke="' + C.ink + '" stroke-width="8"/>';
        inner += '<path d="M-58 18 C-60 -24 -34 -54 0 -54 C34 -54 60 -24 58 18 Z" fill="' + (scorch ? '#ff9a3c' : chl ? '#c9e06a' : '#a8d8e0') + '" opacity="' + (chl ? '.8' : '.9') + '"/>';
        inner += '<ellipse cx="0" cy="0" rx="28" ry="30" fill="#fff3c9" opacity=".62"/>';
        inner += '<g stroke="' + C.ink + '" stroke-width="8"><path d="M-34 -46 V16 M0 -54 V18 M34 -46 V16"/></g>';
        inner += '<path d="M-66 26 H66 V48 H-66 Z" fill="#2a3236" stroke="' + C.ink + '" stroke-width="6"/>';
        inner += '</g>';
      });
      /* 塔基炉门（大炉口/铁门） */
      inner += '<path d="M716 900 V796 C716 752 750 720 800 720 C850 720 884 752 884 796 V900 Z" fill="#161a1c" stroke="' + C.ink + '" stroke-width="9"/>';
      inner += '<path d="M744 900 V802 C744 772 766 750 800 750 C834 750 856 772 856 802 V900 Z" fill="' + (scorch ? '#ffb04a' : '#b98545') + '" opacity=".55"/>';
      inner += '<path d="M800 750 V900 M744 820 H856" stroke="' + C.ink + '" stroke-width="10"/><circle cx="762" cy="838" r="7" fill="#b98545" stroke="' + C.ink + '" stroke-width="3"/><circle cx="838" cy="838" r="7" fill="#b98545" stroke="' + C.ink + '" stroke-width="3"/>';
      inner += '</g>';
      /* 白汽/火光从罅隙喷出（阶段色） */
      if (amm) {
        inner += '<g fill="none" stroke="#f0e6c8" stroke-width="10" opacity=".55" stroke-linecap="round" filter="url(#' + p + 'soft6)"><path d="M560 470 q-70 -26 -96 -86 M1040 470 q70 -26 96 -86 M640 330 q-40 -40 -40 -84 M960 330 q40 -40 40 -84"/></g>' + K.splat(1011, 800, 420, 330, 20, '#f0e6c8', .3);
      } else if (chl) {
        inner += '<g fill="none" stroke="#c9e06a" stroke-width="10" opacity=".5" stroke-linecap="round" filter="url(#' + p + 'soft6)"><path d="M560 560 q-70 10 -110 50 M1040 560 q70 10 110 50 M680 620 q-30 60 -70 80 M920 620 q30 60 70 80"/></g>' + K.splat(1012, 800, 560, 340, 24, '#c9e06a', .4);
      } else {
        inner += '<g fill="none" stroke="#e8803c" stroke-width="11" opacity=".55" stroke-linecap="round" filter="url(#' + p + 'soft6)"><path d="M560 480 q-80 -30 -110 -100 M1040 480 q80 -30 110 -100 M600 740 q-80 10 -120 56 M1000 740 q80 10 120 56"/></g>' + K.splat(1013, 800, 520, 380, 28, '#ff9a3c', .45);
        inner += '<g fill="none" stroke="#ffd27a" stroke-width="4" opacity=".7">' + '<path d="' + K.cracks(1014, 800, 560, 240, 5) + '"/></g>';
      }
    }
    const label = g && g.boss ? g.boss.name + ' · ' + (phase || '') : '第' + ch + '章守关怪';
    return wrapG(ch, phase, label, inner, bg + vig(p), p, after);
  };
})();
