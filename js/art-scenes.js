/* 恐怖试玩章 · 场景美术（全部手写 SVG：雨夜铁门、守夜棚、窗、实验台、纸人、回魂灯、章末钩子） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let _uid = 0;
  const P = () => 'a' + (++_uid) + '_';

  /* 固定种子随机：每次渲染得到同样的画面 */
  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function vtext(str, x, y, size, attrs) {
    let out = '';
    const n = str.length;
    for (let i = 0; i < n; i++) out += `<text x="${x}" y="${(y + i * size * 1.08).toFixed(1)}" text-anchor="middle" font-size="${size}" ${attrs || ''}>${str[i]}</text>`;
    return out;
  }
  function rainSvg(p, n, seed, x0, x1, y0, y1) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), len = 18 + r() * 42, op = 0.08 + r() * 0.2;
      s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - len * 0.14).toFixed(0)}" y2="${(y + len).toFixed(0)}" stroke="#bfe3e6" stroke-width="${(0.8 + r() * 1.1).toFixed(1)}" opacity="${op.toFixed(2)}" stroke-linecap="round"/>`;
    }
    return s;
  }
  function rustPatches(p, seed, count, x0, y0, x1, y1, colors) {
    const r = rng(seed); let s = '';
    const cs = colors || ['#8f3d22', '#a44c25', '#6f2c18', '#b55d30', '#5a2314'];
    for (let i = 0; i < count; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), rx = 14 + r() * 70, ry = 8 + r() * 34;
      const c = cs[Math.floor(r() * cs.length)], rot = (r() * 70 - 35).toFixed(1), op = (0.22 + r() * 0.48).toFixed(2);
      s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="${c}" opacity="${op}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
    }
    return s;
  }
  function rustSpecks(seed, count, x0, y0, x1, y1) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < count; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), rr = 1 + r() * 4.5, c = ['#c96a3a', '#8b3c20', '#d98a54', '#5f2716', '#2c8c80'][Math.floor(r() * 5)];
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="${c}" opacity="${(0.25 + r() * 0.45).toFixed(2)}"/>`;
    }
    return s;
  }
  function rivets(seed, cols, rows, x0, y0, dx, dy, rad, fill) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = x0 + i * dx + (r() - 0.5) * 4, y = y0 + j * dy + (r() - 0.5) * 3;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rad + r() * 0.8).toFixed(1)}" fill="${fill || '#2b1712'}" stroke="rgba(0,0,0,.55)" stroke-width="1.2"/><circle cx="${(x - rad * 0.3).toFixed(1)}" cy="${(y - rad * 0.35).toFixed(1)}" r="${(rad * 0.32).toFixed(1)}" fill="rgba(255,196,140,.32)"/>`;
    }
    return s;
  }

  /* 纸扎人：face=0 背面，1 正脸（空墨点、红腮） */
  function paperFigure(x, y, s, face, opts) {
    opts = opts || {};
    const p = P(), tilt = opts.tilt || 0, lantern = !!opts.lantern, lit = !!opts.lit;
    let g = `<g transform="translate(${x} ${y}) scale(${s}) rotate(${tilt})">`;
    g += `<ellipse cx="0" cy="6" rx="58" ry="12" fill="#000" opacity=".45"/>`;
    /* 纸扎长袍 */
    g += `<path d="M-36 44 C-58 66 -66 168 -68 236 C-38 246 38 246 68 236 C66 168 58 66 36 44 Z" fill="url(#${p}robe)" stroke="#7c7768" stroke-width="1.6"/>`;
    /* 衣褶 */
    g += `<path d="M-20 70 C-26 120 -32 180 -36 232 M20 70 C26 120 32 180 36 232 M0 84 L0 238" fill="none" stroke="#9a9484" stroke-width="1.3" opacity=".7"/>`;
    /* 袖 */
    g += `<path d="M-38 62 C-74 86 -84 132 -76 168 C-62 176 -48 172 -40 158 C-42 130 -34 100 -24 86 Z" fill="url(#${p}robe)" stroke="#7c7768" stroke-width="1.5"/>`;
    g += `<path d="M38 62 C74 86 84 132 76 168 C62 176 48 172 40 158 C42 130 34 100 24 86 Z" fill="url(#${p}robe)" stroke="#7c7768" stroke-width="1.5"/>`;
    /* 红纸领 */
    g += `<path d="M-30 46 L0 86 L30 46 L18 40 L0 62 L-18 40 Z" fill="#9c2e24" stroke="#5e1611" stroke-width="1.4"/>`;
    g += `<path d="M-4 62 L0 102 L4 62 Z" fill="#c39a3c"/>`;
    /* 腰封 */
    g += `<path d="M-50 150 Q0 162 50 150 L52 168 Q0 180 -52 168 Z" fill="#7e2a22" opacity=".88"/><path d="M-52 159 Q0 171 52 159" fill="none" stroke="#d5b05e" stroke-width="2" opacity=".55"/>`;
    /* 手（纸片手） */
    g += `<path d="M-76 166 C-82 180 -80 194 -72 198 C-64 192 -62 178 -64 168 Z" fill="#ddd4c0" stroke="#8e8675" stroke-width="1.4"/>`;
    g += `<path d="M76 166 C82 180 80 194 72 198 C64 192 62 178 64 168 Z" fill="#ddd4c0" stroke="#8e8675" stroke-width="1.4"/>`;
    /* 头 */
    if (face) {
      g += `<ellipse cx="0" cy="2" rx="32" ry="39" fill="#e7dec9" stroke="#9c927c" stroke-width="1.8"/>`;
      /* 腮红 */
      g += `<circle cx="-18" cy="10" r="8" fill="#b5332a" opacity=".78"/><circle cx="18" cy="10" r="8" fill="#b5332a" opacity=".78"/>`;
      /* 空墨点眼（没有眼白） */
      g += `<ellipse cx="-11" cy="-4" rx="4.2" ry="5.4" fill="#1b1512"/><ellipse cx="11" cy="-4" rx="4.2" ry="5.4" fill="#1b1512"/>`;
      /* 一点红嘴 */
      g += `<path d="M-5 19 Q0 22 5 19 Q0 25 -5 19 Z" fill="#9b2a21"/>`;
      /* 裂纸纹 */
      g += `<path d="M22 -22 L28 -10 L24 2 M-20 28 L-14 20" fill="none" stroke="#aba18c" stroke-width="1.1"/>`;
    } else {
      g += `<ellipse cx="0" cy="2" rx="32" ry="39" fill="#2a2320"/>`;
      g += `<path d="M-32 0 C-30 -30 30 -30 32 0 C20 -12 -20 -12 -32 0Z" fill="#171210"/>`;
      g += `<path d="M0 -36 C-2 4 2 30 0 56" fill="none" stroke="#0e0b09" stroke-width="5" stroke-linecap="round"/>`;
      g += `<path d="M-20 -6 C-14 10 -10 26 -12 48 M20 -6 C14 10 10 26 12 48" fill="none" stroke="#15100e" stroke-width="3.4" stroke-linecap="round"/>`;
    }
    /* 发髻与纸花 */
    g += `<path d="M-30 -18 C-34 -42 34 -42 30 -18 C14 -32 -14 -32 -30 -18Z" fill="#1a1412"/>`;
    g += `<circle cx="-20" cy="-32" r="9" fill="#1a1412"/><circle cx="20" cy="-32" r="9" fill="#1a1412"/>`;
    g += `<circle cx="20" cy="-32" r="4" fill="#a32c24" opacity=".9"/>`;
    /* 纸灯笼 */
    if (lantern) {
      const lg = lit ? `url(#${p}lit)` : '#3a3a30';
      g += `<g transform="translate(0 214)"><path d="M0 -2 L0 20" stroke="#6e5a3a" stroke-width="2"/><ellipse cx="0" cy="48" rx="25" ry="30" fill="${lg}" stroke="#8f7b54" stroke-width="1.8"/><path d="M-25 48 Q0 42 25 48 M-22 34 Q0 30 22 34 M-22 62 Q0 66 22 62" fill="none" stroke="rgba(40,26,14,.45)" stroke-width="1.4"/><rect x="-9" y="18" width="18" height="5" fill="#3a2a1c"/><rect x="-9" y="76" width="18" height="5" fill="#3a2a1c"/>${lit ? `<ellipse cx="0" cy="48" rx="42" ry="48" fill="#ffcf7a" opacity=".25"/>` : ''}</g>`;
    }
    g += `</g>`;
    return { defs: `<linearGradient id="${p}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e0cd"/><stop offset=".55" stop-color="#cfc6b2"/><stop offset="1" stop-color="#a79d88"/></linearGradient><radialGradient id="${p}lit" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f0a94a"/><stop offset="1" stop-color="#9a4a1a"/></radialGradient>`, svg: g };
  }
  /* 兼容版：仅返回 svg 字符串（缺 defs 时由外部预置 $p robe/lit） */
  function paperAt(p, x, y, s, face, opts) { return paperFigure(x, y, s, face, opts).svg; }
  /* c20：标题页用的墨线纸替身（旧纸+朱砂，笔触脸），替代原来卡通圆脸纸人 */
  function inkEffigy(x, y, s, tilt) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(' + (tilt || 0) + ')">' +
      '<ellipse cx="0" cy="244" rx="58" ry="12" fill="#040302" opacity=".65"/>' +
      '<path d="M-42 232 L-30 34 L30 34 L42 232 Z" fill="#cfc2a4" stroke="#12100c" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M-30 34 L0 82 L30 34" fill="none" stroke="#12100c" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M-24 64 L-34 226 M24 64 L34 226" stroke="#8f7a56" stroke-width="3" opacity=".7"/>' +
      '<path d="M-39 118 H39 M-40 170 H40" stroke="#a3231c" stroke-width="4" opacity=".6"/>' +
      '<path d="M-15 202 h30 v20 h-30z" fill="#96241f" stroke="#12100c" stroke-width="4"/>' +
      '<g transform="translate(0 -16)">' +
      '<path d="M-46 -34 C-46 -88 46 -88 46 -34 C46 -4 24 24 0 28 C-24 24 -46 -4 -46 -34 Z" fill="#e3d7bd" stroke="#12100c" stroke-width="6"/>' +
      '<path d="M-32 -36 L-10 -27 M32 -36 L10 -27" stroke="#12100c" stroke-width="6.4" stroke-linecap="round"/>' +
      '<circle cx="-21" cy="-27" r="4.4" fill="#12100c"/><circle cx="21" cy="-27" r="4.4" fill="#12100c"/>' +
      '<circle cx="0" cy="-8" r="7" fill="#96241f"/>' +
      '<path d="M-13 9 q13 4 26 0" stroke="#12100c" stroke-width="4.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-34 2 l8 8 M34 2 l-8 8" stroke="#7c6a4c" stroke-width="2.6" opacity=".7"/>' +
      '</g></g>';
  }

  /* 长明灯 */
  function lanternAt(p, x, y, s, bend, flick, lit) {
    bend = bend === undefined ? -1 : bend; lit = lit !== false;
    const fl = bend < 0 ? `M0 -14 C-8 -28 -34 -34 -58 -27 C-40 -22 -26 -18 -18 -4 C-12 8 -6 18 0 22 C6 12 8 -4 0 -14 Z` : `M0 -14 C8 -28 34 -34 58 -27 C40 -22 26 -18 18 -4 C12 8 6 18 0 22 C-6 12 -8 -4 0 -14 Z`;
    const fl2 = bend < 0 ? `M-4 6 C-16 -6 -34 -12 -46 -12 C-34 -8 -22 -2 -14 10 C-10 16 -6 18 -4 6Z` : `M4 6 C16 -6 34 -12 46 -12 C34 -8 22 -2 14 10 C10 16 6 18 4 6Z`;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${lit ? `<circle cx="${bend * 26}" cy="-6" r="92" fill="url(#${p}lampGlow)" opacity=".9"/><ellipse cx="${bend * 30}" cy="-6" rx="90" ry="50" fill="#f6b25c" opacity=".13"/>` : ''}
      <path d="M0 -128 L0 -78" stroke="#2a1d14" stroke-width="4"/>
      <path d="M-24 -78 Q0 -92 24 -78 L30 -40 Q0 -26 -30 -40 Z" fill="#17110d" stroke="#4a3524" stroke-width="3"/>
      <path d="M-22 -76 Q-8 -84 0 -78 Q8 -84 22 -76" fill="none" stroke="#6f5339" stroke-width="3"/>
      <path d="M-27 -42 Q0 -28 27 -42 L20 -10 Q0 4 -20 -10 Z" fill="#0f0c0a" opacity=".9"/>
      <path d="M0 -110 L0 -96" stroke="#3a281b" stroke-width="3"/>
      <g class="flame">
        <ellipse cx="0" cy="-44" rx="17" ry="9" fill="#20130c"/>
        ${lit ? `<path d="${fl}" fill="url(#${p}flameG)"/><path d="${fl2}" fill="#ffe9a8" opacity=".9"/><path d="M0 -2 C-3 -12 -2 -22 0 -34 C2 -22 3 -12 0 -2Z" fill="#fff8dc"/>` : `<path d="M0 -42 C-3 -36 3 -32 6 -40" fill="none" stroke="#b9b3a2" stroke-width="2" opacity=".45"/>`}
      </g>
      <path d="M-18 -12 L-22 2 M18 -12 L22 2 M0 2 L0 14" stroke="#1b1410" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  /* 铜锁（本地坐标，中心 0,0；class 供动画使用） */
  function lockCore(p, opts) {
    opts = opts || {};
    /* 绿锈层：可整体加 class 控制 */
    return `
      <path d="M-52 -28 V-66 A52 52 0 0 1 52 -66 V-28" fill="none" stroke="url(#${p}brass)" stroke-width="26" stroke-linecap="round"/>
      <path d="M-52 -28 V-66 A52 52 0 0 1 52 -66 V-28" fill="none" stroke="rgba(255,224,170,.28)" stroke-width="5" stroke-linecap="round" transform="translate(-4 -2)"/>
      <rect x="-84" y="-34" width="168" height="134" rx="20" fill="url(#${p}brass)" stroke="#2a1b12" stroke-width="5"/>
      <rect x="-72" y="-22" width="144" height="110" rx="13" fill="none" stroke="rgba(40,24,14,.55)" stroke-width="3"/>
      <path d="M-84 -4 Q0 12 84 -4" fill="none" stroke="rgba(255,228,180,.18)" stroke-width="8"/>
      <circle cx="-62" cy="-12" r="6" fill="#392417"/><circle cx="62" cy="-12" r="6" fill="#392417"/><circle cx="-62" cy="78" r="6" fill="#392417"/><circle cx="62" cy="78" r="6" fill="#392417"/>
      <circle cx="0" cy="26" r="14" fill="#100b08"/><path d="M-5 34 L5 34 L9 62 L-9 62 Z" fill="#100b08"/>
      <g class="patina">
        <path d="M-86 -18 C-64 -44 -30 -36 -22 -16 C-42 -4 -70 -2 -86 -18 Z" fill="#2c8b7e" opacity=".82"/>
        <path d="M-44 -78 C-18 -104 24 -100 46 -76 C28 -66 6 -72 -2 -54 C-18 -66 -30 -64 -44 -78 Z" fill="#3a9f90" opacity=".75"/>
        <path d="M20 -34 C48 -50 82 -34 86 -8 C66 -2 42 -10 20 -34 Z" fill="#23796f" opacity=".85"/>
        <path d="M-84 42 C-64 28 -36 40 -30 62 C-48 82 -74 76 -84 42 Z" fill="#2f8d7d" opacity=".8"/>
        <path d="M18 48 C40 30 68 44 72 66 C54 84 32 78 18 48 Z" fill="#369b8b" opacity=".75"/>
        <path d="M-12 68 C-2 52 22 58 24 78 C8 92 -8 86 -12 68 Z" fill="#227268" opacity=".9"/>
        <path d="M-58 4 C-34 8 -24 20 -22 34 M44 -4 C26 6 16 14 12 24 M-30 76 C-22 62 -12 54 -6 48 M52 42 C40 46 34 52 30 60 M6 -58 C2 -42 -2 -34 -8 -28 M-30 -52 C-22 -40 -18 -34 -16 -26" fill="none" stroke="#5cc0ae" stroke-width="4.5" stroke-linecap="round" opacity=".75"/>
        <path d="M-70 -6 C-52 2 -46 14 -42 26 M60 10 C46 16 38 24 34 34 M-18 2 C-6 8 0 10 6 18" fill="none" stroke="#1a5c55" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
        <circle cx="-36" cy="-10" r="3.5" fill="#8fe0cf"/><circle cx="54" cy="24" r="3" fill="#8fe0cf"/><circle cx="-58" cy="56" r="2.6" fill="#8fe0cf"/><circle cx="28" cy="68" r="2.4" fill="#8fe0cf"/>
      </g>
      ${opts.engrave ? `<g class="engrave" opacity="0"><text x="0" y="22" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="46" font-weight="700" fill="#f1d9a2" style="letter-spacing:2px">顾</text><text x="0" y="52" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="20" fill="#e7c88f" style="letter-spacing:4px">三更</text></g>` : ''}
    `;
  }

  /* ══════════════════ 1. 雨夜巷口 · 生锈铁门（主海报 / 调查场景） ══════════════════ */
  A.gate = function (opts) {
    opts = opts || {};
    const p = P(), r = rng(20261227);
    const eye = opts.eye || 'closed';
    const title = !!opts.title;
    let defs = `
      <linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03070b"/><stop offset=".42" stop-color="#08161c"/><stop offset=".78" stop-color="#0e272a"/><stop offset="1" stop-color="#071114"/></linearGradient>
      <linearGradient id="${p}gate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c100d"/><stop offset=".35" stop-color="#4a2417"/><stop offset=".7" stop-color="#5a2c19"/><stop offset="1" stop-color="#2a140e"/></linearGradient>
      <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8b06a"/><stop offset=".45" stop-color="#8e6a34"/><stop offset="1" stop-color="#4a3316"/></linearGradient>
      <linearGradient id="${p}stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f2e33"/><stop offset=".5" stop-color="#0f191d"/><stop offset="1" stop-color="#080f12"/></linearGradient>
      <linearGradient id="${p}roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1519"/><stop offset=".7" stop-color="#060c0f"/><stop offset="1" stop-color="#020507"/></linearGradient>
      <linearGradient id="${p}ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1d21"/><stop offset="1" stop-color="#03080b"/></linearGradient>
      <radialGradient id="${p}lampGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd98d" stop-opacity=".85"/><stop offset=".35" stop-color="#f0a84a" stop-opacity=".35"/><stop offset="1" stop-color="#f0a84a" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}flameG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a2e"/><stop offset=".6" stop-color="#ffd166"/><stop offset="1" stop-color="#fff3c4"/></linearGradient>
      <radialGradient id="${p}teal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4fc3b2" stop-opacity=".5"/><stop offset="1" stop-color="#4fc3b2" stop-opacity="0"/></radialGradient>
      <radialGradient id="${p}rustGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d9612f" stop-opacity=".42"/><stop offset="1" stop-color="#d9612f" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e0cd"/><stop offset=".55" stop-color="#cfc6b2"/><stop offset="1" stop-color="#a79d88"/></linearGradient>
      <radialGradient id="${p}lit" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f0a94a"/><stop offset="1" stop-color="#9a4a1a"/></radialGradient>
      <radialGradient id="${p}puddle" cx="45%" cy="45%" r="60%"><stop offset="0" stop-color="#1d3f44"/><stop offset=".65" stop-color="#0a1c20"/><stop offset="1" stop-color="#050d10"/></radialGradient>
      <filter id="${p}b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="${p}b24" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    `;
    let s = `<svg class="art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雨夜，熄炉巷口的生锈铁门">`;
    s += `<defs>${defs}</defs>`;
    s += `<rect width="1600" height="1000" fill="url(#${p}sky)"/>`;
    /* 天边浊云与冷雾 */
    s += `<g filter="url(#${p}b24)" opacity=".8"><ellipse cx="330" cy="120" rx="430" ry="90" fill="#143138"/><ellipse cx="1260" cy="86" rx="460" ry="100" fill="#122b33"/><ellipse cx="840" cy="40" rx="420" ry="70" fill="#0a1a20"/></g>`;
    /* 远处屋顶剪影与塔 */
    s += `<g fill="#050c10">`;
    for (let i = 0; i < 9; i++) {
      const x = i * 200 - 40, h = 110 + (i % 3) * 44, w = 190;
      s += `<path d="M${x} 420 L${x + w} 420 L${x + w} ${420 - h * 0.55} L${x + w + 26} ${420 - h * 0.55} L${x + w - 12} ${420 - h * 0.8} L${x + w * 0.5} ${420 - h} L${x + 12} ${420 - h * 0.8} L${x - 26} ${420 - h * 0.55} L${x} ${420 - h * 0.55} Z"/>`;
    }
    s += `<path d="M1180 402 L1180 290 L1200 290 L1200 230 L1228 230 L1228 190 L1244 160 L1260 190 L1260 230 L1288 230 L1288 290 L1308 290 L1308 402 Z" opacity=".85"/>`;
    s += `</g>`;
    s += `<rect x="1230" y="268" width="12" height="16" fill="#e2a452" opacity=".55" filter="url(#${p}b8)"/>`;
    /* 远处雾 */
    s += `<ellipse cx="800" cy="470" rx="760" ry="80" fill="#2a5a60" opacity=".14" filter="url(#${p}b24)"/>`;

    /* ── 左侧屋墙 ── */
    s += `<g>`;
    s += `<path d="M0 300 L370 300 L370 920 L0 950 Z" fill="#0e181c"/>`;
    s += `<path d="M0 300 L370 300 L370 920 L0 950 Z" fill="url(#${p}rustGlow)" opacity=".2"/>`;
    s += `<g opacity=".5" fill="none" stroke="#22343a" stroke-width="2"><path d="M40 360 L40 900 M170 340 L170 905 M300 320 L300 900 M0 480 L370 470 M0 650 L370 635"/></g>`;
    s += `<g fill="#17282c" opacity=".8"><rect x="48" y="380" width="92" height="120"/><rect x="205" y="355" width="80" height="110"/></g>`;
    s += `<g fill="#050b0d" opacity=".9"><rect x="58" y="390" width="72" height="100"/><rect x="215" y="365" width="60" height="90"/></g>`;
    /* 屋檐 */
    s += `<path d="M-30 246 Q150 210 392 268 L392 304 Q160 256 -30 286 Z" fill="url(#${p}roof)"/><path d="M-30 286 Q160 256 392 304 L386 320 Q160 274 -30 304Z" fill="#04090b"/>`;
    s += `<g stroke="#132126" stroke-width="3" opacity=".8"><path d="M10 270 L18 300 M58 260 L66 292 M106 252 L114 284 M154 250 L162 282 M202 250 L210 282 M250 254 L258 286 M298 260 L306 290 M346 268 L354 298"/></g>`;
    s += `</g>`;

    /* ── 右侧守夜棚（檐、柱） ── */
    s += `<g>`;
    s += `<path d="M1120 172 Q1360 110 1640 150 L1640 232 Q1370 190 1120 252 Z" fill="url(#${p}roof)"/>`;
    s += `<path d="M1120 252 Q1370 190 1640 232 L1640 256 Q1370 214 1120 276 Z" fill="#030709"/>`;
    s += `<g stroke="#122026" stroke-width="3" opacity=".85"><path d="M1170 232 L1180 166 M1230 216 L1240 150 M1290 204 L1300 138 M1350 194 L1358 132 M1410 188 L1418 128 M1470 186 L1478 130 M1530 186 L1538 138 M1590 188 L1598 146"/></g>`;
    s += `<rect x="1200" y="250" width="26" height="660" fill="#0c1417"/><rect x="1570" y="236" width="30" height="700" fill="#0a1114"/>`;
    s += `<path d="M1200 300 L1230 280 L1230 870 L1200 900 Z" fill="#1c302f" opacity=".35"/>`;
    s += `<rect x="1228" y="420" width="342" height="500" fill="#081114" opacity=".72"/>`;
    /* 棚内的旧布帘与纸伞 */
    s += `<path d="M1310 300 Q1380 330 1470 306 L1486 470 Q1410 500 1322 464 Z" fill="#1d1a17" opacity=".8"/><path d="M1330 320 Q1400 350 1460 328" fill="none" stroke="#4b2a20" stroke-width="3" opacity=".7"/>`;
    s += `<path d="M1370 470 Q1378 430 1410 436 Q1442 442 1444 482 L1442 610 L1372 610 Z" fill="#182a2c" opacity=".55"/>`;
    s += `</g>`;

    /* ── 铁门主体 ── */
    s += `<g>`;
    /* 石门柱 */
    s += `<rect x="330" y="268" width="124" height="646" fill="url(#${p}stone)"/><rect x="1146" y="260" width="124" height="660" fill="url(#${p}stone)"/>`;
    s += `<g fill="none" stroke="#2c4046" stroke-width="2" opacity=".55"><path d="M330 380 H454 M330 502 H454 M330 630 H454 M330 758 H454 M1152 372 H1270 M1152 500 H1270 M1152 628 H1270 M1152 756 H1270"/><path d="M388 280 V900 M1208 272 V912"/></g>`;
    /* 石柱上的红纸对联 */
    s += `<g opacity=".86"><rect x="360" y="420" width="60" height="300" fill="#5a1a14"/><rect x="360" y="420" width="60" height="300" fill="url(#${p}rustGlow)" opacity=".35"/>${vtext('长明照夜路', 390, 464, 40, 'font-family="KaiTi,STKaiti,serif" font-weight="700" fill="#e6cfa0" opacity=".9"')}</g>`;
    s += `<g opacity=".86"><rect x="1188" y="420" width="60" height="300" fill="#5a1a14"/>${vtext('重锈锁归人', 1218, 464, 40, 'font-family="KaiTi,STKaiti,serif" font-weight="700" fill="#e6cfa0" opacity=".9"')}</g>`;
    /* 门楣与瓦顶 */
    s += `<rect x="430" y="252" width="740" height="66" fill="#17100d"/><rect x="430" y="252" width="740" height="66" fill="none" stroke="#3a2619" stroke-width="4"/>`;
    s += `<path d="M244 240 Q800 114 1360 218 L1360 268 Q800 178 244 292 Z" fill="url(#${p}roof)"/>`;
    s += `<path d="M244 292 Q800 178 1360 268 L1352 284 Q800 200 252 308 Z" fill="#020507"/>`;
    s += `<g fill="none" stroke="#16242a" stroke-width="4" opacity=".85">`;
    for (let i = 0; i < 15; i++) { const x = 300 + i * 70; const y1 = 258 - Math.sin((i + 0.5) / 15 * Math.PI) * 52; s += `<path d="M${x} ${y1.toFixed(0)} Q${x + 4} ${(y1 + 34).toFixed(0)} ${x + 14} ${(y1 + 64).toFixed(0)}"/>`; }
    s += `</g>`;
    /* 翘角与脊兽 */
    s += `<path d="M244 240 Q206 226 182 190 Q230 208 286 214 Z" fill="#071014"/><path d="M1360 218 Q1402 204 1428 170 Q1380 192 1318 194 Z" fill="#071014"/>`;
    s += `<circle cx="800" cy="168" r="10" fill="#081014"/>`;
    /* 匾额 */
    s += `<rect x="718" y="212" width="164" height="66" rx="4" fill="#0f0b09" stroke="#4e3a24" stroke-width="5"/><rect x="726" y="220" width="148" height="50" rx="2" fill="none" stroke="#6d5634" stroke-width="1.5"/>`;
    s += `<text x="800" y="256" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="36" font-weight="700" fill="#b79657" letter-spacing="6">熄炉巷</text>`;
    s += `<text x="880" y="248" font-family="KaiTi,STKaiti,serif" font-size="15" fill="#8e3c2a" transform="rotate(6 880 248)">守夜</text>`;
    /* 门扇 */
    const seam = eye !== 'closed' ? 8 : 4;
    s += `<rect x="454" y="296" width="${346 - seam}" height="580" fill="url(#${p}gate)"/>`;
    s += `<rect x="${800 + seam}" y="296" width="${346 - seam}" height="580" fill="url(#${p}gate)"/>`;
    s += `<rect x="454" y="296" width="692" height="580" fill="none" stroke="#120b08" stroke-width="10"/>`;
    /* 门扇铁箍与门钉 */
    [340, 470, 608, 744, 852].forEach(function (y) {
      s += `<rect x="454" y="${y}" width="692" height="18" fill="#1a0f0b"/><rect x="454" y="${y}" width="692" height="4" fill="rgba(190,120,80,.22)"/>`;
    });
    s += rivets(11, 7, 5, 502, 392, 92, 128, 9, '#2d1a12');
    s += rivets(12, 6, 4, 490, 356, 108, 108, 5, '#1d110c');
    /* 锈蚀斑块（覆盖门面） */
    s += `<g clip-path="none">${rustPatches(p, 31, 26, 470, 320, 1130, 850)}</g>`;
    /* 门下半部锈迹更厚 */
    for (let i = 0; i < 12; i++) {
      const x = 480 + r() * 630, y = 700 + r() * 160, rx = 30 + r() * 70, ry = 26 + r() * 70;
      s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="#7c351d" opacity="${(0.24 + r() * 0.3).toFixed(2)}"/>`;
    }
    s += rustSpecks(41, 130, 462, 310, 1140, 866);
    /* 门缝 */
    s += `<rect x="${800 - seam / 2}" y="296" width="${seam}" height="580" fill="#040404"/>`;
    s += `<rect x="${800 - seam / 2}" y="300" width="${Math.max(1, seam - 2)}" height="572" fill="#d08a3a" opacity="${eye === 'closed' ? 0.12 : 0.38}" filter="url(#${p}b8)"/>`;
    /* 门缝里的眼睛（标题/规则场景更明显） */
    if (eye !== 'closed') {
      const ew = eye === 'open' ? 1 : 0.78;
      s += `<g transform="translate(802 500) scale(${ew})" class="gate-eye">`;
      s += `<ellipse cx="0" cy="0" rx="66" ry="34" fill="#050303" opacity=".92"/>`;
      s += `<path d="M-52 0 Q0 -30 52 0 Q0 28 -52 0 Z" fill="#d9c9a4" stroke="#3a1f12" stroke-width="5"/>`;
      s += `<circle cx="6" cy="0" r="19" fill="#7a3f12"/><circle cx="6" cy="0" r="19" fill="url(#${p}lampGlow)" opacity=".5"/><ellipse cx="6" cy="0" rx="6" ry="16" fill="#0b0705"/>`;
      s += `<circle cx="-2" cy="-8" r="4" fill="#fff4d8" opacity=".85"/>`;
      s += `<path d="M-54 4 Q0 36 54 4" fill="none" stroke="#4a2415" stroke-width="4" opacity=".8"/>`;
      s += `<path d="M-34 24 Q0 44 34 24" fill="none" stroke="#8a3a22" stroke-width="3" opacity=".7"/>`;
      s += `</g>`;
    }
    /* 门环 */
    s += `<g transform="translate(938 590)"><circle cx="0" cy="-16" r="18" fill="url(#${p}brass)" stroke="#2a1a10" stroke-width="4"/><circle cx="0" cy="26" r="42" fill="none" stroke="url(#${p}brass)" stroke-width="13"/><circle cx="0" cy="26" r="42" fill="none" stroke="rgba(50,150,135,.45)" stroke-width="5" stroke-dasharray="30 24"/><path d="M-10 -12 Q0 20 10 -12" fill="none" stroke="#352013" stroke-width="5"/></g>`;
    /* 铜锁（门口） */
    s += `<g transform="translate(802 702) scale(.54)">${lockCore(p, {})}</g>`;
    s += `<circle cx="802" cy="700" r="88" fill="url(#${p}teal)" opacity=".55"/>`;
    /* 铁门上爬下的锈丝 */
    s += `<g fill="none" stroke="#8f3d22" stroke-linecap="round" class="gate-rust-creep">`;
    for (let i = 0; i < 11; i++) {
      const x0 = 480 + i * 58 + r() * 30, x1 = x0 + (r() - 0.5) * 90, y2 = 880 + r() * 60;
      s += `<path d="M${x0.toFixed(0)} 760 Q${(x0 + 16).toFixed(0)} 830 ${x1.toFixed(0)} ${y2.toFixed(0)}" stroke-width="${(2 + r() * 3).toFixed(1)}" opacity="${(.35 + r() * .35).toFixed(2)}"/>`;
      s += `<path d="M${(x0 + 4).toFixed(0)} 800 Q${(x0 - 24).toFixed(0)} 842 ${(x0 - 38).toFixed(0)} ${(y2 + 6).toFixed(0)}" stroke-width="1.6" opacity=".35"/>`;
    }
    s += `</g>`;
    s += `</g>`;

    /* ── 地面与台阶 ── */
    s += `<rect x="0" y="880" width="1600" height="120" fill="url(#${p}ground)"/>`;
    s += `<rect x="300" y="900" width="1010" height="26" fill="#0f1a1e"/><rect x="270" y="924" width="1070" height="30" fill="#0a1316"/><rect x="300" y="900" width="1010" height="4" fill="rgba(170,210,210,.16)"/>`;
    s += `<g fill="#0d1a1e" opacity=".9">`;
    for (let i = 0; i < 30; i++) { const x = r() * 1600, y = 882 + r() * 112, w = 40 + r() * 80; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(4 + r() * 6).toFixed(0)}" rx="4" opacity="${(.3 + r() * .5).toFixed(2)}"/>`; }
    s += `</g>`;
    /* 水洼 */
    s += `<g>`;
    s += `<ellipse cx="425" cy="922" rx="208" ry="52" fill="url(#${p}puddle)" stroke="#22383c" stroke-width="2"/>`;
    s += `<ellipse cx="425" cy="918" rx="170" ry="38" fill="none" stroke="rgba(150,205,205,.12)" stroke-width="2"/>`;
    /* 倒影：灯与“你” */
    s += `<g opacity=".6"><path d="M470 910 Q462 892 470 876 Q480 892 474 910 Z" fill="#e6a352" opacity=".5"/><circle cx="472" cy="930" r="42" fill="#e8a04a" opacity=".12"/></g>`;
    s += `<g opacity=".75" transform="translate(330 922) rotate(180) scale(.52)"><path d="M-50 70 Q-58 10 -34 -36 L-20 -58 Q0 -84 20 -58 L34 -36 Q58 10 50 70 Z" fill="#081417"/><circle cx="0" cy="-54" r="18" fill="#081417"/><path d="M-30 -10 Q0 14 30 -10" fill="none" stroke="#c88a48" stroke-width="5" opacity=".65"/></g>`;
    s += `<path d="M338 884 C322 870 302 868 288 876 C304 878 316 886 326 898 C308 892 290 896 278 906 C298 906 316 908 330 918" fill="#9a4628" opacity=".8"/>`;
    s += `<ellipse cx="352" cy="908" rx="70" ry="16" fill="none" stroke="rgba(180,225,225,.18)" stroke-width="2"/>`;
    s += `</g>`;
    /* 水光与灯影 */
    s += `<ellipse cx="1180" cy="930" rx="200" ry="36" fill="#e2a04a" opacity=".12" filter="url(#${p}b8)"/>`;
    s += `<ellipse cx="760" cy="950" rx="140" ry="14" fill="#4fc3b2" opacity=".08" filter="url(#${p}b8)"/>`;

    /* ── 长明灯 ── */
    s += lanternAt(p, 1262, 372, 1.12, -1, true, true);
    s += `<path d="M1200 282 Q1222 286 1262 304" fill="none" stroke="#1a1410" stroke-width="9" stroke-linecap="round"/>`;

    /* ── 夜规木牌 ── */
    s += `<g transform="translate(170 660) rotate(-2)">`;
    s += `<rect x="-90" y="-135" width="12" height="330" fill="#141b1c"/><rect x="84" y="-120" width="12" height="320" fill="#0f1516"/>`;
    s += `<rect x="-102" y="-150" width="204" height="250" rx="4" fill="#231b15" stroke="#120c08" stroke-width="6"/>`;
    s += `<rect x="-90" y="-138" width="180" height="226" fill="#2c2219"/>`;
    s += `<g transform="rotate(-3)"><rect x="-74" y="-124" width="62" height="86" fill="#caa958" opacity=".9"/><text x="-43" y="-96" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="22" fill="#3a1a10">夜规</text><path d="M-66 -78 h46 M-66 -66 h38 M-66 -54 h44" stroke="#5a2a1c" stroke-width="2.5" opacity=".7"/></g>`;
    s += `<g transform="rotate(4)"><rect x="2" y="-128" width="64" height="92" fill="#c19d4e" opacity=".88"/><text x="34" y="-98" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="20" fill="#4a1b12">莫应</text><path d="M10 -82 h46 M10 -70 h36 M10 -58 h42" stroke="#4a2418" stroke-width="2.5" opacity=".65"/></g>`;
    s += `<g transform="rotate(-2)"><rect x="-68" y="-10" width="60" height="86" fill="#b89448" opacity=".82"/><path d="M-58 12 h40 M-58 24 h34 M-58 36 h38 M-58 48 h28" stroke="#482014" stroke-width="2.5" opacity=".6"/></g>`;
    s += `<g transform="rotate(5)"><rect x="8" y="-4" width="66" height="78" fill="#d0ad5c" opacity=".86"/><path d="M18 16 h44 M18 28 h36 M18 40 h40 M18 52 h30" stroke="#482014" stroke-width="2.5" opacity=".6"/></g>`;
    s += `<circle cx="46" cy="-16" r="15" fill="none" stroke="#8f2a20" stroke-width="3.5" opacity=".75"/><text x="46" y="-10" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="16" fill="#8f2a20">禁</text>`;
    s += `</g>`;

    /* ── 纸扎人（右侧棚下）：c20 标题页改用墨线纸替身，避免旧卡通脸与主视觉打架 ── */
    if (title) {
      /* c20：标题页右侧留给墨线主视觉（林昭+小燧），不再摆旧纸人，避免遮挡竖排题字与落款 */
    } else {
      s += paperAt(p, 1366, 600, 1.02, 0, { tilt: -2 });
      s += paperAt(p, 1460, 608, 1.0, 0, { tilt: 2 });
      s += paperAt(p, 1534, 610, 1.04, 1, { tilt: 9 });
    }
    /* 纸人脚下的白烛与纸钱 */
    s += `<g opacity=".7"><ellipse cx="1306" cy="838" rx="8" ry="22" fill="#d7cbb0"/><path d="M1306 810 Q1310 798 1306 790 Q1302 800 1306 810Z" fill="#ffcf7a"/><circle cx="1306" cy="802" r="26" fill="url(#${p}lampGlow)" opacity=".7"/></g>`;
    s += `<g fill="#cdbf9e" opacity=".35"><ellipse cx="1420" cy="882" rx="18" ry="7"/><ellipse cx="1508" cy="900" rx="16" ry="6" transform="rotate(20 1508 900)"/><ellipse cx="1568" cy="868" rx="14" ry="5"/></g>`;

    /* 底部压暗 */
    s += `<rect x="0" y="720" width="1600" height="280" fill="url(#${p}ground)" opacity=".55"/>`;
    /* 雨线 */
    s += `<g>${rainSvg(p, 96, 5, 0, 1600, 0, 1000)}</g>`;
    /* 冷色顶光 */
    s += `<ellipse cx="800" cy="0" rx="520" ry="260" fill="#2f6b78" opacity=".14" filter="url(#${p}b24)"/>`;
    s += `</svg>`;
    return s;
  };

  /* ══════════════════ 2. 现场细看（640×400 特写） ══════════════════ */
  A.detail = function (kind) {
    const p = P();
    let defs = '';
    let body = '';
    const baseDefs = `
      <linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071318"/><stop offset="1" stop-color="#0d1d20"/></linearGradient>
      <linearGradient id="${p}paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8c27a"/><stop offset="1" stop-color="#a88a48"/></linearGradient>
      <linearGradient id="${p}brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8b06a"/><stop offset=".45" stop-color="#8e6a34"/><stop offset="1" stop-color="#4a3316"/></linearGradient>
      <linearGradient id="${p}flameG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a2e"/><stop offset=".6" stop-color="#ffd166"/><stop offset="1" stop-color="#fff3c4"/></linearGradient>
      <radialGradient id="${p}lampGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd98d" stop-opacity=".85"/><stop offset=".35" stop-color="#f0a84a" stop-opacity=".35"/><stop offset="1" stop-color="#f0a84a" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e0cd"/><stop offset=".55" stop-color="#cfc6b2"/><stop offset="1" stop-color="#a79d88"/></linearGradient>
      <radialGradient id="${p}lit" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fff0bd"/><stop offset=".5" stop-color="#f0a94a"/><stop offset="1" stop-color="#9a4a1a"/></radialGradient>
      <filter id="${p}b6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${p}b16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
      <filter id="${p}rough"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.25  0 0 0 0 0.1  0 0 0 .7 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    `;
    let s = `<svg class="art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="现场细看">`;
    if (kind === 'rust') {
      defs = baseDefs + `<linearGradient id="${p}plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a2517"/><stop offset=".5" stop-color="#2c150e"/><stop offset="1" stop-color="#5a2d18"/></linearGradient>`;
      body = `<rect width="640" height="400" fill="url(#${p}bg)"/>
        <rect width="640" height="400" fill="#0a1b20" opacity=".6"/>
        ${rustPatches(p, 3, 18, 0, 0, 640, 400, ['#1d3a3d', '#173034', '#224448'])}
        <g transform="rotate(-2 320 200)">
          <rect x="46" y="-30" width="548" height="470" fill="url(#${p}plate)" stroke="#150a07" stroke-width="10"/>
          <rect x="46" y="-30" width="548" height="470" fill="none" stroke="#9c4a26" stroke-width="3" opacity=".35"/>
          <rect x="30" y="84" width="580" height="30" fill="#1a0d09"/><rect x="30" y="84" width="580" height="5" fill="rgba(220,140,90,.25)"/>
          ${rivets(7, 6, 2, 92, 62, 92, 0, 12, '#301b12')}
          ${rustPatches(p, 9, 22, 60, 30, 580, 380)}
          <g filter="url(#${p}rough)" opacity=".55"><ellipse cx="310" cy="260" rx="210" ry="110" fill="#b5582b"/></g>
          <g fill="none" stroke="#8f3a1f" stroke-linecap="round">
            <path d="M180 210 Q240 250 300 236 Q360 226 430 280 Q484 318 610 328" stroke-width="16" opacity=".75"/>
            <path d="M300 236 Q330 190 400 182 Q445 176 470 120" stroke-width="10" opacity=".7"/>
            <path d="M430 280 Q458 250 520 246 Q562 242 600 196" stroke-width="8" opacity=".7"/>
            <path d="M104 264 Q150 300 210 300 Q250 300 300 340" stroke-width="12" opacity=".75"/>
            <path d="M470 120 Q500 108 530 70 M520 246 Q548 208 584 210 M210 300 Q250 344 300 378" stroke-width="4" opacity=".65"/>
            <path d="M360 228 Q370 182 340 142 M484 318 Q500 350 548 372" stroke-width="4" opacity=".6"/>
          </g>
          <g fill="#d0683a">${Array.from({ length: 26 }, () => { const x = 60 + rng(100 + Math.floor(Math.random() * 1))() * 0; return ''; }).join('')}</g>
          ${rustSpecks(13, 90, 60, 30, 580, 380)}
          <g fill="#d9e9e6" opacity=".55"><ellipse cx="212" cy="168" rx="4" ry="9"/><ellipse cx="402" cy="262" rx="4" ry="10"/><ellipse cx="514" cy="150" rx="3" ry="8"/></g>
          <g fill="none" stroke="#cf6a3a" stroke-width="3" opacity=".8"><path d="M560 300 q14 -18 34 -10 M584 330 q10 -16 28 -12 M92 172 q14 -12 30 -4" stroke-linecap="round"/></g>
        </g>
        <g>${rainSvg(p, 24, 8, 0, 640, 0, 400)}</g>
        <rect x="0" y="330" width="640" height="70" fill="url(#${p}bg)" opacity=".8"/>`;
    } else if (kind === 'lock') {
      defs = baseDefs + `<radialGradient id="${p}teal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#4fc3b2" stop-opacity=".55"/><stop offset="1" stop-color="#4fc3b2" stop-opacity="0"/></radialGradient>`;
      body = `<rect width="640" height="400" fill="url(#${p}bg)"/>
        <g opacity=".85">${rustPatches(p, 21, 16, 0, 0, 640, 400, ['#3a1c12', '#542718', '#27130d', '#6b3220'])}</g>
        <ellipse cx="330" cy="220" rx="250" ry="190" fill="url(#${p}teal)"/>
        <g transform="translate(330 214) scale(1.62)">
          <path d="M-110 120 C-90 160 -30 170 20 158 M80 120 C96 152 140 160 170 140" fill="none" stroke="#2f9a8a" stroke-width="12" stroke-linecap="round" opacity=".45"/>
          ${lockCore(p, {})}
          <g fill="none" stroke="#46b3a2" stroke-width="5" stroke-linecap="round" opacity=".85">
            <path d="M-86 70 C-108 96 -96 124 -128 142"/><path d="M-70 82 C-84 110 -68 130 -84 160"/>
            <path d="M84 62 C112 82 112 112 140 126"/><path d="M76 80 C94 108 84 134 110 156"/><path d="M-20 92 C-26 120 -12 140 -24 168"/><path d="M32 94 C46 118 38 142 58 164"/>
          </g>
          <g fill="#8ce2d0"><circle cx="-124" cy="142" r="6"/><circle cx="-82" cy="160" r="5"/><circle cx="142" cy="128" r="6"/><circle cx="112" cy="156" r="5"/><circle cx="-24" cy="168" r="5"/><circle cx="58" cy="164" r="5"/></g>
        </g>
        <g opacity=".7">${rainSvg(p, 20, 4, 0, 640, 0, 400)}</g>
        <rect x="0" y="352" width="640" height="48" fill="url(#${p}bg)" opacity=".75"/>`;
    } else if (kind === 'notice') {
      defs = baseDefs + `<linearGradient id="${p}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2018"/><stop offset="1" stop-color="#19120d"/></linearGradient>`;
      body = `<rect width="640" height="400" fill="url(#${p}bg)"/>
        <g opacity=".6">${rustPatches(p, 23, 12, 0, 0, 640, 400, ['#122c34', '#0e2228', '#1c3e44'])}</g>
        <rect x="70" y="40" width="500" height="330" rx="6" fill="url(#${p}wood)" stroke="#0c0805" stroke-width="10"/>
        <rect x="86" y="56" width="468" height="298" fill="none" stroke="#3d2e22" stroke-width="3"/>
        <g font-family="KaiTi,STKaiti,serif" font-weight="700">
          <g transform="rotate(-2 180 190)"><rect x="104" y="78" width="200" height="240" fill="url(#${p}paper)" opacity=".96"/><text x="204" y="126" text-anchor="middle" font-size="34" fill="#4a170f">夜规 · 一</text><text x="204" y="162" text-anchor="middle" font-size="30" fill="#3a140d">灯焰</text><path d="M124 188 h160 M124 212 h150 M124 236 h160 M124 260 h130 M124 284 h142" stroke="#4a2a18" stroke-width="4" opacity=".55"/></g>
          <g transform="rotate(2 430 170)"><rect x="332" y="66" width="180" height="212" fill="#caa655" opacity=".94"/><text x="422" y="112" text-anchor="middle" font-size="30" fill="#4a170f">夜规 · 二</text><text x="422" y="148" text-anchor="middle" font-size="28" fill="#3a140d">铜绿</text><path d="M352 174 h140 M352 198 h124 M352 222 h136 M352 246 h108" stroke="#4a2a18" stroke-width="4" opacity=".55"/></g>
          <g transform="rotate(3 250 316)"><rect x="160" y="300" width="190" height="66" fill="#b89448" opacity=".9"/><text x="255" y="330" text-anchor="middle" font-size="24" fill="#4a170f">纸人 · 三</text><path d="M180 346 h150" stroke="#4a2a18" stroke-width="4" opacity=".5"/></g>
          <g transform="rotate(-3 500 316)"><rect x="392" y="292" width="154" height="76" fill="#d0ad5c" opacity=".92"/><text x="469" y="326" text-anchor="middle" font-size="24" fill="#4a170f">倒影 · 四</text><path d="M412 342 h114" stroke="#4a2a18" stroke-width="4" opacity=".5"/></g>
        </g>
        <g fill="none" stroke="#8f2a20" stroke-width="3" opacity=".8"><circle cx="512" cy="272" r="20"/><path d="M504 272 h16 M512 264 v16"/></g>
        <g opacity=".75">${rainSvg(p, 18, 5, 0, 640, 0, 400)}</g>`;
    } else if (kind === 'lamp') {
      defs = baseDefs;
      body = `<rect width="640" height="400" fill="url(#${p}bg)"/>
        <ellipse cx="220" cy="190" rx="230" ry="190" fill="#e09a42" opacity=".14"/>
        <g opacity=".8">${rustPatches(p, 33, 12, 0, 0, 640, 400, ['#0f262b', '#143136', '#0a1d22'])}</g>
        <g opacity=".55">${rainSvg(p, 34, 9, 0, 640, 0, 400)}</g>
        ${lanternAt(p, 370, 212, 1.52, -1, true, true)}
        <g fill="none" stroke="#ffcf7a" stroke-linecap="round" opacity=".55">
          <path d="M170 214 Q120 192 62 196" stroke-width="4"/><path d="M176 188 Q126 160 76 158" stroke-width="3"/><path d="M188 240 Q136 244 92 262" stroke-width="3"/>
          <path d="M40 194 l-16 -8 M36 200 l-18 4 M56 158 l-14 -10 M60 162 l-16 2" stroke-width="3"/>
        </g>
        <g fill="#f0b25c" opacity=".65"><circle cx="88" cy="126" r="3"/><circle cx="132" cy="96" r="2.4"/><circle cx="52" cy="252" r="2.6"/></g>
        <text x="58" y="352" font-family="KaiTi,STKaiti,serif" font-size="25" fill="#e5c48a" opacity=".75">雨丝直落，火苗却横着倒向铁门</text>`;
    } else if (kind === 'paper') {
      defs = baseDefs;
      body = `<rect width="640" height="400" fill="url(#${p}bg)"/>
        <g opacity=".8">${rustPatches(p, 35, 14, 0, 0, 640, 400, ['#0e252a', '#15343a', '#0a1c20'])}</g>
        <rect x="0" y="0" width="640" height="58" fill="#050b0d"/><rect x="0" y="52" width="640" height="8" fill="#1a2a2c"/>
        <circle cx="338" cy="140" r="170" fill="url(#${p}lampGlow)" opacity=".4"/>
        ${paperAt(p, 130, 182, .94, 0, { tilt: -3 })}
        ${paperAt(p, 270, 174, .98, 0, { tilt: 2 })}
        ${paperAt(p, 440, 176, 1.16, 1, { tilt: 8 })}
        <g opacity=".8"><ellipse cx="80" cy="362" rx="9" ry="26" fill="#d7cbb0"/><path d="M80 330 Q86 316 80 304 Q74 318 80 330Z" fill="#ffcf7a"/><circle cx="80" cy="318" r="36" fill="url(#${p}lampGlow)" opacity=".7"/></g>
        <rect x="182" y="316" width="350" height="44" rx="6" fill="#050b0d" opacity=".78"/>
        <text x="357" y="346" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="22" fill="#f2d39a">没有画眼睛，却正脸“看”着你</text>
        <g opacity=".5">${rainSvg(p, 20, 7, 0, 640, 0, 400)}</g>`;
    } else if (kind === 'puddle') {
      defs = baseDefs + `<radialGradient id="${p}pd" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#244c52"/><stop offset=".6" stop-color="#0c2227"/><stop offset="1" stop-color="#061114"/></radialGradient>`;
      body = `<rect width="640" height="400" fill="#071216"/>
        <g opacity=".65">${rustPatches(p, 37, 20, 0, 0, 640, 400, ['#102327', '#1a3438', '#0c1b1f', '#243b3d'])}</g>
        <ellipse cx="320" cy="222" rx="268" ry="150" fill="url(#${p}pd)" stroke="#2a464a" stroke-width="4"/>
        <ellipse cx="320" cy="222" rx="222" ry="116" fill="none" stroke="rgba(160,215,215,.14)" stroke-width="3"/>
        <g transform="translate(300 95) scale(.78)">
          <ellipse cx="0" cy="10" rx="88" ry="120" fill="none" stroke="rgba(170,220,220,.22)" stroke-width="3"/>
          <path d="M-52 88 Q-58 20 -30 -20 L-18 -44 Q0 -66 18 -44 L30 -20 Q58 20 52 88 Z" fill="#06110f" stroke="#2f6f6e" stroke-width="3"/>
          <path d="M-34 -32 C-40 -72 40 -72 34 -32 C36 -8 -36 -8 -34 -32Z" fill="#06110f" stroke="#2f6f6e" stroke-width="3"/>
          <path d="M-26 10 Q0 34 26 10" fill="none" stroke="#c9904d" stroke-width="4" opacity=".6"/>
          <path d="M42 0 Q74 6 78 42 Q60 56 50 36" fill="none" stroke="#06110f" stroke-width="15" stroke-linecap="round"/>
          <path d="M52 -2 Q70 2 76 24" fill="none" stroke="#d7e8e4" stroke-width="3" opacity=".3"/>
        </g>
        <g transform="rotate(14 420 196)">
          <path d="M394 164 C386 132 404 120 410 140 C414 112 436 110 434 138 C444 118 462 124 452 150 C470 140 482 154 464 174 C486 176 488 196 464 202 C478 220 460 236 444 224 C444 250 420 250 418 228 C402 246 382 232 392 212 C370 214 366 192 386 186 C370 166 378 154 394 164Z" fill="#8f3d22" opacity=".86" stroke="#c56638" stroke-width="3"/>
          <path d="M404 168 Q416 190 408 216 M432 156 Q436 184 438 212 M452 178 Q446 194 440 206" fill="none" stroke="#4a1f12" stroke-width="3" opacity=".7"/>
        </g>
        <g fill="none" stroke="rgba(190,230,228,.28)" stroke-width="3"><ellipse cx="300" cy="240" rx="170" ry="88"/><ellipse cx="300" cy="244" rx="116" ry="56"/><ellipse cx="304" cy="248" rx="58" ry="26"/></g>
        <text x="320" y="388" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="24" fill="#e5c48a" opacity=".8">你放下了手。水里的那个，还在抬。</text>`;
    }
    return s + `<defs>${defs}</defs>${body}</svg>`;
  };

  A._util = { P, rng, vtext, rainSvg, rustPatches, rustSpecks, rivets, paperAt, paperFigure, lanternAt, lockCore };
})();
