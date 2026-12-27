/* 第二章《哑掉的石灰窑》—— 章节卡、到村、现场勘查、窑棚对话、三组石灰化学实验、峰值与窑母登场 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function c2sub() {
    const s = S();
    if (!s.sub.c2 || typeof s.sub.c2 !== 'object') s.sub.c2 = {};
    if (!Array.isArray(s.sub.c2.gate)) s.sub.c2.gate = [];
    if (!s.sub.c2.labs || typeof s.sub.c2.labs !== 'object') s.sub.c2.labs = {};
    return s.sub.c2;
  }

  /* ══════════════ 章节卡（第一章 / 第二章共用样式） ══════════════ */
  H.scenes.ch1_card = function () {
    audio.setMood('gate', { tension: 1 });
    U.setScene('chcard',
      '<div class="scene scene-chcard">' +
        '<div class="scene-art">' + A.gate({ title: true, eye: 'closed' }) + '</div>' +
        '<div class="chcard-shade"></div>' +
        '<div class="chcard-box">' +
          '<div class="chcard-k">第一章 · 第一夜</div>' +
          '<h2 class="chcard-t">生锈的守门人</h2>' +
          '<div class="chcard-en">CHAPTER ONE · THE RUSTED GATEKEEPER</div>' +
          '<p class="chcard-d">熄炉巷。雨下了三天，铁门生锈，铜锁生绿。顾伯失踪前只留了一句：回三足屋，把火点起来。檐下那块木牌上，抄着四条夜规。</p>' +
          '<div class="chcard-tags"><span>铁 · 铜 · 离子反应 · 氧化还原</span><span>约 25 分钟</span></div>' +
          '<button class="btn primary" id="ch1Enter" type="button">' + U.icon('lamp') + ' 走进熄炉巷 →</button>' +
        '</div>' +
      '</div>');
    audio.sfx('lowknock');
    $('#ch1Enter').addEventListener('click', function () {
      audio.sfx('ui'); H.core.unlockAudio();
      const s = S(); s.sub = {}; H.core.save();
      H.core.enterStep('prologue');
    });
  };

  H.scenes.c2_card = function () {
    audio.setMood('village', { tension: 1 });
    U.setScene('chcard',
      '<div class="scene scene-chcard scene-c2card">' +
        '<div class="scene-art">' + A.c2Card() + '</div>' +
        '<div class="chcard-shade"></div>' +
        '<div class="chcard-box">' +
          '<div class="chcard-k">第二章 · 第二夜</div>' +
          '<h2 class="chcard-t">哑掉的石灰窑</h2>' +
          '<div class="chcard-en">CHAPTER TWO · THE SILENCED LIME KILN</div>' +
          '<p class="chcard-d">白垩村。窑哑了三天：只吐白气，不出石灰。井水发涩，结着白垢；守窑的老秦抱着冷窑不肯走；窑棚梁下，还钉着第二块“三更”铜牌。</p>' +
          '<div class="chcard-tags"><span>钙 · 碳酸盐 · 二氧化碳检验 · 硬水</span><span>约 30 分钟</span></div>' +
          '<button class="btn primary" id="c2Enter" type="button">' + U.icon('flame') + ' 走进白垩村 →</button>' +
        '</div>' +
      '</div>');
    audio.sfx('lowknock');
    $('#c2Enter').addEventListener('click', function () {
      audio.sfx('ui'); H.core.unlockAudio();
      const s = S(); s.sub.c2 = { gate: [], labs: {} }; H.core.save();
      H.core.enterStep('c2_intro');
    });
  };

  /* ══════════════ 到村对话 ══════════════ */
  H.scenes.c2_intro = function () {
    audio.setMood('village', { tension: 1 });
    U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-c2intro"><div class="gate-bg"><div class="gate-frame">' + A.c2Village() + '<div class="gate-shade"></div></div></div></div>');
    U.say(D.c2.intro, function () {
      H.core.guideMark('c2_intro');
      const s = S(); s.sub.c2 = { gate: [], labs: {} }; H.core.save();
      H.core.enterStep('c2_village');
    });
  };

  /* ══════════════ 白垩村现场勘查 ══════════════ */
  const ICON = { kiln: 'flame', powder: 'drop', well: 'puddle', qin: 'paper', print: 'eye', plate: 'tablet' };
  function renderC2Village() {
    audio.setMood('village', { tension: 1 });
    const c2 = c2sub();
    const HS = D.c2.hotspots;
    const seen = function (id) { return c2.gate.indexOf(id) >= 0; };
    const dots = HS.map(function (h) { return '<i data-dot="' + h.id + '" class="' + (seen(h.id) ? 'on' : '') + '"></i>'; }).join('');
    const hs = HS.map(function (h) {
      return '<button class="hs ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="细看：' + h.name + '"><span class="ring"></span><span class="core"></span><span class="lab">' + h.name + '</span></button>';
    }).join('');
    const chips = HS.map(function (h) {
      return '<button class="hschip ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button">' + U.icon(ICON[h.detail] || 'eye') + '<span>' + h.name + '</span></button>';
    }).join('');
    const E = D.c2.explore;
    U.setScene('explore',
      '<div class="scene scene-explore scene-p0-explore scene-c2-explore">' +
        '<div class="gate-bg"><div class="gate-frame">' + A.c2Village() + '<div class="gate-shade"></div><div class="hotspot-layer">' + hs + '</div></div><div class="hs-chips">' + chips + '</div></div>' +
        '<div class="explore-hud"><div class="exp-kicker">' + E.kicker + '</div><div class="exp-title">' + E.title + '</div><div class="exp-desc">' + E.desc + '</div></div>' +
        '<div class="exp-progress"><b id="c2Count">0</b>/' + HS.length + ' <span class="dots">' + dots + '</span></div>' +
        '<div class="exp-cta"><small id="c2Tip"></small><button class="btn primary" id="c2Go" type="button" disabled>' + U.icon('paper') + ' ' + E.btn + '</button></div>' +
        '<div class="explore-hint">点标记细看 · 右上角随时打开手记</div>' +
      '</div>');
    $$('.hs, .hschip').forEach(function (el) {
      el.addEventListener('click', function () { inspectC2(el.getAttribute('data-id')); });
    });
    $('#c2Go').addEventListener('click', function () {
      const cur = c2sub();
      if (cur.gate.length < 4) return;
      H.core.guideMark('c2_toTalk');
      H.core.unlockAudio(); audio.sfx('ui');
      const s = S(); s.sub.c2 = { gate: cur.gate.slice(), labs: {} }; H.core.save();
      H.core.enterStep('c2_talk');
    });
    updC2Village();
  }
  function updC2Village() {
    if (!$('#c2Count')) return;
    const c2 = c2sub(), n = c2.gate.length;
    $('#c2Count').textContent = n;
    $$('.exp-progress .dots i').forEach(function (d) { d.classList.toggle('on', c2.gate.indexOf(d.getAttribute('data-dot')) >= 0); });
    $$('.hs, .hschip').forEach(function (el) { el.classList.toggle('seen', c2.gate.indexOf(el.getAttribute('data-id')) >= 0); });
    const btn = $('#c2Go'); if (btn) btn.disabled = n < 4;
    const tip = $('#c2Tip'); const E = D.c2.explore;
    if (tip) tip.textContent = n < 4 ? (E.tipMore + (4 - n) + E.tipMoreEnd) : E.tipDone;
    if (n >= 4 && S().guide && !S().guide.seen.c2_explore) H.core.guideMark('c2_explore');
    H.core.guideSync();
  }
  function inspectC2(id) {
    const h = D.c2.hotspots.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    audio.sfx('ui');
    const c2 = c2sub();
    const freshClue = S().clues.indexOf(h.clue) < 0;
    const freshSpot = c2.gate.indexOf(id) < 0;
    if (freshSpot) c2.gate.push(id);
    H.core.save();
    const html = '<div class="inspect-box">' +
        '<div class="inspect-art">' + A.c2Detail(h.detail) + '</div>' +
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
    const ok = $('#inspOk'); if (ok) ok.addEventListener('click', function () { audio.sfx('ui'); U.closeInspect(); });
    U.onInspectClose = function () { updC2Village(); U.syncHud(); if ($('#book').classList.contains('on')) U.renderBook(); H.core.guideSync(); };
    updC2Village(); U.syncHud(); H.core.guideSync();
  }
  H.scenes.c2_village = renderC2Village;

  /* ══════════════ 窑棚对话：老秦 ══════════════ */
  H.scenes.c2_talk = function () {
    audio.setMood('c2lab', { tension: 1 });
    U.setScene('bossEnd', '<div class="scene scene-bossend scene-c2talk"><div class="scene-art">' + A.c2Village() + '</div><div class="c2-talk-shade"></div></div>');
    U.say(D.c2.talk, function () {
      H.core.addClue('c2_rule');
      const s = S(); s.sub.c2 = { gate: (s.sub.c2 && s.sub.c2.gate) || [], labs: {}, talkDone: true }; H.core.save();
      H.core.enterStep('c2_well');
    });
  };

  /* ══════════════ 石灰化学实验：通用引擎 ══════════════ */
  const LAB_NEXT = {
    well: { step: 'c2_powder', btn: '去分那三罐白粉 →', mood: 'c2lab' },
    powder: { step: 'c2_clog', btn: '去窑道口看看 →', mood: 'c2lab' },
    clog: { step: 'c2_peak', btn: '窑道通了，往窑膛里看 →', mood: 'c2lab' }
  };
  let labBadTimer = null;
  function renderC2Lab(slot, cfg, artFn) {
    const s = S(), c2 = c2sub();
    if (!c2.labs[slot] || typeof c2.labs[slot] !== 'object') c2.labs[slot] = { stage: 0, solved: [] };
    const L = c2.labs[slot];
    if (!Array.isArray(L.solved)) L.solved = [];
    const total = cfg.steps.length;
    let stage = Math.max(0, Math.min(total, Number(L.stage) || 0));
    // 兼容：若 solved 数多于 stage（异常存档），以 solved 为准
    if (L.solved.filter(Boolean).length > stage) stage = Math.min(total, L.solved.filter(Boolean).length);
    L.stage = stage;
    const done = stage >= total;
    const next = LAB_NEXT[slot];
    audio.setMood(next.mood, { tension: done ? 0 : 1 });

    let inner = '';
    if (done) {
      const last = cfg.steps[total - 1];
      inner = '<div class="pz-result good" id="c2Res"><b>成了。</b>' + last.good + '<br><br><span class="eq-chip">' + last.eq + '</span></div>';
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
        '<div class="p0-prompt" id="c2Prompt">' + st.prompt + '</div>' + fields +
        '<div class="pz-result" id="c2Res">选好后点底部的「动手」。拿不准可以点「提示」。</div>';
    }
    const foot = done
      ? '<button class="btn primary" id="c2Next" type="button">' + next.btn + '</button>'
      : '<button class="btn primary" id="c2Do" type="button">' + U.icon('drop') + ' 动手</button>' +
        '<button class="btn small hint-btn" id="c2Hint" type="button">' + U.icon('hint') + ' 提示 <span id="c2HintN">0/2</span></button>' +
        '<div class="hint-box" id="c2HintBox"></div>';

    U.setScene('lock',
      '<div class="scene scene-lock scene-c2lab scene-c2lab-' + slot + '">' +
        '<div class="scene-art"><div class="c2-lab-art" id="c2Art">' + artFn({ stage: stage, done: done }) + '</div></div>' +
        '<div class="pz-sheet c2-sheet" id="c2Sheet">' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + cfg.kicker + '</div>' +
            '<h2 class="pz-title">' + cfg.title + '</h2>' +
            '<p class="pz-sub">' + cfg.sub + '</p>' +
            '<div class="pz-observe">' + cfg.observe + '</div>' +
            inner +
          '</div>' +
          '<div class="pz-foot" id="c2Foot">' + foot + '</div>' +
        '</div>' +
      '</div>');

    if (done) {
      const nx = $('#c2Next');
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
    const sheet = $('#c2Sheet'), res = $('#c2Res');
    $$('.pick', sheet).forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        const row = b.getAttribute('data-row'), k = b.getAttribute('data-k');
        picks[row] = k;
        $$('.pick[data-row="' + row + '"]', sheet).forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); H.core.guideSync();
      });
    });
    $('#c2Hint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++;
      const ss = S(); ss.stats.hints++; H.core.save();
      const box = $('#c2HintBox'); box.textContent = st.hint[hintLv - 1]; box.classList.add('on');
      $('#c2HintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#c2Hint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#c2Do').addEventListener('click', function () {
      if (busy) return;
      for (let i = 0; i < rows.length; i++) {
        if (!picks[rows[i]]) { U.toast(rows.length > 1 ? '两样都要选好，再点「动手」。' : '先选一样，再点「动手」。'); U.shake(sheet, 'shake-soft'); return; }
      }
      busy = true;
      H.core.guideMark('guide_c2_' + slot); H.core.guideSync();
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
        res.innerHTML = '<b>' + (st.rows ? '都对了。' : '对了。') + '</b>' + st.good + '<br><br><span class="eq-chip">' + st.eq + '</span>';
        audio.sfx(stage === total - 1 ? 'chime' : 'fizz');
        U.flash(stage === total - 1 ? 'amber' : 'teal');
        if (stage + 1 >= total) {
          if (cfg.doneNote) H.core.addNote(cfg.doneNote);
          if (cfg.doneClue) H.core.addClue(cfg.doneClue);
        }
        H.core.later(function () { renderC2Lab(slot, cfg, artFn); }, 1050);
      } else {
        const key = badRow ? (badRow.id + ':' + picks[badRow.id]) : picks.main;
        const txt = (st.wrong && st.wrong[key]) || '不对。现象没有朝你想的方向变——再想想这一步要解决什么。';
        audio.sfx('wrong');
        if (U.jumpscare && cfg.wrongJump) U.jumpscare(cfg.wrongJump);
        res.className = 'pz-result bad';
        res.innerHTML = '<b>不对。</b>' + txt;
        U.shake(sheet, 'shake-soft');
        const artEl = $('#c2Art'); if (artEl) U.shake(artEl, 'shake-soft');
        const ss = S(); ss.stats.wrong++; H.core.save();
        busy = false;
      }
    });
    H.core.guideSync();
  }

  const wellArt = function (st) { return A.c2Well({ stage: st.stage >= 3 ? 3 : st.stage }); };
  const powderArt = function (st) { return A.c2Powder({ stage: st.stage >= 3 ? 3 : st.stage }); };
  const clogArt = function (st) { return A.c2Clog({ stage: st.stage >= 2 ? 2 : st.stage }); };
  H.scenes.c2_well = function () { renderC2Lab('well', D.c2.well, wellArt); };
  H.scenes.c2_powder = function () { renderC2Lab('powder', D.c2.powder, powderArt); };
  H.scenes.c2_clog = function () { renderC2Lab('clog', D.c2.clog, clogArt); };

  /* ══════════════ 峰值：窑口张开 ══════════════ */
  H.scenes.c2_peak = function () {
    audio.setMood('c2bossintro', { tension: 3 });
    U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-c2peak"><div class="gate-bg"><div class="gate-frame">' + A.c2Peak() + '<div class="gate-shade"></div></div></div></div>');
    U.say(D.c2.peak, function () {
      const s = S(); s.sub.c2 = s.sub.c2 || {}; s.sub.c2.peakDone = true; H.core.save();
      H.core.enterStep('c2_bossintro');
    }, {
      onLine: function (l, i) {
        const scene = $('.scene-c2peak');
        if (i === 4) {
          audio.sfx('boom'); U.flash('red');
          if (scene) U.shake(scene, 'shake-hard');
          H.core.later(function () {
            if (U.jumpscare) U.jumpscare({ slot: 'c2peak', pool: ['maw'], cap: 'heavy', cooldown: 0 });
          }, 420);
        }
        if (i === 5) audio.setMood('c2bossintro', { tension: 4 });
      }
    });
  };

  /* ══════════════ 窑母登场 ══════════════ */
  H.scenes.c2_bossintro = function () {
    audio.setMood('c2bossintro', { tension: 3 });
    U.setScene('bossIntro', '<div class="scene scene-bossintro scene-c2bossintro"><div class="scene-art">' + A.c2Boss('shell') + '</div></div>');
    U.say(D.c2.bossIntro, function () {
      const b = D.c2.boss, p0 = b.phases[0];
      const s = S(); s.sub.c2boss = { p: 0, hp: p0.hp, pressure: 0, flame: b.maxFlame };
      H.core.save();
      H.core.enterStep('c2_boss');
    }, {
      onLine: function (l) {
        const scene = $('.scene-c2bossintro');
        if (l.fx === 'bossEnter' && scene) {
          scene.classList.add('entered');
          audio.setMood('c2boss', { tension: 4, phase: 0 });
          audio.sfx('boom'); U.flash('amber'); U.shake(scene, 'shake-hard');
          H.core.later(function () { if (U.jumpscare) U.jumpscare({ slot: 'c2bossenter', pool: ['chalk'], cap: 'heavy', cooldown: 0 }); }, 300);
        }
      }
    });
  };

  /* ══════════════ 第二章新手引导 ══════════════ */
  const LAB_GUIDE = {
    c2_well: '先测硬度：滴肥皂水看泡沫，煮沸看水垢，最后验水垢成分。先选试剂，再点「动手」。',
    c2_powder: '三罐白粉：甲石灰石、乙生石灰、丙熟石灰。水找发烫的，酚酞找碱性，酸找冒泡的。',
    c2_clog: '窑道堵的是碳酸钙硬壳：先加酸出气验出它，再选一种不伤窑的清法。'
  };
  H.guides.push(function (s, g, blocked) {
    if (s.step === 'c2_village') {
      const n = (s.sub.c2 && Array.isArray(s.sub.c2.gate)) ? s.sub.c2.gate.length : 0;
      if (n < 4) {
        if (g.seen.c2_explore || blocked) return blocked ? null : undefined;
        return { key: 'c2_explore', target: '.hs:not(.seen), .hschip:not(.seen)', text: '点发光的标记查看白垩村：已看 ' + n + ' / ' + D.c2.hotspots.length + ' 处；看满 4 处，再去窑棚找守窑人。' };
      }
      if (!g.seen.c2_toTalk) return { key: 'c2_toTalk', target: '#c2Go', text: '看够了。点右下角「去窑棚见守窑人」。' };
      return null;
    }
    if (s.step === 'c2_well' || s.step === 'c2_powder' || s.step === 'c2_clog') {
      if (g.seen['guide_' + s.step]) return null;
      if (blocked) return null;
      return { key: 'guide_' + s.step, target: '#c2Sheet .pick', text: LAB_GUIDE[s.step] };
    }
    return undefined;
  });
})();
