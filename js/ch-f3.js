/* 终章《第七页 · 最后一夜》上篇 —— 章节卡、地底石阶、地炉大厅勘查、三足对位推理、三组终章实验（Fe³⁺/Fe²⁺ · 燃烧三条件 · 三足原电池）、峰值与炉主三缺登场 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function f3sub() {
    const s = S();
    if (!s.sub.f3 || typeof s.sub.f3 !== 'object') s.sub.f3 = {};
    if (!Array.isArray(s.sub.f3.gate)) s.sub.f3.gate = [];
    if (!s.sub.f3.labs || typeof s.sub.f3.labs !== 'object') s.sub.f3.labs = {};
    return s.sub.f3;
  }
  const NEED = 5;                       /* 勘查：七处里看满五处，就能把三只脚对上去 */

  /* ══════════════ 终章章节卡 ══════════════ */
  H.scenes.f3_card = function () {
    audio.setMood('f3cellar', { tension: 1 });
    const C = D.f3.card;
    U.setScene('chcard',
      '<div class="scene scene-chcard scene-f3card">' +
        '<div class="scene-art">' + A.f3Card() + '</div>' +
        '<div class="chcard-shade"></div>' +
        '<div class="chcard-box">' +
          '<div class="chcard-k">' + C.kicker + '</div>' +
          '<h2 class="chcard-t">' + C.title + '</h2>' +
          '<div class="chcard-en">' + C.en + '</div>' +
          '<p class="chcard-d">' + C.desc + '</p>' +
          '<div class="chcard-tags">' + C.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
          '<button class="btn primary" id="f3Enter" type="button">' + U.icon('lamp') + ' ' + C.btn + '</button>' +
        '</div>' +
      '</div>');
    audio.sfx('lowknock');
    $('#f3Enter').addEventListener('click', function () {
      audio.sfx('ui'); H.core.unlockAudio();
      const s = S(); s.sub.f3 = { gate: [], labs: {} }; s.sub.c3boss = null; s.sub.c3quiz = null; s.sub.c3end = null; delete s.sub.c3choice; H.core.save();
      H.core.enterStep('f3_intro');
    });
  };

  /* ══════════════ 地底石阶：冷炉底下的三声叩响 ══════════════ */
  H.scenes.f3_intro = function () {
    audio.setMood('f3cellar', { tension: 2 });
    U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-f3intro"><div class="gate-bg"><div class="gate-frame">' + A.f3Cellar() + '<div class="gate-shade"></div></div></div></div>');
    U.say(D.f3.intro, function () {
      H.core.guideMark('f3_intro');
      f3sub();
      H.core.save();
      H.core.enterStep('f3_hall');
    }, {
      onLine: function (l, i) {
        if (i === 0) audio.sfx('lowknock');
        if (i === 3) { audio.setMood('f3hall', { tension: 3 }); audio.sfx('knock'); }
        if (i === 5) audio.sfx('lowknock');
      }
    });
  };

  /* ══════════════ 三足屋底下：现场勘查 ══════════════ */
  const ICON = { stove: 'flame', hearth: 'lamp', names: 'paper', feet: 'tablet', channels: 'puddle', bed: 'hand', lighter: 'spark' };
  function renderF3Hall() {
    audio.setMood('f3hall', { tension: 2 });
    const f3 = f3sub();
    const HS = D.f3.hotspots;
    const seen = function (id) { return f3.gate.indexOf(id) >= 0; };
    const dots = HS.map(function (h) { return '<i data-dot="' + h.id + '" class="' + (seen(h.id) ? 'on' : '') + '"></i>'; }).join('');
    const hs = HS.map(function (h) {
      return '<button class="hs ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="细看：' + h.name + '"><span class="ring"></span><span class="core"></span><span class="lab">' + h.name + '</span></button>';
    }).join('');
    const chips = HS.map(function (h) {
      return '<button class="hschip ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button">' + U.icon(ICON[h.detail] || 'eye') + '<span>' + h.name + '</span></button>';
    }).join('');
    const E = D.f3.explore;
    U.setScene('explore',
      '<div class="scene scene-explore scene-p0-explore scene-f3hall">' +
        '<div class="gate-bg"><div class="gate-frame">' + A.f3Hall() + '<div class="gate-shade"></div><div class="hotspot-layer">' + hs + '</div></div><div class="hs-chips">' + chips + '</div></div>' +
        '<div class="explore-hud"><div class="exp-kicker">' + E.kicker + '</div><div class="exp-title">' + E.title + '</div><div class="exp-desc">' + E.desc + '</div></div>' +
        '<div class="exp-progress"><b id="f3Count">0</b>/' + HS.length + ' <span class="dots">' + dots + '</span></div>' +
        '<div class="exp-cta"><small id="f3Tip"></small><button class="btn primary" id="f3Go" type="button" disabled>' + U.icon('paper') + ' ' + E.btn + '</button></div>' +
        '<div class="explore-hint">点标记细看 · 右上角随时打开手记</div>' +
      '</div>');
    $$('.hs, .hschip').forEach(function (el) {
      el.addEventListener('click', function () { inspectF3(el.getAttribute('data-id')); });
    });
    $('#f3Go').addEventListener('click', function () {
      if (f3sub().gate.length < NEED) return;
      H.core.guideMark('f3_toDeduce');
      H.core.unlockAudio(); audio.sfx('ui');
      H.core.save();
      H.core.enterStep('f3_deduce');
    });
    updF3Hall();
  }
  function updF3Hall() {
    if (!$('#f3Count')) return;
    const f3 = f3sub(), n = f3.gate.length;
    $('#f3Count').textContent = n;
    $$('.exp-progress .dots i').forEach(function (d) { d.classList.toggle('on', f3.gate.indexOf(d.getAttribute('data-dot')) >= 0); });
    $$('.hs, .hschip').forEach(function (el) { el.classList.toggle('seen', f3.gate.indexOf(el.getAttribute('data-id')) >= 0); });
    const btn = $('#f3Go'); if (btn) btn.disabled = n < NEED;
    const tip = $('#f3Tip'); const E = D.f3.explore;
    if (tip) tip.textContent = n < NEED ? (E.tipMore + (NEED - n) + E.tipMoreEnd) : E.tipDone;
    if (n >= NEED && S().guide && !S().guide.seen.f3_explore) H.core.guideMark('f3_explore');
    H.core.guideSync();
  }
  function inspectF3(id) {
    const h = D.f3.hotspots.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    audio.sfx('ui');
    const f3 = f3sub();
    const freshClue = S().clues.indexOf(h.clue) < 0;
    const freshSpot = f3.gate.indexOf(id) < 0;
    if (freshSpot) f3.gate.push(id);
    H.core.save();
    const html = '<div class="inspect-box">' +
        '<div class="inspect-art">' + A.f3Detail(h.detail) + '</div>' +
        '<div class="inspect-info">' +
          '<div class="insp-kicker">现场细看 · ' + h.name + '</div>' +
          '<div class="insp-title">' + h.name + '</div>' +
          '<div class="insp-obs">' + h.obs.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
          '<div class="insp-note">' + (freshClue ? '<span class="inspect-new">新线索</span> ' : '') + h.note + '</div>' +
          '<div class="insp-foot"><small>' + (freshSpot ? '细看后自动记入手记与线索' : '这条已抄进手记 · 线索 ' + S().clues.length + ' / ' + D.clueOrder.length) + '</small>' +
          '<button class="btn primary" id="inspOk" type="button">' + (freshSpot ? '收进手记' : '合上') + '</button></div>' +
        '</div>' +
      '</div><button class="inspect-close" type="button" aria-label="关闭细看">×</button>';
    U.showInspect(html);
    if (freshClue) H.core.addClue(h.clue);
    if (freshSpot) audio.sfx('ember');
    const ok = $('#inspOk'); if (ok) ok.addEventListener('click', function () { audio.sfx('ui'); U.closeInspect(); });
    U.onInspectClose = function () { updF3Hall(); U.syncHud(); if ($('#book').classList.contains('on')) U.renderBook(); H.core.guideSync(); };
    updF3Hall(); U.syncHud(); H.core.guideSync();
  }
  H.scenes.f3_hall = renderF3Hall;

  /* ══════════════ 终章实验 / 推理：通用引擎 ══════════════ */
  const LAB_NEXT = {
    deduce: { step: 'f3_fe', btn: '去验那洼锈水 →', mood: 'f3deduce' },
    fe: { step: 'f3_burn', btn: '去炉边看火 →', mood: 'f3lab' },
    burn: { step: 'f3_cell', btn: '去接那只空脚 →', mood: 'f3lab' },
    cell: { step: 'f3_peak', btn: '三足都接上了——抬头，看灶膛 →', mood: 'f3lab' }
  };
  function renderF3Lab(slot, cfg, artFn) {
    const f3 = f3sub();
    if (!f3.labs[slot] || typeof f3.labs[slot] !== 'object') f3.labs[slot] = { stage: 0, solved: [] };
    const L = f3.labs[slot];
    if (!Array.isArray(L.solved)) L.solved = [];
    const total = cfg.steps.length;
    let stage = Math.max(0, Math.min(total, Number(L.stage) || 0));
    if (L.solved.filter(Boolean).length > stage) stage = Math.min(total, L.solved.filter(Boolean).length);
    L.stage = stage;
    const done = stage >= total;
    const next = LAB_NEXT[slot];
    audio.setMood(next.mood, { tension: done ? 0 : 1 });

    let inner = '';
    if (done) {
      const last = cfg.steps[total - 1];
      inner = '<div class="pz-result good" id="f3Res"><b>成了。</b>' + last.good + '<br><br><span class="eq-chip">' + last.eq + '</span>' +
        (cfg.doneToast ? '<br><br><span class="pz-c2toast">' + cfg.doneToast + '</span>' : '') + '</div>';
    } else {
      const st = cfg.steps[stage];
      let fields = '';
      if (st.rows) {
        fields = st.rows.map(function (row) {
          return '<div class="pz-label">' + row.label + '</div><div class="pick-grid c2-row" data-row="' + row.id + '">' +
            row.choices.map(function (c) { return '<button class="pick" data-row="' + row.id + '" data-k="' + c.k + '" type="button"><b>' + c.name + '</b><em>' + c.sub + '</em></button>'; }).join('') + '</div>';
        }).join('');
      } else {
        fields = '<div class="pick-grid" data-row="main">' +
          st.choices.map(function (c) { return '<button class="pick" data-row="main" data-k="' + c.k + '" type="button"><b>' + c.name + '</b><em>' + c.sub + '</em></button>'; }).join('') + '</div>';
      }
      inner = '<div class="pz-label c2-stage-label">' + st.label + ' <small>第 ' + (stage + 1) + ' / ' + total + ' 步</small></div>' +
        '<div class="p0-prompt" id="f3Prompt">' + st.prompt + '</div>' + fields +
        '<div class="pz-result" id="f3Res">选好后点底部的「动手」。拿不准可以点「提示」。</div>';
    }
    const foot = done
      ? '<button class="btn primary" id="f3Next" type="button">' + next.btn + '</button>'
      : '<button class="btn primary" id="f3Do" type="button">' + U.icon('drop') + ' 动手</button>' +
        '<button class="btn small hint-btn" id="f3Hint" type="button">' + U.icon('hint') + ' 提示 <span id="f3HintN">0/2</span></button>' +
        '<div class="hint-box" id="f3HintBox"></div>';

    U.setScene('lock',
      '<div class="scene scene-lock scene-c2lab scene-f3lab scene-f3lab-' + slot + '">' +
        '<div class="scene-art"><div class="c2-lab-art" id="f3Art">' + artFn({ stage: stage, done: done }) + '</div></div>' +
        '<div class="pz-sheet c2-sheet f3-sheet" id="f3Sheet">' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + cfg.kicker + '</div>' +
            '<h2 class="pz-title">' + cfg.title + '</h2>' +
            '<p class="pz-sub">' + cfg.sub + '</p>' +
            '<div class="pz-observe">' + cfg.observe + '</div>' +
            inner +
          '</div>' +
          '<div class="pz-foot" id="f3Foot">' + foot + '</div>' +
        '</div>' +
      '</div>');

    if (done) {
      const nx = $('#f3Next');
      if (nx) nx.addEventListener('click', function () {
        if (nx.dataset.locked) return; nx.dataset.locked = '1';
        audio.sfx('ui');
        H.core.enterStep(next.step);
      });
      H.core.guideSync();
      return;
    }

    const st = cfg.steps[stage];
    const rows = st.rows ? st.rows.map(function (r) { return r.id; }) : ['main'];
    const picks = {};
    let hintLv = 0, busy = false;
    const sheet = $('#f3Sheet'), res = $('#f3Res');
    $$('.pick', sheet).forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        const row = b.getAttribute('data-row'), k = b.getAttribute('data-k');
        picks[row] = k;
        $$('.pick[data-row="' + row + '"]', sheet).forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); H.core.guideSync();
      });
    });
    $('#f3Hint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++;
      const ss = S(); ss.stats.hints++; H.core.save();
      const box = $('#f3HintBox'); box.textContent = st.hint[hintLv - 1]; box.classList.add('on');
      $('#f3HintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#f3Hint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#f3Do').addEventListener('click', function () {
      if (busy) return;
      for (let i = 0; i < rows.length; i++) {
        if (!picks[rows[i]]) { U.toast(rows.length > 1 ? '每一行都要选好，再点「动手」。' : '先选一样，再点「动手」。'); U.shake(sheet, 'shake-soft'); return; }
      }
      busy = true;
      H.core.guideMark('guide_' + slot); H.core.guideSync();
      let badRow = null;
      if (st.rows) {
        for (let i = 0; i < st.rows.length; i++) { if (picks[st.rows[i].id] !== st.rows[i].ok) { badRow = st.rows[i]; break; } }
      }
      const good = st.rows ? !badRow : (picks.main === st.ok);
      if (good) {
        if (U.clearScare) U.clearScare();
        L.solved[stage] = Object.assign({}, picks);
        L.stage = stage + 1;
        H.core.save();
        res.className = 'pz-result good';
        res.innerHTML = '<b>' + (st.rows ? '都对上了。' : '对了。') + '</b>' + st.good + '<br><br><span class="eq-chip">' + st.eq + '</span>';
        audio.sfx(stage === total - 1 ? 'chime' : 'fizz');
        U.flash(stage === total - 1 ? 'amber' : 'teal');
        if (stage + 1 >= total) {
          if (cfg.doneNote) H.core.addNote(cfg.doneNote);
          if (cfg.doneExtraClue) H.core.addClue(cfg.doneExtraClue);
          if (cfg.doneClue) H.core.addClue(cfg.doneClue);
          if (cfg.doneToast) U.toast(cfg.doneToast, 3000);
        }
        audio.sfx('ui');
        H.core.later(function () {
          const cur = S();
          if (cur.step === 'f3_' + slot) renderF3Lab(slot, cfg, artFn);
        }, 1150);
      } else {
        const key = badRow ? (badRow.id + ':' + picks[badRow.id]) : picks.main;
        const txt = (st.wrong && st.wrong[key]) || '不对。现象没有朝你想的方向变——再想想这一步要问的是什么。';
        audio.sfx('wrong');
        if (U.jumpscare && cfg.wrongJump) U.jumpscare(cfg.wrongJump);
        res.className = 'pz-result bad';
        res.innerHTML = '<b>不对。</b>' + txt;
        U.shake(sheet, 'shake-soft');
        const artEl = $('#f3Art'); if (artEl) U.shake(artEl, 'shake-soft');
        const ss = S(); ss.stats.wrong++; H.core.save();
        busy = false;
      }
    });
    H.core.guideSync();
  }

  const deduceArt = function () { return A.f3Deduce(); };
  const feArt = function (st) { return A.f3Fe({ stage: Math.min(2, st.stage) }); };
  const burnArt = function (st) { return A.f3Burn({ stage: st.stage, done: st.done }); };
  const cellArt = function (st) { return A.f3Cell({ stage: st.stage, done: st.done }); };
  H.scenes.f3_deduce = function () { renderF3Lab('deduce', D.f3.deduce, deduceArt); };
  H.scenes.f3_fe = function () { renderF3Lab('fe', D.f3.fe, feArt); };
  H.scenes.f3_burn = function () { renderF3Lab('burn', D.f3.burn, burnArt); };
  H.scenes.f3_cell = function () { renderF3Lab('cell', D.f3.cell, cellArt); };

  /* ══════════════ 峰值：倒悬灶膛落尽名字 ══════════════ */
  H.scenes.f3_peak = function () {
    audio.setMood('f3peak', { tension: 3 });
    U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-f3peak"><div class="gate-bg"><div class="gate-frame">' + A.f3Peak() + '<div class="gate-shade"></div></div></div></div>');
    U.say(D.f3.peak, function () {
      const s = S(); s.sub.f3 = s.sub.f3 || {}; s.sub.f3.peakDone = true; H.core.save();
      H.core.enterStep('f3_bossintro');
    }, {
      onLine: function (l, i) {
        const scene = $('.scene-f3peak');
        if (i === 4) {
          audio.sfx('boom'); U.flash('red');
          if (scene) U.shake(scene, 'shake-hard');
          audio.sfx('lowknock');
          H.core.later(function () {
            if (U.jumpscare) U.jumpscare({ slot: 'f3peak', pool: ['namesake'], cap: 'heavy', cooldown: 0 });
          }, 420);
        }
        if (i === 6) audio.setMood('f3bossintro', { tension: 4 });
        if (i === 7 && scene) U.shake(scene, 'shake-soft');
      }
    });
  };

  /* ══════════════ 三缺登场 ══════════════ */
  H.scenes.f3_bossintro = function () {
    audio.setMood('f3bossintro', { tension: 3 });
    U.setScene('bossIntro', '<div class="scene scene-bossintro scene-c2bossintro scene-f3bossintro"><div class="scene-art">' + A.f3Boss('rust') + '</div></div>');
    U.say(D.f3.bossIntro, function () {
      const b = D.f3.boss, p0 = b.phases[0];
      const s = S(); s.sub.c3boss = { p: 0, hp: p0.hp, pressure: 0, flame: b.maxFlame };
      H.core.save();
      H.core.enterStep('f3_boss');
    }, {
      onLine: function (l) {
        const scene = $('.scene-f3bossintro');
        if (l.fx === 'bossEnter' && scene) {
          scene.classList.add('entered');
          audio.setMood('f3boss', { tension: 4, phase: 0 });
          audio.sfx('boom'); U.flash('amber'); U.shake(scene, 'shake-hard');
          H.core.later(function () { if (U.jumpscare) U.jumpscare({ slot: 'f3bossenter', pool: ['furnace'], cap: 'heavy', cooldown: 0 }); }, 320);
        }
      }
    });
  };

  /* ══════════════ 终章新手引导 ══════════════ */
  const LAB_GUIDE = {
    f3_deduce: '点格子把三条回流的差事对上去：左门、右窑、中炉。三行都选好，再点「动手」；错了看它给的现象，再对一次。',
    f3_fe: '第一组实验：三行试剂各选一样，先看题面里的现象，再想哪一瓶对得上；选好点「动手」。错了看解释，不肯定点「提示」。',
    f3_burn: '第二组实验：每一行选一样，三行配齐再点「动手」；选错会说明哪一样缺了。拿不准点「提示」，它先问你一句，再往下说。',
    f3_cell: '第三组实验：先给槽里选对溶液，再认清两极各接哪边；每行都选好，点「动手」。拿不准点「提示」。'
  };
  H.guides.push(function (s, g, blocked) {
    if (s.step === 'f3_hall') {
      const n = (s.sub.f3 && Array.isArray(s.sub.f3.gate)) ? s.sub.f3.gate.length : 0;
      if (n < NEED) {
        if (g.seen.f3_explore || blocked) return blocked ? null : undefined;
        return { key: 'f3_explore', target: '.hs:not(.seen), .hschip:not(.seen)', text: '点发光的标记细看三足屋底下：已看 ' + n + ' / ' + D.f3.hotspots.length + ' 处；看满 ' + NEED + ' 处，再去炉前看那只空脚窝。' };
      }
      if (!g.seen.f3_toDeduce) return { key: 'f3_toDeduce', target: '#f3Go', text: '看够了。点右下角「' + D.f3.explore.btn + '」。' };
      return null;
    }
    if (s.step === 'f3_deduce' || s.step === 'f3_fe' || s.step === 'f3_burn' || s.step === 'f3_cell') {
      if (g.seen['guide_' + s.step]) return null;
      if (blocked) return null;
      return { key: 'guide_' + s.step, target: '#f3Sheet .pick', text: LAB_GUIDE[s.step] };
    }
    return undefined;
  });
})();
