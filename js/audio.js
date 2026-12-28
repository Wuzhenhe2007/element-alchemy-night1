/* 恐怖试玩章 · 原创 Web Audio：雨、炉火、八音盒《熄炉谣》、低频 drone、心跳、铜管与惊吓音效（无外部音频） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.audio = {};
  let ctx = null, master = null, comp = null, duck = null;
  let layers = null, unlocked = false, muted = false, vol = 0.8;
  let mood = 'title', tension = 0, bossPhase = 0, bedScale = 1;
  /* 声部平衡：雨/风退到背景，炉火次之；不缩放 master 或音效 */
  const RAIN_SCALE = 0.12, FIRE_SCALE = 0.72;
  let boxStep = 0, nextBox = 0, nextHeart = 0, nextCrackle = 0;
  let schedTimer = null, capTimer = null, noiseBuf = null;
  let lastMood = null;

  /* 原创三拍童谣《熄炉谣》（D 羽调式 / 3 拍子）：第七小节故意漏一拍 */
  const BEAT = 0.58;
  const MELODY = [
    69, 72, 74,   72, 69, 67,   69, 72, 77,   76, 74, 72,   74, 72, 69,   67, 69, null,
    69, null, 74, 77, 76, 72,   74, 72, 69,   67, 65, null, 69, 67, 65,   62, null, null
  ];
  const MIDI = n => 440 * Math.pow(2, (n - 69) / 12);

  const MOODS = {
    title:    { rain: .72, fire: 0,   box: .72, drone: 0,   choir: 0,   heart: 0 },
    gate:     { rain: 1,   fire: 0,   box: 0,   drone: 0,   choir: 0,   heart: -1 },
    hold:     { rain: .45, fire: 0,   box: .08, drone: .12, choir: 0,   heart: -1 },
    lock:     { rain: .42, fire: 0,   box: .05, drone: .08, choir: 0,   heart: -1 },
    safe:     { rain: .26, fire: .85, box: .42, drone: 0,   choir: 0,   heart: -1 },
    window:   { rain: .55, fire: .12, box: 0,   drone: 0,   choir: 0,   heart: -1 },
    safe2:    { rain: .2,  fire: .9,  box: .34, drone: 0,   choir: 0,   heart: -1 },
    cu:       { rain: .22, fire: 0,   box: .08, drone: .1,  choir: 0,   heart: -1 },
    bossintro:{ rain: .2,  fire: 0,   box: 0,   drone: .6,  choir: .2,  heart: 0 },
    boss:     { rain: 0,   fire: 0,   box: 0,   drone: .62, choir: .5,  heart: 1 },
    bossend:  { rain: .14, fire: .3,  box: .46, drone: 0,   choir: 0,   heart: -1 },
    quiz:     { rain: .18, fire: .45, box: .34, drone: 0,   choir: 0,   heart: -1 },
    dawn:     { rain: .06, fire: .12, box: .6,  drone: 0,   choir: 0,   heart: -1 },
    hook:     { rain: .92, fire: 0,   box: .55, drone: .12, choir: 0,   heart: -1 },
    p0room:   { rain: .5,  fire: .1,  box: 0,   drone: .2,  choir: 0,   heart: -1 },
    p0fire:   { rain: .22, fire: .85, box: .3,  drone: 0,   choir: 0,   heart: -1 },
    village:  { rain: .62, fire: 0,   box: 0,   drone: .3,  choir: .12, heart: -1 },
    c2lab:    { rain: .32, fire: .12, box: .04, drone: .16, choir: 0,   heart: -1 },
    c2bossintro: { rain: .2, fire: 0, box: 0, drone: .74, choir: .36, heart: 0 },
    c2boss:   { rain: 0,   fire: .08, box: 0,   drone: .68, choir: .6,  heart: 1 },
    c2dawn:   { rain: .05, fire: .32, box: .5,  drone: 0,   choir: 0,   heart: -1 },
    c2hook:   { rain: .5,  fire: 0,   box: .3,  drone: .32, choir: .2,  heart: -1 },
    /* ── 终章 · 地炉与第三夜 ── */
    f3cellar: { rain: .42, fire: 0,   box: .1,  drone: .34, choir: .14, heart: -1 },
    f3hall:   { rain: .05, fire: .34, box: .1,  drone: .28, choir: .16, heart: -1 },
    f3lab:    { rain: .06, fire: .22, box: .2,  drone: .14, choir: 0,   heart: -1 },
    f3deduce: { rain: .05, fire: .2,  box: .12, drone: .22, choir: .08, heart: -1 },
    f3peak:   { rain: 0,   fire: .46, box: .16, drone: .5,  choir: .46, heart: 0 },
    f3bossintro: { rain: 0, fire: .14, box: 0,  drone: .84, choir: .42, heart: 0 },
    f3boss:   { rain: 0,   fire: .18, box: 0,   drone: .76, choir: .68, heart: 1 },
    f3after:  { rain: .04, fire: .14, box: .4,  drone: .1,  choir: .08, heart: -1 },
    f3quiz:   { rain: .03, fire: .3,  box: .3,  drone: .08, choir: 0,   heart: -1 },
    f3choice: { rain: 0,   fire: .38, box: .34, drone: .14, choir: .1,  heart: -1 },
    f3dawn:   { rain: 0,   fire: .18, box: .66, drone: 0,   choir: 0,   heart: -1 },
    f3stove:  { rain: 0,   fire: .06, box: .68, drone: 0,   choir: 0,   heart: -1 },
    f3staff:  { rain: 0,   fire: .08, box: .5,  drone: 0,   choir: .14, heart: -1 }
  };

  /* 第三至十章：每章独立配乐底色（雨/火/盒/低鸣/人声/心跳配比各不相同） */
  (function () {
    const G = {
      3:  { rain: .78, fire: 0,   box: .34, drone: .30, choir: .14, heart: -1 },   /* 酸雾：潮湿、失谐 */
      4:  { rain: .26, fire: 0,   box: .46, drone: .34, choir: .10, heart: -1 },   /* 镜厅：冷、回声 */
      5:  { rain: 0,   fire: 0,   box: .58, drone: .24, choir: .30, heart: -1 },   /* 水晶：晶亮琶音 */
      6:  { rain: .10, fire: .04, box: .52, drone: .26, choir: .08, heart: -1 },   /* 钟楼：硬拍子 */
      7:  { rain: .18, fire: 0,   box: .30, drone: .44, choir: .22, heart: -1 },   /* 盐井：水下闷响 */
      8:  { rain: 0,   fire: .06, box: .66, drone: .06, choir: .12, heart: -1 },   /* 温室：甜、慢 */
      9:  { rain: .12, fire: .30, box: .44, drone: .20, choir: .12, heart: -1 },   /* 地窖：暖闷 */
      10: { rain: 0,   fire: .32, box: .36, drone: .52, choir: .30, heart: -1 }    /* 炉塔：重工业 */
    };
    Object.keys(G).forEach(function (k) {
      const b = G[k];
      ['hall', 'lab', 'peak', 'bintro', 'boss', 'after', 'end'].forEach(function (sf) {
        const o = Object.assign({}, b);
        if (sf === 'lab') { o.box = Math.max(.14, b.box * .55); o.drone = b.drone * .6; }
        if (sf === 'peak') { o.box = b.box * 1.2; o.drone = Math.min(1, b.drone + .25); o.choir = Math.min(1, b.choir + .25); o.heart = 0; }
        if (sf === 'bintro') { o.drone = Math.min(1, b.drone + .3); o.choir = Math.min(1, b.choir + .2); o.heart = 0; }
        if (sf === 'boss') { o.drone = Math.min(1, b.drone + .36); o.choir = Math.min(1, b.choir + .34); o.heart = 1; o.fire = Math.max(b.fire, .1); }
        if (sf === 'after') { o.drone = b.drone * .35; o.choir = 0; o.heart = -1; }
        if (sf === 'end') { o.rain = Math.max(0, b.rain - .1); o.box = Math.min(.7, b.box + .1); o.drone = 0; o.choir = 0; o.heart = -1; }
        MOODS['x' + k + sf] = o;
      });
    });
  })();

  function now() { return ctx ? ctx.currentTime : 0; }
  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 18; comp.ratio.value = 8; comp.attack.value = .004; comp.release.value = .22;
    master = ctx.createGain(); master.gain.value = 0;
    duck = ctx.createGain(); duck.gain.value = 1;
    duck.connect(master); master.connect(comp); comp.connect(ctx.destination);
    /* 2 秒白噪声缓冲 */
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    layers = {};
    /* 雨声：白噪 → 高通 520（去闷）→ 低通 2400（去刺耳嘶声）；低通轻微起伏模拟阵雨，不做高通抽吸 */
    layers.rain = mkNoiseLayer([[['highpass', 520], ['lowpass', 2400]]], 0);
    /* 轻微阵雨起伏：±10% 慢速音量波动，不忽大忽小 */
    layers.rainSwell = ctx.createGain(); layers.rainSwell.gain.value = 0.9;
    {
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.053; lg.gain.value = 0.1; lfo.connect(lg); lg.connect(layers.rainSwell.gain); lfo.start();
    }
    layers.rainF = layers.rain.filters[1] && layers.rain.filters[1][1];
    if (layers.rainF) {
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.041; lg.gain.value = 160; lfo.connect(lg); lg.connect(layers.rainF); lfo.start();
    }
    /* 炉火：低沉棕噪（低通 320），在安全锚中作暖底不抢配乐 */
    layers.fire = mkNoiseLayer([[['lowpass', 320]]], 0);
    /* 低频 drone：F1 + C2 锯齿 + F2 三角 → 低通 170 */
    (function () {
      const g = ctx.createGain(); g.gain.value = 0;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 175; lp.Q.value = 1.2;
      [[43.65, 'sawtooth', .5], [65.41, 'sawtooth', .26], [87.31, 'triangle', .24]].forEach(function (o) {
        const os = ctx.createOscillator(), og = ctx.createGain(); os.type = o[1]; os.frequency.value = o[0]; og.gain.value = o[2]; os.connect(og); og.connect(lp); os.start();
      });
      lp.connect(g); g.connect(duck);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.11; lg.gain.value = 22; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
      layers.drone = { bus: g };
    })();
    /* 幽微和声/铜管感：两个失谐三角波 → 带通 520 */
    (function () {
      const g = ctx.createGain(); g.gain.value = 0;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 1.1;
      [[196, .5, 'triangle'], [207.65, .42, 'triangle'], [98, .3, 'sawtooth']].forEach(function (o) {
        const os = ctx.createOscillator(), og = ctx.createGain(); os.type = o[2]; os.frequency.value = o[0]; og.gain.value = o[1]; os.connect(og); og.connect(bp); os.start();
      });
      bp.connect(g); g.connect(duck);
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.19; lg.gain.value = 120; lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
      layers.choir = { bus: g };
    })();
    /* 八音盒总线 */
    layers.box = { bus: ctx.createGain() };
    layers.box.bus.gain.value = 1;
    const boxLP = ctx.createBiquadFilter(); boxLP.type = 'lowpass'; boxLP.frequency.value = 4200; boxLP.Q.value = 0.4;
    layers.box.gain = ctx.createGain(); layers.box.gain.gain.value = 0;
    layers.box.bus.connect(boxLP); boxLP.connect(layers.box.gain); layers.box.gain.connect(duck);
    layers.box.f = boxLP;
    /* 心跳总线 */
    layers.heart = { bus: ctx.createGain() }; layers.heart.gain = ctx.createGain(); layers.heart.gain.gain.value = 0;
    layers.heart.bus.connect(layers.heart.gain); layers.heart.gain.connect(duck);
    layers.rain.bus.connect(layers.rainSwell); layers.rainSwell.connect(duck); layers.fire.bus.connect(duck);
    layers.rainGain = layers.rain.gain; layers.fireGain = layers.fire.gain;
    return ctx;
  }
  function mkNoiseLayer(filterChains, gain) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const gainN = ctx.createGain(); gainN.gain.value = gain;
    const filters = [];
    (filterChains[0] || []).forEach(function (f) {
      const bq = ctx.createBiquadFilter(); bq.type = f[0]; bq.frequency.value = f[1]; filters.push([bq, bq.frequency]);
    });
    /* 串联：src → 滤镜1 → 滤镜2 → 增益 */
    let node = src;
    filters.forEach(function (f) { node.connect(f[0]); node = f[0]; });
    node.connect(gainN);
    src.start();
    return { bus: gainN, gain: gainN, filters: filters, src: src };
  }
  function ramp(gainNode, v, tc) {
    if (!gainNode) return;
    const t = now();
    gainNode.gain.cancelScheduledValues(t);
    gainNode.gain.setTargetAtTime(Math.max(0.0001, v), t, tc || .35);
  }
  function applyMood(immediate) {
    if (!ctx || !layers || !layers.rainGain || !layers.drone || !layers.choir || !layers.box || !layers.heart) return;
    const base = MOODS[mood] || MOODS.title;
    const tens = Math.max(0, Math.min(5, tension));
    const bossish = mood === 'boss' || mood === 'c2boss' || /^x\d+boss$/.test(mood);
    const drone = Math.min(1, base.drone + (bossish ? 0.12 + bossPhase * .07 : tens * .055));
    const choir = Math.min(1, base.choir + Math.max(0, tens - 1) * .1);
    const heart = (base.heart === 1 || tens >= 3) ? .9 : 0;
    const box = base.box * bedScale;
    const tc = immediate ? .05 : .45;
    ramp(layers.rainGain, base.rain * RAIN_SCALE, tc);
    ramp(layers.fireGain, base.fire * FIRE_SCALE, tc);
    ramp(layers.box.gain, box, tc);
    ramp(layers.drone.bus, drone * bedScale, tc);
    ramp(layers.choir.bus, choir * bedScale, tc);
    ramp(layers.heart.gain, heart * bedScale, tc);
    layers.targets = { rain: base.rain * RAIN_SCALE, fire: base.fire * FIRE_SCALE, box: box, drone: drone * bedScale, choir: choir * bedScale, heart: heart * bedScale };
    lastMood = mood;
  }
  function midiToFreq(n) { return MIDI(n); }

  /* 八音盒单音 */
  function boxNote(n, when, dur, cents, gainMul) {
    if (!ctx || n == null) return;
    const f = midiToFreq(n), det = cents || 0;
    [[1, 'sine', .075], [2.006, 'sine', .022], [4.02, 'triangle', .008], [6.05, 'sine', .003]].forEach(function (pp) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = pp[1]; o.frequency.value = f * pp[0]; o.detune.value = det + (pp[0] > 2 ? (Math.random() * 14 - 7) : 0);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(pp[2] * (gainMul || 1), when + .008);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur * (pp[0] === 1 ? 1.9 : 0.9));
      o.connect(g); g.connect(layers.box.bus); o.start(when); o.stop(when + dur * 2.2);
    });
  }
  function scheduleTick() {
    if (!ctx) return;
    const t = now(), ahead = t + .16;
    const base = MOODS[mood] || MOODS.title;
    const gmx = /^x(\d+)/.exec(mood); const gch = gmx ? Number(gmx[1]) : 0;
    const gDet = { 3: [44, -36, 26, 0], 4: [10, -12], 5: [6], 6: [0], 7: [-20], 8: [4], 9: [-8], 10: [12] }[gch] || null;
    const gBeat = { 3: .86, 4: .9, 5: .8, 6: .78, 7: .84, 8: .98, 9: .92, 10: .8 }[gch] || 1;
    let boxGainTarget = 0;
    if (layers.targets) boxGainTarget = layers.targets.box;
    /* 八音盒 */
    if (boxGainTarget > .01) {
      if (nextBox < t - 1.5) nextBox = t + .05;
      let guard = 0;
      const f3m = mood.indexOf('f3') === 0;
      const f3Ending = f3m && (mood === 'f3dawn' || mood === 'f3stove' || mood === 'f3staff');
      const f3Boss = f3m && (mood === 'f3boss' || mood === 'f3bossintro' || mood === 'f3peak');
      while (nextBox < ahead && guard++ < 8) {
        const si = boxStep % MELODY.length;
        let n = MELODY[si];
        let det = 0;
        const tense = Math.max(tension, mood === 'hook' ? 2 : 0, mood === 'boss' ? 3 : 0);
        /* 《熄炉谣》终局变奏：把第七小节漏掉的那一拍补上，再添一条低三度的和声 */
        if (f3Ending) {
          if (n == null && si === 19) n = 72;
          if (n == null && si === 35) n = 69;
        }
        if (!f3Ending && tense >= 2 && n != null) {
          if (boxStep % 11 === 6) det = 34;
          if (tense >= 3 && boxStep % 7 === 3) det = -26;
          if (mood === 'hook' && (boxStep === 4 || boxStep === 13)) det = 45;
        }
        if (f3Boss && n != null) { det = si % 5 === 2 ? -38 : 6; }
        if (gch && n != null) {
          det = gDet[boxStep % gDet.length];
          if (gch === 3 && (si === 13 || si % 17 === 5)) { nextBox += BEAT * gBeat * .9; boxStep++; continue; }
        }
        if (n != null) {
          let nn = n;
          if (f3Boss) nn = n - 12;
          else if (gch === 7) nn = n - 12;
          else if (gch === 10) nn = si % 2 ? n - 5 : n;
          else if (tense >= 4 && !f3Ending && boxStep % 9 === 0) nn = n - 12;
          const gGain = gch === 9 ? .74 : gch === 3 ? .82 : 1;
          boxNote(nn, nextBox, BEAT * (f3Ending ? 1.05 : .82), det, (mood === 'title' ? 1.05 : f3Ending ? 1.0 : .95) * gGain);
          /* 各章专属音色层：回声 / 晶片琶音 / 钟摆泛音 / 井底低八度 / 温室三度 / 地窖小二度 / 炉塔五度 */
          if (gch === 4) boxNote(nn - 12, nextBox + .24, BEAT * .7, 0, .32);
          else if (gch === 5) { boxNote(nn + 7, nextBox + .1, BEAT * .5, 0, .36); boxNote(nn + 12, nextBox + .2, BEAT * .45, 0, .3); }
          else if (gch === 6 && si % 3 === 0) boxNote(nn + 12, nextBox, BEAT * .3, -18, .3);
          else if (gch === 7 && si % 4 === 0) boxNote(nn - 12, nextBox + .04, BEAT * 1.5, -6, .5);
          else if (gch === 8) boxNote(nn + 4, nextBox + .03, BEAT * .9, 0, .3);
          else if (gch === 9 && si % 6 === 0) boxNote(nn - 1, nextBox + .02, BEAT * .8, -10, .26);
          else if (gch === 10 && si % 2 === 0) boxNote(nn + 7, nextBox, BEAT * .4, -24, .38);
          if (f3Ending) {
            boxNote(nn - 3, nextBox + .02, BEAT * 1.1, -4, .46);
            if (si % 6 === 0) boxNote(nn + 12, nextBox + .05, BEAT * 1.4, 0, .3);
          }
          if (f3Boss && si % 4 === 2) boxNote(nn - 6, nextBox, BEAT * .7, -12, .58);
        }
        nextBox += BEAT * (mood === 'hook' ? 1.12 : f3Ending ? 1.16 : f3Boss ? .86 : 1) * (gch ? gBeat : 1);
        boxStep++;
      }
    } else {
      nextBox = Math.max(nextBox, t + .15);
    }
    /* 心跳 */
    let hT = (layers.targets && layers.targets.heart) || 0;
    if (hT > .02) {
      if (nextHeart < t - 1) nextHeart = t + .25;
      const isB = mood === 'boss' || /boss$/.test(mood);
      const interval = isB ? (0.86 - Math.min(3, Math.max(0, parseInt(bossPhase, 10))) * .1 - (tension >= 4 ? .08 : 0)) : (tension >= 4 ? .55 : .82);
      let guard2 = 0;
      while (nextHeart < ahead && guard2++ < 6) { thump(nextHeart, .95); thump(nextHeart + .19, .62); nextHeart += interval; }
    } else nextHeart = Math.max(nextHeart, t + .2);
    /* 炉火噼啪 */
    const fireOn = layers.targets && layers.targets.fire > .02;
    if (fireOn && t > nextCrackle) {
      crackle(t + Math.random() * .08, layers.targets.fire);
      nextCrackle = t + .09 + Math.random() * .34;
    }
  }
  function thump(when, amp) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(66, when); o.frequency.exponentialRampToValueAtTime(36, when + .14);
    g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(.3 * amp, when + .014); g.gain.exponentialRampToValueAtTime(.0001, when + .26);
    o.connect(g); g.connect(layers.heart.bus); o.start(when); o.stop(when + .3);
    const o2 = ctx.createOscillator(), g2 = ctx.createGain();
    o2.type = 'sine'; o2.frequency.setValueAtTime(98, when); o2.frequency.exponentialRampToValueAtTime(48, when + .07);
    g2.gain.setValueAtTime(.0001, when); g2.gain.exponentialRampToValueAtTime(.07 * amp, when + .008); g2.gain.exponentialRampToValueAtTime(.0001, when + .1);
    o2.connect(g2); g2.connect(layers.heart.bus); o2.start(when); o2.stop(when + .12);
  }
  function crackle(when, fireLevel) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900 + Math.random() * 2300; bp.Q.value = 2.2;
    const g = ctx.createGain(); const dur = .02 + Math.random() * .05;
    g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime((.05 + Math.random() * .11) * fireLevel * .85, when + .004); g.gain.exponentialRampToValueAtTime(.0001, when + dur);
    src.connect(bp); bp.connect(g); g.connect(layers.fire.bus); src.start(when, Math.random() * 1.5, dur + .05);
  }

  /* 解锁：必须由用户手势调用；任何失败都不影响游戏继续 */
  function safeResume() {
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) { /* 忽略 */ }
  }
  A.unlock = function () {
    const c = ensure();
    if (!c) return false;
    const go = function () {
      safeResume();
      if (!unlocked) {
        unlocked = true;
        A.setVolume(vol); A.setMuted(muted);
        applyMood(true);
        nextBox = c.currentTime + .2;
        if (!schedTimer) schedTimer = setInterval(scheduleTick, 70);
      }
    };
    go();
    return true;
  };
  /* 微信切后台 / 来电 / 切回前台：恢复被系统挂起的音频，不抛错 */
  try {
    document.addEventListener('visibilitychange', function () { if (!document.hidden && unlocked) safeResume(); });
    window.addEventListener('pageshow', function () { if (unlocked) safeResume(); });
    window.addEventListener('focus', function () { if (unlocked) safeResume(); });
  } catch (e) { /* 忽略 */ }
  A.safeResume = safeResume;
  A.isUnlocked = function () { return !!ctx && unlocked; };
  A.setMuted = function (m) {
    muted = !!m;
    if (master && ctx) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(muted ? 0.0001 : Math.max(0.0001, vol * .9), t, .05); }
    if (H.narr && H.narr.applySettings) { try { H.narr.applySettings(); } catch (e) { /* 旁白不影响主音频 */ } }
    if (H.music && H.music.setMaster) { try { H.music.setMaster(muted, vol); } catch (e) {} }
    return muted;
  };
  A.isMuted = function () { return muted; };
  A.setVolume = function (v) {
    vol = Math.max(0, Math.min(1, Number(v) || 0));
    if (master && ctx && !muted) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(vol * .9, t, .05); }
    if (H.narr && H.narr.applySettings) { try { H.narr.applySettings(); } catch (e) { /* 旁白不影响主音频 */ } }
    if (H.music && H.music.setMaster) { try { H.music.setMaster(muted, vol); } catch (e) {} }
    return vol;
  };
  A.getVolume = function () { return vol; };
  A.hasMood = function (m) { return !!MOODS[m]; };
  A.ctxState = function () { return ctx ? ctx.state : ''; };
  A.currentTime = function () { return now(); };
  /* 独立 BGM 层启用时，把程序化乐句层压低避免叠奏浑浊；保留雨/火/全部音效 */
  A.setBedScale = function (k) {
    bedScale = Math.max(0, Math.min(1, Number(k)));
    applyMood(false);
    return bedScale;
  };
  A.setMood = function (m, opts) {
    opts = opts || {};
    if (!MOODS[m]) m = 'title';
    mood = m;
    if (opts.tension !== undefined) tension = Number(opts.tension) || 0;
    if (opts.phase !== undefined) bossPhase = Number(opts.phase) || 0;
    applyMood(false);
    if (H.music && H.music.setMood) { try { H.music.setMood(m, opts); } catch (e) {} }
  };
  A.setTension = function (n) { tension = Number(n) || 0; applyMood(false); };
  A.setPhase = function (n) { bossPhase = Number(n) || 0; applyMood(false); };
  A.cap = function (text) {
    const el = document.getElementById('soundcap'); if (!el) return;
    if (!text) { el.classList.remove('on'); return; }
    el.textContent = text; el.classList.add('on');
    clearTimeout(capTimer); capTimer = setTimeout(function () { el.classList.remove('on'); }, 4200);
  };
  A.silence = function (ms) {
    if (H.music && H.music.hit) { try { H.music.hit(ms); } catch (e) {} }
    if (!ctx || !duck) return;
    const t = ctx.currentTime, sec = Math.max(.05, (ms || 600) / 1000);
    duck.gain.cancelScheduledValues(t);
    duck.gain.setValueAtTime(duck.gain.value, t);
    duck.gain.linearRampToValueAtTime(.0001, t + .025);
    duck.gain.setValueAtTime(.0001, t + sec);
    duck.gain.linearRampToValueAtTime(1, t + sec + .5);
  };

  /* ───────── 一次性音效 ───────── */
  function noise(when, dur, type, f0, f1, gain, Q) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const flt = ctx.createBiquadFilter(); flt.type = type || 'bandpass'; flt.frequency.setValueAtTime(f0, when);
    if (f1 && f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), when + dur);
    flt.Q.value = Q || 1;
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, when); g.gain.exponentialRampToValueAtTime(gain, when + Math.min(.04, dur * .2)); g.gain.exponentialRampToValueAtTime(.0001, when + dur);
    src.connect(flt); flt.connect(g); g.connect(duck); src.start(when, Math.random() * 1.2, dur + .05);
  }
  function tone(when, type, f0, f1, dur, gain, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f0, when);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), when + dur);
    g.gain.setValueAtTime(.0001, when); g.gain.exponentialRampToValueAtTime(gain, when + Math.min(.03, dur * .15)); g.gain.exponentialRampToValueAtTime(.0001, when + dur);
    o.connect(g); g.connect(dest || duck); o.start(when); o.stop(when + dur + .05);
  }
  A.sfx = function (name, opt) {
    if (!ctx || !unlocked) return false;
    opt = opt || {};
    const t = ctx.currentTime + .01;
    switch (name) {
      case 'ui': tone(t, 'triangle', 520, 380, .09, .07); noise(t, .04, 'highpass', 2000, 2000, .02); break;
      case 'page': noise(t, .28, 'highpass', 2600, 1700, .07, .7); noise(t + .1, .2, 'bandpass', 1200, 800, .05, 1.2); break;
      case 'knock': for (let i = 0; i < 3; i++) { tone(t + i * .34, 'sine', 120, 62, .22, .2); noise(t + i * .34, .06, 'lowpass', 380, 220, .12); } break;
      case 'lowknock': for (let i = 0; i < 3; i++) { tone(t + i * .42, 'sine', 78, 44, .34, .24); noise(t + i * .42, .08, 'lowpass', 240, 160, .12); } break;
      case 'scratch': noise(t, 1.1, 'bandpass', 1500, 750, .13, 5); tone(t, 'sawtooth', 150, 92, 1.1, .035); noise(t + .18, .8, 'highpass', 3200, 2400, .04, 2); break;
      case 'pour': noise(t, .65, 'bandpass', 850, 2500, .11, 2.2); tone(t, 'sine', 720, 480, .3, .03); break;
      case 'spray': noise(t, .38, 'highpass', 3200, 1900, .12, 1.4); tone(t, 'triangle', 260, 180, .07, .06); break;
      case 'fizz': noise(t, 1.25, 'bandpass', 2600, 4200, .065, 1.2); for (let i = 0; i < 16; i++) tone(t + Math.random() * 1.05, 'sine', 700 + Math.random() * 1600, 1000 + Math.random() * 1800, .06, .022); break;
      case 'bubble': for (let i = 0; i < 7; i++) tone(t + i * .07, 'sine', 500 + Math.random() * 500, 900 + Math.random() * 700, .07, .045); break;
      case 'wrong': tone(t, 'sine', 150, 92, .28, .22); tone(t + .02, 'sawtooth', 196, 185, .22, .04); noise(t, .09, 'lowpass', 420, 220, .1); break;
      case 'thud': tone(t, 'sine', 96, 58, .24, .15); noise(t, .07, 'lowpass', 360, 200, .06); break;
      case 'chime': [74, 77, 81, 86].forEach(function (n, i) { boxNote(n + 12, t + i * .12, .55, 0, 1.3); }); noise(t, .5, 'highpass', 6200, 7200, .022); break;
      case 'warm': [62, 69, 74, 78].forEach(function (n, i) { boxNote(n, t + i * .09, .7, 0, 1.0); }); break;
      case 'spark': [81, 86].forEach(function (n, i) { boxNote(n, t + i * .1, .4, 8, 1.1); }); break;
      case 'sting': noise(t, .22, 'highpass', 4200, 1800, .12, 1); [1200, 1450, 1720].forEach(function (f) { tone(t, 'sawtooth', f, f * .55, .36, .03); }); tone(t, 'sine', 86, 45, .5, .3); break;
      case 'boom': tone(t, 'sine', 86, 30, .8, .55); noise(t, .5, 'lowpass', 280, 90, .32); break;
      case 'scare':
        noise(t, .38, 'highpass', 2800, 900, .2, .8);
        [880, 1320, 1760].forEach(function (f) { tone(t, 'sawtooth', f, f * .32, .55, .045); });
        tone(t, 'sine', 96, 28, 1.05, .62); noise(t, .7, 'lowpass', 620, 90, .35);
        noise(t + .03, .5, 'bandpass', 2200, 600, .13, 4);
        break;
      case 'jump_heavy':
        noise(t, .26, 'highpass', 5200, 1300, .26, .8);
        [1040, 1370, 1730, 2210].forEach(function (f) { tone(t, 'sawtooth', f, f * .45, .42, .05); });
        tone(t, 'sine', 106, 30, .88, .6); noise(t, .6, 'lowpass', 680, 90, .32);
        tone(t + .05, 'sine', 4200, 3500, .85, .045);
        noise(t + .02, .42, 'bandpass', 2400, 700, .12, 4);
        break;
      case 'jump_mid':
        noise(t, .2, 'highpass', 3800, 1200, .2, .9);
        [880, 1170].forEach(function (f) { tone(t, 'sawtooth', f, f * .5, .3, .04); });
        tone(t, 'sine', 98, 34, .55, .44); noise(t, .35, 'lowpass', 520, 110, .2);
        tone(t + .04, 'sine', 3200, 2700, .45, .026);
        break;
      case 'jump_light':
        noise(t, .16, 'bandpass', 1700, 620, .16, 2.5);
        tone(t, 'triangle', 220, 130, .18, .065);
        noise(t + .05, .22, 'highpass', 4200, 2200, .05, 1.2);
        break;
      case 'phase':
        tone(t, 'sawtooth', 43, 43, 1.7, .13); tone(t, 'sawtooth', 65, 65, 1.7, .08); tone(t, 'triangle', 131, 98, 1.4, .09);
        noise(t, 1.5, 'lowpass', 360, 110, .12); noise(t + .15, .8, 'bandpass', 2400, 700, .06, 3);
        break;
      case 'hitAcid': noise(t, .9, 'bandpass', 2400, 3600, .1, 1.5); for (let i = 0; i < 12; i++) tone(t + Math.random() * .7, 'sine', 600 + Math.random() * 1300, 900 + Math.random() * 1800, .07, .035); tone(t, 'sine', 96, 48, .45, .3); break;
      case 'hitCopper': tone(t, 'triangle', 300, 190, .5, .12); noise(t, .5, 'bandpass', 1100, 520, .09, 3); tone(t + .05, 'sine', 84, 46, .5, .26); for (let i = 0; i < 6; i++) tone(t + i * .06, 'sine', 380 + i * 42, 280 + i * 30, .25, .05); break;
      case 'hitIron': noise(t, .8, 'bandpass', 1300, 520, .13, 2.4); tone(t, 'sine', 110, 48, .6, .32); [196, 247, 294].forEach(function (f, i) { tone(t + .08 + i * .07, 'triangle', f, f * .66, .5, .06); }); break;
      case 'hurt': tone(t, 'sine', 90, 38, .55, .4); noise(t, .35, 'lowpass', 420, 160, .16); [196, 185].forEach(function (f) { tone(t, 'sawtooth', f, f * .9, .3, .035); }); break;
      case 'lampOut': noise(t, .55, 'lowpass', 1400, 120, .16); tone(t, 'sine', 240, 50, .6, .14); A.silence(900); break;
      case 'lampOn': noise(t, .5, 'bandpass', 300, 1800, .09, 1.2); [62, 69, 74].forEach(function (n, i) { boxNote(n, t + .15 + i * .1, .6, 0, 1); }); break;
      case 'whisper': noise(t, 1.2, 'bandpass', 900, 1500, .05, 5); noise(t + .25, .9, 'bandpass', 1600, 800, .035, 6); break;
      case 'dawn': [50, 57, 62, 66, 69].forEach(function (n, i) { boxNote(n + 12, t + i * .18, .8, 0, .9); }); noise(t, 2.2, 'bandpass', 500, 1800, .035, 1.5); break;
      case 'thunder': noise(t, 2.2, 'lowpass', 140, 60, .24); tone(t, 'sine', 52, 30, 1.8, .18); break;
      case 'bell': [820, 1230, 1640, 2460].forEach(function (f, i) { tone(t, 'sine', f, f * .995, 1.6 - i * .2, .05 / (i + 1)); }); break;
      case 'steam': noise(t, .95, 'highpass', 5200, 1800, .16, .9); noise(t + .05, .7, 'bandpass', 2400, 900, .08, 1.6); tone(t, 'sine', 120, 60, .5, .14); break;
      case 'gush': noise(t, .8, 'bandpass', 700, 1900, .15, 1.8); tone(t, 'sine', 180, 90, .3, .08); break;
      case 'rumble': tone(t, 'sine', 46, 28, 1.4, .3); noise(t, 1.3, 'lowpass', 220, 70, .2); break;
      /* ── 终章 ── */
      case 'coal':
        /* CO 抢氧：一串闷响往下压，铁锈壳“咔”地落下来 */
        noise(t, .55, 'lowpass', 820, 150, .2); tone(t, 'sine', 168, 62, .55, .24);
        [392, 330, 262].forEach(function (f, i) { tone(t + .06 + i * .08, 'triangle', f, f * .6, .34, .06); });
        noise(t + .28, .5, 'bandpass', 2600, 1200, .07, 2.4);
        break;
      case 'sand':
        /* 湿沙盖下去：火被闷住，只剩一口气 */
        noise(t, .95, 'bandpass', 1100, 260, .17, 1.1); noise(t + .1, .8, 'lowpass', 420, 120, .16);
        tone(t, 'sine', 104, 44, .7, .22); tone(t + .3, 'sine', 320, 180, .3, .04);
        break;
      case 'blue':
        /* 供足氧气：蓝焰“呼”地窜起来 */
        noise(t, .45, 'highpass', 2400, 6200, .11, .8);
        tone(t, 'sawtooth', 180, 360, .32, .05); tone(t, 'sine', 84, 40, .5, .32);
        [74, 78, 81, 86, 90].forEach(function (n, i) { boxNote(n + 12, t + i * .07, .6, 0, 1.15); });
        noise(t + .2, .6, 'bandpass', 3200, 1600, .06, 1.6);
        break;
      case 'glow': [62, 66, 69, 74, 78, 81].forEach(function (n, i) { boxNote(n, t + i * .12, .9, 0, .9); }); noise(t, 1.6, 'highpass', 4200, 5200, .03); break;
      case 'ember':
        noise(t, .28, 'bandpass', 1900, 900, .08, 2.2); tone(t, 'sine', 240, 120, .18, .06); tone(t + .1, 'sine', 150, 80, .2, .05);
        break;
      /* 错答即死：玻璃炸裂 + 低吼下坠 + 灯丝断掉 */
      case 'death':
        noise(t, .3, 'highpass', 5600, 1300, .32, .8);
        noise(t + .03, .5, 'bandpass', 2800, 900, .16, 3);
        tone(t, 'sawtooth', 150, 36, .8, .14); tone(t + .02, 'sine', 120, 26, 1.3, .62);
        noise(t + .06, .95, 'lowpass', 640, 70, .4);
        [1760, 2280, 2910].forEach(function (f) { tone(t + .04, 'square', f, f * .38, .3, .028); });
        tone(t + .55, 'sine', 56, 28, 1.6, .3);
        noise(t + .6, .7, 'bandpass', 700, 240, .14, 1.4);
        A.silence(1500);
        break;
      default: tone(t, 'triangle', 440, 360, .08, .05);
    }
    return true;
  };
  A.state = function () {
    return { ctx: ctx ? ctx.state : 'none', unlocked: unlocked, muted: muted, vol: vol, mood: mood, tension: tension, bossPhase: bossPhase, targets: layers && layers.targets, boxStep: boxStep };
  };
  /* 只读分轨能量探针：挂接 AnalyserNode 抽头，不改变任何声音走向；用于声部平衡实测 */
  let probes = null;
  function tap(node) {
    const an = ctx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0;
    node.connect(an);
    /* 挂一个静音出口，保证 AnalyserNode 被渲染图拉取（否则读数恒为 0） */
    const sink = ctx.createGain(); sink.gain.value = 0.000001; an.connect(sink); sink.connect(ctx.destination);
    const buf = new Float32Array(an.fftSize);
    return function () {
      an.getFloatTimeDomainData(buf);
      let sum = 0, peak = 0;
      for (let i = 0; i < buf.length; i++) { const v = buf[i]; sum += v * v; if (Math.abs(v) > peak) peak = Math.abs(v); }
      return { rms: Math.sqrt(sum / buf.length), peak: peak };
    };
  }
  A.probe = function () {
    if (!ensure()) return null;
    if (!probes) probes = {
      rain: tap(layers.rainSwell), fire: tap(layers.fire.bus), box: tap(layers.box.gain),
      drone: tap(layers.drone.bus), choir: tap(layers.choir.bus), heart: tap(layers.heart.gain),
      duck: tap(duck), master: tap(comp)
    };
    const out = { gains: { master: master.gain.value, duck: duck.gain.value }, layers: {} };
    Object.keys(probes).forEach(function (k) { out.layers[k] = probes[k](); });
    out.gains.rain = layers.rain.gain.gain.value;
    out.gains.fire = layers.fire.gain.gain.value;
    out.gains.box = layers.box.gain.gain.value;
    out.gains.drone = layers.drone.bus.gain.value;
    out.gains.choir = layers.choir.bus.gain.value;
    out.gains.heart = layers.heart.gain.gain.value;
    out.filters = { rainHP: layers.rain.filters[0][1].value, rainLP: layers.rain.filters[1][1].value };
    return out;
  };
  A.melody = MELODY;
  A.BEAT = BEAT;
})();
