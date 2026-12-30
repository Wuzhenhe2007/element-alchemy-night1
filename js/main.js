/* 元素炼金屋 · 十二夜完整版（序章 + 第一至十章 + 终章《第七页 · 最后一夜》）—— 流程状态机、存档、章节路由与第一章解谜、Boss
   序章见 ch-p0.js，第二章见 ch-c2.js / ch-c2-boss.js，第三至十章见 eng-ch.js / eng-boss.js，终章见 ch-f3.js / ch-f3-boss.js / ch-fin.js；本文件通过 H.core / H.scenes / H.guides 与它们衔接 */
(function () {
  const H = window.HORROR, D = H.data, A = H.art, audio = H.audio, U = H.ui;
  const $ = U.$, $$ = U.$$;
  const SAVEKEY = D.saveKey;
  const MAX_NOTES = Object.keys(D.notes).length, MAX_CLUES = D.clueOrder.length;

  let S = null, gen = 0, timers = [], bossBusy = false;

  /* ───────── 存档 ───────── */
  function defaultState() {
    return {
      v: 1,
      step: 'title',
      atTitle: true,
      chapter: 0,            /* 当前所在章：0 序章 / 1..10 第一至十章 / 11 终章 */
      unlocked: [0],         /* 已解锁的章（可从标题重看 / 重走） */
      sub: {},
      flags: {},
      notes: [],
      clues: [],
      gate: [],
      ruleMatched: [],
      ruleRev: false,
      stats: { wrong: 0, hints: 0, t0: Date.now(), hitsOk: 0, wrongBoss: 0, deaths: 0, chDeaths: {} },
      settings: { muted: false, vol: 0.7, flash: true, narr: true, bgm: true, bgmVol: 0.62 },
      guide: { off: false, seen: {} },
      deathPending: null,    /* 死亡后等待重来：{ch, kind, cause, lesson, at} */
      chBase: null,          /* 进入本章时的基线快照（重来本章 / 死亡重置用） */
      replay: null,          /* 从章节列表重玩时的回退快照：{ch, back, at} */
      q: { v: (D.questVersion || 'c19'), labs: {}, reacts: {} },   /* 主线任务引擎：已触发的揭示 / 配对反应记录（进度由 S.step/S.sub 实时推导） */
      done: false
    };
  }
  function normalize(o) {
    const d = defaultState();
    const s = Object.assign({}, d, o);
    s.settings = Object.assign({}, d.settings, o.settings || {});
    s.stats = Object.assign({}, d.stats, o.stats || {});
    s.sub = o.sub && typeof o.sub === 'object' ? o.sub : {};
    s.flags = o.flags && typeof o.flags === 'object' ? o.flags : {};
    s.notes = Array.isArray(o.notes) ? o.notes.filter(function (k) { return !!D.notes[k]; }) : [];
    s.clues = Array.isArray(o.clues) ? o.clues.filter(function (k) { return !!D.clues[k]; }) : [];
    s.gate = Array.isArray(o.gate) ? o.gate.filter(function (k) { return D.hotspots.some(function (h) { return h.id === k; }); }) : [];
    s.ruleMatched = Array.isArray(o.ruleMatched) ? o.ruleMatched.filter(function (k) { return ['lamp', 'lock', 'paper', 'mirror'].indexOf(k) >= 0; }) : [];
    const dg = o.guide && typeof o.guide === 'object' ? o.guide : {};
    s.guide = {
      off: !!dg.off,
      seen: dg.seen && typeof dg.seen === 'object' ? Object.assign({}, dg.seen) : {}
    };
    s.stats.t0 = Number(s.stats.t0) || Date.now();
    s.settings.vol = Math.max(0, Math.min(1, Number(s.settings.vol)));
    if (isNaN(s.settings.vol)) s.settings.vol = 0.7;
    s.settings.bgm = s.settings.bgm !== false;
    const bv = Number(s.settings.bgmVol);
    s.settings.bgmVol = isNaN(bv) ? 0.62 : Math.max(0, Math.min(1, bv));
    /* ── 章节字段与旧档迁移（v1935 单章档 / c3 三段档 / f3 草稿档 → 十二夜完整版） ── */
    const KNOWN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const oldStep = String(o.step || '');
    const xm = /^x(\d+)_/.exec(oldStep);
    const isNewStep = /^p0_/.test(oldStep) || /^c2_/.test(oldStep) || /^f3_/.test(oldStep) || oldStep === 'ch1_card' || !!xm;
    if (KNOWN.indexOf(Number(o.chapter)) >= 0) s.chapter = Number(o.chapter);
    else if (xm) s.chapter = Number(xm[1]);
    else if (/^f3_/.test(oldStep)) s.chapter = 11;
    else if (/^c2_/.test(oldStep)) s.chapter = 2;
    else if (/^p0_/.test(oldStep)) s.chapter = 0;
    else if (o.flags && (o.flags.finalDone || (o.flags.chDone && Object.keys(o.flags.chDone).length))) {
      const doneKs = Object.keys(o.flags.chDone || {}).map(Number).filter(function (k) { return k >= 3 && k <= 10; });
      s.chapter = o.flags.finalDone ? 11 : (doneKs.length ? Math.min(10, Math.max.apply(null, doneKs)) : 3);
    } else if (o.flags && (o.flags.c2Done || o.flags.c2Done === false)) s.chapter = 2;
    else if (o.flags && o.flags.ch1Done) s.chapter = 2;
    else if (o.flags && o.flags.p0Done) s.chapter = 1;
    else if (oldStep && oldStep !== 'title') s.chapter = 1;   /* 旧档里的 prologue/explore/.../done 都是第一章 */
    else s.chapter = 0;
    if (!s.flags.chDone || typeof s.flags.chDone !== 'object') s.flags.chDone = {};
    let un = Array.isArray(o.unlocked) ? o.unlocked.map(Number).filter(function (k) { return KNOWN.indexOf(k) >= 0; }) : null;
    if (!un || !un.length) {
      un = [0];
      if (s.chapter >= 1 || (o.flags && o.flags.p0Done)) un.push(1);
      if (oldStep === 'done' || /^c2_/.test(oldStep) || /^f3_/.test(oldStep) || (o.flags && (o.flags.ch1Done || o.flags.c2Done))) un.push(2);
      if (/^f3_/.test(oldStep) || (o.flags && (o.flags.c2Done || o.flags.finalDone))) un.push(3);
    }
    if (un.indexOf(0) < 0) un.push(0);
    /* c3 三段档：终章钩子走完只算「第二章通关」——确保第三章解锁，但绝不当成全部通关 */
    if ((o.flags && o.flags.c2Done) || oldStep === 'c2_end') {
      s.flags.c2Done = true;
      if (un.indexOf(3) < 0) un.push(3);
    }
    /* 第三至十章：通关记录决定解锁；在玩的那一章也保证解锁 */
    if (s.chapter >= 3 && s.chapter <= 10) { if (un.indexOf(s.chapter) < 0) un.push(s.chapter); }
    Object.keys(s.flags.chDone).forEach(function (k) {
      const n = Number(k);
      if (n >= 3 && n <= 10 && s.flags.chDone[k]) { if (un.indexOf(n) < 0) un.push(n); if (n + 1 <= 11 && un.indexOf(n + 1) < 0) un.push(n + 1); }
    });
    /* f3 草稿档（未发布）：视作已经把第三至十章走完、直接进入终章草稿 */
    if (/^f3_/.test(oldStep) || (o.flags && o.flags.finalDone)) {
      [3, 4, 5, 6, 7, 8, 9, 10].forEach(function (k) { s.flags.chDone[k] = true; if (un.indexOf(k) < 0) un.push(k); });
      if (un.indexOf(11) < 0) un.push(11);
    }
    s.unlocked = un.filter(function (k, i) { return un.indexOf(k) === i; }).sort(function (a, b) { return a - b; });
    /* 永久解锁名单（独立键）：旧档里此前已通关的章，升级时并入永久可重玩名单并补进 unlocked */
    if (H.chaps && H.chaps.mergeUnlocked) { try { s.unlocked = H.chaps.mergeUnlocked(s.unlocked); } catch (e) {} }
    if (!s.settings || typeof s.settings !== 'object') s.settings = {};
    if (s.settings.narr === undefined) s.settings.narr = true;
    s.settings.narr = s.settings.narr !== false;
    if (s.settings.bgm === undefined) s.settings.bgm = true;
    s.settings.bgm = s.settings.bgm !== false;
    const _bv = Number(s.settings.bgmVol);
    s.settings.bgmVol = isNaN(_bv) ? 0.62 : Math.max(0, Math.min(1, _bv));
    if (!s.stats.chDeaths || typeof s.stats.chDeaths !== 'object') s.stats.chDeaths = {};
    s.stats.deaths = Number(s.stats.deaths) || 0;
    if (o.chBase && typeof o.chBase === 'object' && typeof o.chBase.ch === 'number' && o.chBase.ch >= 0 && o.chBase.ch <= 11) {
      const b = o.chBase;
      s.chBase = { ch: b.ch, notes: Array.isArray(b.notes) ? b.notes.slice() : [], clues: Array.isArray(b.clues) ? b.clues.slice() : [], gate: Array.isArray(b.gate) ? b.gate.slice() : [], ruleMatched: Array.isArray(b.ruleMatched) ? b.ruleMatched.slice() : [], ruleRev: !!b.ruleRev, wrong: Number(b.wrong) || 0, hints: Number(b.hints) || 0 };
    } else s.chBase = null;
    s.deathPending = (o.deathPending && typeof o.deathPending === 'object' && typeof o.deathPending.ch === 'number') ? { ch: o.deathPending.ch, at: Number(o.deathPending.at) || 0, kind: o.deathPending.kind || '', cause: String(o.deathPending.cause || ''), lesson: String(o.deathPending.lesson || '') } : null;
    s.replay = (o.replay && typeof o.replay === 'object' && o.replay.back && typeof o.replay.back === 'object') ? { ch: Number(o.replay.ch) || 0, at: Number(o.replay.at) || 0, back: o.replay.back } : null;
    /* 主线任务记录（c19）：保留已触发的揭示 / 配对反应；旧档没有就新建 */
    const oq = (o.q && typeof o.q === 'object') ? o.q : {};
    s.q = {
      v: D.questVersion || 'c19',
      labs: (oq.labs && typeof oq.labs === 'object') ? Object.assign({}, oq.labs) : {},
      reacts: (oq.reacts && typeof oq.reacts === 'object') ? Object.assign({}, oq.reacts) : {}
    };
    if (oq.ch !== undefined) s.q.ch = Number(oq.ch) || 0;
    if (typeof oq.id === 'string') s.q.id = oq.id;
    if (typeof oq.step === 'string') s.q.step = oq.step;
    if (typeof oq.goal === 'string') s.q.goal = oq.goal;
    if (typeof oq.next === 'string') s.q.next = oq.next;
    if (oq.prog && typeof oq.prog === 'object') s.q.prog = { d: Number(oq.prog.d) || 0, t: Number(oq.prog.t) || 0 };
    if (oq.done !== undefined) s.q.done = !!oq.done;
    if (oq.completed !== undefined) s.q.completed = Number(oq.completed) || 0;
    /* done 只属于「十二夜全部通关」（flags.finalDone）；其余旧档的 done=true 一律降级迁移 */
    if (s.flags.finalDone) {
      [3, 4, 5, 6, 7, 8, 9, 10].forEach(function (k) { s.flags.chDone[k] = true; });
      s.done = true;
      for (let k = 0; k <= 11; k++) if (s.unlocked.indexOf(k) < 0) s.unlocked.push(k);
      s.unlocked.sort(function (a, b) { return a - b; });
    } else {
      s.done = false;
      /* 更早的 v1935 单章档：done=true 只代表第一章通关 */
      if (o.done && !(o.flags && (o.flags.c2Done || o.flags.chDone && Object.keys(o.flags.chDone).length)) && !/^c2_/.test(oldStep) && !/^f3_/.test(oldStep) && !xm) s.flags.ch1Done = true;
    }
    return s;
  }
  function load() {
    try {
      const raw = localStorage.getItem(SAVEKEY);
      if (!raw) return null;
      const o = JSON.parse(raw);
      if (!o || o.v !== 1) return null;
      return normalize(o);
    } catch (e) { return null; }
  }
  function save() {
    if (!S) return;
    /* 主线任务引擎：按当前状态刷新 S.q 与顶部任务条（内部不再回调 save，避免递归） */
    if (H.quest && H.quest.apply) { try { H.quest.apply(S); } catch (e) { /* 任务条异常不影响存档 */ } }
    /* 已通关 → 永久可重玩名单（独立键 element-alchemy-permanent-clears，只增不减） */
    if (H.chaps && H.chaps.sync) { try { H.chaps.sync(S); } catch (e) {} }
    if (H.music && H.music.applySettings) { try { H.music.applySettings(S.settings); } catch (e) {} }
    try { localStorage.setItem(SAVEKEY, JSON.stringify(S)); } catch (e) { /* 隐私模式下忽略 */ }
  }

  /* ───────── 计时器（切场景即清） ───────── */
  function later(fn, ms) {
    const g = gen;
    const id = setTimeout(function () {
      timers = timers.filter(function (t) { return t !== id; });
      if (g !== gen) return;
      fn();
    }, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  /* ───────── 声音 ───────── */
  function unlockAudio() {
    if (!audio.isUnlocked()) {
      try {
        audio.unlock();
        audio.setVolume(S.settings.vol);
        audio.setMuted(S.settings.muted);
      } catch (e) { /* 忽略 */ }
    }
    /* 恐怖旁白：首次手势后解锁；开关跟随偏好设置 */
    if (H.narr) {
      try { H.narr.setEnabled(S.settings.narr !== false); H.narr.unlock(); } catch (e) {}
    }
    /* 原创恐怖配乐层：首次手势后启动，设置同步 */
    if (H.music) {
      try {
        H.music.unlock();
        H.music.setMaster(S.settings.muted, S.settings.vol);
        H.music.applySettings(S.settings);
      } catch (e) {}
    }
  }

  /* ───────── 手记 / 线索 ───────── */
  function addNotes(keys) {
    const added = [];
    keys.forEach(function (k) {
      if (D.notes[k] && S.notes.indexOf(k) < 0) { S.notes.push(k); added.push(k); }
    });
    if (!added.length) return added;
    save();
    U.markNewNote(); U.syncHud();
    audio.sfx('page');
    U.toast('手记 +' + added.length + ' · ' + added.map(function (k) { return '《' + D.notes[k].title + '》'; }).join(' '), 3000);
    if ($('#book').classList.contains('on')) U.renderBook();
    return added;
  }
  function addNote(k) { return addNotes([k]); }
  function addClue(k) {
    if (!D.clues[k] || S.clues.indexOf(k) >= 0) return false;
    S.clues.push(k);
    save();
    U.syncHud();
    audio.sfx('page');
    U.toast('线索 +1 · ' + D.clues[k], 2800);
    if ($('#book').classList.contains('on')) { U.renderBook(); }
    return true;
  }

  /* ───────── 新手引导：每次只教当前这一步，做完动作立刻收起；手记底部可重看 ───────── */
  function guideState() {
    if (!S.guide || typeof S.guide !== 'object') S.guide = { off: false, seen: {} };
    if (!S.guide.seen || typeof S.guide.seen !== 'object') S.guide.seen = {};
    return S.guide;
  }
  function guideMark(key) {
    if (!S || !key) return;
    guideState().seen[key] = true;
    save();
  }
  function guideBlocked() {
    return !!(U.dlgOn() || $('#inspect').classList.contains('on') || $('#book').classList.contains('on') || $('#modal').classList.contains('on'));
  }
  function guideCandidate() {
    const g = guideState();
    if (g.off || !S || S.atTitle) return null;
    const sub = S.sub || {};
    /* 序章 / 第二章场景注册的引导（返回 undefined 表示不归它管，继续走第一章旧逻辑；null 表示明确不给提示） */
    if (Array.isArray(H.guides) && H.guides.length) {
      const blockedNow = guideBlocked();
      for (let i = 0; i < H.guides.length; i++) {
        let r;
        try { r = H.guides[i](S, g, blockedNow); } catch (e) { r = undefined; }
        if (r === undefined) continue;
        if (!r) return null;
        if (blockedNow && S.step !== 'p0_intro') return null;   /* 对话 / 细看 / 手记 / 弹窗打开时收起 */
        return r;
      }
    }
    if (S.step === 'prologue') {
      if (g.seen.prologue || !U.dlgOn()) return null;
      return { key: 'prologue', text: '轻点屏幕翻到下一句；看完开场，巷口才能走动。' };
    }
    if (guideBlocked()) return null;
    switch (S.step) {
      case 'explore': {
        const n = S.gate.length;
        if (n < 3) {
          if (g.seen.explore) return null;
          return {
            key: 'explore', target: '.hs:not(.seen), .hschip:not(.seen)',
            text: '点发光的标记细看。已查 ' + n + ' / 6 处；满 3 处，右下角「去檐下看夜规」才会亮。'
          };
        }
        if (!g.seen.toRule) return { key: 'toRule', target: '#btnToRules', text: '三处已查够。点右下角「去檐下看夜规」。' };
        return null;
      }
      case 'rule': {
        if (g.seen.rule || S.ruleMatched.length >= 4) return null;
        const hasL = !!$('.rcard.r-rule.sel'), hasR = !!$('.rcard.r-exp.sel');
        if (hasL && !hasR) return {
          key: 'rule', target: '.rcard.r-exp:not(.matched)',
          text: '规矩已选。再点右边对应的经历。配错一次，这一夜就要从头再来——想清楚再点。'
        };
        return {
          key: 'rule', target: '.rcard.r-rule:not(.matched)',
          text: '先点左边一条夜规，再点右边对应的经历。配错即死：这一夜会从开头重来，拿不准点「提示」。'
        };
      }
      case 'hold':
        if (sub.hold !== 'done' && !g.seen.hold) return {
          key: 'hold', target: '#breathBtn',
          text: '按住「手」约 1.4 秒，等光圈蓄满再松开。中途松手只会呛一下，松手重按就行。'
        };
        return null;
      case 'lock':
      case 'cu': {
        if (g.seen.puzzle) return null;
        if ((S.step === 'lock' && sub.lock === 'solved') || (S.step === 'cu' && sub.cu === 'solved')) return null;
        const hasB = !!$('#pzBottles .bottle.sel'), hasM = !!$('#pzMethods .method.sel');
        let text = '三步：取一瓶药水 → 选一种手法 → 点底部「动手」。这一步选错会死、本章从头重来——拿不准先点「提示」。';
        if (hasB && hasM) text = '两步都选好了。点底部「动手」。';
        else if (hasB) text = '药水已取。下一步：选一种手法。';
        else if (hasM) text = '手法已选。下一步：取一瓶药水。';
        return { key: 'puzzle', target: '#pzGo', text: text };
      }
      case 'window': {
        if (sub.win === 'choice') {
          if (g.seen.winChoice) return null;
          return {
            key: 'winChoice', target: '.win-opts',
            text: '按夜规第四条选一个回应。只有一次机会：选错，这一夜就到此为止。'
          };
        }
        if (g.seen.window || sub.win === 'outro') return null;
        const picked = !!$('#winBottles .bottle.sel');
        return {
          key: 'window', target: '#winGo',
          text: picked ? '喷雾已取。点底部「喷上去」。' : '两步：取一瓶喷雾 → 点底部「喷上去」。标签坏了，看残字和颜色。'
        };
      }
      case 'quiz': {
        if (!S.flags.quizIntro || g.seen.quiz || !sub.quiz || sub.quiz.finished) return null;
        if (!sub.quiz.lit || sub.quiz.lit[sub.quiz.i]) return null;
        return {
          key: 'quiz', target: '.quiz-opt:not([disabled])',
          text: '点一个你认为对的选项。答对亮灯；答错即死，这一夜要从头重来。拿不准先看清题面。'
        };
      }
      case 'boss':
        if (g.seen.boss) return null;
        return {
          key: 'boss', target: '.boss-hand .reagent',
          text: '点下方一瓶药水，它会泼向守门人；每层壳只认对的那一瓶。泼错即死，本章从头重来——看上方目标，拿不准点「提示」。'
        };
      default:
        return null;
    }
  }
  function guideSync() {
    const el = $('#guide');
    if (!el) return;
    const app = $('#app');
    $$('.guide-focus').forEach(function (x) { x.classList.remove('guide-focus'); });
    const c = S ? guideCandidate() : null;
    if (S && (S.step === 'boss' || S.step === 'c2_boss' || S.step === 'c3_boss' || /^x\d+_boss$/.test(S.step)) && c) {
      const bb = $('#bossBottom');
      if (bb) app.style.setProperty('--boss-bottom-h', bb.offsetHeight + 'px');
    } else if (S && S.step !== 'boss' && S.step !== 'c2_boss' && S.step !== 'c3_boss' && !/^x\d+_boss$/.test(S.step)) {
      app.style.removeProperty('--boss-bottom-h');
    }
    if (!c) {
      el.classList.remove('on');
      el.setAttribute('aria-hidden', 'true');
      if (app) { app.classList.remove('guide-on'); app.style.removeProperty('--guide-h'); }
      return;
    }
    const tx = $('#guideText');
    if (tx.textContent !== c.text) tx.textContent = c.text;
    el.classList.add('on');
    el.setAttribute('aria-hidden', 'false');
    if (app) app.classList.add('guide-on');
    if (c.target) {
      try { $$(c.target).forEach(function (x) { x.classList.add('guide-focus'); }); } catch (e) { /* 忽略无效选择器 */ }
    }
    if (app) app.style.setProperty('--guide-h', el.offsetHeight + 'px');
  }
  function guideSkip() {
    if (!S) return;
    guideState().off = true;
    save();
    guideSync();
    audio.sfx('ui');
    U.toast('已收起新手提示。需要时，到手记底部点「重看新手引导」。', 3000);
  }
  function guideReset() {
    if (!S) return;
    const g = guideState();
    g.off = false; g.seen = {};
    save();
    U.closeBook();
    audio.sfx('ui');
    guideSync();
    U.toast(S.done ? '新手引导已重新打开；重玩任一章时会再次出现。' : '新手引导已重新打开，轮到这一步时会出现提示。', 2600);
  }

  /* ───────── 通用小件 ───────── */
  function bottleBtn(k, name, f, small) {
    return '<button class="bottle" data-k="' + k + '" type="button">' + A.bottleSVG(k) +
      '<span class="b-txt"><b>' + name + '</b><em>' + f + '</em>' + (small ? '<small>' + small + '</small>' : '') + '</span></button>';
  }
  function stepLabel(step) {
    const xm = /^x(\d+)_(card|intro|hall|l0|l1|l2|peak|bintro|boss|after|end|fin)$/.exec(step || '');
    if (xm) {
      const c = D.chapters[Number(xm[1])] || { night: '第 ' + xm[1] + ' 章', title: '' };
      const sf = { card: '章节卡', intro: '场景', hall: '勘查', l0: '实验一', l1: '实验二', l2: '实验三', peak: '峰值', bintro: 'Boss 登场', boss: 'Boss', after: '余波', end: '结局', fin: '已通关' };
      return c.night + ' · ' + c.title + (sf[xm[2]] === '章节卡' ? '' : ' · ' + sf[xm[2]]);
    }
    return ({
      title: '序章 · 烧杯里的火', p0_intro: '序章 · 雨夜三足屋', p0_explore: '序章 · 冷炉与烧杯', p0_lab: '序章 · 烧杯里的火', p0_end: '序章 · 已完成',
      ch1_card: '第一章 · 生锈的守门人', prologue: '第一章 · 雨夜巷口', explore: '勘查 · 锈门铜锁', rule: '夜规 · 对号入座', hold: '屏息 · 近锁',
      lock: '实验 · 铜锁除锈', safe1: '安全锚 · 三足屋', window: '实验 · 守夜窗', safe2: '安全锚 · 复盘',
      cu: '实验 · 听名门', bossIntro: '听名 · 门开', boss: 'Boss · 铜锈守门人', bossEnd: '余烬 · 顾伯',
      quiz: '回魂 · 三盏灯', ending: '结局 · 天亮', done: '第一章 · 已通关',
      c2_card: '第二章 · 哑掉的石灰窑', c2_intro: '第二章 · 白垩村', c2_village: '勘查 · 哑窑与井', c2_talk: '窑棚 · 守窑人',
      c2_well: '实验 · 井水与硬水', c2_powder: '实验 · 三罐白粉', c2_clog: '实验 · 窑道硬壳', c2_peak: '峰值 · 窑口张口',
      c2_bossintro: '窑母 · 出窑', c2_boss: 'Boss · 窑母', c2_after: '余波 · 半张第七页', c2_quiz: '回魂 · 三盏窑灯',
      c2_ending: '结局 · 天亮', c2_hook: '终章 · 钩子', c2_end: '第二章 · 已通关',
      f3_card: '终章 · 第七页，最后一夜', f3_intro: '终章 · 地底石阶', f3_hall: '勘查 · 三足屋底下', f3_deduce: '推理 · 三条回路',
      f3_fe: '实验 · 炉底锈水', f3_burn: '实验 · 火要三样', f3_cell: '实验 · 三足联动', f3_peak: '峰值 · 炉底的自己',
      f3_bossintro: '三缺 · 地炉炉主', f3_boss: 'Boss · 三缺', f3_after: '余波 · 顾伯的火', f3_quiz: '终局三问 · 三盏灯',
      f3_choice: '终章 · 第七页的选择', f3_exam: '终章 · 高考模拟卷', f3_map: '终章 · 知识地图', f3_ending: '结局 · 救小燧 / 烧页 / 隐藏', f3_staff: '终章 · 落幕', f3_end: '全十二夜 · 已通关'
    })[step] || '序章';
  }
  /* 每一步属于哪一章（进入即自动记录 S.chapter，HUD 与续玩都靠它） */
  const CH_STEPS = {
    p0_intro: 0, p0_explore: 0, p0_lab: 0, p0_end: 0,
    ch1_card: 1, prologue: 1, explore: 1, rule: 1, hold: 1, lock: 1, safe1: 1, window: 1, safe2: 1,
    cu: 1, bossIntro: 1, boss: 1, bossEnd: 1, quiz: 1, ending: 1, done: 1,
    c2_card: 2, c2_intro: 2, c2_village: 2, c2_talk: 2, c2_well: 2, c2_powder: 2, c2_clog: 2, c2_peak: 2,
    c2_bossintro: 2, c2_boss: 2, c2_after: 2, c2_quiz: 2, c2_ending: 2, c2_hook: 2, c2_end: 2,
    f3_card: 11, f3_intro: 11, f3_hall: 11, f3_deduce: 11, f3_fe: 11, f3_burn: 11, f3_cell: 11, f3_peak: 11,
    f3_bossintro: 11, f3_boss: 11, f3_after: 11, f3_quiz: 11, f3_choice: 11, f3_ending: 11, f3_staff: 11, f3_end: 11, f3_exam: 11, f3_map: 11
  };
  [3, 4, 5, 6, 7, 8, 9, 10].forEach(function (ch) {
    ['card', 'intro', 'hall', 'l0', 'l1', 'l2', 'peak', 'bintro', 'boss', 'after', 'end', 'fin'].forEach(function (k) { CH_STEPS['x' + ch + '_' + k] = ch; });
  });
  function unlock(n) {
    if (!S) return;
    if (!Array.isArray(S.unlocked)) S.unlocked = [0];
    if (S.unlocked.indexOf(n) < 0) S.unlocked.push(n);
    S.unlocked.sort(function (a, b) { return a - b; });
    save();
  }
  function startFresh() {
    U.closeModal();
    clearTimers(); gen++;
    S = defaultState();
    S.atTitle = false;
    S.chapter = 0; S.unlocked = (H.chaps && H.chaps.mergeUnlocked) ? H.chaps.mergeUnlocked([0]) : [0];
    S.step = 'p0_intro';
    save();
    enterStep('p0_intro');
  }
  /* ── 章节开头步骤 / 基线快照 / 重置（死亡、重来本章、从列表重玩共用） ── */
  function chapterStartStep(n) {
    n = Number(n);
    if (n === 0) return 'p0_intro';
    if (n === 1) return 'ch1_card';
    if (n === 2) return 'c2_card';
    if (n === 11) return 'f3_card';
    return 'x' + n + '_card';
  }
  const FIRST_CH = { p0_intro: 0, ch1_card: 1, c2_card: 2, f3_card: 11 };
  for (let _c = 3; _c <= 10; _c++) FIRST_CH['x' + _c + '_card'] = _c;
  function snapshotBase(ch) {
    return {
      ch: Number(ch),
      notes: (S.notes || []).slice(), clues: (S.clues || []).slice(),
      gate: (S.gate || []).slice(), ruleMatched: (S.ruleMatched || []).slice(), ruleRev: !!S.ruleRev,
      wrong: Number(S.stats.wrong) || 0, hints: Number(S.stats.hints) || 0
    };
  }
  function inProgressChapter() {
    if (!S || S.step === 'title') return -1;
    return CH_STEPS[S.step] !== undefined ? CH_STEPS[S.step] : (Number(S.chapter) || 0);
  }
  /* 把某一章的进度归零（子进度 / 临时 flags / 该章新增的手记线索 / 试错与提示计数），保留其他章与永久解锁 */
  function resetChapter(ch) {
    ch = Number(ch);
    if (!S.sub || typeof S.sub !== 'object') S.sub = {};
    if (!S.flags || typeof S.flags !== 'object') S.flags = {};
    if (!S.flags.chDone || typeof S.flags.chDone !== 'object') S.flags.chDone = {};
    if (ch === 0) {
      delete S.sub.p0; delete S.flags.p0Done;
    } else if (ch === 1) {
      ['gate', 'hold', 'lock', 'cu', 'win', 'boss', 'quiz', 'end'].forEach(function (k) { delete S.sub[k]; });
      delete S.flags.quizIntro; delete S.flags.ch1Done;
      S.gate = []; S.ruleMatched = []; S.ruleRev = false;
    } else if (ch === 2) {
      ['c2', 'c2boss', 'c2quiz', 'c2end'].forEach(function (k) { delete S.sub[k]; });
      delete S.flags.c2QuizIntro; delete S.flags.c2Done;
    } else if (ch >= 3 && ch <= 10) {
      delete S.sub['x' + ch]; delete S.sub['x' + ch + 'boss']; delete S.sub['x' + ch + 'end']; delete S.sub['x' + ch + 'p'];
      delete S.flags['x' + ch + 'Intro']; delete S.flags.chDone[ch];
    } else {
      ['f3', 'c3boss', 'c3quiz', 'c3end', 'c3', 'c3choice', 'c3exam', 'c3fin'].forEach(function (k) { delete S.sub[k]; });
      delete S.flags.c3QuizIntro; delete S.flags.c3Intro; delete S.flags.c3ExamIntro; delete S.flags.finalDone;
    }
    const b = S.chBase;
    if (b && b.ch === ch) {
      S.notes = (b.notes || []).filter(function (k) { return !!D.notes[k]; });
      S.clues = (b.clues || []).filter(function (k) { return !!D.clues[k]; });
      S.gate = (b.gate || []).slice(); S.ruleMatched = (b.ruleMatched || []).slice(); S.ruleRev = !!b.ruleRev;
      S.stats.wrong = Number(b.wrong) || 0; S.stats.hints = Number(b.hints) || 0;
    }
    if (H.quest && H.quest.resetChapter) { try { H.quest.resetChapter(S, ch); } catch (e) {} }
  }

  /* ── 错答即死：先归零本章并写入一致状态（刷新只会回到本章开头），再拉起死亡结算层 ── */
  function labLesson(st) {
    if (!st) return '';
    const h = st.hint ? (Array.isArray(st.hint) ? st.hint[st.hint.length - 1] : st.hint) : '';
    const eq = st.eq ? '正确原理：' + st.eq + '。' : '';
    return [h, eq].filter(Boolean).join(' ');
  }
  function die(opt) {
    opt = opt || {};
    if (!S || S.deathPending) return;
    const ch = (opt.ch !== undefined && opt.ch !== null) ? Number(opt.ch) : (CH_STEPS[S.step] !== undefined ? CH_STEPS[S.step] : (Number(S.chapter) || 0));
    const chi = Math.max(0, Math.min(11, isNaN(ch) ? 0 : ch));
    if (!S.stats.chDeaths || typeof S.stats.chDeaths !== 'object') S.stats.chDeaths = {};
    S.stats.deaths = (Number(S.stats.deaths) || 0) + 1;
    S.stats.chDeaths[chi] = (Number(S.stats.chDeaths[chi]) || 0) + 1;
    S.stats.wrong = (Number(S.stats.wrong) || 0) + 1;
    if (opt.kind === 'boss') S.stats.wrongBoss = (Number(S.stats.wrongBoss) || 0) + 1;
    const deaths = S.stats.chDeaths[chi];
    resetChapter(chi);
    S.step = chapterStartStep(chi);
    S.chapter = chi;
    S.atTitle = false;
    S.deathPending = { ch: chi, at: Date.now(), kind: opt.kind || '', cause: String(opt.cause || '').slice(0, 240), lesson: String(opt.lesson || '').slice(0, 360) };
    save();
    /* 死亡瞬间撤掉 Boss/峰值紧张层，回到本章开头音乐；死亡突脸时短暂压低配乐 */
    if (audio.setMood) {
      const dm = chi === 0 ? 'p0room' : chi === 1 ? 'gate' : chi === 2 ? 'village' : chi === 11 ? 'f3cellar' : 'x' + chi + 'hall';
      if (audio.hasMood(dm)) audio.setMood(dm, { tension: 0 });
    }
    if (H.music && H.music.hit) H.music.hit(900);
    if (H.death) H.death.show({ ch: chi, kind: opt.kind || '', cause: opt.cause || '', lesson: opt.lesson || '', deaths: deaths, title: opt.title });
  }
  /* 各错答分支统一入口：实验/谜题、Boss、回魂题/模拟题 */
  function dieLab(ch, st, txt) { die({ ch: ch, kind: 'lab', cause: txt, lesson: labLesson(st) }); }
  function dieBoss(ch, p, txt, k) {
    const keys = Object.keys((p && p.valid) || {});
    const v = (p && p.valid && p.valid[keys[0]]) || {};
    const nm = keys.map(function (kk) { return D.reagents[kk] ? D.reagents[kk].name + '（' + D.reagents[kk].f + '）' : kk; }).join(' 或 ');
    const lesson = (nm ? '这一相要的是 ' + nm + '。' : '') + (v.eq ? v.eq + '。' : '') + (v.line ? ' ' + v.line : '');
    die({ ch: ch, kind: 'boss', cause: txt, lesson: lesson });
  }
  function dieQuiz(ch, cause, okTxt) { die({ ch: ch, kind: 'quiz', cause: cause, lesson: okTxt ? '正确答案：' + okTxt : '' }); }
  /* 重来本章：状态在 die() 里已重置并写入自动档，这里只重建本章开头场景 */
  function retryChapter() {
    if (!S) return;
    const ch = (S.deathPending && S.deathPending.ch !== undefined) ? Number(S.deathPending.ch) : inProgressChapter();
    const chi = Math.max(0, Math.min(11, isNaN(ch) ? 0 : ch));
    S.deathPending = null;
    if (H.death) H.death.hide();
    if (H.chaps) H.chaps.close();
    try { audio.sfx('ui'); } catch (e) {}
    S.atTitle = false; S.chapter = chi; S.step = chapterStartStep(chi);
    save();
    enterStep(S.step);
  }
  /* 供手动读档 / 章节列表恢复时重置瞬态 */
  function clearTransient() {
    if (S) { S.deathPending = null; }
    if (H.death) H.death.hide();
  }
  /* 从头 / 重看某一章：只重置这一章内部的进度，手记、线索、其他章的通关记录都保留 */
  function startChapter(n) {
    n = Number(n);
    if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].indexOf(n) < 0) n = 0;
    if (!S) return;
    U.closeModal();
    clearTransient();
    unlock(n);
    S.chapter = n;
    if (!S.sub || typeof S.sub !== 'object') S.sub = {};
    if (!S.flags || typeof S.flags !== 'object') S.flags = {};
    if (!S.flags.chDone || typeof S.flags.chDone !== 'object') S.flags.chDone = {};
    if (n === 0) {
      delete S.sub.p0; delete S.flags.p0Done;
      S.step = 'p0_intro';
    } else if (n === 1) {
      ['gate', 'hold', 'lock', 'cu', 'win', 'boss', 'quiz', 'end'].forEach(function (k) { delete S.sub[k]; });
      delete S.flags.quizIntro; delete S.flags.ch1Done;
      S.gate = []; S.ruleMatched = []; S.ruleRev = false;
      S.step = 'ch1_card';
    } else if (n === 2) {
      delete S.sub.c2; delete S.sub.c2boss; delete S.sub.c2quiz; delete S.sub.c2end;
      delete S.flags.c2QuizIntro; delete S.flags.c2Done;
      S.step = 'c2_card';
    } else if (n >= 3 && n <= 10) {
      delete S.sub['x' + n]; delete S.sub['x' + n + 'boss']; delete S.sub['x' + n + 'end'];
      delete S.flags['x' + n + 'Intro']; delete S.flags.chDone[n];
      S.step = 'x' + n + '_card';
    } else {
      delete S.sub.f3; delete S.sub.c3boss; delete S.sub.c3quiz; delete S.sub.c3end; delete S.sub.c3; delete S.sub.c3choice;
      delete S.sub.c3exam; delete S.sub.c3fin;
      delete S.flags.c3QuizIntro; delete S.flags.c3Intro; delete S.flags.c3ExamIntro; delete S.flags.finalDone;
      S.step = 'f3_card';
    }
    /* 从该章开头干净开始时，记下此刻的收集作为"本章基线"（重来本章回到这里） */
    S.chBase = snapshotBase(n);
    if (H.quest && H.quest.resetChapter) { try { H.quest.resetChapter(S, n); } catch (e) {} }
    save();
    enterStep(S.step);
  }
  /* 章节列表选择：继续当前章 / 从某章干净开始（若已有别的进行中进度，先快照进 S.replay.back，可退出重玩回去） */
  function gotoFromList(i) {
    i = Number(i);
    if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].indexOf(i) < 0 || !S) return;
    if (H.chaps) H.chaps.close();
    U.closeBook();
    unlockAudio();
    try { audio.sfx('ui'); } catch (e) {}
    const start = chapterStartStep(i);
    const cur = inProgressChapter();
    const isEndStep = /(^done$|_end$|_fin$)/.test(S.step || '');
    /* 1) 正是当前进行中的那一章（停在半途，不是已通关卡）：接着走，不重置 */
    if (cur === i && !S.deathPending && S.step !== start && !isEndStep) {
      S.atTitle = false; clearTransient(); save(); enterStep(S.step); return;
    }
    /* 2) 从该章开头开始：若自动档里还留着别的进度（或这一章已走到结局卡），先存回退快照，绝不清掉/降级更后面的自动进度 */
    const keepBack = S.step !== 'title' && !(cur === i && S.step === start);
    if (keepBack) {
      const back = JSON.parse(JSON.stringify(S));
      back.atTitle = false; delete back.replay; delete back.deathPending;
      S.replay = { ch: i, back: back, at: Date.now() };
    }
    S.atTitle = false;
    startChapter(i);
  }
  /* 退出重玩：把快照恢复为自动态（设置与当前偏好保留） */
  function exitReplay() {
    if (!S || !S.replay || !S.replay.back) { U.toast('当前不在重玩中。'); return false; }
    const keepSettings = JSON.parse(JSON.stringify(S.settings || {}));
    const back = normalize(JSON.parse(JSON.stringify(S.replay.back)));
    back.settings = keepSettings; back.replay = null; back.deathPending = null;
    S = back;
    if (H.chaps) H.chaps.close();
    clearTransient();
    if (S.atTitle) { S.atTitle = true; save(); renderTitle(); }
    else { S.atTitle = false; save(); enterStep(S.step); }
    try { audio.sfx('page'); } catch (e) {}
    U.toast('已退出重玩，回到原来的进度。', 2600);
    return true;
  }
  function continueCurrent() {
    if (!S || !S.step || S.step === 'title') { U.toast('还没有进行中的进度。'); return false; }
    if (H.chaps) H.chaps.close();
    U.closeBook();
    unlockAudio();
    S.atTitle = false;
    if (S.deathPending) { if (H.death) H.death.show({ ch: S.deathPending.ch, kind: S.deathPending.kind, cause: S.deathPending.cause, lesson: S.deathPending.lesson, deaths: (S.stats.chDeaths && S.stats.chDeaths[S.deathPending.ch]) || 1 }); return true; }
    save();
    enterStep(S.step);
    return true;
  }
  function toTitle() {
    clearTimers(); gen++;
    holdCtl = null; bossBusy = false;
    U.closeBook(); U.closeInspect(); U.closeModal(); U.closeDlg();
    renderTitle();
  }

  /* ───────── 场景分发 ───────── */
  function enterStep(step, keepDeath) {
    gen++; clearTimers();
    holdCtl = null; bossBusy = false;
    U.closeBook(); U.closeInspect(); U.closeModal(); U.closeDlg();
    if (!keepDeath) {
      if (H.death && H.death.hide) H.death.hide();
      if (H.narr) { try { H.narr.stop(); } catch (e) {} }
      if (S.deathPending) S.deathPending = null;
    }
    S.atTitle = false;
    if (CH_STEPS[step] !== undefined) S.chapter = CH_STEPS[step];
    /* 进入某章的开头步骤：记下此刻的手记 / 线索 / 规则进度作为"本章基线"（重来本章时回到这里） */
    if (FIRST_CH[step] !== undefined && (!S.chBase || S.chBase.ch !== FIRST_CH[step])) S.chBase = snapshotBase(FIRST_CH[step]);
    const fn = RENDER[step] || (H.scenes && H.scenes[step]);
    if (!fn) {                       /* 未知步骤（例如更新前的旧档）：回标题，不卡死 */
      S.step = 'title'; save();
      renderTitle();
      return;
    }
    S.step = step;
    save();
    try { window.scrollTo(0, 0); } catch (e) {}
    fn();
    /* 章节卡 / 死亡重来 / 读档落点：确保配乐与当前章一致，不残留上一场景 Boss 层 */
    if (audio.setMood) {
      let cardMood = '';
      if (step === 'p0_intro') cardMood = 'p0room';
      else if (step === 'ch1_card') cardMood = 'gate';
      else if (step === 'c2_card') cardMood = 'village';
      else if (step === 'f3_card') cardMood = 'f3cellar';
      else if (/^x(\d+)_card$/.test(step)) cardMood = 'x' + step.match(/^x(\d+)_card$/)[1] + 'hall';
      if (cardMood && audio.hasMood(cardMood)) audio.setMood(cardMood, { tension: 0 });
    }
    if (keepDeath && S.deathPending && H.death) {
      const dp = S.deathPending;
      H.death.show({ ch: dp.ch, kind: dp.kind, cause: dp.cause, lesson: dp.lesson, deaths: (S.stats.chDeaths && S.stats.chDeaths[dp.ch]) || 1 });
    }
    U.syncHud();
    guideSync();
  }

  /* ══════════════════ 标题 ══════════════════ */
  function renderTitle() {
    S.atTitle = true; save();
    audio.setMood('title', { tension: 1 });
    const hasSave = S.step !== 'title';
    const contLabel = stepLabel(S.step === 'title' ? 'p0_intro' : S.step);
    const CH = D.chapters || [];
    const un = Array.isArray(S.unlocked) ? S.unlocked : [0];
    const chDone = (S.flags && S.flags.chDone) || {};
    const cleared = [!!(S.flags && S.flags.p0Done), !!((S.flags && S.flags.ch1Done) || S.step === 'done'), !!(S.flags && S.flags.c2Done)];
    for (let k = 3; k <= 10; k++) cleared.push(!!chDone[k]);
    cleared.push(!!(S.flags && S.flags.finalDone));
    const chState = function (i) {
      if (un.indexOf(i) < 0) return { on: false, tag: '未解锁', sub: '先过上一章' };
      if (cleared[i]) return { on: true, tag: '已通关', sub: '重看' };
      if (hasSave && S.chapter === i) return { on: true, tag: '进行中', sub: '接着走' };
      return { on: true, tag: '可进入', sub: '从头走' };
    };
    const cardHtml = function (i) {
      const c = CH[i]; if (!c) return '';
      const st = chState(i);
      const isFin = i === 11;
      return '<button class="tchap' + (isFin ? ' tchap-fin' : '') + (st.on ? '' : ' locked') + (hasSave && S.chapter === i ? ' cur' : '') + '" data-ch="' + i + '" type="button"' + (st.on ? '' : ' aria-disabled="true"') + '>' +
        '<i>' + c.night + '</i><b>《' + c.title + '》</b><em>' + st.tag + ' · ' + st.sub + '</em><small>' + c.en + '</small></button>';
    };
    const groups = [
      { h: '', ids: [0] },
      { h: '卷一 · 锈门、哑窑与酸雾', ids: [1, 2, 3, 4] },
      { h: '卷二 · 镜、晶、钟与井', ids: [5, 6, 7, 8] },
      { h: '卷三 · 花、香、塔与最后一夜', ids: [9, 10, 11] }
    ];
    const chapters = groups.map(function (g) {
      return (g.h ? '<div class="tchap-h">' + g.h + '</div>' : '') + g.ids.map(cardHtml).join('');
    }).join('');
    const doneCount = cleared.filter(Boolean).length;
    U.setScene('title',
      '<div class="scene scene-title">' +
        '<div class="scene-art"><div class="title-art">' + A.gate({ title: true, eye: 'closed' }) + '</div></div>' +
        (typeof A.inkHero === 'function' ? '<div class="ink-title-hero">' + A.inkHero() + '</div>' : '') +
        '<div class="title-shade"></div>' +
        '<div class="title-content">' +
          '<div class="title-top">熄炉巷守夜手记 <span>序章 → 终章 · 十二夜连玩</span></div>' +
          '<div class="title-night">十二夜 · 从一杯蓝焰走到第七页</div>' +
          '<h1 class="title-cn">元素炼金屋</h1>' +
          '<div class="title-chaps" id="titleChaps">' + chapters + '</div>' +
          '<div class="title-sub">ELEMENTAL ALKEMY HOUSE · 12 NIGHTS · PROLOGUE / CHAPTERS 1–10 / FINALE</div>' +
          '<div class="title-tag">三足屋的火，连着白垩村的窑；第七页上，还空着你的名字</div>' +
          '<div class="title-narr" id="titleNarr" role="button" tabindex="0" aria-label="标题旁白，点一下换一句"><span class="tn-who">旁白</span><span class="tn-txt"></span></div>' +
          '<div class="title-actions">' +
            '<button class="btn primary" id="btnNew" type="button">' + U.icon('flame') + ' 第一次敲三足屋的门 <small>从序章开始 · 约 4–5 小时</small></button>' +
            (hasSave ? '<button class="btn ghost" id="btnContinue" type="button">' + U.icon('rewind') + ' 续夜 · 接着走 <small>' + contLabel + '</small></button>' : '') +
            '<button class="btn ghost" id="btnChaps" type="button">' + U.icon('chapters') + ' 章节选择 <small>12 夜总目 · 已通关章可重玩</small></button>' +
            '<button class="btn ghost" id="btnSaves" type="button">' + U.icon('save') + ' 存档 / 读档 <small>3 个手动存档位 · 导入导出</small></button>' +
          '</div>' +
          '<div class="title-notes">' +
            '<span>中式民俗化学恐怖 · 十二夜完整版（' + doneCount + ' / 12 已通关）</span><span>氯硫氮 · 电化学 · 结构 · 反应原理 · 水溶液 · 有机 · 化工 · 高考模拟</span><span>手记会自动记下方程式</span>' +
            '<label><input type="checkbox" id="optFlash"' + (S.settings.flash ? ' checked' : '') + '> 闪烁与惊吓提示</label>' +
            '<label><input type="checkbox" id="optNarr"' + (S.settings.narr !== false ? ' checked' : '') + '> 恐怖旁白</label>' +
            '<label><input type="checkbox" id="optBgm"' + (S.settings.bgm !== false ? ' checked' : '') + '> 恐怖配乐</label>' +
            '<label class="bgm-vol-lab">配乐音量 <input type="range" id="bgmRange" min="0" max="100" step="1" value="' + Math.round((S.settings.bgmVol !== undefined ? S.settings.bgmVol : .62) * 100) + '" aria-label="恐怖配乐音量"></label>' +
          '</div>' +
        '</div>' +
        '<div class="title-vline">雨夜三更，铜锁生绿。<b>谁让你点灯的？</b></div>' +
        '<div class="title-seal"><b>熄炉巷 · 守夜棚</b>非请勿入 · 灯灭即止</div>' +
      '</div>');

    const opt = $('#optFlash');
    if (opt) opt.addEventListener('change', function () {
      S.settings.flash = !!opt.checked; save(); U.syncHud();
      audio.sfx('ui');
    });
    const optN = $('#optNarr');
    if (optN) optN.addEventListener('change', function () {
      unlockAudio();
      S.settings.narr = !!optN.checked; save(); U.syncHud();
      if (H.narr) { H.narr.setEnabled(S.settings.narr); if (S.settings.narr) playTitleNarr(tnI); }
      audio.sfx('ui');
    });
    const optB = $('#optBgm');
    if (optB) optB.addEventListener('change', function () {
      unlockAudio();
      S.settings.bgm = !!optB.checked; save(); U.syncHud();
      if (H.music) H.music.setEnabled(S.settings.bgm);
      audio.sfx('ui');
    });
    const bgmR = $('#bgmRange');
    if (bgmR) bgmR.addEventListener('input', function () {
      unlockAudio();
      S.settings.bgmVol = Math.max(0, Math.min(1, Number(bgmR.value) / 100));
      if (H.music) H.music.setVolume(S.settings.bgmVol);
      save(); U.syncHud();
    });
    /* 标题旁白：字幕常显，首次手势后自动念当前句；点一下换下一句 */
    const TN = (D.narr && D.narr.title) || [];
    const tnEl = $('#titleNarr'), tnTxt = tnEl ? $('.tn-txt', tnEl) : null;
    let tnI = 0;
    function playTitleNarr(i) {
      if (!tnEl || !TN.length) return;
      tnI = ((i % TN.length) + TN.length) % TN.length;
      if (tnTxt) tnTxt.textContent = TN[tnI].text;
      tnEl.classList.add('on');
      if (H.narr && S.settings.narr !== false) H.narr.speak(TN[tnI].text, { src: 'title', i: tnI });
    }
    if (TN.length) {
      playTitleNarr(0);
      if (tnEl) {
        const nxt = function () { unlockAudio(); audio.sfx('ui'); playTitleNarr(tnI + 1); };
        tnEl.addEventListener('click', nxt);
        tnEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nxt(); } });
      }
    }
    const bc0 = $('#btnChaps');
    if (bc0) bc0.addEventListener('click', function () { unlockAudio(); audio.sfx('ui'); if (H.chaps) H.chaps.open(); });
    $$('.tchap').forEach(function (b) {
      b.addEventListener('click', function () {
        const i = Number(b.getAttribute('data-ch'));
        if (un.indexOf(i) < 0) { audio.sfx('wrong'); U.toast('先通过上一章，这一章才会解锁。', 2200); return; }
        unlockAudio(); audio.sfx('ui');
        if (!hasSave && i === 0) { startFresh(); return; }
        if (hasSave && S.chapter === i && !cleared[i]) { S.atTitle = false; save(); enterStep(S.step); return; }
        startChapter(i);
      });
    });
    $('#btnNew').addEventListener('click', function () {
      unlockAudio(); audio.sfx('ui');
      if (hasSave) {
        U.modal({
          title: '重新从序章开始？',
          text: '当前的手记、线索和十二夜进度会被清空，从序章《烧杯里的火》重新走一遍。',
          ok: '从头开始', cancel: '再想想', danger: true,
          onOk: startFresh
        });
      } else startFresh();
    });
    const bc = $('#btnContinue');
    if (bc) bc.addEventListener('click', function () {
      unlockAudio(); audio.sfx('ui');
      S.atTitle = false; save();
      enterStep(S.step === 'title' ? 'p0_intro' : S.step);
    });
    const bs = $('#btnSaves');
    if (bs) bs.addEventListener('click', function () {
      unlockAudio(); audio.sfx('ui');
      if (H.saves) H.saves.open();
    });
    guideSync();
  }

  /* ══════════════════ 序章 ══════════════════ */
  function renderPrologue() {
    audio.setMood('gate', { tension: 1 });
    U.setScene('prologue',
      '<div class="scene scene-prologue">' +
        '<div class="gate-bg"><div class="gate-frame">' + A.gate({ eye: 'peek' }) + '<div class="gate-shade"></div></div></div>' +
      '</div>');
    U.say(D.prologue, function () {
      guideMark('prologue');
      S.sub = {}; S.step = 'explore'; save(); enterStep('explore');
    });
  }

  /* ══════════════════ 现场勘查 ══════════════════ */
  const SPOT_ICON = { rust: 'rust', lock: 'lock', notice: 'note', lamp: 'lamp', paper: 'paper', puddle: 'puddle' };
  function renderExplore() {
    audio.setMood('gate', { tension: 1 });
    const HS = D.hotspots;
    const seen = function (id) { return S.gate.indexOf(id) >= 0; };
    const dots = HS.map(function (h) { return '<i data-dot="' + h.id + '" class="' + (seen(h.id) ? 'on' : '') + '"></i>'; }).join('');
    const hs = HS.map(function (h) {
      return '<button class="hs ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="细看：' + h.name + '">' +
        '<span class="ring"></span><span class="core"></span><span class="lab">' + h.name + '</span></button>';
    }).join('');
    const chips = HS.map(function (h) {
      return '<button class="hschip ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button">' + U.icon(SPOT_ICON[h.detail] || 'eye') + '<span>' + h.name + '</span></button>';
    }).join('');

    U.setScene('explore',
      '<div class="scene scene-explore">' +
        '<div class="gate-bg">' +
          '<div class="gate-frame">' + A.gate({ eye: 'peek' }) + '<div class="gate-shade"></div><div class="hotspot-layer">' + hs + '</div></div>' +
          '<div class="hs-chips">' + chips + '</div>' +
        '</div>' +
        '<div class="explore-hud"><div class="exp-kicker">现场勘查 · 熄炉巷</div><div class="exp-title">先看清这条巷子</div><div class="exp-desc">点发光的标记细看：铁门、铜锁、夜规牌、长明灯、纸扎人、积水。查得越多，手记越厚。</div></div>' +
        '<div class="exp-progress"><b id="expCount">0</b>/6 <span class="dots">' + dots + '</span></div>' +
        '<div class="exp-cta"><small id="expTip"></small><button class="btn primary" id="btnToRules" type="button" disabled>' + U.icon('lamp') + ' 去檐下看夜规</button></div>' +
        '<div class="explore-hint">点标记细看 · 右上角随时打开手记</div>' +
      '</div>');

    $$('.hs, .hschip').forEach(function (el) {
      el.addEventListener('click', function () { openInspect(el.getAttribute('data-id')); });
    });
    $('#btnToRules').addEventListener('click', function () {
      if (S.gate.length < 3) return;
      guideMark('toRule');
      unlockAudio(); audio.sfx('ui');
      S.sub = {}; S.step = 'rule'; save(); enterStep('rule');
    });
    updExplore();
  }
  function updExplore() {
    if (!$('#expCount')) return;
    const n = S.gate.length;
    $('#expCount').textContent = n;
    $$('.exp-progress .dots i').forEach(function (d) { d.classList.toggle('on', S.gate.indexOf(d.getAttribute('data-dot')) >= 0); });
    $$('.hs, .hschip').forEach(function (el) { el.classList.toggle('seen', S.gate.indexOf(el.getAttribute('data-id')) >= 0); });
    const btn = $('#btnToRules');
    if (btn) btn.disabled = n < 3;
    const tip = $('#expTip');
    if (tip) tip.textContent = n < 3 ? '至少再查 ' + (3 - n) + ' 处，才看得懂夜规' : '看够了。去檐下对照夜规 →';
    if (n >= 3 && S.guide && !guideState().seen.explore) guideMark('explore');
    guideSync();
  }
  function openInspect(id) {
    const h = D.hotspots.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    audio.sfx('ui');
    const freshClue = S.clues.indexOf(h.clue) < 0;
    if (freshClue) S.clues.push(h.clue);
    const freshSpot = S.gate.indexOf(id) < 0;
    if (freshSpot) S.gate.push(id);
    if (freshClue || freshSpot) save();
    const html = '<div class="inspect-box">' +
        '<div class="inspect-art">' + A.detail(h.detail) + '</div>' +
        '<div class="inspect-info">' +
          '<div class="insp-kicker">现场细看 · ' + h.name + '</div>' +
          '<div class="insp-title">' + h.name + '</div>' +
          '<div class="insp-obs">' + h.obs.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
          '<div class="insp-note">' + (freshClue ? '<span class="inspect-new">新线索</span> ' : '') + h.note + '</div>' +
          '<div class="insp-foot"><small>' + (freshSpot ? '细看后自动记入手记与线索' : '这条已抄进手记 · 线索 ' + S.clues.length + ' / ' + MAX_CLUES) + '</small>' +
          '<button class="btn primary" id="inspOk" type="button">' + (freshSpot ? '收进手记' : '合上') + '</button></div>' +
        '</div>' +
      '</div>' +
      '<button class="inspect-close" type="button" aria-label="关闭细看">×</button>';
    U.showInspect(html);
    if (freshClue) audio.sfx('page');
    if (freshClue) U.toast('线索 +1 · ' + D.clues[h.clue], 2400);
    const st = $('#inspOk'); if (st) st.addEventListener('click', function () { audio.sfx('ui'); U.closeInspect(); });
    U.onInspectClose = function () { updExplore(); U.syncHud(); if ($('#book').classList.contains('on')) U.renderBook(); guideSync(); };
    updExplore(); U.syncHud();
    guideSync();
  }

  /* ══════════════════ 夜规配对 ══════════════════ */
  const RULE_IDS = ['lamp', 'lock', 'paper', 'mirror'];
  const RULE_HINTS = [
    '先挑最扎眼的：哪段经历里“火”不对？哪段里“绿锈”在动？哪张脸朝错了方向？哪个影子慢了？',
    '对应关系：灯焰—长明灯；铜绿—铜锁；纸人—纸扎人；倒影—水洼。逐条点，配错它会告诉你为什么。'
  ];
  function renderRule() {
    audio.setMood('gate', { tension: 1 });
    let selR = null, selE = null, hintLv = 0, locked = false;
    const matched = function (id) { return S.ruleMatched.indexOf(id) >= 0; };
    const ruleCards = RULE_IDS.map(function (id) {
      const r = D.rules[id]; const m = matched(id);
      return '<button class="rcard r-rule ' + (m ? 'matched' : '') + '" data-rid="' + id + '" data-num="' + r.n + '" type="button"><b>' + r.title + '</b><span>' + r.text + '</span></button>';
    }).join('');
    const expCards = D.rulePairs.map(function (e) {
      const m = matched(e.id);
      return '<button class="rcard r-exp ' + (m ? 'matched' : '') + '" data-eid="' + e.id + '" type="button"><span class="ric">' + U.icon(e.eIcon) + '</span><div><b>' + e.eTitle + '</b><span>' + e.eText + '</span></div></button>';
    }).join('');

    U.setScene('rule',
      '<div class="scene scene-rule scene-rules">' +
        '<div class="gate-bg"><div class="gate-frame">' + A.gate({ eye: 'peek' }) + '<div class="gate-shade"></div></div><div class="rules-dim"></div></div>' +
        '<div class="rules-sheet">' +
          '<div class="sheet-head">' +
            '<div><div class="sheet-kicker">夜规 · 对号入座</div><h2 class="sheet-title">四条夜规，四段亲眼所见</h2>' +
            '<div class="sheet-sub">把木牌上抄来的规矩，和刚才亲眼看见的异象配成对：先点左边一条规矩，再点右边一段经历。</div></div>' +
            '<div class="sheet-tools">' +
              '<div class="sheet-count" id="ruleCount"></div>' +
              '<button class="btn small rule-back" id="ruleBack" type="button" aria-label="收起夜规，回到巷口">← 收起夜规</button>' +
            '</div>' +
          '</div>' +
          '<div class="rules-cols">' +
            '<div class="rcol"><div class="rcol-h">夜规 · 抄本</div>' + ruleCards + '</div>' +
            '<div class="rcol"><div class="rcol-h">经历 · 巷子里看见的</div>' + expCards + '</div>' +
          '</div>' +
          '<div class="rules-foot">' +
            '<div class="rules-msg" id="ruleMsg">檐下的灯焰、锁上的铜绿、纸人的脸、水洼的倒影——都对得上哪一条？</div>' +
            '<div class="hint-box" id="ruleHintBox"></div>' +
            '<div class="sheet-actions">' +
              '<button class="btn small hint-btn" id="ruleHint" type="button">' + U.icon('hint') + ' 提示 <span id="ruleHintN">0/2</span></button>' +
              '<button class="btn small rule-back" id="ruleBackFoot" type="button">← 先回巷口</button>' +
              '<button class="btn primary" id="ruleNext" type="button" disabled>' + U.icon('lock') + ' 看懂规矩了，去碰铜锁</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>');

    const msg = $('#ruleMsg');
    function paintSel() {
      $$('.rcard.r-rule').forEach(function (c) { c.classList.toggle('sel', c.getAttribute('data-rid') === selR && !c.classList.contains('matched')); });
      $$('.rcard.r-exp').forEach(function (c) { c.classList.toggle('sel', c.getAttribute('data-eid') === selE && !c.classList.contains('matched')); });
    }
    function refreshCount() {
      $('#ruleCount').textContent = S.ruleMatched.length + ' / 4';
      const all = S.ruleMatched.length >= 4;
      $('#ruleNext').disabled = !all;
      if (all && msg.className.indexOf('good') < 0) {
        msg.className = 'rules-msg good';
        msg.textContent = '四条夜规全对上了。可规矩是死的——巷子里的东西，不一定照规矩来。';
      }
    }
    function attempt(rid, eid) {
      if (locked) return;
      guideMark('rule');
      selR = null; selE = null; paintSel();
      const r = D.rules[rid];
      const rc = $('.rcard.r-rule[data-rid="' + rid + '"]');
      const ec = $('.rcard.r-exp[data-eid="' + eid + '"]');
      if (rid === eid) {
        if (U.clearScare) U.clearScare();
        if (S.ruleMatched.indexOf(rid) < 0) S.ruleMatched.push(rid);
        save();
        [rc, ec].forEach(function (c) {
          if (!c) return;
          c.classList.remove('sel', 'wrong'); c.classList.add('matched', 'just-matched');
          setTimeout(function () { c.classList.remove('just-matched'); }, 850);
        });
        audio.sfx('chime');
        msg.className = 'rules-msg good';
        msg.textContent = '对上了：第' + r.n + '条「' + r.title + '」——' + D.rulePairs.filter(function (e) { return e.id === eid; })[0].eTitle + '。';
        /* 玩法内短揭示：小燧对这条夜规的 1 句反应，记进手记「反应」页 */
        if (H.quest && H.quest.ruleReact) { try { H.quest.ruleReact(rid, msg); } catch (e) {} }
        refreshCount();
      } else {
        /* 错答即死：夜规配错，檐下的灯立刻灭 */
        audio.sfx('wrong');
        const pair = D.rulePairs.filter(function (e) { return e.id === rid; })[0] || {};
        const txt = D.ruleWrong[rid] || '这条对不上。这段经历里最扎眼的变化，不是它。';
        die({ ch: 1, kind: 'rule', cause: txt, lesson: '第' + r.n + '条「' + r.title + '」配的是「' + (pair.eTitle || '') + '」——' + r.text });
      }
      guideSync();
    }
    $$('.rcard.r-rule').forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.classList.contains('matched')) return;
        const rid = c.getAttribute('data-rid');
        selR = selR === rid ? null : rid;
        audio.sfx('ui');
        if (selR && selE) attempt(selR, selE); else paintSel();
        guideSync();
      });
    });
    $$('.rcard.r-exp').forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.classList.contains('matched')) return;
        const eid = c.getAttribute('data-eid');
        selE = selE === eid ? null : eid;
        audio.sfx('ui');
        if (selR && selE) attempt(selR, selE); else paintSel();
        guideSync();
      });
    });
    $('#ruleHint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++;
      S.stats.hints++; save();
      const box = $('#ruleHintBox');
      box.textContent = RULE_HINTS[hintLv - 1]; box.classList.add('on');
      $('#ruleHintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#ruleHint'); b.disabled = true; b.lastChild.textContent = ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#ruleNext').addEventListener('click', function () {
      if (S.ruleMatched.length < 4) return;
      audio.sfx('ui');
      S.sub = {}; S.step = 'hold'; save(); enterStep('hold');
    });
    // 夜规是一张可以随时收起的对照页：回巷口补查线索，已配对的进度保留。
    function leaveRule() {
      if (!S || S.step !== 'rule') return;
      audio.sfx('ui');
      S.sub = {};
      S.step = 'explore';
      save();
      enterStep('explore');
    }
    $('#ruleBack').addEventListener('click', leaveRule);
    $('#ruleBackFoot').addEventListener('click', leaveRule);
    refreshCount();
    paintSel();
  }

  /* ══════════════════ 屏息近锁 ══════════════════ */
  let holdCtl = null;
  function renderHold() {
    audio.setMood('hold', { tension: 3 });
    const done = S.sub.hold === 'done';
    U.setScene('hold',
      '<div class="scene scene-hold">' +
        '<div class="scene-art"><div class="lock-close-fx" style="position:absolute;inset:0">' + A.lockClose() + '</div></div>' +
        '<div class="hold-ui ' + (done ? 'done' : '') + '" id="holdUi">' +
          '<div class="hold-kicker">第二幕 · 屏息近锁</div>' +
          '<div class="hold-title">先别喘气</div>' +
          '<div class="hold-desc">锁面的铜绿朝你的指尖立起来——它闻的是活人的呼吸。夜规第二条：要碰铜锁，先屏住气。按住下面的手，把这一口气蓄满。</div>' +
          '<div class="hold-wrap">' +
            '<button class="breath-btn ' + (done ? 'ok' : '') + '" id="breathBtn" type="button" aria-label="按住屏息"><span class="br-ring"></span>' + U.icon('hand') + '</button>' +
            '<div class="hold-state"><b id="holdStateB">按住 · 屏息</b><span id="holdStateT">按住不放，等铜绿退到锁缝里再松手。蓄满前松手，会呛出来。</span></div>' +
          '</div>' +
          '<button class="btn primary hold-next" id="holdNext" type="button"' + (done ? '' : ' disabled') + '>' + U.icon('lock') + ' 伸手碰锁</button>' +
          '<div class="hold-success">屏住了。铜绿在离指尖半寸的地方停住，像一层忽然睡着的苔。<br>锁身“咔”地轻响，锁扣弹开了一条缝。</div>' +
        '</div>' +
      '</div>');

    const root = $('.scene-hold'), ui = $('#holdUi'), btn = $('#breathBtn'), nextBtn = $('#holdNext');
    const HOLD_MS = 1400;
    let holding = false, val = done ? 1 : 0, raf = 0, last = 0, finished = done, failTimer = null, downAt = 0, baseVal = 0;
    function paint(v) {
      val = Math.max(0, Math.min(1, v));
      root.style.setProperty('--hold', val.toFixed(3));
      btn.style.setProperty('--hold', val.toFixed(3));
    }
    paint(val);
    if (done) root.style.setProperty('--hold', '1');

    function stopRaf() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function complete() {
      if (finished) return;
      finished = true; holding = false; stopRaf(); paint(1);
      root.classList.remove('hold-holding');
      btn.classList.remove('holding'); btn.classList.add('ok');
      ui.classList.remove('gasp'); ui.classList.add('done');
      nextBtn.disabled = false;
      S.sub.hold = 'done'; save();
      guideMark('hold');
      guideSync();
      audio.sfx('lampOn'); U.flash('amber'); U.shake(root, 'shake-soft');
      audio.setTension(1);
    }
    function fail() {
      holding = false; stopRaf();
      root.classList.remove('hold-holding'); btn.classList.remove('holding');
      ui.classList.remove('gasp'); void ui.offsetWidth; ui.classList.add('gasp');
      audio.sfx('lowknock'); U.flash('red');
      $('#holdStateB').textContent = '呛出来了';
      $('#holdStateT').textContent = '铜绿“唰”地扑上来半寸，你本能地松了手。它又慢慢缩回去，像在等你再试。';
      const from = val, t0 = performance.now();
      (function drain(now) {
        if (finished) return;
        const k = Math.min(1, (now - t0) / 280);
        paint(from * (1 - k));
        if (k < 1) requestAnimationFrame(drain);
      })(t0);
      clearTimeout(failTimer);
      failTimer = setTimeout(function () {
        if (finished) return;
        $('#holdStateB').textContent = '按住 · 屏息';
        $('#holdStateT').textContent = '再来。按住不放，等铜绿退到锁缝里再松手。';
      }, 2400);
    }
    function tick(now) {
      if (!holding) return;
      /* 按真实按住时长计时（不随帧率波动）：按住 HOLD_MS 毫秒即算屏息到位 */
      const nv = Math.min(1, baseVal + Math.max(0, now - downAt) / HOLD_MS);
      paint(nv);
      $('#holdStateT').textContent = nv < 0.45 ? '铜绿还在往指尖爬……别松。' : nv < 0.85 ? '它在往上够，稳住，别换气。' : '快到头了……再憋半口气。';
      if (nv >= 1) { complete(); return; }
      raf = requestAnimationFrame(tick);
    }
    function down(e) {
      if (finished || holding) return;
      if (e && e.type === 'pointerdown' && e.button !== undefined && e.button !== 0) return;
      if (e && e.preventDefault) e.preventDefault();
      if (e && e.pointerId !== undefined && btn.setPointerCapture) { try { btn.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ } }
      holding = true; last = 0;
      downAt = performance.now(); baseVal = val;
      root.classList.add('hold-holding'); btn.classList.add('holding');
      ui.classList.remove('gasp');
      $('#holdStateB').textContent = '屏息中';
      raf = requestAnimationFrame(tick);
    }
    function up(e) {
      if (!holding) return;
      if (e && e.type === 'pointerup' && e.pointerId !== undefined && btn.releasePointerCapture) {
        try { if (!btn.hasPointerCapture || btn.hasPointerCapture(e.pointerId)) btn.releasePointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
      }
      if (val >= 0.97) complete();
      else { stopRaf(); fail(); }
    }
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    btn.addEventListener('pointerleave', function () { if (holding) up(); });
    btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    btn.addEventListener('dragstart', function (e) { e.preventDefault(); });
    btn.addEventListener('selectstart', function (e) { e.preventDefault(); });
    if (!window.PointerEvent) {
      /* 极老内核回退：touch 事件同样支持按住/松手/取消 */
      btn.addEventListener('touchstart', function (e) { if (e.cancelable) e.preventDefault(); down(e); }, { passive: false });
      btn.addEventListener('touchend', function (e) { if (e.cancelable) e.preventDefault(); up(); }, { passive: false });
      btn.addEventListener('touchcancel', function () { up(); });
      btn.addEventListener('mousedown', down);
      window.addEventListener('mouseup', up);
    }
    btn.addEventListener('keydown', function (e) {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { if (e.key === ' ') e.preventDefault(); down(); }
    });
    btn.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') up(); });
    btn.addEventListener('blur', function () { if (holding) up(); });

    nextBtn.addEventListener('click', function () {
      if (!ui.classList.contains('done')) return;
      audio.sfx('ui');
      S.sub = {}; S.step = 'lock'; save(); enterStep('lock');
    });
    holdCtl = { cancel: function () { holding = false; stopRaf(); clearTimeout(failTimer); } };
  }

  /* ══════════════════ 实验解谜 · 一：铜锁除锈 ══════════════════ */
  function lockSolvedHtml(k) {
    const d = D.lock;
    return '<b>成了。</b>' + (d.ok[k] || d.ok.HCl) + '<br><br>' + d.reveal +
      '<span class="eq-chip">Cu₂(OH)₂CO₃ + 4H⁺ = 2Cu²⁺ + CO₂↑ + 3H₂O</span>';
  }
  function renderLock() {
    audio.setMood('lock', { tension: 1 });
    const d = D.lock;
    const solved = S.sub.lock === 'solved';
    const bottles = d.bottles.map(function (k) { const r = D.reagents[k]; return bottleBtn(k, r.name, r.f, r.note); }).join('');
    const methods = d.methods.map(function (m) {
      return '<button class="method" data-m="' + m.k + '" type="button"><span class="mk"></span><div><b>' + m.name + '</b><small>' + m.d + '</small></div></button>';
    }).join('');
    U.setScene('lock',
      '<div class="scene scene-lock">' +
        '<div class="scene-art"><div class="lock-art-wrap lock-fx ' + (solved ? 'solved' : '') + '" id="lockArt">' + A.lockBench() + '</div></div>' +
        '<div class="pz-sheet" id="pzSheet">' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + d.kicker + '</div>' +
            '<h2 class="pz-title">' + d.title + '</h2>' +
            '<p class="pz-sub">' + d.sub + '</p>' +
            '<div class="pz-observe">' + d.sceneLine + '</div>' +
            '<div class="pz-label">① 取一瓶药水 <small>看清化学式和说明再拿</small></div>' +
            '<div class="bottle-grid" id="pzBottles">' + bottles + '</div>' +
            '<div class="pz-label">② 选一种手法 <small>药水对了，手法也要对</small></div>' +
            '<div id="pzMethods">' + methods + '</div>' +
            '<div class="pz-result ' + (solved ? 'good' : '') + '" id="pzResult">' + (solved ? lockSolvedHtml(S.sub.lockPick) : '还没动手。先点一瓶药水，再选一种手法，然后点“动手”。') + '</div>' +
          '</div>' +
          '<div class="pz-foot" id="pzFoot"></div>' +
        '</div>' +
      '</div>');

    const artEl = $('#lockArt'), sheet = $('#pzSheet'), res = $('#pzResult'), foot = $('#pzFoot');
    let pickK = null, pickM = null, busy = solved, hintLv = 0;
    const btns = $$('.bottle', sheet), mbtns = $$('.method', sheet);

    function setFooterSolved() {
      foot.innerHTML = '<button class="btn primary" id="pzNext" type="button">收好铜锁，退回屋里 →</button>';
      $('#pzNext').addEventListener('click', function () { audio.sfx('ui'); S.sub = {}; S.step = 'safe1'; save(); enterStep('safe1'); });
    }
    if (solved) {
      btns.forEach(function (b) { b.disabled = true; });
      mbtns.forEach(function (b) { b.disabled = true; });
      setFooterSolved();
      return;
    }
    foot.innerHTML =
      '<button class="btn primary" id="pzGo" type="button">' + U.icon('drop') + ' 动手</button>' +
      '<button class="btn small hint-btn" id="pzHint" type="button">' + U.icon('hint') + ' 提示 <span id="pzHintN">0/2</span></button>' +
      '<div class="hint-box" id="pzHintBox"></div>';

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pickK = b.getAttribute('data-k');
        btns.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); guideSync();
      });
    });
    mbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pickM = b.getAttribute('data-m');
        mbtns.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); guideSync();
      });
    });
    $('#pzHint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++;
      S.stats.hints++; save();
      const box = $('#pzHintBox');
      box.textContent = d.hints[hintLv - 1]; box.classList.add('on');
      $('#pzHintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#pzHint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#pzGo').addEventListener('click', function () {
      if (busy) return;
      if (!pickK || !pickM) {
        U.toast('先取一瓶药水，再选一种手法。');
        U.shake(sheet, 'shake-soft');
        return;
      }
      guideMark('puzzle'); guideSync();
      const k = pickK, m = pickM;
      const good = !!d.ok[k] && m === 'swab';
      if (good) {
        busy = true;
        if (U.clearScare) U.clearScare();
        btns.forEach(function (b) { b.disabled = true; });
        mbtns.forEach(function (b) { b.disabled = true; });
        const hb = $('#pzHint'); if (hb) hb.disabled = true;
        const box = $('#pzHintBox'); if (box) box.classList.remove('on');
        res.className = 'pz-result good';
        res.innerHTML = lockSolvedHtml(k);
        artEl.classList.remove('bad', 'scrub', 'solved'); void artEl.offsetWidth; artEl.classList.add('fizz');
        audio.sfx('fizz'); U.flash('teal'); audio.setTension(2);
        S.sub.lock = 'solved'; S.sub.lockPick = k;
        addClue('c_lockmark');
        save();
        later(function () { artEl.classList.remove('fizz'); artEl.classList.add('solved'); audio.sfx('chime'); }, 1150);
        later(function () { setFooterSolved(); }, 1500);
      } else {
        /* 错答即死：铜锁除锈选错药水或手法，铜绿顺着指尖爬上来 */
        const txt = d.wrong[k + '|' + m] || '什么也没发生。药水顺着锁面淌下去，锈一点没动。';
        const dangerous = (m === 'soak' && (k === 'HCl' || k === 'H2SO4'));
        audio.sfx(dangerous ? 'hurt' : 'wrong');
        if (dangerous) U.flash('red');
        U.shake($('.scene-lock'), 'shake-hard');
        die({ ch: 1, kind: 'lock', cause: txt, lesson: '正确解法：' + (d.hints[1] || d.hints[0] || '') + ' 原理：' + (d.hints[0] || '') });
      }
    });
  }

  /* ══════════════════ 安全锚（三足屋） ══════════════════ */
  function renderSafe(n) {
    audio.setMood(n === 1 ? 'safe' : 'safe2', { tension: 0 });
    const lines = n === 1 ? D.safe1 : D.safe2;
    const appScene = n === 1 ? 'safe1' : 'safe2';
    const cls = n === 1 ? 'scene-safe1' : 'scene-safe2';
    const tagB = n === 1 ? '安全锚 · 炉火还旺' : '安全锚 · 炉火重燃';
    const tagS = n === 1 ? '雨声退到窗外。先喘口气，听小燧把刚才的反应捋一遍。' : '反手闩上门。把刚才的惊吓，拆成看得懂的反应。';
    U.setScene(appScene,
      '<div class="scene ' + cls + '">' +
        '<div class="scene-art">' + A.safeRoom(n) + '</div>' +
        '<div class="anchor-tag"><b>' + tagB + '</b><span>' + tagS + '</span></div>' +
      '</div>');
    audio.sfx('warm');
    U.say(lines, function () {
      if (n === 1) { S.sub = {}; S.step = 'window'; save(); enterStep('window'); }
      else { S.sub = {}; S.step = 'cu'; save(); enterStep('cu'); }
    }, {
      onLine: function (l) {
        if (n === 1 && l.fx === 'note') addNotes(['n_patina', 'n_acid_iron']);
        if (n === 2 && l.fx === 'note') { S.ruleRev = true; addNote('n_rule_rev'); save(); }
      }
    });
  }

  /* ══════════════════ 实验解谜 · 二：守夜窗显影 ══════════════════ */
  function renderWindow() {
    const d = D.window;
    const stage = S.sub.win || 'spray';
    audio.setMood('window', { tension: stage === 'spray' ? 1 : 3 });
    const revealed = stage !== 'spray';

    if (stage === 'outro') {
      U.setScene('window',
        '<div class="scene scene-window">' +
          '<div class="scene-art"><div class="win-art-wrap win-revealed win-choice" id="winArt">' + A.windowScene() + '</div></div>' +
          '<div id="winChoiceSlot"></div>' +
        '</div>');
      startWinOutro();
      return;
    }

    const bottles = d.bottles.map(function (k) {
      const r = D.reagents[k];
      const small = (d.labels[k] || r.note) + ' · ' + r.note;
      return bottleBtn(k, r.name, r.f, small);
    }).join('');
    U.setScene('window',
      '<div class="scene scene-window ' + (stage === 'choice' ? 'win-choice-stage' : '') + '">' +
        '<div class="scene-art"><div class="win-art-wrap ' + (revealed ? 'win-revealed' : '') + ' ' + (stage !== 'spray' ? 'win-choice' : '') + '" id="winArt">' + A.windowScene() + '</div></div>' +
        '<div class="pz-sheet win-sheet" id="winSheet"' + (stage !== 'spray' ? ' style="display:none"' : '') + '>' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + d.kicker + '</div>' +
            '<h2 class="pz-title">' + d.title + '</h2>' +
            '<p class="pz-sub">' + d.sub + '</p>' +
            '<div class="pz-observe">窗玻璃：几乎看不见的淡黄印子（顾伯用 FeCl₃ 溶液留下的）　｜　窗台：四只标签泡坏的喷雾瓶</div>' +
            '<div class="pz-label">取一瓶喷雾 <small>标签只剩半边，看清残字和颜色</small></div>' +
            '<div class="bottle-grid four" id="winBottles">' + bottles + '</div>' +
            '<div class="win-status" id="winStatus">先认准哪瓶只认 Fe³⁺。喷错了，印子会被冲花。</div>' +
          '</div>' +
          '<div class="pz-foot" id="winFoot">' +
            '<button class="btn primary" id="winGo" type="button">' + U.icon('drop') + ' 喷上去</button>' +
            '<button class="btn small hint-btn" id="winHint" type="button">' + U.icon('hint') + ' 提示 <span id="winHintN">0/2</span></button>' +
            '<div class="hint-box" id="winHintBox"></div>' +
          '</div>' +
        '</div>' +
        '<div id="winChoiceSlot"></div>' +
      '</div>');

    if (stage === 'choice') { renderWinChoice(); return; }

    const artEl = $('#winArt'), sheet = $('#winSheet'), st = $('#winStatus');
    const bts = $$('.bottle', sheet);
    let pick = null, busy = false, hintLv = 0;

    bts.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pick = b.getAttribute('data-k');
        bts.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); guideSync();
      });
    });
    $('#winHint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++; S.stats.hints++; save();
      const box = $('#winHintBox'); box.textContent = d.hints[hintLv - 1]; box.classList.add('on');
      $('#winHintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#winHint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#winGo').addEventListener('click', function () {
      if (busy) return;
      if (!pick) { U.toast('先取一瓶喷雾。'); U.shake(sheet, 'shake-soft'); return; }
      guideMark('window'); guideSync();
      const k = pick;
      audio.sfx('spray');
      if (k === 'KSCN') {
        busy = true;
        if (U.clearScare) U.clearScare();
        artEl.classList.remove('missed'); artEl.classList.add('spraying');
        st.className = 'win-status good';
        st.innerHTML = '<b>显形了。</b>' + d.okLine;
        audio.sfx('fizz');
        bts.forEach(function (b) { b.disabled = true; });
        $('#winGo').disabled = true; $('#winHint').disabled = true;
        const hb = $('#winHintBox'); if (hb) hb.classList.remove('on');
        S.sub.win = 'choice'; save();
        later(function () { artEl.classList.remove('spraying'); artEl.classList.add('win-revealed'); audio.sfx('chime'); U.flash('amber'); audio.setTension(3); }, 460);
        later(function () { enterWinChoice(); }, 2400);
      } else {
        /* 错答即死：喷错一瓶，窗上的东西转过头来 */
        const txt = d.wrong[k] || '喷上去，什么也没显出来。窗玻璃里的影子动了一下。';
        audio.sfx('wrong');
        U.shake(sheet, 'shake-hard');
        die({ ch: 1, kind: 'winSpray', cause: txt, lesson: '正确做法：' + (d.hints.join(' ')) });
      }
    });
  }
  function enterWinChoice() {
    const scene = $('.scene-window'); if (!scene) return;
    scene.classList.add('win-choice-stage');
    const sheet = $('#winSheet'); if (sheet) sheet.style.display = 'none';
    const artEl = $('#winArt');
    if (artEl) { artEl.classList.add('win-revealed', 'win-choice'); artEl.classList.remove('spraying'); }
    audio.sfx('sting'); audio.setTension(3); U.flash('teal'); U.shake(scene, 'shake-soft');
    renderWinChoice();
    guideSync();
  }
  function renderWinChoice() {
    const d = D.window, c = d.choice;
    const slot = $('#winChoiceSlot'); if (!slot) return;
    slot.innerHTML = '<div class="win-choicebox" id="winChoiceBox">' +
        '<div class="wc-kicker">夜规 · 第四条</div>' +
        '<h3>' + c.prompt + '</h3>' +
        '<div class="wc-sub">' + c.sub + '</div>' +
        '<div class="win-opts">' + c.opts.map(function (o) {
          return '<button class="win-opt ' + (o.k === 'stare' ? 'stare' : '') + '" data-k="' + o.k + '" type="button">' + o.label + '</button>';
        }).join('') + '</div>' +
        '<div class="win-fb" id="winFb"></div>' +
      '</div>';
    const box = $('#winChoiceBox'), fb = $('#winFb');
    $$('.win-opt', box).forEach(function (b) {
      b.addEventListener('click', function () {
        guideMark('winChoice'); guideSync();
        const k = b.getAttribute('data-k');
        if (k === 'stare') {
          $$('.win-opt', box).forEach(function (x) { x.disabled = true; });
          if (U.clearScare) U.clearScare();
          audio.setTension(4); audio.sfx('sting'); audio.sfx('boom');
          U.flash('red'); U.shake($('.scene-window'), 'shake-hard');
          S.sub.win = 'outro'; save();
          later(function () { startWinOutro(); }, 950);
        } else {
          /* 错答即死：夜规第四条选错回应，玻璃里的倒影先动了 */
          const txt = c.wrong[k] || '不对。夜规第四条不是这么写的。';
          audio.sfx('hurt'); U.flash('red');
          U.shake(box, 'shake-hard');
          const stare = (c.opts.filter(function (o) { return o.k === 'stare'; })[0] || {}).label || '盯住玻璃里的倒影，绝不回头';
          die({ ch: 1, kind: 'winChoice', cause: txt, lesson: '夜规第四条「' + D.rules.mirror.title + '」：' + D.rules.mirror.text + ' 正确回应：' + stare + '。' });
        }
      });
    });
  }
  function startWinOutro() {
    const slot = $('#winChoiceSlot'); if (slot) slot.innerHTML = '';
    const scene = $('.scene-window'); if (scene) scene.classList.remove('win-choice-stage');
    const artEl = $('#winArt'); if (artEl) { artEl.classList.add('win-choice', 'win-revealed'); artEl.style.display = ''; }
    audio.setMood('window', { tension: 3 });
    audio.sfx('whisper');
    U.say(D.window.outro, function () {
      addNote('n_scn');
      S.sub = {}; S.step = 'safe2'; save(); enterStep('safe2');
    }, {
      onLine: function (l) {
        if (l.fx === 'melt') addClue('c_window');
      }
    });
  }

  /* ══════════════════ 实验解谜 · 三：听名门铁牌 ══════════════════ */
  function cuSolvedHtml() {
    const d = D.cu;
    return '<b>红字出来了。</b>' + d.ok + '<br><br>' + d.reveal +
      '<span class="eq-chip">Fe + Cu²⁺ = Fe²⁺ + Cu</span>';
  }
  function renderCu() {
    audio.setMood('cu', { tension: 1 });
    const d = D.cu;
    const solved = S.sub.cu === 'solved';
    const bottles = d.bottles.map(function (k) {
      const r = D.reagents[k];
      const lab = d.labels[k] ? d.labels[k] + ' · ' + r.note : r.note;
      return bottleBtn(k, r.name, r.f, lab);
    }).join('');
    const methods = d.methods.map(function (m) {
      return '<button class="method" data-m="' + m.k + '" type="button"><span class="mk"></span><div><b>' + m.name + '</b><small>' + m.d + '</small></div></button>';
    }).join('');
    U.setScene('cu',
      '<div class="scene scene-cu">' +
        '<div class="scene-art"><div class="cu-art-wrap ' + (solved ? 'solved' : '') + '" id="cuArt">' + A.cuBench() + '</div></div>' +
        '<div class="pz-sheet" id="pzSheet">' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + d.kicker + '</div>' +
            '<h2 class="pz-title">' + d.title + '</h2>' +
            '<p class="pz-sub">' + d.sub + '</p>' +
            '<div class="pz-observe">' + d.sceneLine + '</div>' +
            '<div class="pz-label">① 取一瓶药水 <small>认颜色，也认离子</small></div>' +
            '<div class="bottle-grid" id="pzBottles">' + bottles + '</div>' +
            '<div class="pz-label">② 选一种手法 <small>要让字显出来，还不能糊</small></div>' +
            '<div id="pzMethods">' + methods + '</div>' +
            '<div class="pz-result ' + (solved ? 'good' : '') + '" id="pzResult">' + (solved ? cuSolvedHtml() : '铁牌是单质的铁。想想：谁能让它自己“长”出红字？') + '</div>' +
          '</div>' +
          '<div class="pz-foot" id="pzFoot"></div>' +
        '</div>' +
      '</div>');

    const artEl = $('#cuArt'), sheet = $('#pzSheet'), res = $('#pzResult'), foot = $('#pzFoot');
    const btns = $$('.bottle', sheet), mbtns = $$('.method', sheet);
    let pickK = null, pickM = null, busy = solved, hintLv = 0;

    function setFooterSolved() {
      foot.innerHTML = '<button class="btn primary" id="pzNext" type="button">去听名门，念出这个名字 →</button>';
      $('#pzNext').addEventListener('click', function () { audio.sfx('ui'); S.sub = {}; S.step = 'bossIntro'; save(); enterStep('bossIntro'); });
    }
    if (solved) {
      btns.forEach(function (b) { b.disabled = true; });
      mbtns.forEach(function (b) { b.disabled = true; });
      setFooterSolved();
      return;
    }
    foot.innerHTML =
      '<button class="btn primary" id="pzGo" type="button">' + U.icon('drop') + ' 动手</button>' +
      '<button class="btn small hint-btn" id="pzHint" type="button">' + U.icon('hint') + ' 提示 <span id="pzHintN">0/2</span></button>' +
      '<div class="hint-box" id="pzHintBox"></div>';

    function showHint() {
      hintLv++;
      S.stats.hints++; save();
      const box = $('#pzHintBox');
      let text = d.hints[hintLv - 1];
      if (hintLv === 2 && pickK && d.hintsAfterFail && d.hintsAfterFail[pickK]) text = d.hintsAfterFail[pickK];
      box.textContent = text; box.classList.add('on');
      $('#pzHintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#pzHint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pickK = b.getAttribute('data-k');
        btns.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); guideSync();
        if (hintLv > 0 && hintLv < 2) { /* 保持原提示 */ }
      });
    });
    mbtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pickM = b.getAttribute('data-m');
        mbtns.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); guideSync();
      });
    });
    $('#pzHint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      audio.sfx('ui');
      showHint();
    });
    $('#pzGo').addEventListener('click', function () {
      if (busy) return;
      if (!pickK || !pickM) { U.toast('先取一瓶药水，再选一种手法。'); U.shake(sheet, 'shake-soft'); return; }
      guideMark('puzzle'); guideSync();
      const k = pickK, m = pickM;
      const good = (k === 'CuSO4' && m === 'quick');
      if (good) {
        busy = true;
        if (U.clearScare) U.clearScare();
        btns.forEach(function (b) { b.disabled = true; });
        mbtns.forEach(function (b) { b.disabled = true; });
        const hb = $('#pzHint'); if (hb) hb.disabled = true;
        const box = $('#pzHintBox'); if (box) box.classList.remove('on');
        res.className = 'pz-result good';
        res.innerHTML = cuSolvedHtml();
        artEl.classList.remove('wronging'); void artEl.offsetWidth; artEl.classList.add('solved');
        audio.sfx('spray');
        U.flash('amber'); audio.setTension(2);
        S.sub.cu = 'solved'; S.sub.cuPick = k;
        addClue('c_name');
        addNote('n_cu_disp');
        save();
        later(function () { audio.sfx('hitCopper'); }, 700);
        later(function () { audio.sfx('chime'); U.flash('amber'); }, 1900);
        later(function () { setFooterSolved(); }, 900);
      } else {
        /* 错答即死：听名门选错药水或手法，铁牌上的红字渗出来 */
        const key = k + '|' + m;
        const txt = d.wrong[key] || (d.hintsAfterFail && d.hintsAfterFail[k]) || '什么也没发生。铁牌上的字被抹掉了。';
        const harsh = (k === 'HCl' && m === 'soak');
        audio.sfx(harsh ? 'hurt' : 'wrong');
        if (harsh) U.flash('red');
        U.shake(sheet, 'shake-hard');
        die({ ch: 1, kind: 'cu', cause: txt, lesson: '正确原理：铁牌上只有单质铁，用 CuSO₄ 溶液 + 快浸：Fe + Cu²⁺ = Fe²⁺ + Cu。' + (d.hints.join(' ')) });
      }
    });
  }

  /* ══════════════════ 听名 · 门开（Boss 登场） ══════════════════ */
  function renderBossIntro() {
    audio.setMood('bossintro', { tension: 3 });
    U.setScene('bossIntro',
      '<div class="scene scene-bossintro">' +
        '<div class="scene-art">' + A.boss('shell') + '</div>' +
      '</div>');
    U.say(D.bossIntro, function () {
      const p0 = D.boss.phases[0];
      S.sub = { boss: { p: 0, hp: p0.hp, pressure: 0, flame: D.boss.maxFlame } };
      audio.setMood('boss', { tension: 4, phase: 0 });
      S.step = 'boss'; save(); enterStep('boss');
    }, {
      onLine: function (l) {
        const scene = $('.scene-bossintro');
        if (l.fx === 'bossEnter' && scene) {
          scene.classList.add('entered');
          audio.setMood('boss', { tension: 4, phase: 0 });
          audio.sfx('boom'); U.flash('amber'); U.shake(scene, 'shake-hard');
        }
        if (l.fx === 'bossEye' && scene) { audio.setMood('boss', { tension: 5, phase: 0 }); U.shake(scene, 'shake-hard'); }
      }
    });
  }

  /* ══════════════════ Boss · 铜锈守门人 ══════════════════ */
  function renderBoss() {
    const d = D.boss;
    if (!S.sub.boss) S.sub.boss = { p: 0, hp: d.phases[0].hp, pressure: 0, flame: d.maxFlame };
    const B = S.sub.boss;
    if (B.p >= d.phases.length) { B.p = d.phases.length - 1; B.hp = 1; }
    if (B.hp === undefined || B.hp === null) B.hp = d.phases[B.p].hp;
    if (B.hp <= 0) B.hp = 1;
    if (B.pressure === undefined) B.pressure = 0;
    if (B.flame === undefined) B.flame = d.maxFlame;
    if (B.flame <= 0) B.flame = 1;
    if (B.flame > d.maxFlame) B.flame = d.maxFlame;
    let hintLv = 0, surgeN = Number(B.surgeN) || 0;
    bossBusy = false;

    const pips = d.phases.map(function (ph, i) {
      return '<span class="boss-phase-pip ' + (i < B.p ? 'done' : i === B.p ? 'on' : '') + '" data-i="' + i + '"><i></i>' + ph.name + '</span>';
    }).join('');
    const flames = [0, 1, 2].map(function (i) { return '<span class="fl ' + (i >= B.flame ? 'off' : '') + '">' + U.icon('flame') + '</span>'; }).join('');
    const psegs = [0, 1, 2, 3, 4, 5].map(function (i) { return '<span class="pseg ' + (i < B.pressure ? 'on' : '') + '"></span>'; }).join('');

    U.setScene('boss',
      '<div class="scene scene-boss">' +
        '<div class="boss-root" id="bossRoot">' +
          '<div class="boss-art" id="bossArt">' + A.boss(d.phases[B.p].key) + '</div>' +
          '<div class="boss-fx" id="bossFx"></div>' +
          '<div class="boss-top">' +
            '<div class="boss-name">' + d.name + '<small>' + d.sub + '</small></div>' +
            '<div class="boss-phases" id="bossPips">' + pips + '</div>' +
            '<div class="boss-hpwrap"><span class="boss-hp-label" id="bossHpLabel"></span><div class="boss-hpbar" id="bossHpbar"></div></div>' +
          '</div>' +
          '<div class="boss-flame" id="bossFlame"><span>小燧</span>' + flames + '</div>' +
          '<div class="boss-press ' + (B.pressure >= 4 ? 'high' : '') + '" id="bossPress">门息<span class="psegs" id="bossPsegs">' + psegs + '</span></div>' +
          '<div class="boss-quip" id="bossQuip"><div class="bq-who" id="bqWho"></div><div class="bq-text" id="bqText"></div><div class="bq-eq" id="bqEq" hidden></div></div>' +
          '<div class="boss-bottom" id="bossBottom">' +
            '<div class="boss-hintbar"><button class="boss-hint-btn" id="bossHint" type="button">' + U.icon('hint') + ' 提示 <span id="bossHintN">0/2</span></button><span class="boss-hint-txt muted" id="bossHintTxt"></span></div>' +
            '<div class="boss-hand" id="bossHand"></div>' +
          '</div>' +
          '<div class="boss-banner" id="bossBanner"><div class="bb-k" id="bbK"></div><div class="bb-t" id="bbT"></div><div class="bb-s" id="bbS"></div></div>' +
          '<div class="boss-out" id="bossOut"><h3>门息散了</h3><p></p><button class="btn primary" id="bossOutBtn" type="button">从锈里看过去 →</button><div class="bo-tip"></div></div>' +
        '</div>' +
      '</div>');

    const root = $('#bossRoot'), artEl = $('#bossArt'), fx = $('#bossFx'), hand = $('#bossHand'), quipEl = $('#bossQuip');
    const bqWho = $('#bqWho'), bqText = $('#bqText'), bqEq = $('#bqEq'), hintBtn = $('#bossHint'), hintN = $('#bossHintN'), hintTxt = $('#bossHintTxt');

    function ph() { return d.phases[B.p]; }
    function setQuip(who, text, tone, eq) {
      bqWho.textContent = who; bqText.textContent = text;
      bqText.className = 'bq-text' + (tone ? ' ' + tone : '');
      if (eq) { bqEq.hidden = false; bqEq.textContent = eq; } else { bqEq.hidden = true; bqEq.textContent = ''; }
    }
    function renderPips() {
      $$('.boss-phase-pip', root).forEach(function (el, i) { el.classList.toggle('done', i < B.p); el.classList.toggle('on', i === B.p); });
    }
    function renderHp() {
      const p = ph();
      let s = '';
      for (let i = 0; i < p.hp; i++) s += '<span class="boss-hpseg ' + (i < B.hp ? 'on ' + (p.key === 'core' ? 'core' : p.key === 'blood' ? 'blood' : '') : '') + '"></span>';
      $('#bossHpbar').innerHTML = s;
      $('#bossHpLabel').textContent = p.name + ' · 门息 ' + B.hp + ' / ' + p.hp;
    }
    function renderFlame() { $$('#bossFlame .fl').forEach(function (el, i) { el.classList.toggle('off', i >= B.flame); }); }
    function renderPress() {
      $$('#bossPsegs .pseg').forEach(function (el, i) { el.classList.toggle('on', i < B.pressure); });
      $('#bossPress').classList.toggle('high', B.pressure >= 4);
    }
    function renderHint() {
      hintN.textContent = hintLv + '/2';
      if (hintLv === 0) { hintTxt.className = 'boss-hint-txt muted'; hintTxt.textContent = ph().goal; }
      else { hintTxt.className = 'boss-hint-txt show'; hintTxt.textContent = ph().hints[hintLv - 1]; }
      hintBtn.disabled = hintLv >= 2;
    }
    function renderHand() {
      hand.innerHTML = ph().hand.map(function (k) {
        const r = D.reagents[k];
        return '<button class="reagent" data-k="' + k + '" type="button">' + A.bottleSVG(k) + '<span class="rt"><b>' + r.name + '</b><em>' + r.f + '</em></span></button>';
      }).join('');
      $$('.reagent', hand).forEach(function (b) { b.addEventListener('click', function () { throwReagent(b.getAttribute('data-k'), b); }); });
    }
    function spawnBurst(fxType) {
      const types = fxType === 'acid' ? ['acid', 'acid', 'drip'] : fxType === 'copper' ? ['cu', 'cu', 'cusmoke', 'spark'] : ['ash', 'ash', 'leaf', 'spark'];
      let html = '';
      for (let i = 0; i < 24; i++) {
        const t = types[Math.floor(Math.random() * types.length)];
        const x = 50 + (Math.random() * 14 - 7);
        const y = 36 + (Math.random() * 20 - 10);
        const s = t === 'cusmoke' ? (26 + Math.random() * 30) : (5 + Math.random() * 9);
        const dx = Math.round(Math.random() * 280 - 140);
        const dy = Math.round(-10 - Math.random() * 200);
        const rot = Math.round(Math.random() * 360);
        html += '<span class="pf ' + t + '" style="--x:' + x.toFixed(1) + '%;--y:' + y.toFixed(1) + '%;--s:' + s.toFixed(0) + 'px;--d:' + (0.9 + Math.random() * 0.7).toFixed(2) + 's;--dl:' + (Math.random() * 0.12).toFixed(2) + 's;--dx:' + dx + 'px;--dy:' + dy + 'px;--gs:' + (0.9 + Math.random() * 0.9).toFixed(2) + ';--rot:' + rot + 'deg"></span>';
      }
      fx.insertAdjacentHTML('beforeend', html);
      later(function () { if (fx) fx.innerHTML = ''; }, 2300);
    }
    function setBusy(b) {
      bossBusy = b;
      hand.style.pointerEvents = b ? 'none' : '';
      $$('.reagent', hand).forEach(function (x) { x.disabled = b; });
    }
    function showOut() {
      root.classList.add('is-out');
      setQuip(d.name, ph().breakLine, 'bad');
      $('#bossOut p').textContent = '最后一丝红雾散尽，锈甲一片片剥落，像一场倒着下的雨。神龛里只剩一个瘦瘦的老人影子，朝你抬了抬手。';
      $('#bossOutBtn').textContent = '从锈里看过去 →';
      const tip = $('.bo-tip', root); if (tip) tip.textContent = '第一章 · Boss 战结束 · 手上还剩 ' + B.flame + ' 簇火';
      $('#bossOutBtn').addEventListener('click', function () {
        if ($('#bossOutBtn').dataset.locked) return;
        $('#bossOutBtn').dataset.locked = '1';
        audio.sfx('ui'); S.sub = {}; S.step = 'bossEnd'; save(); enterStep('bossEnd');
      });
    }
    function breakPhase() {
      const p = ph();
      setBusy(true);
      addNote(d.victoryNotes[B.p]);
      const banner = $('#bossBanner');
      $('#bbK').textContent = p.name + ' · 击破';
      $('#bbT').textContent = p.breakTitle;
      $('#bbS').textContent = p.breakSub;
      banner.className = 'boss-banner on' + (B.p >= 1 ? ' blood' : '');
      setQuip(d.name + ' · ' + p.name, p.breakLine, B.p === d.phases.length - 1 ? 'bad' : '');
      audio.sfx('phase'); U.shake(root, 'shake-hard'); U.flash(B.p >= 1 ? 'red' : 'amber');
      if (B.p < d.phases.length - 1) {
        const np = d.phases[B.p + 1];
        later(function () {
          B.p++; B.hp = np.hp; B.pressure = 0; save();
          artEl.innerHTML = A.boss(np.key);
          artEl.classList.remove('entering'); void artEl.offsetWidth; artEl.classList.add('entering');
          later(function () { artEl.classList.remove('entering'); }, 950);
          renderPips(); renderHp(); renderFlame(); renderPress(); renderHand();
          hintLv = 0; renderHint();
          audio.setMood('boss', { tension: 4 + B.p * 0.6, phase: B.p });
          setQuip(d.name + ' · ' + np.name, np.enterLine, '');
          U.flash(B.p === 2 ? 'red' : 'amber');
        }, 520);
        later(function () {
          banner.className = 'boss-banner';
          setBusy(false); save();
        }, 1900);
      } else {
        save();
        later(function () {
          banner.className = 'boss-banner';
          showOut();
          audio.sfx('lampOut'); U.flash('dark');
          addClue('c_page');
          later(function () { audio.sfx('boom'); audio.setMood('bossend', { tension: 1 }); }, 650);
        }, 1700);
      }
    }
    function resolveThrow(k, btn) {
      const p = ph();
      if (btn) btn.classList.remove('throwing');
      if (p.valid[k]) {
        if (U.clearScare) U.clearScare();
        const v = p.valid[k];
        B.hp = Math.max(0, B.hp - 1);
        root.classList.remove('boss-impulse'); void root.offsetWidth; root.classList.add('boss-impulse');
        later(function () { root.classList.remove('boss-impulse'); }, 480);
        spawnBurst(v.fx);
        audio.sfx(v.fx === 'acid' ? 'hitAcid' : v.fx === 'copper' ? 'hitCopper' : 'hitIron');
        U.flashFor(v.fx);
        setQuip(d.name + ' · ' + p.name, v.line, 'good', v.eq);
        S.stats.hitsOk = (S.stats.hitsOk || 0) + 1;
        renderHp(); save();
        if (B.hp <= 0) later(function () { breakPhase(); }, 820);
        else later(function () { setBusy(false); }, 640);
      } else {
        const txt = p.wrong[k] || '药水泼上去，什么也没发生。';
        audio.sfx('wrong'); U.flash('red'); U.shake(root, 'shake-hard');
        if (H.core && H.core.dieBoss) H.core.dieBoss(1, p, txt, k);
        return;
      }
    }
    function throwReagent(k, btn) {
      if (bossBusy || root.classList.contains('is-out')) return;
      if (!guideState().seen.boss) { guideMark('boss'); guideSync(); }
      setBusy(true);
      if (btn) btn.classList.add('throwing');
      audio.sfx('pour');
      const tw = document.createElement('div');
      tw.className = 'boss-throw'; tw.innerHTML = A.bottleSVG(k);
      tw.style.setProperty('--tx', Math.round(Math.random() * 80 - 40) + 'px');
      root.appendChild(tw);
      later(function () { if (tw.parentNode) tw.parentNode.removeChild(tw); }, 580);
      later(function () { resolveThrow(k, btn); }, 470);
    }

    hintBtn.addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++; audio.sfx('ui'); S.stats.hints++; save();
      renderHint();
    });

    audio.setMood('boss', { tension: 4 + B.p * 0.6 + B.pressure * 0.25, phase: B.p });
    renderHp(); renderFlame(); renderPress(); renderHand(); renderHint();
    setQuip(d.name + ' · ' + ph().name, ph().enterLine, '');
    guideSync();
  }

  /* ══════════════════ 余烬 · 顾伯 ══════════════════ */
  function renderBossEnd() {
    audio.setMood('bossend', { tension: 1 });
    U.setScene('bossEnd',
      '<div class="scene scene-bossend">' +
        '<div class="scene-art">' + A.boss('calm') + '</div>' +
      '</div>');
    U.say(D.bossEnd, function () {
      addClue('c_page');
      S.sub = { quiz: { i: 0, lit: [false, false, false], done: [], finished: false } };
      S.step = 'quiz'; save(); enterStep('quiz');
    }, {
      onLine: function (l) {
        if (l.fx === 'calm') { audio.setMood('bossend', { tension: 1 }); audio.sfx('chime'); }
        if (l.fx === 'pageGlow') addClue('c_page');
      }
    });
  }

  /* ══════════════════ 守夜考卷 · 回魂三问 ══════════════════ */
  function renderQuiz() {
    const q = D.quiz;
    if (!S.sub.quiz) S.sub.quiz = { i: 0, lit: [false, false, false], done: [], finished: false };
    const Q = S.sub.quiz;
    if (!Array.isArray(Q.lit) || Q.lit.length !== 3) Q.lit = [false, false, false];
    if (!Array.isArray(Q.done)) Q.done = [];
    audio.setMood('quiz', { tension: 2 });

    U.setScene('quiz',
      '<div class="scene scene-quiz">' +
        '<div class="scene-art" id="quizArt">' + A.quiz(Q.lit) + '</div>' +
        '<div class="quiz-card" id="quizCard" style="visibility:hidden">' +
          '<div class="quiz-kicker">' + q.kicker + '</div>' +
          '<h2 class="quiz-title">' + q.title + '</h2>' +
          '<div class="quiz-sub">' + q.sub + '</div>' +
          '<div class="quiz-lamps">' + q.lamps.map(function (_, i) {
            return '<span class="quiz-lampchip ' + (Q.lit[i] ? 'on' : '') + '" data-i="' + i + '"><span class="fl">' + U.icon('flame') + '</span>灯' + ['一', '二', '三'][i] + '</span>';
          }).join('') + '</div>' +
          '<div id="quizStage"></div>' +
        '</div>' +
      '</div>');

    const card = $('#quizCard'), stage = $('#quizStage');
    function redrawArt() {
      const a = $('#quizArt'); if (a) a.innerHTML = A.quiz(Q.lit);
      $$('.quiz-lampchip', card).forEach(function (el, j) { el.classList.toggle('on', !!Q.lit[j]); });
    }
    function showStage() {
      card.style.visibility = 'visible';
      if (!Q.finished && Q.lit.every(Boolean)) { Q.finished = true; save(); }
      if (Q.finished) { renderDoneStage(); return; }
      const i = Q.i, L = q.lamps[i];
      stage.innerHTML = '<div class="quiz-q">' + L.q + '</div>' +
        L.opts.map(function (o, j) {
          return '<button class="quiz-opt" data-k="' + o.k + '" type="button"><span class="ql">' + 'ABC'[j] + '</span><span>' + o.t + '</span></button>';
        }).join('') +
        '<div class="quiz-fb" id="quizFb" style="display:none"></div>' +
        '<button class="quiz-next btn primary" id="quizNext" type="button" style="display:none"></button>';
      const fb = $('#quizFb'), nextBtn = $('#quizNext');
      $$('.quiz-opt', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled || b.classList.contains('wrong')) return;
          const k = b.getAttribute('data-k');
          const o = L.opts.filter(function (x) { return x.k === k; })[0];
          if (!o || Q.lit[i]) return;
          guideMark('quiz');
          if (o.ok) {
            b.classList.add('right');
            if (U.clearScare) U.clearScare();
            $$('.quiz-opt', stage).forEach(function (x) { x.disabled = true; });
            fb.style.display = ''; fb.className = 'quiz-fb good'; fb.textContent = '答对了。' + o.why;
            Q.lit[i] = true;
            if (Q.done.indexOf(k) < 0) Q.done.push(k);
            audio.sfx('chime'); U.flash('amber'); U.shake(card, 'shake-soft');
            redrawArt();
            nextBtn.style.display = '';
            nextBtn.textContent = i < 2 ? '下一盏灯 →' : '三盏灯都亮了 →';
            if (Q.lit.every(Boolean)) { Q.finished = true; addNote('n_quiz'); }
            save();
            guideSync();
          } else {
            const okO = L.opts.filter(function (x) { return x.ok; })[0] || {};
            audio.sfx('wrong'); U.shake(card, 'shake-soft');
            if (H.core && H.core.dieQuiz) {
              H.core.dieQuiz(1, o.why, (okO.t || '') + '。' + (okO.why || ''));
            }
            return;
          }
        });
      });
      nextBtn.addEventListener('click', function () {
        if (Q.finished) { showStage(); return; }
        if (i < 2 && Q.lit[i]) { Q.i = i + 1; save(); audio.sfx('ui'); showStage(); }
        else if (i === 2 && Q.lit[2]) { Q.finished = true; save(); audio.sfx('spark'); U.flash('amber'); showStage(); }
      });
      if (Q.lit[i]) {
        /* 已答对但未 finished（例如刷新后）：直接给下一步 */
        $$('.quiz-opt', stage).forEach(function (x) { x.disabled = true; });
        fb.style.display = ''; fb.className = 'quiz-fb good'; fb.textContent = '这盏灯已经亮了。';
        nextBtn.style.display = ''; nextBtn.textContent = i < 2 ? '下一盏灯 →' : '三盏灯都亮了 →';
      }
      guideSync();
    }
    function renderDoneStage() {
      stage.innerHTML = '<div class="quiz-done"><p>' + q.allLit + '</p>' +
        '<button class="btn primary" id="quizToEnd" type="button">天亮了，推门出去 →</button>' +
        '<div class="quiz-note">第一章 · 守夜考卷完成。手记里已补上“回魂灯”一条。</div></div>';
      $('#quizToEnd').addEventListener('click', function () { audio.sfx('ui'); S.sub = {}; S.step = 'ending'; save(); enterStep('ending'); });
    }
    if (!S.flags.quizIntro) {
      U.say(q.intro, function () { S.flags.quizIntro = true; save(); showStage(); });
    } else {
      showStage();
    }
  }

  /* ══════════════════ 结局 · 章末钩子 ══════════════════ */
  function renderEnding() {
    const E = S.sub.end || 'dawn';
    if (E === 'card') { renderEndCard('card'); return; }
    if (E === 'hookstory') { renderHookStory(); return; }
    if (E === 'done') { renderEndCard('done'); return; }

    audio.setMood('dawn', { tension: 0 });
    S.sub.end = 'dawn'; save();
    U.setScene('ending',
      '<div class="scene scene-ending">' +
        '<div class="scene-art">' + A.dawn() + '</div>' +
      '</div>');
    U.say(D.endingDawn, function () {
      S.sub.end = 'card'; save();
      renderEndCard('card');
    }, {
      onLine: function (l) { if (l.fx === 'dawn') audio.setMood('dawn', { tension: 0 }); }
    });
  }
  function renderHookStory() {
    audio.setMood('hook', { tension: 3 });
    U.setScene('ending',
      '<div class="scene scene-ending">' +
        '<div class="scene-art">' + A.hook() + '</div>' +
      '</div>', 'hook');
    U.say(D.endingHook, function () {
      S.flags.ch1Done = true;
      unlock(2);                         /* 第一章走完：解锁第二章 */
      S.sub.end = 'done'; save();
      enterStep('done');
    }, {
      onLine: function (l) {
        if (l.fx === 'hookNight') audio.setMood('hook', { tension: 3 });
        if (l.fx === 'knock') audio.setMood('hook', { tension: 4 });
      }
    });
  }
  function endCardHtml(kind) {
    const done = kind === 'done';
    const mins = Math.max(1, Math.round((Date.now() - (S.stats.t0 || Date.now())) / 60000));
    function stat(b, s) { return '<div class="end-stat"><b>' + b + '</b><span>' + s + '</span></div>'; }
    const stats = stat(S.notes.length + ' / ' + MAX_NOTES, '手记笔记') +
      stat(S.clues.length + ' / ' + MAX_CLUES, '线索') +
      stat('3 / 3', '回魂灯') +
      stat(String(S.stats.deaths || 0), '死亡次数') +
      stat(String(S.stats.hints || 0), '用过的提示') +
      stat(mins + ' 分', '守夜用时');
    const next = '<div class="end-next"><small>下一章 · 第二章</small><b>' + D.chapter.next + '</b><span>白垩村的石灰窑哑了三天：只吐白气，不出石灰。井水发涩，守窑人抱着冷窑不肯走，梁下还钉着第二块“三更”铜牌。</span></div>';
    if (!done) {
      return '<div class="end-card" id="endCard">' +
        '<div class="end-left">' +
          '<div class="end-seal-row"><span class="end-seal">封</span><span class="end-kicker">第一章 · 通关</span></div>' +
          '<h2 class="end-title">生锈的守门人</h2>' +
          '<div class="end-tag">「灯没熄。名字，还差一个“替”字。」</div>' +
          next +
        '</div>' +
        '<div class="end-right">' +
          '<div class="end-stats">' + stats + '</div>' +
          '<div class="end-actions"><button class="btn primary" id="btnToHook" type="button">看章末的信 →</button><button class="btn ghost" id="btnEndTitle" type="button">回标题</button></div>' +
          '<div class="end-note">进度已存在本机。看完章末那封信，就能走进第二章。</div>' +
        '</div>' +
      '</div>';
    }
    return '<div class="end-card" id="endCard">' +
      '<div class="end-left">' +
        '<div class="end-seal-row"><span class="end-seal">封</span><span class="end-kicker">第一章 · 已通关</span></div>' +
        '<h2 class="end-title">灯，守住了</h2>' +
        '<div class="end-tag">「白垩村，窑哑了三天。——顾长庚」</div>' +
        next +
      '</div>' +
      '<div class="end-right">' +
        '<div class="end-stats">' + stats + '</div>' +
        '<div class="end-actions"><button class="btn primary" id="btnToC2" type="button">前往第二章《哑掉的石灰窑》 →</button><button class="btn ghost" id="btnReplay" type="button">重走第一章</button><button class="btn ghost" id="btnEndTitle" type="button">回标题</button></div>' +
        '<div class="end-note">第二章已解锁。手记与线索会一起带过去；重走第一章不会清空手记。</div>' +
      '</div>' +
    '</div>';
  }
  function renderEndCard(kind) {
    const done = kind === 'done';
    if (done) {
      S.flags.ch1Done = true; unlock(2);
      S.step = 'done'; S.chapter = 1; S.sub.end = 'done'; save();
      audio.setMood('dawn', { tension: 0 });
      U.setScene('ending',
        '<div class="scene scene-ending end-done"><div class="scene-art">' + A.hook() + '</div>' + endCardHtml('done') + '</div>', 'done');
    } else {
      audio.setMood('dawn', { tension: 0 });
      U.setScene('ending',
        '<div class="scene scene-ending"><div class="scene-art">' + A.dawn() + '</div>' + endCardHtml('card') + '</div>');
    }
    const bt = $('#btnEndTitle');
    if (bt) bt.addEventListener('click', function () { audio.sfx('ui'); toTitle(); });
    const bh = $('#btnToHook');
    if (bh) bh.addEventListener('click', function () {
      audio.sfx('page');
      S.sub.end = 'hookstory'; save();
      enterStep('ending');
    });
    const bc2 = $('#btnToC2');
    if (bc2) bc2.addEventListener('click', function () {
      audio.sfx('page');
      startChapter(2);
    });
    const br = $('#btnReplay');
    if (br) br.addEventListener('click', function () {
      audio.sfx('ui');
      startChapter(1);
    });
  }

  /* ══════════════════ 分发与启动 ══════════════════ */
  const RENDER = {
    title: renderTitle, prologue: renderPrologue, explore: renderExplore, rule: renderRule, hold: renderHold,
    lock: renderLock, safe1: function () { renderSafe(1); }, window: renderWindow, safe2: function () { renderSafe(2); },
    cu: renderCu, bossIntro: renderBossIntro, boss: renderBoss, bossEnd: renderBossEnd, quiz: renderQuiz,
    ending: renderEnding, done: function () { renderEndCard('done'); }
  };

  function bindHud() {
    $('#btnSavesHud').addEventListener('click', function () {
      unlockAudio(); audio.sfx('ui');
      if (H.saves) H.saves.open();
    });
    /* 旁白开关：独立于环境音；关闭立刻停语音，字幕照常 */
    $('#btnNarr').addEventListener('click', function () {
      unlockAudio();
      S.settings.narr = S.settings.narr === false;   /* true → false，false → true */
      if (H.narr) { H.narr.setEnabled(S.settings.narr); if (S.settings.narr && S.step !== 'title') { /* 下一句起生效 */ } }
      save(); U.syncHud();
      const optN = $('#optNarr'); if (optN) optN.checked = !!S.settings.narr;
      audio.sfx('ui');
      U.toast(S.settings.narr ? '恐怖旁白已开：旁白句会自动念出来，音量跟随总音量。' : '恐怖旁白已关：只留字幕，不再出声。', 2200);
    });
    /* 左上章节徽章：随时打开章节选择（不丢当前进度） */
    $('#btnChapters').addEventListener('click', function () {
      if (S.atTitle || S.step === 'title') return;
      unlockAudio(); audio.sfx('page');
      if (H.chaps) H.chaps.open();
    });
    /* 配乐开关：独立于旁白与总音效；关掉只停 BGM，音效和旁白照常 */
    $('#btnBgm').addEventListener('click', function () {
      unlockAudio();
      S.settings.bgm = S.settings.bgm === false;
      if (H.music) H.music.setEnabled(S.settings.bgm);
      save(); U.syncHud();
      const optB = $('#optBgm'); if (optB) optB.checked = !!S.settings.bgm;
      audio.sfx('ui');
      U.toast(S.settings.bgm ? '恐怖配乐已开：随章节与剧情自动换段，旁白时自动让位。' : '恐怖配乐已关：只停背景音乐，旁白与音效照常。', 2200);
    });
    const bgmBook = $('#bgmRangeBook');
    if (bgmBook) bgmBook.addEventListener('input', function () {
      unlockAudio();
      S.settings.bgmVol = Math.max(0, Math.min(1, Number(bgmBook.value) / 100));
      if (H.music) H.music.setVolume(S.settings.bgmVol);
      save(); U.syncHud();
    });
    $('#btnExitReplay').addEventListener('click', function () { unlockAudio(); exitReplay(); });
    $('#btnFlash').addEventListener('click', function () {
      unlockAudio();
      S.settings.flash = !S.settings.flash; save(); U.syncHud(); audio.sfx('ui');
      const opt = $('#optFlash'); if (opt) opt.checked = S.settings.flash;
      U.toast(S.settings.flash ? '弱闪已关：强闪与震动恢复原样。' : '弱闪已开：强闪压暗，震动收敛。', 2200);
    });
    $('#btnMute').addEventListener('click', function () {
      unlockAudio();
      S.settings.muted = !S.settings.muted;
      audio.setMuted(S.settings.muted); save(); U.syncHud();
      U.toast(S.settings.muted ? '已静音。音效字幕照常显示。' : '声音已恢复。', 1700);
    });
    $('#volRange').addEventListener('input', function (e) {
      unlockAudio();
      const v = Math.max(0, Math.min(100, Number(e.target.value) || 0)) / 100;
      S.settings.vol = v; audio.setVolume(v);
      if (S.settings.muted) { S.settings.muted = false; audio.setMuted(false); U.syncHud(); }
      save();
    });
    $('#btnRestart').addEventListener('click', function () {
      unlockAudio();
      if (S.step === 'title') return;
      U.modal({
        title: '从头重新开始？',
        text: '当前的手记、线索和十二夜进度都会被清空，从序章《烧杯里的火》重新走一遍。',
        ok: '从头开始', cancel: '再想想', danger: true, onOk: startFresh
      });
    });
  }

  function boot() {
    // Esc 收起夜规（手记/弹窗等上层界面打开时，让 Esc 先关上层）。
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !S || S.step !== 'rule') return;
      if ($('#book').classList.contains('on') || $('#modal').classList.contains('on') || $('#inspect').classList.contains('on')) return;
      e.preventDefault();
      const back = $('#ruleBack');
      if (back) back.click();
    });
    U.initShell();
    if (H.chaps) { H.chaps.setOnOpen(gotoFromList); H.chaps.bind(); }
    const gSkip = $('#guideSkip'); if (gSkip) gSkip.addEventListener('click', guideSkip);
    const gAgain = $('#btnGuideAgain'); if (gAgain) gAgain.addEventListener('click', guideReset);
    const bTitle = $('#btnBookTitle'); if (bTitle) bTitle.addEventListener('click', function () { if (!S) return; audio.sfx('ui'); toTitle(); });
    window.addEventListener('resize', function () { if (S) guideSync(); });
    U.stateRef = function () { return S; };
    bindHud();
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, function () { if (S) unlockAudio(); }, { passive: true });
    });
    const loaded = load();
    if (!loaded) {
      S = defaultState(); S.unlocked = (H.chaps && H.chaps.mergeUnlocked) ? H.chaps.mergeUnlocked([0]) : [0];
      save();
      renderTitle();
    } else if (loaded.step === 'title' || loaded.atTitle) {
      S = loaded; if (H.chaps) H.chaps.sync(S); renderTitle();
    } else {
      /* 新档 step 为 p0_* / c2_* / f3_* / ch1_card / done（第一章通关卡）等，均由 enterStep 分发；
         旧版 v1935 的 done 存档迁移为「第一章通关 + 解锁第二章」；c3 三段档迁移为「第二章通关 + 解锁第三章」；终章草稿档迁移为「第三至十章记通关 + 进入终章《第七页 · 最后一夜》」 */
      S = loaded; if (H.chaps) H.chaps.sync(S);
      enterStep(S.step, !!S.deathPending);
    }
    if (H.narr && S) H.narr.setEnabled(S.settings.narr !== false);
    if (H.music && S) { H.music.applySettings(S.settings); H.music.setMaster(S.settings.muted, S.settings.vol); }
    if (H.quest && H.quest.first) { try { H.quest.first(S); } catch (e) {} }
    U.syncHud();
  }

  /* 供序章 / 第二章 / 终章场景模块调用的内核接口（ch-p0.js / ch-c2.js / ch-c2-boss.js / ch-f3.js / ch-f3-boss.js） */
  H.core = {
    state: function () { return S; },
    save: save,
    later: later,
    unlockAudio: unlockAudio,
    enterStep: enterStep,
    guideMark: guideMark,
    guideSync: guideSync,
    addNote: addNote,
    addClue: addClue,
    startChapter: startChapter,
    toTitle: toTitle,
    unlock: unlock,
    stepLabel: stepLabel,
    normalize: normalize,
    replaceState: function (obj) { S = obj; save(); },
    hasStep: function (s) { return !!(RENDER[s] || (H.scenes && H.scenes[s])); },
    /* 错答即死 / 重来本章 / 章节选择 */
    die: die, dieLab: dieLab, dieBoss: dieBoss, dieQuiz: dieQuiz,
    labLesson: labLesson,
    retryChapter: retryChapter,
    chapterStartStep: chapterStartStep,
    inProgressChapter: inProgressChapter,
    gotoFromList: gotoFromList,
    exitReplay: exitReplay,
    continueCurrent: continueCurrent,
    resetChapter: resetChapter,
    snapshotBase: snapshotBase
  };

  /* 调试 / 自动化测试接口 */
  window.HORROR.app = {
    get state() { return S; },
    save: save,
    step: function (name) { enterStep(name); },
    fresh: startFresh,
    title: toTitle,
    chapter: startChapter,
    unlock: unlock,
    clearSave: function () { try { localStorage.removeItem(SAVEKEY); } catch (e) {} }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
