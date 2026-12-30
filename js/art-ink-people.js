/* c20 美术升级 · 主角林昭 / 火灵小燧 / 标题主视觉 / 守夜器物图鉴（原创 SVG，旧纸墨线 + 淡彩） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  const K = A.ink, C = K.C, PC = K.PC, N = K.N;

  /* ══════════════ 小燧：分层蓝焰金心的火灵精怪 ══════════════ */
  function suiDefs(p) {
    return '<defs>' +
      '<radialGradient id="' + p + 'h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".55"/><stop offset=".55" stop-color="#3a7fc4" stop-opacity=".22"/><stop offset="1" stop-color="#0a1428" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'o" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#14264f"/><stop offset=".45" stop-color="#214a8e"/><stop offset="1" stop-color="#3b79c4"/></linearGradient>' +
      '<linearGradient id="' + p + 'm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c69b4"/><stop offset=".55" stop-color="#5aa7e2"/><stop offset="1" stop-color="#a8dcf7"/></linearGradient>' +
      '<radialGradient id="' + p + 'c" cx=".5" cy=".62" r=".55"><stop offset="0" stop-color="#fffbe8"/><stop offset=".45" stop-color="#ffe39a"/><stop offset="1" stop-color="#f0a93f"/></radialGradient>' +
      '<filter id="' + p + 'b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>' +
      '</defs>';
  }
  function suiInner(p, mood, tx, ty, sc) {
    mood = mood || 'wry';
    const s = sc || 1;
    let g = '<g transform="translate(' + N(tx || 0) + ' ' + N(ty || 0) + ') scale(' + s + ')">';
    /* 背后的蓝焰光晕 */
    g += '<ellipse cx="130" cy="182" rx="106" ry="118" fill="url(#' + p + 'h)"/>';
    g += '<ellipse cx="130" cy="180" rx="66" ry="74" fill="#5fb0ea" opacity=".22" filter="url(#' + p + 'b)"/>';
    /* 外焰：多舌上窜的蓝焰（非水滴形） */
    const spike = mood === 'alarm' ? 1.12 : 1;
    g += '<g filter="url(#' + p + 'b)" opacity=".55"><path d="M130 262 C84 262 58 228 64 190 C46 166 62 132 52 102 C84 128 92 94 108 60 C112 96 138 86 134 34 C170 72 176 112 200 128 C216 154 202 178 208 200 C216 232 182 262 130 262 Z" fill="#3f86cf"/></g>';
    g += '<path d="M130 258 C88 258 62 226 68 190 C50 168 66 138 58 108 C84 130 94 100 108 68 C114 100 136 92 134 44 C166 78 172 114 194 130 C208 154 196 178 202 198 C208 228 178 258 130 258 Z" fill="url(#' + p + 'o)" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
    /* 左侧副焰舌（招风耳似的火舌） */
    g += '<path d="M68 212 C44 200 34' + (mood === 'alarm' ? ' 174 40 150' : ' 178 44 156') + ' C50 172 58 190 76 198 Z" fill="url(#' + p + 'o)" stroke="' + C.ink + '" stroke-width="4.5" stroke-linejoin="round"/>';
    /* 右侧副焰舌（卷起的呆毛） */
    g += '<path d="M192 148 C214 138 226 118 218 96 C236 112 238 140 216 160 C208 156 200 152 192 148 Z" fill="url(#' + p + 'o)" stroke="' + C.ink + '" stroke-width="4.5" stroke-linejoin="round"/>';
    /* 头顶分叉焰尖 */
    g += '<path d="M134 ' + N(44 / spike) + ' C122 72 112 92 104 108 C118 100 128 88 134 ' + N(64 / spike) + ' C142 86 150 98 154 110 C150 88 142 68 134 ' + N(44 / spike) + ' Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.6" stroke-linejoin="round"/>';
    /* 中层钴蓝焰 */
    g += '<path d="M132 240 C98 240 80 214 86 188 C72 172 84 148 78 128 C98 146 106 122 116 96 C122 122 140 118 140 80 C164 108 168 138 184 150 C194 170 186 190 190 206 C194 228 172 240 132 240 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.4" opacity=".96"/>';
    /* 金心焰（面部所在） */
    g += '<path d="M132 226 C108 226 96 206 100 186 C88 176 98 158 98 142 C112 156 118 142 126 120 C132 140 146 140 146 112 C162 134 166 156 176 166 C184 180 178 196 182 208 C182 220 164 226 132 226 Z" fill="url(#' + p + 'c)" stroke="' + C.ink + '" stroke-width="3.2"/>';
    /* 焰心火舌纹 */
    g += '<path d="M130 214 C118 206 114 192 122 178 C126 190 138 190 140 174 C152 188 150 206 130 214 Z" fill="#fff3c9" opacity=".8"/>';
    /* 眼睛 */
    const eyeY = 174, lx = 114, rx = 150;
    if (mood === 'warm') {
      g += '<path d="M' + (lx - 9) + ' ' + eyeY + ' q9 -10 18 0" fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round"/>';
      g += '<path d="M' + (rx - 9) + ' ' + eyeY + ' q9 -10 18 0" fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round"/>';
    } else if (mood === 'alarm') {
      g += '<ellipse cx="' + lx + '" cy="' + eyeY + '" rx="10" ry="12" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.6"/><ellipse cx="' + rx + '" cy="' + eyeY + '" rx="10" ry="12" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.6"/>';
      g += '<circle cx="' + (lx + 1) + '" cy="' + (eyeY + 1) + '" r="4" fill="' + C.ink + '"/><circle cx="' + (rx + 1) + '" cy="' + (eyeY + 1) + '" r="4" fill="' + C.ink + '"/>';
      g += '<path d="M' + (lx - 12) + ' ' + (eyeY - 17) + ' q12 -6 22 -1 M' + (rx - 10) + ' ' + (eyeY - 18) + ' q10 -5 22 1" fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round"/>';
    } else if (mood === 'wry') {
      /* 一只眼半眯、一只眼亮，带点看戏的坏笑 */
      g += '<ellipse cx="' + lx + '" cy="' + eyeY + '" rx="8.6" ry="9.6" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.6"/><circle cx="' + (lx + 2) + '" cy="' + (eyeY + 1) + '" r="4.2" fill="' + C.ink + '"/><circle cx="' + (lx + 3.4) + '" cy="' + (eyeY - 1.6) + '" r="1.4" fill="#fff"/>';
      g += '<path d="M' + (rx - 11) + ' ' + (eyeY + 1) + ' q11 -7 22 -2 q-10 9 -22 2 Z" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.4"/><circle cx="' + (rx + 3) + '" cy="' + (eyeY + 1) + '" r="4" fill="' + C.ink + '"/>';
      g += '<path d="M' + (lx - 11) + ' ' + (eyeY - 15) + ' q10 -4 20 -1" fill="none" stroke="' + C.ink + '" stroke-width="3.4" stroke-linecap="round"/>';
      g += '<path d="M' + (rx - 10) + ' ' + (eyeY - 16) + ' q12 -8 22 1" fill="none" stroke="' + C.ink + '" stroke-width="3.4" stroke-linecap="round"/>';
    } else {
      g += '<ellipse cx="' + lx + '" cy="' + eyeY + '" rx="8.4" ry="10.4" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.6"/><ellipse cx="' + rx + '" cy="' + eyeY + '" rx="8.4" ry="10.4" fill="#fff6d8" stroke="' + C.ink + '" stroke-width="3.6"/>';
      g += '<circle cx="' + (lx + 1) + '" cy="' + (eyeY + 1) + '" r="4.4" fill="' + C.ink + '"/><circle cx="' + (rx + 1) + '" cy="' + (eyeY + 1) + '" r="4.4" fill="' + C.ink + '"/>';
      g += '<circle cx="' + (lx + 2.4) + '" cy="' + (eyeY - 1) + '" r="1.5" fill="#fff"/><circle cx="' + (rx + 2.4) + '" cy="' + (eyeY - 1) + '" r="1.5" fill="#fff"/>';
      g += '<path d="M' + (lx - 11) + ' ' + (eyeY - 16) + ' q11 -5 21 -1 M' + (rx - 10) + ' ' + (eyeY - 17) + ' q11 -4 21 1" fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round"/>';
    }
    /* 嘴：小火苗嘴 */
    if (mood === 'alarm') g += '<ellipse cx="132" cy="196" rx="6.5" ry="8" fill="#7e1f16" stroke="' + C.ink + '" stroke-width="3"/>';
    else if (mood === 'wry') g += '<path d="M121 193 q11 8 22 -2" fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round"/>';
    else if (mood === 'warm') g += '<path d="M123 192 q9 7 18 0" fill="none" stroke="' + C.ink + '" stroke-width="3.4" stroke-linecap="round"/>';
    else g += '<path d="M125 193 q7 4 14 0" fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round"/>';
    /* 脸颊余烬红晕 */
    g += '<ellipse cx="104" cy="187" rx="7" ry="4" fill="#e8703c" opacity=".5"/><ellipse cx="160" cy="187" rx="7" ry="4" fill="#e8703c" opacity=".5"/>';
    /* 小焰手：性格动作 */
    if (mood === 'wry') {
      g += '<path d="M180 190 C196 184 204 172 202 160 C214 170 212 190 192 200 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.4" stroke-linejoin="round"/>';
      g += '<path d="M86 198 C72 200 62 194 58 184 C68 186 78 186 88 188 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.2" stroke-linejoin="round"/>';
    } else if (mood === 'alarm') {
      g += '<path d="M78 190 C60 176 54 160 60 146 C70 160 80 172 90 182 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.2" stroke-linejoin="round"/>';
      g += '<path d="M184 188 C202 174 208 158 202 144 C192 158 182 170 174 180 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3.2" stroke-linejoin="round"/>';
    } else {
      g += '<path d="M86 208 C72 210 62 204 58 194 C68 198 78 198 88 198 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3" stroke-linejoin="round"/>';
      g += '<path d="M180 204 C194 204 202 198 206 188 C196 192 188 192 180 192 Z" fill="url(#' + p + 'm)" stroke="' + C.ink + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    /* 底部余烬与火星 */
    g += '<ellipse cx="130" cy="258" rx="46" ry="7" fill="#0a1428" opacity=".4"/>';
    g += '<path d="M104 252 q26 10 52 0" fill="none" stroke="#ffcf6e" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
    const r = K.rng(mood === 'alarm' ? 55 : 44);
    for (let i = 0; i < 8; i++) {
      const sx = 40 + r() * 180, sy = 60 + r() * 150, sr = 1.6 + r() * 2.6;
      g += '<circle cx="' + N(sx) + '" cy="' + N(sy) + '" r="' + N(sr) + '" fill="' + (i % 2 ? '#ffd77e' : '#7fc4f0') + '" opacity="' + N(.4 + r() * .5) + '"/>';
    }
    g += '</g>';
    return g;
  }
  A.inkSui = function (mood, opt) {
    opt = opt || {};
    const p = K.pid('sui');
    const bg = opt.bg ? '<rect width="260" height="300" fill="' + opt.bg + '"/>' : '';
    return '<svg class="ink-art ink-sui-svg" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小燧 · 蓝焰火灵">' + suiDefs(p) + bg + suiInner(p, mood, 0, 0, 1) + '</svg>';
  };

  /* ══════════════ 林昭：旧毛衣 / 围裙 / 提灯的半身墨线像 ══════════════ */
  function linDefs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + 'sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + PC.skin + '"/><stop offset=".62" stop-color="' + PC.skin + '"/><stop offset="1" stop-color="' + PC.skin2 + '"/></linearGradient>' +
      '<linearGradient id="' + p + 'sw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + PC.sweater2 + '"/><stop offset=".5" stop-color="' + PC.sweater + '"/><stop offset="1" stop-color="#1a2c2a"/></linearGradient>' +
      '<linearGradient id="' + p + 'ap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + PC.apron2 + '"/><stop offset=".6" stop-color="' + PC.apron + '"/><stop offset="1" stop-color="#3f2a19"/></linearGradient>' +
      '<radialGradient id="' + p + 'lg" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".45" stop-color="#f2b355" stop-opacity=".55"/><stop offset="1" stop-color="#e08a2e" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + p + 'rb" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.026" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '</defs>';
  }
  /* 提灯：铜框旧玻璃，内有一朵小蓝焰 */
  function lanternInner(p, x, y, s, bright) {
    let g = '<g transform="translate(' + N(x) + ' ' + N(y) + ') scale(' + s + ')">';
    g += '<ellipse cx="0" cy="4" rx="58" ry="62" fill="url(#' + p + 'lg)" opacity="' + (bright ? '.95' : '.7') + '"/>';
    g += '<path d="M0 -74 a16 16 0 1 1 0 32 a16 16 0 1 1 0 -32" fill="none" stroke="' + C.ink + '" stroke-width="6"/><path d="M0 -74 a15 15 0 0 1 15 15" fill="none" stroke="' + PC.brass + '" stroke-width="3"/>';
    /* 顶盖 */
    g += '<path d="M-34 -40 L34 -40 L22 -58 L-22 -58 Z" fill="' + C.ink2 + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/><path d="M-24 -52 L24 -52" stroke="' + PC.brass + '" stroke-width="3" opacity=".8"/>';
    /* 玻璃罩 */
    g += '<path d="M-30 -40 Q-40 -6 -28 28 L28 28 Q40 -6 30 -40 Z" fill="#f7d795" fill-opacity=".22" stroke="' + C.ink + '" stroke-width="5"/>';
    /* 内焰蓝金 */
    g += '<path d="M0 20 C-12 12 -14 -2 -4 -12 C-2 -2 4 -4 4 -18 C14 -6 12 10 4 20 Z" fill="#5fb0ea" stroke="#1b335c" stroke-width="2"/><path d="M0 19 C-6 13 -7 4 -2 -2 C0 4 3 2 4 -6 C9 2 8 12 3 19 Z" fill="#fff0b8"/>';
    /* 玻璃裂纹 */
    g += '<path d="M-22 -30 l10 12 l-6 10 M24 6 l-12 8 l4 10" fill="none" stroke="#fff6d8" stroke-width="1.6" opacity=".7"/>';
    /* 铜底座 */
    g += '<path d="M-34 28 L34 28 L30 42 L-30 42 Z" fill="' + C.ink2 + '" stroke="' + C.ink + '" stroke-width="5"/><path d="M-32 35 H32" stroke="' + PC.brass + '" stroke-width="3" opacity=".85"/>';
    /* 铜绿斑点 */
    g += '<circle cx="-26" cy="36" r="3" fill="' + C.patina + '" opacity=".8"/><circle cx="27" cy="22" r="2.4" fill="' + C.patina + '" opacity=".7"/><circle cx="31" cy="-46" r="2.2" fill="' + C.patina + '" opacity=".8"/>';
    /* 挂绳/铜环 */
    g += '<path d="M-34 -40 C-48 -34 -48 -18 -38 -12 M34 -40 C48 -34 48 -18 38 -12" fill="none" stroke="' + C.ink + '" stroke-width="4"/>';
    /* 坠穗 */
    g += '<path d="M0 42 v14" stroke="' + C.ink + '" stroke-width="4"/><path d="M-6 56 h12 l-3 16 h-6 z" fill="' + C.cinnabar + '" stroke="' + C.ink + '" stroke-width="3.2"/>';
    g += '</g>';
    return g;
  }
  function linInner(p, expr, tx, ty, sc) {
    expr = expr || 'calm';
    const FEAR = expr === 'fear', FIRM = expr === 'resolute';
    const s = sc || 1;
    let g = '<g transform="translate(' + N(tx || 0) + ' ' + N(ty || 0) + ') scale(' + s + ')" filter="url(#' + p + 'rb)">';
    /* 后发（披到肩的乱发 + 低马尾） */
    g += '<path d="M150 40 C104 40 80 76 82 116 C70 142 62 176 68 214 C78 206 84 190 88 176 C90 204 98 224 112 236 C118 210 122 186 124 164 L176 164 C178 190 182 214 192 234 C204 222 212 198 212 176 C218 194 224 208 236 214 C240 176 232 142 220 114 C222 76 196 40 150 40 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    /* 发丝 */
    g += '<path d="M96 100 C86 136 80 172 86 200 M204 98 C214 134 218 170 212 202 M108 60 C90 84 86 118 94 142 M194 60 C212 86 216 120 208 144" fill="none" stroke="' + PC.hair2 + '" stroke-width="3.2" stroke-linecap="round"/>';
    /* 脖子 */
    g += '<path d="M128 236 C130 252 128 266 122 280 L178 280 C172 266 170 252 172 236 Z" fill="' + PC.skin2 + '" stroke="' + C.ink + '" stroke-width="5"/>';
    /* 毛衣躯干（旧针织开衫/套头） */
    g += '<path d="M54 330 C56 300 74 282 104 274 C112 290 128 296 150 296 C172 296 188 290 196 274 C226 282 244 300 246 330 L252 470 L48 470 Z" fill="url(#' + p + 'sw)" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    /* 毛衣阴影排线 */
    g += '<path d="M196 280 C226 288 242 304 244 332 L250 470 L206 470 C214 400 212 332 190 290 Z" fill="url(#' + p + 'h1)" opacity=".45"/>';
    /* 麻花针织纹 */
    g += '<g fill="none" stroke="#7fa89c" stroke-width="3.4" opacity=".55" stroke-linecap="round"><path d="M104 322 q8 12 0 24 t0 24 t0 24 t0 24 t0 24 t0 20"/><path d="M150 332 q8 12 0 24 t0 24 t0 24 t0 24 t0 24"/><path d="M196 322 q-8 12 0 24 t0 24 t0 24 t0 24 t0 24"/></g>';
    g += '<g fill="none" stroke="#162826" stroke-width="2.2" opacity=".55"><path d="M112 330 q-6 12 0 24 t0 24 t0 24 t0 24"/><path d="M158 340 q-6 12 0 24 t0 24 t0 24"/></g>';
    /* 领口 */
    g += '<path d="M104 274 C112 292 130 300 150 300 C170 300 188 292 196 274 L186 268 C178 282 166 288 150 288 C134 288 122 282 114 268 Z" fill="#cdbf9f" stroke="' + C.ink + '" stroke-width="4.2"/>';
    /* 围裙：旧帆布胸兜 + 肩带 + 大口袋 */
    g += '<path d="M94 300 L120 286 C126 300 138 306 150 306 C162 306 174 300 180 286 L206 300 L196 470 L104 470 Z" fill="url(#' + p + 'ap)" stroke="' + C.ink + '" stroke-width="5.5" stroke-linejoin="round"/>';
    g += '<path d="M110 306 C132 322 168 322 190 306 L192 360 L108 360 Z" fill="#2b2014" opacity=".25"/>';
    /* 围裙口袋 + 药瓶 + 折好的符纸 */
    g += '<path d="M116 386 H184 V444 Q184 452 176 452 H124 Q116 452 116 444 Z" fill="#5a3c25" stroke="' + C.ink + '" stroke-width="4.5"/>';
    g += '<path d="M118 396 H182" stroke="#c9a36b" stroke-width="2.2" stroke-dasharray="4 4" opacity=".8"/>';
    /* 口袋里露出的小药瓶 */
    g += '<path d="M132 388 V368 C132 362 136 358 140 358 H148 C152 358 156 362 156 368 V388 Z" fill="#7fa9b0" fill-opacity=".75" stroke="' + C.ink + '" stroke-width="3.4"/>';
    g += '<path d="M136 368 H152" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M138 354 h12 v8 h-12 z" fill="#8f7a56" stroke="' + C.ink + '" stroke-width="3"/>';
    /* 折好的黄符/纸签 */
    g += '<path d="M160 390 L180 380 L184 388 L164 398 Z" fill="#d8c37b" stroke="' + C.ink + '" stroke-width="3"/><path d="M166 389 L179 383 M168 393 L180 387" stroke="' + C.cinnabar + '" stroke-width="2" opacity=".8"/>';
    /* 围裙污渍/褶皱 */
    g += '<path d="M130 330 C146 342 158 342 174 332 M136 418 C146 426 160 426 172 418 M126 360 q10 -6 20 0 M156 364 q12 -6 24 0" fill="none" stroke="#2c1c10" stroke-width="2.6" opacity=".55"/>';
    g += '<ellipse cx="172" cy="342" rx="10" ry="6" fill="#7a3b22" opacity=".35"/>';
    /* 肩带麻绳扣 */
    g += '<circle cx="108" cy="304" r="5" fill="' + PC.brass + '" stroke="' + C.ink + '" stroke-width="3"/><circle cx="192" cy="304" r="5" fill="' + PC.brass + '" stroke="' + C.ink + '" stroke-width="3"/>';
    /* 脸 */
    g += '<path d="M150 62 C110 62 94 92 96 130 C96 176 112 214 132 236 C140 244 160 244 168 236 C188 214 204 176 204 130 C206 92 190 62 150 62 Z" fill="url(#' + p + 'sk)" stroke="' + C.ink + '" stroke-width="5.5" stroke-linejoin="round"/>';
    /* 脸侧阴影排线 */
    g += '<path d="M186 92 C198 116 200 156 190 190 C182 216 170 232 160 238 C180 214 190 176 190 132 C190 114 188 100 186 92 Z" fill="url(#' + p + 'h1)" opacity=".42"/>';
    /* 耳朵 */
    g += '<path d="M96 140 C84 132 80 148 86 166 C90 178 98 182 102 174 Z" fill="' + PC.skin + '" stroke="' + C.ink + '" stroke-width="4.5"/><path d="M204 140 C216 132 220 148 214 166 C210 178 202 182 198 174 Z" fill="' + PC.skin2 + '" stroke="' + C.ink + '" stroke-width="4.5"/>';
    /* 眉毛 */
    if (FEAR) g += '<path d="M112 116 q14 -12 28 -3 M160 113 q14 -9 28 3" fill="none" stroke="' + C.ink + '" stroke-width="5.2" stroke-linecap="round"/>';
    else if (FIRM) g += '<path d="M110 110 q15 2 28 8 M160 118 q13 -6 28 -8" fill="none" stroke="' + C.ink + '" stroke-width="5.6" stroke-linecap="round"/>';
    else g += '<path d="M112 114 q14 -4 28 0 M160 114 q14 -4 28 0" fill="none" stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round"/>';
    /* 眼睛 */
    const eL = 126, eR = 174, eY = 134;
    if (FEAR) {
      g += '<ellipse cx="' + eL + '" cy="' + eY + '" rx="12" ry="13" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/><ellipse cx="' + eR + '" cy="' + eY + '" rx="12" ry="13" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/>';
      g += '<circle cx="' + (eL - 1) + '" cy="' + (eY + 1) + '" r="5.2" fill="#241a12"/><circle cx="' + (eR - 1) + '" cy="' + (eY + 1) + '" r="5.2" fill="#241a12"/>';
      g += '<circle cx="' + (eL + 1) + '" cy="' + (eY - 1.4) + '" r="1.7" fill="#fff"/><circle cx="' + (eR + 1) + '" cy="' + (eY - 1.4) + '" r="1.7" fill="#fff"/>';
    } else if (FIRM) {
      g += '<path d="M112 134 q14 -11 28 -2 q-13 10 -28 2 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/><path d="M160 132 q14 -9 28 2 q-15 8 -28 -2 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/>';
      g += '<circle cx="127" cy="133" r="5.4" fill="#2c1e14"/><circle cx="175" cy="133" r="5.4" fill="#2c1e14"/><circle cx="128.6" cy="131.4" r="1.8" fill="#fff"/><circle cx="176.6" cy="131.4" r="1.8" fill="#fff"/>';
    } else {
      g += '<path d="M113 133 q13 -9 27 -1 q-13 9 -27 1 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/><path d="M160 132 q14 -8 27 1 q-14 8 -27 -1 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4"/>';
      g += '<circle cx="128" cy="133" r="5.2" fill="#2c1e14"/><circle cx="175" cy="133" r="5.2" fill="#2c1e14"/><circle cx="129.4" cy="131.6" r="1.7" fill="#fff"/><circle cx="176.4" cy="131.6" r="1.7" fill="#fff"/>';
    }
    /* 眼袋/倦色 */
    g += '<path d="M114 148 q12 5 24 1 M163 149 q11 4 23 -1" fill="none" stroke="#8a6f52" stroke-width="2.2" opacity=".7"/>';
    /* 鼻 */
    g += '<path d="M148 136 C146 152 143 162 140 170 C144 174 152 174 157 171" fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round"/><path d="M144 171 q4 2 8 0" fill="none" stroke="' + C.ink + '" stroke-width="3" stroke-linecap="round"/>';
    /* 嘴 */
    if (FEAR) g += '<ellipse cx="151" cy="196" rx="10" ry="8" fill="#5a231c" stroke="' + C.ink + '" stroke-width="4"/><path d="M143 194 q8 -4 16 0" stroke="#e6d3b4" stroke-width="2.4" fill="none"/>';
    else if (FIRM) g += '<path d="M136 196 q15 -4 30 0" fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round"/><path d="M142 203 q9 3 18 0" stroke="#7a4b36" stroke-width="2.2" fill="none" opacity=".7"/>';
    else g += '<path d="M139 194 q12 6 24 0" fill="none" stroke="' + C.ink + '" stroke-width="4.2" stroke-linecap="round"/><path d="M144 200 q7 3 14 0" stroke="#8a5a42" stroke-width="2.4" fill="none" opacity=".7"/>';
    /* 脸颊灰渍/小擦伤 */
    g += '<path d="M164 168 q9 3 14 10 q-9 2 -16 -4 Z" fill="#5f6f6a" opacity=".45"/><path d="M106 172 q8 2 12 6" stroke="' + C.cinnabar + '" stroke-width="2.6" opacity=".7" fill="none"/>';
    if (FEAR) g += '<path d="M196 108 q7 12 0 18 q-7 -6 0 -18 Z" fill="#9fd8ee" stroke="#2f6f8a" stroke-width="2"/>';
    /* 前发：偏分刘海 + 两侧垂发 */
    g += '<path d="M150 46 C110 46 88 76 92 116 C100 96 112 82 128 74 C142 92 160 102 182 102 C196 88 204 78 210 112 C214 74 190 46 150 46 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="5.5" stroke-linejoin="round"/>';
    g += '<path d="M126 72 C112 96 108 122 114 148 C102 130 100 102 112 80 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="4.4"/><path d="M180 100 C192 118 198 142 194 168 C206 148 206 118 194 96 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="4.4"/>';
    g += '<path d="M128 66 C144 76 160 88 178 94 M132 58 C150 66 170 78 188 88 M104 92 C112 84 120 78 128 74" fill="none" stroke="' + PC.hair2 + '" stroke-width="2.8" opacity=".85"/>';
    /* 红布条扎的低马尾（垂在一侧肩上） */
    g += '<path d="M206 190 C226 196 236 222 232 260 C228 286 222 306 232 330 C214 320 208 292 212 266 C216 236 212 214 196 200 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<path d="M202 198 q14 2 22 12 l-6 10 q-10 -10 -22 -10 z" fill="' + C.cinnabar + '" stroke="' + C.ink + '" stroke-width="4"/>';
    /* 提灯（右下角） */
    g += lanternInner(p, 232, 364, 0.82, FEAR || FIRM);
    /* 下缘渐隐墨色 */
    g += '<path d="M48 470 L252 470" stroke="' + C.ink + '" stroke-width="3" opacity=".25"/>';
    g += '</g>';
    return g;
  }
  A.inkLin = function (expr, opt) {
    opt = opt || {};
    const p = K.pid('lin');
    return '<svg class="ink-art ink-lin-svg" viewBox="0 0 300 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="林昭">' + linDefs(p) + linInner(p, expr || 'calm', 0, 4, 0.98) + '</svg>';
  };

  /* ══════════════ 标题主视觉：提灯的林昭与肩头的小燧（旧纸墨线 + 淡彩，透明底） ══════════════ */
  A.inkHero = function () {
    const p = K.pid('hero');
    let g = '<svg class="ink-art ink-hero-svg" viewBox="0 0 620 860" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="林昭提熄炉灯，小燧浮在肩头">';
    g += suiDefs(p) + linDefs(p);
    g += K.defs(p, { seed: 21 });
    /* 背后淡墨圆月与纸气 */
    g += '<circle cx="330" cy="330" r="250" fill="#e8d8b4" opacity=".07"/>';
    g += '<circle cx="330" cy="330" r="246" fill="none" stroke="#d8c59a" stroke-width="2.5" opacity=".28" stroke-dasharray="2 10"/>';
    g += '<ellipse cx="330" cy="820" rx="250" ry="34" fill="#050403" opacity=".55"/>';
    /* 散落的符纸与墨点 */
    g += '<g opacity=".85"><path d="M86 160 l40 -8 l8 62 l-40 8 z" fill="#d9c58f" stroke="' + C.ink + '" stroke-width="3"/><path d="M100 172 l6 10 l-6 10 l7 9 M110 174 l8 14" stroke="' + C.cinnabar + '" stroke-width="3" fill="none"/></g>';
    g += '<g opacity=".7"><path d="M506 620 l34 6 l-6 52 l-34 -6 z" fill="#cdb982" stroke="' + C.ink + '" stroke-width="3"/><path d="M516 634 l10 8 M514 646 l14 4" stroke="' + C.cinnabar + '" stroke-width="3"/></g>';
    g += K.splat(91, 470, 690, 150, 22, C.ink, .5) + K.splat(92, 130, 500, 110, 16, '#3a2c1c', .5);
    /* 人物：站立的林昭（墨线全身，略向左转头） */
    g += '<g filter="url(#' + p + 'rough)">';
    /* 后发 */
    g += '<path d="M286 138 C240 140 214 176 220 222 C204 252 194 300 202 352 C214 338 222 318 228 298 C232 330 244 352 262 364 C268 334 270 306 270 282 L344 282 C348 314 356 344 372 362 C386 342 394 314 392 286 C400 304 410 318 426 324 C428 280 414 240 398 214 C402 172 370 136 326 138 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="7" stroke-linejoin="round"/>';
    g += '<path d="M236 196 C222 244 214 296 222 334 M392 194 C406 238 414 282 408 314 M250 158 C230 186 226 224 236 252" fill="none" stroke="' + PC.hair2 + '" stroke-width="3.6" stroke-linecap="round"/>';
    /* 腿：旧长裤与布鞋 */
    g += '<path d="M278 596 L280 704 L296 800 L338 800 L334 704 L330 604 Z" fill="#2e2a23" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    g += '<path d="M330 604 L336 704 L348 800 L390 800 L382 700 L372 596 Z" fill="#332e26" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    g += '<path d="M290 640 q16 10 38 4 M296 740 q16 8 36 2 M344 650 q16 8 36 2 M350 742 q14 6 34 2" fill="none" stroke="#181410" stroke-width="3" opacity=".7"/>';
    g += '<path d="M294 798 C290 818 300 830 332 830 L342 830 L340 800 Z" fill="#1e1a15" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    g += '<path d="M348 800 L352 830 L388 830 C410 828 416 814 406 796 Z" fill="#1e1a15" stroke="' + C.ink + '" stroke-width="6" stroke-linejoin="round"/>';
    g += '<path d="M302 818 q18 6 36 0 M360 818 q20 6 40 -2" stroke="#6b5a42" stroke-width="2.6" fill="none"/>';
    /* 躯干：旧毛衣 */
    g += '<path d="M250 300 C258 284 280 270 300 266 C312 282 324 288 340 288 C354 288 368 282 378 266 C400 272 418 288 424 306 L430 470 C428 520 420 560 410 596 L266 596 C256 556 248 516 246 468 Z" fill="url(#' + p + 'sw)" stroke="' + C.ink + '" stroke-width="7" stroke-linejoin="round"/>';
    g += '<path d="M392 276 C412 286 424 300 426 320 L428 468 C424 514 416 556 408 592 L382 592 C396 520 402 420 390 300 Z" fill="url(#' + p + 'h1)" opacity=".42"/>';
    g += '<g fill="none" stroke="#7fa89c" stroke-width="4" opacity=".5" stroke-linecap="round"><path d="M300 320 q10 16 0 32 t0 32 t0 32 t0 32 t0 32 t0 32"/><path d="M344 326 q10 16 0 32 t0 32 t0 32 t0 32 t0 32"/><path d="M386 316 q-8 16 0 32 t0 32 t0 32 t0 32 t0 32"/></g>';
    /* 毛衣下摆罗纹 */
    g += '<path d="M258 566 L416 566 M260 580 L414 580" stroke="#162826" stroke-width="3" opacity=".6"/><path d="M270 566 v30 M286 566 v30 M302 566 v30 M318 566 v30 M334 566 v30 M350 566 v30 M366 566 v30 M382 566 v30 M398 566 v30" stroke="#6f978c" stroke-width="3" opacity=".4"/>';
    /* 围裙（胸兜到膝上的长围裙） */
    g += '<path d="M296 304 L322 288 C328 302 334 306 342 306 C350 306 358 300 362 288 L386 302 L396 520 L400 640 L268 640 L270 520 Z" fill="url(#' + p + 'ap)" stroke="' + C.ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
    g += '<path d="M300 312 C322 330 358 330 380 312 L382 360 L298 360 Z" fill="#2b2014" opacity=".25"/>';
    g += '<path d="M282 520 H384 V596 Q384 604 376 604 H290 Q282 604 282 596 Z" fill="#5a3c25" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<path d="M284 532 H382" stroke="#c9a36b" stroke-width="2.4" stroke-dasharray="5 4" opacity=".8"/>';
    /* 口袋里的药瓶与旧手记 */
    g += '<path d="M300 520 V494 C300 486 306 480 312 480 H322 C328 480 334 486 334 494 V520 Z" fill="#7fa9b0" fill-opacity=".78" stroke="' + C.ink + '" stroke-width="4"/><path d="M304 492 H330" stroke="#fff" stroke-width="2.2" opacity=".55"/><path d="M310 472 h14 v10 h-14 z" fill="#8f7a56" stroke="' + C.ink + '" stroke-width="3.4"/>';
    g += '<path d="M340 516 L380 500 L384 512 L344 528 Z" fill="#cdb277" stroke="' + C.ink + '" stroke-width="3.4"/><path d="M348 514 L374 504" stroke="' + C.cinnabar + '" stroke-width="2.4" opacity=".8"/>';
    g += '<path d="M300 400 C318 414 344 414 362 402 M306 440 q16 -7 30 0 M338 452 q14 -6 26 0" fill="none" stroke="#2c1c10" stroke-width="3" opacity=".5"/>';
    g += '<ellipse cx="356" cy="380" rx="13" ry="8" fill="#7a3b22" opacity=".35"/><path d="M276 560 q10 8 0 20 M386 556 q-10 10 0 24" stroke="#2b1a0e" stroke-width="2.8" fill="none" opacity=".5"/>';
    /* 左臂（画面右侧）垂下，手握一张符纸 */
    g += '<path d="M386 276 C418 290 436 330 440 388 C444 434 436 472 424 494 L386 488 C394 446 396 400 388 356 Z" fill="url(#' + p + 'sw)" stroke="' + C.ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
    g += '<path d="M392 330 q18 20 32 44 M398 372 q14 26 22 54" stroke="#7fa89c" stroke-width="3.4" fill="none" opacity=".45"/>';
    g += '<path d="M392 486 C384 506 388 534 406 548 C420 556 434 544 430 526 C426 508 424 494 424 484 Z" fill="' + PC.skin + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
    g += '<path d="M402 500 l16 4 M400 512 l18 4 M402 524 l16 4" stroke="' + C.ink + '" stroke-width="3" stroke-linecap="round"/>';
    g += '<path d="M412 552 l26 30 l16 -10 l-24 -34 z" fill="#d9c58f" stroke="' + C.ink + '" stroke-width="3.6"/><path d="M426 560 l10 14 M432 556 l10 14" stroke="' + C.cinnabar + '" stroke-width="3" fill="none"/>';
    /* 右臂（画面左侧）抬起提灯 */
    g += '<path d="M250 292 C212 300 186 328 170 372 C160 402 164 432 180 448 L210 432 C200 406 202 380 214 356 C226 334 244 322 262 318 Z" fill="url(#' + p + 'sw)" stroke="' + C.ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
    g += '<path d="M186 358 q12 -22 32 -34" stroke="#7fa89c" stroke-width="3.4" fill="none" opacity=".45"/>';
    /* 袖口与手 */
    g += '<path d="M172 438 C170 452 174 464 184 470 L206 458 C204 444 200 434 194 426 Z" fill="#1f3633" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<path d="M180 464 C174 480 186 496 204 494 C216 492 222 480 214 470 C206 460 192 456 180 464 Z" fill="' + PC.skin + '" stroke="' + C.ink + '" stroke-width="5" stroke-linejoin="round"/>';
    /* 提灯（举在身侧，火光照亮毛衣/脸颊） */
    g += lanternInner(p, 182, 500, 1.32, true);
    /* 提环与手连接 */
    g += '<path d="M182 448 q6 -18 -4 -34" fill="none" stroke="' + C.ink + '" stroke-width="5"/>';
    /* 脖颈 */
    g += '<path d="M308 244 C310 262 306 276 298 288 L362 288 C354 274 350 260 352 244 Z" fill="' + PC.skin2 + '" stroke="' + C.ink + '" stroke-width="5.5"/>';
    /* 衣领 */
    g += '<path d="M300 266 C310 286 328 294 344 294 C360 294 372 286 378 266 L366 260 C358 276 350 282 340 282 C330 282 322 276 316 260 Z" fill="#cdbf9f" stroke="' + C.ink + '" stroke-width="4.5"/>';
    /* 头（略微低头看向手里的灯） */
    g += '<g transform="rotate(6 330 180)">';
    g += '<path d="M330 112 C288 112 270 144 272 186 C272 232 288 266 308 286 C318 294 340 294 350 286 C370 266 388 232 388 186 C390 144 372 112 330 112 Z" fill="url(#' + p + 'sk)" stroke="' + C.ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
    g += '<path d="M366 140 C380 164 382 206 372 242 C364 266 352 282 342 288 C364 266 374 228 374 184 C374 164 372 150 366 140 Z" fill="url(#' + p + 'h1)" opacity=".42"/>';
    g += '<path d="M274 190 C262 182 258 200 264 216 C268 228 276 232 280 224 Z" fill="' + PC.skin + '" stroke="' + C.ink + '" stroke-width="5"/><path d="M386 190 C398 182 402 200 396 216 C392 228 384 232 380 224 Z" fill="' + PC.skin2 + '" stroke="' + C.ink + '" stroke-width="5"/>';
    /* 眉眼：坚定而疲惫 */
    g += '<path d="M292 166 q18 2 32 10 M340 178 q15 -8 32 -12" fill="none" stroke="' + C.ink + '" stroke-width="6" stroke-linecap="round"/>';
    g += '<path d="M292 192 q16 -10 30 -2 q-14 10 -30 2 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4.4"/><path d="M342 190 q16 -8 30 2 q-16 8 -30 -2 Z" fill="#f6efe0" stroke="' + C.ink + '" stroke-width="4.4"/>';
    g += '<circle cx="308" cy="191" r="6" fill="#2c1e14"/><circle cx="360" cy="191" r="6" fill="#2c1e14"/><circle cx="310" cy="189" r="2" fill="#fff"/><circle cx="362" cy="189" r="2" fill="#fff"/>';
    g += '<path d="M292 208 q14 5 28 1 M346 209 q14 4 28 -2" fill="none" stroke="#8a6f52" stroke-width="2.6" opacity=".7"/>';
    /* 鼻与嘴 */
    g += '<path d="M330 192 C328 208 325 220 322 228 C326 232 334 232 340 229" fill="none" stroke="' + C.ink + '" stroke-width="4.2" stroke-linecap="round"/>';
    g += '<path d="M314 254 q16 -4 32 0" fill="none" stroke="' + C.ink + '" stroke-width="5.2" stroke-linecap="round"/><path d="M322 262 q10 3 18 0" stroke="#8a5a42" stroke-width="2.6" fill="none" opacity=".7"/>';
    /* 脸颊灰渍 */
    g += '<path d="M346 228 q10 3 15 11 q-10 2 -17 -5 Z" fill="#5f6f6a" opacity=".45"/>';
    /* 前发 */
    g += '<path d="M330 96 C286 96 262 128 268 172 C276 150 290 136 308 128 C322 148 344 158 368 158 C380 144 388 136 394 168 C396 126 372 96 330 96 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="6.5" stroke-linejoin="round"/>';
    g += '<path d="M306 124 C292 150 288 178 294 206 C280 186 280 156 292 132 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="5"/><path d="M366 156 C378 176 384 202 378 228 C392 206 392 174 380 150 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<path d="M304 116 C320 128 340 142 360 148 M310 106 C330 116 352 130 372 140" fill="none" stroke="' + PC.hair2 + '" stroke-width="3.2" opacity=".85"/>';
    /* 低马尾与红布条 */
    g += '<path d="M392 244 C414 250 426 280 420 320 C416 346 410 366 420 390 C400 378 394 348 398 320 C402 288 398 262 382 252 Z" fill="' + PC.hair + '" stroke="' + C.ink + '" stroke-width="5.5"/>';
    g += '<path d="M386 250 q16 2 26 14 l-8 12 q-10 -12 -26 -12 z" fill="' + C.cinnabar + '" stroke="' + C.ink + '" stroke-width="4.5"/>';
    g += '</g>';
    /* 小燧：浮在右肩上方，歪头看灯 */
    g += suiInner(p, 'wry', 392, 52, 0.66);
    /* 灯光在脸侧的暖晕 */
    g += '<ellipse cx="230" cy="350" rx="90" ry="120" fill="#f2b355" opacity=".1" filter="url(#' + p + 'soft)"/>';
    g += '</g>';
    g += K.grain(p, 620, 860, .35);
    g += '</svg>';
    return g;
  };

  /* ══════════════ 守夜器物图鉴 · 12 件原创法物 ══════════════ */
  function artWrap(p, inner, bg) {
    return '<svg class="ink-art artf-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="守夜器物">' +
      '<defs><radialGradient id="' + p + 'bg" cx=".5" cy=".46" r=".72"><stop offset="0" stop-color="' + (bg || '#d9c8a5') + '"/><stop offset=".7" stop-color="#c2ad84"/><stop offset="1" stop-color="#8c7550"/></radialGradient>' +
      '<filter id="' + p + 'b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
      '<rect width="200" height="200" rx="6" fill="url(#' + p + 'bg)"/>' +
      '<rect x="7" y="7" width="186" height="186" rx="3" fill="none" stroke="#47341f" stroke-width="1.6" opacity=".55"/>' +
      '<rect x="11" y="11" width="178" height="178" rx="2" fill="none" stroke="#47341f" stroke-width=".7" opacity=".4" stroke-dasharray="3 4"/>' +
      inner +
      '<rect width="200" height="200" fill="url(#' + p + 'gr)" opacity=".5" style="mix-blend-mode:multiply"/>' +
      '</svg>';
  }
  function artDefs(p) {
    return '<defs>' +
      '<pattern id="' + p + 'gr" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M4 8l8 3M30 22l7 -4M12 44l9 2M48 50l5 -6M40 8l2 9" stroke="#5e4a2e" stroke-width=".7" opacity=".3"/><circle cx="22" cy="16" r="1" fill="#5e4a2e" opacity=".3"/><circle cx="50" cy="34" r="1.2" fill="#5e4a2e" opacity=".28"/><circle cx="8" cy="34" r=".8" fill="#5e4a2e" opacity=".3"/></pattern>' +
      '</defs>';
  }
  function sealMark(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" opacity=".85"><rect width="20" height="20" rx="2" fill="#96241f"/><path d="M4 5h12M4 9h12M6 5v11M10 5v11M14 5v11M4 15h12" stroke="#e9d9b8" stroke-width="2" fill="none"/></g>';
  }
  const ARTIFACTS = [
    { id: 'lamp', name: '熄炉灯', desc: '熄炉巷檐下的铜提灯。灯罩裂了一道，火却从不灭；谁应了门里的声，灯焰就往哪边倒。', chem: '铜绿是碱式碳酸铜；灯芯不充分燃烧会留下一缕炭黑。' },
    { id: 'ring', name: '兽面门环', desc: '三足屋头一道门的铺首。兽口衔环，环上绿锈顺着雨水往下爬，铜钉被摸得发亮。', chem: 'Cu₂(OH)₂CO₃ + 4HCl → 2CuCl₂ + 3H₂O + CO₂↑' },
    { id: 'lock', name: '铜锁与钥匙', desc: '熄炉巷的旧铜弹簧锁，锁孔像一只竖着的眼。钥匙齿上刻着半道符，缺口正好对上夜规第三条。', chem: '黄铜是铜锌合金；锌含量越高越偏黄、耐蚀性越好。' },
    { id: 'plaque', name: '铜牌三枚', desc: '白垩村三块守夜铜牌，红绳系着。前两块刻满名字，第三块空着，只留着半道旧刻痕。', chem: '铜的延展性好，冷锻刻字后字口会发硬；久置表面生成铜绿。' },
    { id: 'walllamp', name: '长明灯罩', desc: '檐下长明灯的旧铜灯罩，四面开窗，罩顶蹲着一只无眼小兽。灯罩内壁熏得乌黑，是几十年的烟。', chem: '灯烟里的炭黑是碳单质；铜罩受热后与氧气反应生成黑色 CuO。' },
    { id: 'lab', name: '药瓶与烧杯架', desc: '旧木架上的三只玻璃瓶：一只盛过氧化氢，一只装 MnO₂，还有一只贴着褪色的红签。', chem: '2H₂O₂ —MnO₂→ 2H₂O + O₂↑；MnO₂ 是催化剂。' },
    { id: 'effigy', name: '白垩纸人', desc: '白垩村扎的纸替身，脸用朱砂点出眼鼻，背后贴一张写错时辰的黄符。纸边被雨打出了毛茬。', chem: '纸张主要是纤维素；朱砂的主要成分是 HgS，见火会分解出水银。' },
    { id: 'bell', name: '招魂铃', desc: '铜铃三枚系在枯枝上，铃舌长短不一。风一过，先响的那枚总是对着门。', chem: '青铜是铜锡合金，锡含量高时音色清亮；久摇铃口会磨损发亮。' },
    { id: 'mirror', name: '破镜', desc: '银背旧镜，镜面裂成两半却没掉下来。照人时，镜里的影子总像是慢半拍。', chem: '银镜反应：银氨溶液被葡萄糖还原，在玻璃上析出银单质。' },
    { id: 'page7', name: '线装《第七页》', desc: '从旧手记里撕下的第七页，毛边还留着撕痕。纸上的字迹要用火烤才显出来，一烤就发红。', chem: '绿矾 FeSO₄ 写字，Fe²⁺ 被氧化成 Fe³⁺，与单宁生成血红色络合物。' },
    { id: 'notebook', name: '焦黑旧手记', desc: '顾伯留下的守夜手记，封皮被炉火舔去一角。翻开全是方程式和一句话：先看相，再动手。', chem: '纸页碳化是脱水与高温分解；焦黑部分主要是碳。' },
    { id: 'rope', name: '缚锈绳', desc: '麻绳在浓茶里浸过三遍，缠住生锈的门环会染出一圈黑。老守夜人用来镇住门里翻动的东西。', chem: '茶多酚与 Fe³⁺ 络合生成蓝黑色；铁锈主要成分是 Fe₂O₃·xH₂O。' }
  ];
  function artifactDraw(id, p) {
    const ink = C.ink;
    if (id === 'lamp') {
      return '<ellipse cx="100" cy="176" rx="46" ry="7" fill="#3a2a18" opacity=".35"/>' +
        '<ellipse cx="100" cy="108" rx="60" ry="64" fill="#f2b355" opacity=".18" filter="url(#' + p + 'b)"/>' +
        '<path d="M100 36 a15 15 0 1 1 0 30 a15 15 0 1 1 0 -30" fill="none" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M70 68h60l-10 -16h-40z" fill="#2a2118" stroke="' + ink + '" stroke-width="4"/>' +
        '<path d="M72 68 q-10 34 2 62 h52 q12 -28 2 -62z" fill="#f5d491" fill-opacity=".35" stroke="' + ink + '" stroke-width="4"/>' +
        '<path d="M100 118 c-9 -6 -11 -18 -3 -26 c2 8 7 6 8 -4 c8 8 6 22 -5 30z" fill="#5fb0ea" stroke="#1b335c" stroke-width="1.8"/><path d="M100 116 c-4 -4 -5 -10 -1 -15 c1 4 4 3 5 -2 c4 5 3 12 -4 17z" fill="#fff0b8"/>' +
        '<path d="M78 80 l10 12 l-6 12 M122 104 l-12 8 l4 12" fill="none" stroke="#fff6d8" stroke-width="1.6" opacity=".8"/>' +
        '<path d="M66 130h68l-5 14h-58z" fill="#2a2118" stroke="' + ink + '" stroke-width="4"/><path d="M67 137h66" stroke="#b98535" stroke-width="3"/>' +
        '<circle cx="70" cy="140" r="3" fill="' + C.patina + '"/><circle cx="130" cy="74" r="2.5" fill="' + C.patina + '"/><circle cx="126" cy="132" r="2.6" fill="' + C.patina + '"/>' +
        '<path d="M100 144v10" stroke="' + ink + '" stroke-width="3"/><path d="M95 154h10l-2 16h-6z" fill="' + C.cinnabar + '" stroke="' + ink + '" stroke-width="3"/>';
    }
    if (id === 'ring') {
      return '<rect x="48" y="34" width="104" height="128" rx="6" fill="#3a2318" stroke="' + ink + '" stroke-width="5"/>' +
        '<rect x="58" y="44" width="84" height="108" fill="none" stroke="#8a5a34" stroke-width="2" opacity=".6"/>' +
        '<circle cx="68" cy="54" r="3.5" fill="#b98535" stroke="' + ink + '" stroke-width="2"/><circle cx="132" cy="54" r="3.5" fill="#b98535" stroke="' + ink + '" stroke-width="2"/><circle cx="68" cy="142" r="3.5" fill="#b98535" stroke="' + ink + '" stroke-width="2"/><circle cx="132" cy="142" r="3.5" fill="#b98535" stroke="' + ink + '" stroke-width="2"/>' +
        /* 兽面铺首 */
        '<path d="M62 112 C58 82 78 62 100 62 C122 62 142 82 138 112 C136 136 118 148 100 148 C82 148 64 136 62 112 Z" fill="#8a6a3a" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M72 96 q12 -14 26 -4 M128 96 q-12 -14 -26 -4" stroke="' + ink + '" stroke-width="4" fill="none"/>' +
        '<circle cx="82" cy="102" r="5" fill="' + ink + '"/><circle cx="118" cy="102" r="5" fill="' + ink + '"/><path d="M100 106 l-6 12 h12z" fill="' + ink + '"/>' +
        '<path d="M82 130 h36 l-6 8 h-24z" fill="' + ink + '"/><path d="M86 130 l3 8 M93 130 l2 8 M100 130 v8 M107 130 l-2 8 M114 130 l-3 8" stroke="#d9c8a5" stroke-width="2"/>' +
        '<circle cx="100" cy="132" r="26" fill="none" stroke="' + ink + '" stroke-width="8"/><circle cx="100" cy="132" r="26" fill="none" stroke="#b98535" stroke-width="4"/>' +
        '<circle cx="84" cy="124" r="7" fill="' + C.patina + '" opacity=".65"/><circle cx="72" cy="112" r="5" fill="' + C.patina + '" opacity=".55"/><circle cx="118" cy="128" r="5" fill="' + C.patina + '" opacity=".5"/><circle cx="86" cy="78" r="4" fill="' + C.patina + '" opacity=".5"/>' +
        '<path d="M76 138 q-4 18 4 24" stroke="' + C.patina + '" stroke-width="4" fill="none" opacity=".55"/>';
    }
    if (id === 'lock') {
      return '<ellipse cx="100" cy="172" rx="56" ry="7" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M58 76 h76 v66 q-14 22 -38 22 q-24 0 -38 -22z" fill="#9a7438" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M58 76 h76 v14 h-76z" fill="#b58a45" stroke="' + ink + '" stroke-width="4"/>' +
        '<path d="M74 60 C74 30 126 30 126 60" fill="none" stroke="' + ink + '" stroke-width="7"/><path d="M74 60 C74 34 126 34 126 60" fill="none" stroke="#a07c40" stroke-width="3"/>' +
        '<circle cx="96" cy="110" r="14" fill="#1c1610" stroke="' + ink + '" stroke-width="4"/><ellipse cx="96" cy="110" rx="6" ry="9" fill="#d9c8a5"/><circle cx="96" cy="110" r="3" fill="' + ink + '"/>' +
        '<path d="M96 122 v26" stroke="' + ink + '" stroke-width="6"/>' +
        '<path d="M66 94 l8 8 M124 94 l-8 8 M70 128 h10 M116 128 h10" stroke="' + ink + '" stroke-width="3" fill="none"/>' +
        '<circle cx="66" cy="132" r="6" fill="' + C.patina + '" opacity=".65"/><circle cx="128" cy="84" r="4.5" fill="' + C.patina + '" opacity=".55"/><circle cx="118" cy="140" r="4" fill="' + C.patina + '" opacity=".5"/>' +
        /* 钥匙 */
        '<g transform="rotate(-18 138 128)"><path d="M138 84 a10 10 0 1 1 0 20 a10 10 0 1 1 0 -20" fill="none" stroke="' + ink + '" stroke-width="5"/><path d="M138 104 v56 M138 138 h10 M138 148 h8 M138 156 h10" stroke="' + ink + '" stroke-width="5"/><path d="M138 84 a10 10 0 1 1 0 20 a10 10 0 1 1 0 -20" fill="none" stroke="#c9a152" stroke-width="2.4"/><path d="M138 104 v56" stroke="#c9a152" stroke-width="2.4"/></g>' +
        /* 符纸片 */
        '<path d="M34 118 l22 -8 l6 34 l-22 8z" fill="#d9c58f" stroke="' + ink + '" stroke-width="2.6"/><path d="M42 122 l4 8 l-4 6 l4 6" stroke="' + C.cinnabar + '" stroke-width="2.4" fill="none"/>';
    }
    if (id === 'plaque') {
      return '<ellipse cx="100" cy="170" rx="56" ry="7" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M34 30 C70 64 132 70 168 44" fill="none" stroke="' + C.cinnabar + '" stroke-width="5"/>' +
        '<g transform="rotate(-8 68 92)"><path d="M44 62 h48 v62 h-48z" fill="#a37b3f" stroke="' + ink + '" stroke-width="4.5"/><path d="M50 70 h36 v46 h-36z" fill="none" stroke="#6a4a22" stroke-width="2"/><path d="M58 78 l10 8 l-8 10 l10 8 M72 80 l-8 10 l8 10 M80 84 v28" stroke="' + C.cinnabar + '" stroke-width="2.6" fill="none"/><circle cx="68" cy="56" r="4" fill="' + ink + '"/><path d="M60 124v10M68 124v10M76 124v10" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<g transform="rotate(4 108 96)"><path d="M84 66 h48 v62 h-48z" fill="#b08a4c" stroke="' + ink + '" stroke-width="4.5"/><path d="M90 74 h36 v46 h-36z" fill="none" stroke="#6a4a22" stroke-width="2"/><path d="M98 82 q8 8 16 0 q-8 16 4 24 M110 84 l-8 24" stroke="' + C.cinnabar + '" stroke-width="2.6" fill="none"/><circle cx="108" cy="60" r="4" fill="' + ink + '"/><path d="M100 128v10M108 128v10M116 128v10" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<g transform="rotate(15 148 100)"><path d="M124 70 h48 v62 h-48z" fill="#c09a5a" stroke="' + ink + '" stroke-width="4.5"/><path d="M130 78 h36 v46 h-36z" fill="none" stroke="#6a4a22" stroke-width="2" stroke-dasharray="4 3"/><path d="M140 96 h18 M136 104 h22" stroke="#6a4a22" stroke-width="2.2" opacity=".6"/><circle cx="148" cy="64" r="4" fill="' + ink + '"/><path d="M140 132v10M148 132v10M156 132v10" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<circle cx="52" cy="112" r="5" fill="' + C.patina + '" opacity=".6"/><circle cx="112" cy="122" r="4" fill="' + C.patina + '" opacity=".55"/><circle cx="156" cy="98" r="6" fill="' + C.patina + '" opacity=".5"/>';
    }
    if (id === 'walllamp') {
      return '<path d="M100 26 v20" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M72 48 h56 l10 18 h-76z" fill="#6a5638" stroke="' + ink + '" stroke-width="4.5"/><circle cx="100" cy="42" r="12" fill="#4a3a24" stroke="' + ink + '" stroke-width="4"/><circle cx="96" cy="40" r="2.4" fill="' + ink + '"/><circle cx="104" cy="40" r="2.4" fill="' + ink + '"/>' +
        '<path d="M66 66 h68 l6 68 h-80z" fill="#b58a45" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M76 78 h46 v42 h-46z" fill="#f4c873" fill-opacity=".6" stroke="' + ink + '" stroke-width="3.6"/>' +
        '<path d="M99 96 c-8 2 -10 14 -2 20 h6 c8 -6 6 -18 -4 -20z" fill="#ffd77e" stroke="' + ink + '" stroke-width="2"/><path d="M99 102 c-3 4 -3 9 0 12 c1 -4 4 -4 4 -8 c0 -2 -2 -4 -4 -4z" fill="#fff6d8"/>' +
        '<path d="M76 78 h46 M76 120 h46" stroke="' + ink + '" stroke-width="3.6"/>' +
        '<path d="M66 134 h80 l-8 14 h-64z" fill="#4a3a24" stroke="' + ink + '" stroke-width="4.5"/>' +
        '<path d="M72 80 q-4 8 0 16 M130 92 q4 8 0 14" stroke="' + C.patina + '" stroke-width="3.4" fill="none" opacity=".6"/>' +
        '<circle cx="80" cy="106" r="3" fill="' + C.patina + '" opacity=".5"/><circle cx="124" cy="114" r="2.6" fill="' + C.patina + '" opacity=".5"/>' +
        '<path d="M118 74 q6 -12 14 -8" stroke="#3a2a18" stroke-width="3" fill="none" opacity=".5"/>';
    }
    if (id === 'lab') {
      return '<rect x="30" y="46" width="140" height="10" fill="#6b4a2f" stroke="' + ink + '" stroke-width="4"/><rect x="42" y="138" width="116" height="10" fill="#6b4a2f" stroke="' + ink + '" stroke-width="4"/>' +
        '<path d="M48 56 v82 M152 56 v82" stroke="' + ink + '" stroke-width="5"/>' +
        /* 三只瓶 */
        '<path d="M58 90 v42 q0 8 8 8 h12 q8 0 8 -8 v-42 h-28z" fill="#9fc4c9" fill-opacity=".5" stroke="' + ink + '" stroke-width="4"/><path d="M60 112 h28 v22 q0 4 -6 4 h-16 q-6 0 -6 -4z" fill="#7fa9b0" opacity=".55"/><rect x="66" y="80" width="12" height="12" fill="#8f7a56" stroke="' + ink + '" stroke-width="3"/><path d="M64 100 h20 M64 118 h20" stroke="' + ink + '" stroke-width="2" opacity=".5"/>' +
        '<path d="M92 74 v58 q0 8 8 8 h12 q8 0 8 -8 v-58 h-28z" fill="#c9b27e" fill-opacity=".45" stroke="' + ink + '" stroke-width="4"/><rect x="100" y="64" width="12" height="12" fill="#6b4a2f" stroke="' + ink + '" stroke-width="3"/><path d="M96 106 h28" stroke="#7a3b22" stroke-width="2.4" stroke-dasharray="3 3"/><path d="M104 118 h10 M102 126 h14" stroke="' + ink + '" stroke-width="2" opacity=".55"/>' +
        '<path d="M126 98 v32 q0 8 8 8 h10 q8 0 8 -8 v-32 h-26z" fill="#b9d6c9" fill-opacity=".5" stroke="' + ink + '" stroke-width="4"/><rect x="132" y="88" width="12" height="12" fill="#8f7a56" stroke="' + ink + '" stroke-width="3"/><path d="M132 116 q5 -4 9 0 q4 4 9 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>' +
        /* 标签 */
        '<path d="M52 132 h30 v16 h-30z" fill="#d9c58f" stroke="' + ink + '" stroke-width="2.4"/><path d="M56 138 h22 M56 143 h14" stroke="' + C.cinnabar + '" stroke-width="2"/>' +
        '<circle cx="58" cy="104" r="3" fill="' + C.patina + '" opacity=".5"/><circle cx="150" cy="104" r="2.6" fill="' + C.patina + '" opacity=".5"/>';
    }
    if (id === 'effigy') {
      return '<ellipse cx="100" cy="176" rx="46" ry="7" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M100 30 l22 14 l-8 10 l18 10 l-10 44 l14 54 l-40 -8 l-38 8 l12 -54 l-8 -44 l16 -10 l-8 -10z" fill="#d9cfb4" stroke="' + ink + '" stroke-width="4.5" stroke-linejoin="round"/>' +
        '<path d="M88 62 l10 6 M112 62 l-10 6" stroke="' + C.cinnabar + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="94" cy="78" r="3.4" fill="' + C.cinnabar + '"/><circle cx="108" cy="78" r="3.4" fill="' + C.cinnabar + '"/><path d="M100 84 l-3 10 h6z" fill="' + ink + '"/><path d="M92 100 q8 5 16 0" stroke="' + C.cinnabar + '" stroke-width="2.6" fill="none"/>' +
        '<path d="M74 128 l-14 26 M126 128 l14 26 M100 136 v30" stroke="' + ink + '" stroke-width="3" opacity=".6"/>' +
        '<path d="M100 58 l-6 8 M100 58 l6 8" stroke="' + ink + '" stroke-width="2.6" fill="none"/>' +
        /* 黄符 */
        '<path d="M116 120 l18 -4 l4 34 l-18 4z" fill="#d9c58f" stroke="' + ink + '" stroke-width="2.6"/><path d="M123 128 l4 6 l-4 6 l5 6 l-2 8" stroke="' + C.cinnabar + '" stroke-width="2.4" fill="none"/>' +
        '<path d="M76 140 l8 -2 M80 156 l10 -2 M120 166 l8 -2" stroke="#8a7a5a" stroke-width="2" opacity=".6"/>';
    }
    if (id === 'bell') {
      return '<path d="M28 64 C60 50 132 58 172 42" fill="none" stroke="' + ink + '" stroke-width="6"/><path d="M28 64 q-6 -12 4 -18 M172 42 q10 -10 18 -2" fill="none" stroke="' + ink + '" stroke-width="4"/>' +
        '<path d="M58 62 v18 M98 58 v16 M140 52 v16" stroke="' + ink + '" stroke-width="3"/>' +
        /* 三铃 */
        '<g><path d="M42 86 q16 -22 32 0 l4 22 h-40z" fill="#a07c40" stroke="' + ink + '" stroke-width="4"/><path d="M44 108 h28" stroke="' + ink + '" stroke-width="3"/><circle cx="58" cy="114" r="5" fill="' + ink + '"/><path d="M58 118 v16" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<g><path d="M82 84 q18 -24 36 0 l5 26 h-46z" fill="#b58a45" stroke="' + ink + '" stroke-width="4"/><path d="M84 110 h32" stroke="' + ink + '" stroke-width="3"/><circle cx="100" cy="116" r="5.4" fill="' + ink + '"/><path d="M100 122 v18" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<g><path d="M124 82 q16 -22 32 0 l4 24 h-40z" fill="#8f6c38" stroke="' + ink + '" stroke-width="4"/><path d="M126 106 h28" stroke="' + ink + '" stroke-width="3"/><circle cx="140" cy="112" r="5" fill="' + ink + '"/><path d="M140 118 v14" stroke="' + C.cinnabar + '" stroke-width="3"/></g>' +
        '<circle cx="50" cy="96" r="4" fill="' + C.patina + '" opacity=".55"/><circle cx="150" cy="92" r="3.6" fill="' + C.patina + '" opacity=".55"/><circle cx="96" cy="130" r="3" fill="' + C.patina + '" opacity=".5"/>' +
        '<path d="M40 168 q14 4 24 -6 M84 170 q12 6 26 -2 M128 168 q12 2 22 -8" stroke="#7a6a4a" stroke-width="2.4" fill="none" opacity=".6"/>';
    }
    if (id === 'mirror') {
      return '<ellipse cx="100" cy="176" rx="42" ry="6" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M100 132 C100 150 96 160 92 172 L108 172 C104 160 100 150 100 132z" fill="#5a4630" stroke="' + ink + '" stroke-width="4"/>' +
        '<ellipse cx="100" cy="84" rx="56" ry="58" fill="#3a2c1e" stroke="' + ink + '" stroke-width="5"/>' +
        '<ellipse cx="100" cy="84" rx="44" ry="46" fill="#aeb9bd" stroke="' + ink + '" stroke-width="3"/>' +
        '<path d="M100 38 L100 130" stroke="' + ink + '" stroke-width="3"/><path d="M56 84 H144" stroke="' + ink + '" stroke-width="2" opacity=".5"/>' +
        '<path d="M100 44 L74 84 L100 84z" fill="#e6ecec" opacity=".65"/><path d="M100 44 L100 84 L126 70z" fill="#8d9a9e" opacity=".6"/>' +
        '<path d="M100 88 L74 126 L100 124z" fill="#8d9a9e" opacity=".55"/><path d="M100 88 L126 126 L100 124z" fill="#d5dddd" opacity=".55"/>' +
        '<path d="M78 60 l14 10 l-10 8 M122 106 l-14 10 l8 8" stroke="' + ink + '" stroke-width="2" fill="none" opacity=".5"/>' +
        '<circle cx="72" cy="96" r="5" fill="' + C.patina + '" opacity=".55"/><circle cx="128" cy="70" r="4" fill="' + C.patina + '" opacity=".5"/><path d="M56 108 q8 12 18 14" stroke="#4a5a5a" stroke-width="3" fill="none" opacity=".4"/>' +
        '<path d="M100 26 l-6 10 h12z" fill="#8a6a3a" stroke="' + ink + '" stroke-width="3"/>';
    }
    if (id === 'page7') {
      return '<ellipse cx="100" cy="174" rx="54" ry="7" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M46 38 L140 30 L156 156 L66 168z" fill="#dfd0ac" stroke="' + ink + '" stroke-width="4.5"/>' +
        '<path d="M140 30 L156 156 L150 158 L136 38z" fill="#c4b28a" stroke="' + ink + '" stroke-width="3"/>' +
        /* 撕去的毛边（右缘） */
        '<path d="M140 30 l6 8 l-5 8 l6 8 l-6 10 l6 8 l-5 10 l6 8 l-6 12 l5 10" fill="none" stroke="' + ink + '" stroke-width="3.4"/>' +
        /* 线装孔与线 */
        '<circle cx="58" cy="54" r="2.6" fill="' + ink + '"/><circle cx="60" cy="96" r="2.6" fill="' + ink + '"/><circle cx="62" cy="140" r="2.6" fill="' + ink + '"/><path d="M58 54 L60 96 L62 140" stroke="' + C.cinnabar + '" stroke-width="2"/>' +
        /* 竖排墨字（抽象笔画）+ 火烤显红 */
        '<g stroke="' + ink + '" stroke-width="2.6" fill="none" opacity=".8"><path d="M86 52 q10 6 0 16 q10 6 0 14 M106 56 q8 8 0 18 M86 100 q12 4 2 14 q8 4 4 14 M106 104 q6 10 -2 16"/></g>' +
        '<ellipse cx="112" cy="98" rx="24" ry="26" fill="#f2b355" opacity=".28" filter="url(#' + p + 'b)"/>' +
        '<g stroke="' + C.redink + '" stroke-width="2.8" fill="none"><path d="M80 78 q10 -4 18 2 M82 84 q8 4 14 0 M106 74 q6 8 0 14 M88 144 q10 4 18 -2 M112 132 q4 8 -2 14"/></g>' +
        '<path d="M70 122 q8 4 14 2 M80 60 l6 4" stroke="' + C.cinnabar + '" stroke-width="2" fill="none"/>' +
        sealMark(122, 134, .7);
    }
    if (id === 'notebook') {
      return '<ellipse cx="100" cy="174" rx="56" ry="7" fill="#3a2a18" opacity=".3"/>' +
        '<path d="M42 48 L140 40 L158 150 L64 164z" fill="#3b2c1c" stroke="' + ink + '" stroke-width="5"/>' +
        '<path d="M52 50 L144 42 L160 146 L70 160z" fill="#c9b284" stroke="' + ink + '" stroke-width="4"/>' +
        /* 焦黑缺角 */
        '<path d="M140 40 L158 60 L150 70 L160 84 L146 78 L138 60 Z" fill="#1a130d"/><path d="M132 44 q10 8 12 20 M146 56 q8 8 8 18" stroke="#5a4022" stroke-width="3" fill="none" opacity=".6"/>' +
        '<path d="M64 48 v110" stroke="' + C.cinnabar + '" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/>' +
        '<g stroke="' + ink + '" stroke-width="2.2" fill="none" opacity=".7"><path d="M80 60 h40 M80 72 h46 M80 84 h30 M80 98 h44 M80 110 h26 M72 124 h38 M72 136 h28"/></g>' +
        '<g stroke="' + C.redink + '" stroke-width="2.4" fill="none" opacity=".8"><path d="M86 98 l8 6 l-4 8 M110 70 l6 8 l-6 8 M124 112 l10 4 l-4 10"/></g>' +
        '<circle cx="150" cy="106" r="5" fill="' + C.patina + '" opacity=".45"/>' +
        /* 书签绳 */
        '<path d="M110 44 v-14 q6 -8 12 0" stroke="' + C.cinnabar + '" stroke-width="3" fill="none"/>';
    }
    if (id === 'rope') {
      return '<ellipse cx="100" cy="176" rx="50" ry="7" fill="#3a2a18" opacity=".3"/>' +
        /* 门环生锈铁钉 */
        '<path d="M100 96 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0" fill="none" stroke="' + ink + '" stroke-width="13"/>' +
        '<path d="M100 96 m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0" fill="none" stroke="#8a4a2a" stroke-width="7"/>' +
        '<circle cx="66" cy="86" r="6" fill="#b5613a" opacity=".8"/><circle cx="134" cy="96" r="7" fill="#6a2f1a" opacity=".7"/><circle cx="100" cy="130" r="5" fill="#c27a4a" opacity=".7"/>' +
        /* 麻绳三圈（茶染深褐） */
        '<g fill="none" stroke="' + ink + '" stroke-width="7" stroke-linecap="round"><path d="M52 120 C70 146 130 146 148 120"/><path d="M54 128 C74 152 128 152 148 126"/><path d="M58 116 C78 140 124 140 146 114"/></g>' +
        '<g fill="none" stroke="#6a4a2a" stroke-width="3.4" stroke-linecap="round"><path d="M52 120 C70 146 130 146 148 120"/><path d="M54 128 C74 152 128 152 148 126"/><path d="M58 116 C78 140 124 140 146 114"/></g>' +
        '<g fill="none" stroke="#c9a36b" stroke-width="1.6" stroke-dasharray="4 4" opacity=".8"><path d="M52 120 C70 146 130 146 148 120"/><path d="M54 128 C74 152 128 152 148 126"/></g>' +
        /* 垂下的绳结 */
        '<path d="M146 118 C160 124 166 140 160 156" stroke="' + ink + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M146 118 C160 124 166 140 160 156" stroke="#6a4a2a" stroke-width="3.4" fill="none"/>' +
        '<path d="M160 152 l-8 22 M160 152 l4 24 M160 152 l12 14" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M92 138 q8 6 16 0" stroke="#4a3018" stroke-width="2" fill="none"/>';
    }
    return '';
  }
  A.inkArtifacts = ARTIFACTS;
  A.inkArtifact = function (i, opt) {
    opt = opt || {};
    const it = ARTIFACTS[i]; if (!it) return '';
    const p = K.pid('af');
    return artWrap(p, artDefs(p) + artifactDraw(it.id, p), opt.bg);
  };
})();
