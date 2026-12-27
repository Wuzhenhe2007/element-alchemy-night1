/* 第三至十章 · 通用章节引擎：章节卡 / 场景导入 / 现场勘查 / 三组化学实验 / 峰值 / 余波 / 结局 / 章末完成卡
   每章数据在 data-g3.js … data-g10.js 的 D.g[3..10]；步骤前缀 x<章号>_，互不干扰、可单独重看与续玩 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];
  const CHS = [3, 4, 5, 6, 7, 8, 9, 10];

  function S() { return H.core.state(); }
  function G(ch) { return D.g[ch]; }
  function GSUB(ch) {
    const s = S(), k = 'x' + ch;
    if (!s.sub[k] || typeof s.sub[k] !== 'object') s.sub[k] = { gate: [], labs: {} };
    if (!Array.isArray(s.sub[k].gate)) s.sub[k].gate = [];
    if (!s.sub[k].labs || typeof s.sub[k].labs !== 'object') s.sub[k].labs = {};
    return s.sub[k];
  }
  function doneFlag(ch) { const s = S(); return !!(s.flags.chDone && s.flags.chDone[ch]); }
  function markDone(ch) {
    const s = S();
    if (!s.flags.chDone || typeof s.flags.chDone !== 'object') s.flags.chDone = {};
    s.flags.chDone[ch] = true;
    H.core.unlock(Math.min(11, ch + 1));
    H.core.save();
  }
  function lineFx(lines, i, l, sceneSel) {
    if (!l) return;
    const sc = sceneSel ? $(sceneSel) : null;
    if (l.mood) audio.setMood(l.mood, { tension: l.tension === undefined ? 2 : l.tension });
    if (l.sfx) audio.sfx(l.sfx);
    if (l.flash) U.flash(l.flash);
    if (l.shake && sc) U.shake(sc, l.shake === 'soft' ? 'shake-soft' : 'shake-hard');
  }
  H.gLineFx = lineFx;

  /* ══════════════ 章节卡 ══════════════ */
  CHS.forEach(function (ch) {
    H.scenes['x' + ch + '_card'] = function () {
      const g = G(ch), C = g.card;
      audio.setMood('x' + ch + 'hall', { tension: 1 });
      U.setScene('chcard',
        '<div class="scene scene-chcard scene-f3card scene-gch scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="scene-art">' + A.gCard(ch) + '</div>' +
          '<div class="chcard-shade"></div>' +
          '<div class="chcard-box">' +
            '<div class="chcard-k">' + C.kicker + '</div>' +
            '<h2 class="chcard-t">' + C.title + '</h2>' +
            '<div class="chcard-en">' + C.en + '</div>' +
            '<p class="chcard-d">' + C.desc + '</p>' +
            '<div class="chcard-tags">' + C.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
            '<button class="btn primary" id="gEnter" type="button">' + U.icon('lamp') + ' ' + C.btn + '</button>' +
          '</div>' +
        '</div>');
      audio.sfx(g.sfxEntry || 'lowknock');
      $('#gEnter').addEventListener('click', function () {
        if (this.dataset.locked) return; this.dataset.locked = '1';
        audio.sfx('ui'); H.core.unlockAudio();
        const s = S();
        s.sub['x' + ch] = { gate: [], labs: {} };
        s.sub['x' + ch + 'boss'] = null;
        s.sub['x' + ch + 'end'] = null;
        delete s.flags['x' + ch + 'Intro'];
        H.core.save();
        H.core.enterStep('x' + ch + '_intro');
      });
    };

    /* ══════════════ 场景导入 ══════════════ */
    H.scenes['x' + ch + '_intro'] = function () {
      const g = G(ch);
      audio.setMood('x' + ch + 'hall', { tension: 2 });
      U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-f3intro scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '"><div class="gate-bg"><div class="gate-frame">' + A.gHall(ch, 'intro') + '<div class="gate-shade"></div></div></div></div>');
      U.say(g.intro, function () {
        H.core.guideMark('x' + ch + '_intro');
        GSUB(ch); H.core.save();
        H.core.enterStep('x' + ch + '_hall');
      }, {
        onLine: function (l, i) { lineFx(g.intro, i, l, '.scene-gx' + ch); }
      });
    };

    /* ══════════════ 现场勘查 ══════════════ */
    const ICON = { flame: 'flame', lamp: 'lamp', paper: 'paper', tablet: 'tablet', puddle: 'puddle', hand: 'hand', spark: 'flame', eye: 'eye', drop: 'drop', note: 'note', lock: 'lock', rust: 'rust' };
    function updHall(ch) {
      const g = G(ch), need = g.hall.need || 4;
      if (!$('#gCount')) return;
      const sub = GSUB(ch), n = sub.gate.length;
      $('#gCount').textContent = n;
      $$('.exp-progress .dots i').forEach(function (d) { d.classList.toggle('on', sub.gate.indexOf(d.getAttribute('data-dot')) >= 0); });
      $$('.hs, .hschip').forEach(function (el) { el.classList.toggle('seen', sub.gate.indexOf(el.getAttribute('data-id')) >= 0); });
      const btn = $('#gGo'); if (btn) btn.disabled = n < need;
      const tip = $('#gTip');
      if (tip) tip.textContent = n < need ? (g.hall.tipMore + (need - n) + g.hall.tipMoreEnd) : g.hall.tipDone;
      if (n >= need && S().guide && !S().guide.seen['g' + ch + '_explore']) H.core.guideMark('g' + ch + '_explore');
      H.core.guideSync();
    }
    function inspectHall(ch, id) {
      const g = G(ch);
      const h = g.hall.hotspots.filter(function (x) { return x.id === id; })[0];
      if (!h) return;
      audio.sfx('ui');
      const sub = GSUB(ch);
      const freshClue = S().clues.indexOf(h.clue) < 0;
      const freshSpot = sub.gate.indexOf(id) < 0;
      if (freshSpot) sub.gate.push(id);
      H.core.save();
      const html = '<div class="inspect-box">' +
          '<div class="inspect-art">' + A.gDetail(ch, h.detail || h.id) + '</div>' +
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
      U.onInspectClose = function () { updHall(ch); U.syncHud(); if ($('#book').classList.contains('on')) U.renderBook(); H.core.guideSync(); };
      updHall(ch); U.syncHud(); H.core.guideSync();
    }
    H.scenes['x' + ch + '_hall'] = function () {
      const g = G(ch), sub = GSUB(ch), HS = g.hall.hotspots, need = g.hall.need || 4;
      audio.setMood('x' + ch + 'hall', { tension: 2 });
      const seen = function (id) { return sub.gate.indexOf(id) >= 0; };
      const dots = HS.map(function (h) { return '<i data-dot="' + h.id + '" class="' + (seen(h.id) ? 'on' : '') + '"></i>'; }).join('');
      const hs = HS.map(function (h) {
        return '<button class="hs ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="细看：' + h.name + '"><span class="ring"></span><span class="core"></span><span class="lab">' + h.name + '</span></button>';
      }).join('');
      const chips = HS.map(function (h) {
        return '<button class="hschip ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button">' + U.icon(ICON[h.icon] || 'eye') + '<span>' + h.name + '</span></button>';
      }).join('');
      U.setScene('explore',
        '<div class="scene scene-explore scene-p0-explore scene-f3hall scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="gate-bg"><div class="gate-frame">' + A.gHall(ch) + '<div class="gate-shade"></div><div class="hotspot-layer">' + hs + '</div></div><div class="hs-chips">' + chips + '</div></div>' +
          '<div class="explore-hud"><div class="exp-kicker">' + g.hall.kicker + '</div><div class="exp-title">' + g.hall.title + '</div><div class="exp-desc">' + g.hall.desc + '</div></div>' +
          '<div class="exp-progress"><b id="gCount">0</b>/' + HS.length + ' <span class="dots">' + dots + '</span></div>' +
          '<div class="exp-cta"><small id="gTip"></small><button class="btn primary" id="gGo" type="button" disabled>' + U.icon('paper') + ' ' + g.hall.btn + '</button></div>' +
          '<div class="explore-hint">点标记细看 · 右上角随时打开手记</div>' +
        '</div>');
      $$('.hs, .hschip').forEach(function (el) {
        el.addEventListener('click', function () { inspectHall(ch, el.getAttribute('data-id')); });
      });
      $('#gGo').addEventListener('click', function () {
        if (GSUB(ch).gate.length < need) return;
        H.core.guideMark('g' + ch + '_explore');
        H.core.unlockAudio(); audio.sfx('ui');
        H.core.save();
        H.core.enterStep('x' + ch + '_l0');
      });
      updHall(ch);
    };

    /* ══════════════ 三组实验（通用实验台） ══════════════ */
    function renderGLab(ch, idx) {
      const g = G(ch), cfg = g.labs[idx], slot = 'l' + idx;
      const sub = GSUB(ch);
      if (!sub.labs[slot] || typeof sub.labs[slot] !== 'object') sub.labs[slot] = { stage: 0, solved: [] };
      const L = sub.labs[slot];
      if (!Array.isArray(L.solved)) L.solved = [];
      const total = cfg.steps.length;
      let stage = Math.max(0, Math.min(total, Number(L.stage) || 0));
      if (L.solved.filter(Boolean).length > stage) stage = Math.min(total, L.solved.filter(Boolean).length);
      L.stage = stage;
      const done = stage >= total;
      const nextStep = idx < 2 ? 'x' + ch + '_l' + (idx + 1) : 'x' + ch + '_peak';
      const nextBtn = idx < 2 ? cfg.nextBtn : (cfg.nextBtn || '去听下一处动静 →');
      audio.setMood('x' + ch + 'lab', { tension: done ? 0 : 1 });

      let inner = '';
      if (done) {
        const last = cfg.steps[total - 1];
        inner = '<div class="pz-result good" id="gRes"><b>成了。</b>' + last.good + '<br><br><span class="eq-chip">' + last.eq + '</span>' +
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
          '<div class="p0-prompt" id="gPrompt">' + st.prompt + '</div>' + fields +
          '<div class="pz-result" id="gRes">选好后点底部的「动手」。拿不准可以点「提示」。</div>';
      }
      const foot = done
        ? '<button class="btn primary" id="gNext" type="button">' + nextBtn + '</button>'
        : '<button class="btn primary" id="gDo" type="button">' + U.icon('drop') + ' 动手</button>' +
          '<button class="btn small hint-btn" id="gHint" type="button">' + U.icon('hint') + ' 提示 <span id="gHintN">0/2</span></button>' +
          '<div class="hint-box" id="gHintBox"></div>';

      U.setScene('lock',
        '<div class="scene scene-lock scene-c2lab scene-f3lab scene-glab scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="scene-art"><div class="c2-lab-art" id="gArt">' + A.gLab(ch, idx, stage, done) + '</div></div>' +
          '<div class="pz-sheet c2-sheet f3-sheet" id="gSheet">' +
            '<div class="pz-scroll">' +
              '<div class="pz-kicker">' + cfg.kicker + '</div>' +
              '<h2 class="pz-title">' + cfg.title + '</h2>' +
              '<p class="pz-sub">' + cfg.sub + '</p>' +
              '<div class="pz-observe">' + cfg.observe + '</div>' +
              inner +
            '</div>' +
            '<div class="pz-foot" id="gFoot">' + foot + '</div>' +
          '</div>' +
        '</div>');

      if (done) {
        const nx = $('#gNext');
        if (nx) nx.addEventListener('click', function () {
          if (nx.dataset.locked) return; nx.dataset.locked = '1';
          audio.sfx('ui'); H.core.enterStep(nextStep);
        });
        H.core.guideSync();
        return;
      }

      const st = cfg.steps[stage];
      const rows = st.rows ? st.rows.map(function (r) { return r.id; }) : ['main'];
      const picks = {};
      let hintLv = 0, busy = false;
      const sheet = $('#gSheet'), res = $('#gRes');
      $$('.pick', sheet).forEach(function (b) {
        b.addEventListener('click', function () {
          if (busy) return;
          const row = b.getAttribute('data-row'), k = b.getAttribute('data-k');
          picks[row] = k;
          $$('.pick[data-row="' + row + '"]', sheet).forEach(function (x) { x.classList.toggle('sel', x === b); });
          audio.sfx('ui'); H.core.guideSync();
        });
      });
      $('#gHint').addEventListener('click', function () {
        if (hintLv >= 2) return;
        hintLv++;
        const ss = S(); ss.stats.hints++; H.core.save();
        const box = $('#gHintBox'); box.textContent = st.hint[hintLv - 1]; box.classList.add('on');
        $('#gHintN').textContent = hintLv + '/2';
        if (hintLv >= 2) { const b = $('#gHint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
        audio.sfx('ui');
      });
      $('#gDo').addEventListener('click', function () {
        if (busy) return;
        for (let i = 0; i < rows.length; i++) {
          if (!picks[rows[i]]) { U.toast(rows.length > 1 ? '每一行都要选好，再点「动手」。' : '先选一样，再点「动手」。'); U.shake(sheet, 'shake-soft'); return; }
        }
        busy = true;
        H.core.guideMark('guide_x' + ch + '_l' + idx); H.core.guideSync();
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
            if (cfg.doneClue) H.core.addClue(cfg.doneClue);
            if (cfg.doneToast) U.toast(cfg.doneToast, 3000);
          }
          audio.sfx('ui');
          H.core.later(function () {
            if (S().step === 'x' + ch + '_l' + idx) renderGLab(ch, idx);
          }, 1150);
        } else {
          const key = badRow ? (badRow.id + ':' + picks[badRow.id]) : picks.main;
          const txt = (st.wrong && st.wrong[key]) || '不对。现象没有朝你想的方向变——再想想这一步要问的是什么。';
          audio.sfx('wrong');
          if (U.jumpscare && cfg.wrongJump) U.jumpscare(cfg.wrongJump);
          res.className = 'pz-result bad';
          res.innerHTML = '<b>不对。</b>' + txt;
          U.shake(sheet, 'shake-soft');
          const artEl = $('#gArt'); if (artEl) U.shake(artEl, 'shake-soft');
          S().stats.wrong++; H.core.save();
          busy = false;
        }
      });
      H.core.guideSync();
    }
    [0, 1, 2].forEach(function (idx) {
      H.scenes['x' + ch + '_l' + idx] = function () { renderGLab(ch, idx); };
    });

    /* ══════════════ 峰值（名场面） ══════════════ */
    H.scenes['x' + ch + '_peak'] = function () {
      const g = G(ch), pk = g.peak;
      audio.setMood('x' + ch + 'peak', { tension: 3 });
      U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro scene-f3peak scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '"><div class="gate-bg"><div class="gate-frame">' + A.gPeak(ch) + '<div class="gate-shade"></div></div></div></div>');
      U.say(pk.lines, function () {
        const s = S(); s.sub['x' + ch] = s.sub['x' + ch] || {}; s.sub['x' + ch].peakDone = true; H.core.save();
        H.core.enterStep('x' + ch + '_bintro');
      }, {
        onLine: function (l, i) {
          const sc = $('.scene-gx' + ch);
          lineFx(pk.lines, i, l, '.scene-gx' + ch);
          if (i === pk.jumpAt) {
            audio.sfx('boom'); U.flash('red');
            if (sc) U.shake(sc, 'shake-hard');
            H.core.later(function () {
              if (U.jumpscare) U.jumpscare({ slot: 'x' + ch + 'peak', pool: pk.pool, cap: pk.cap || 'heavy', cooldown: 0 });
            }, 380);
          }
          if (i === pk.moodAt && pk.mood) audio.setMood(pk.mood, { tension: 4 });
        }
      });
    };

    /* ══════════════ 余波 ══════════════ */
    H.scenes['x' + ch + '_after'] = function () {
      const g = G(ch);
      audio.setMood('x' + ch + 'after', { tension: 1 });
      U.setScene('bossEnd', '<div class="scene scene-bossend scene-c2after scene-f3after scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '"><div class="scene-art">' + A.gBoss(ch, 'after') + '</div><div class="f3-after-shade"></div></div>');
      U.say(g.after.lines, function () {
        H.core.enterStep('x' + ch + '_end');
      }, {
        onLine: function (l, i) { lineFx(g.after.lines, i, l, '.scene-gx' + ch); }
      });
    };

    /* ══════════════ 结局旁白 ══════════════ */
    H.scenes['x' + ch + '_end'] = function () {
      const g = G(ch);
      audio.setMood('x' + ch + 'end', { tension: 1 });
      U.setScene('ending',
        '<div class="scene scene-ending scene-f3ending scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="scene-art">' + A.gEnd(ch) + '</div>' +
        '</div>', 'dawn');
      U.say(g.ending.lines, function () {
        const st = S();
        markDone(ch);
        if (g.ending.clue) H.core.addClue(g.ending.clue);
        if (g.ending.note) H.core.addNote(g.ending.note);
        st.sub['x' + ch + 'end'] = { done: true };
        H.core.save();
        H.core.enterStep('x' + ch + '_fin');
      }, {
        onLine: function (l, i) { lineFx(g.ending.lines, i, l, '.scene-gx' + ch); }
      });
    };

    /* ══════════════ 章末完成卡 ══════════════ */
    H.scenes['x' + ch + '_fin'] = function () {
      const g = G(ch), s = S(), E = g.fin;
      markDone(ch);
      audio.setMood('x' + ch + 'end', { tension: 0 });
      const nextMeta = D.chapters[ch + 1] || null;
      const mins = Math.max(1, Math.round((Date.now() - (s.stats.t0 || Date.now())) / 60000));
      function stat(b, txt) { return '<div class="end-stat"><b>' + b + '</b><span>' + txt + '</span></div>'; }
      const stats = stat(s.notes.length + ' / ' + Object.keys(D.notes).length, '手记笔记') +
        stat(s.clues.length + ' / ' + D.clueOrder.length, '线索') +
        stat(String((g.labs.filter(function (_, i) { return s.sub['x' + ch] && s.sub['x' + ch].labs && s.sub['x' + ch].labs['l' + i] && (s.sub['x' + ch].labs['l' + i].stage >= g.labs[i].steps.length); }).length) || 0) + ' / 3', '本章实验') +
        stat(String(s.stats.wrong || 0), '累计试错') +
        stat(mins + ' 分', '守夜用时');
      U.setScene('ending',
        '<div class="scene scene-ending end-done scene-f3end scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="scene-art">' + A.gEnd(ch) + '</div>' +
          '<div class="end-card f3-endcard g-endcard" id="endCard">' +
            '<div class="end-left">' +
              '<div class="end-seal-row"><span class="end-seal">过</span><span class="end-kicker">' + E.kicker + '</span></div>' +
              '<h2 class="end-title">' + E.title + '</h2>' +
              '<div class="end-tag">' + E.tag + '</div>' +
              '<div class="end-next"><small>' + E.hookKicker + '</small><b>' + E.hookTitle + '</b><span>' + g.hook + '</span></div>' +
            '</div>' +
            '<div class="end-right">' +
              '<div class="end-stats">' + stats + '</div>' +
              '<div class="end-actions">' +
                (nextMeta ? '<button class="btn primary" id="gNextCh" type="button">前往' + nextMeta.night + '《' + nextMeta.title + '》 →</button>' : '') +
                '<button class="btn ghost" id="gReplay" type="button">重走本章</button>' +
                '<button class="btn ghost" id="gTitle" type="button">回标题 · 章节选择</button>' +
              '</div>' +
              '<div class="end-note">本章已存档。手记、线索与已通关记录都会保留；回标题可以重看任意已解锁章节。</div>' +
            '</div>' +
          '</div>' +
        '</div>', 'done');
      const nx = $('#gNextCh');
      if (nx) nx.addEventListener('click', function () {
        if (nx.dataset.locked) return; nx.dataset.locked = '1';
        audio.sfx('ui');
        if (ch + 1 === 11) H.core.startChapter(11);
        else H.core.startChapter(ch + 1);
      });
      const rp = $('#gReplay');
      if (rp) rp.addEventListener('click', function () { audio.sfx('ui'); H.core.startChapter(ch); });
      const tt = $('#gTitle');
      if (tt) tt.addEventListener('click', function () { audio.sfx('ui'); H.core.toTitle(); });
    };

    /* ══════════════ 引导 ══════════════ */
    H.guides.push(function (s, gst, blocked) {
      const pre = 'x' + ch + '_';
      if (s.step.indexOf(pre) !== 0) return undefined;
      if (s.step === pre + 'hall') {
        const g = G(ch), need = g.hall.need || 4;
        const n = (s.sub['x' + ch] && Array.isArray(s.sub['x' + ch].gate)) ? s.sub['x' + ch].gate.length : 0;
        if (n < need) {
          if (gst.seen['g' + ch + '_explore'] || blocked) return blocked ? null : undefined;
          return { key: 'g' + ch + '_explore', target: '.hs:not(.seen), .hschip:not(.seen)', text: g.guide.hall.replace('{n}', n).replace('{total}', g.hall.hotspots.length).replace('{need}', need) };
        }
        if (!gst.seen['g' + ch + '_go']) return { key: 'g' + ch + '_go', target: '#gGo', text: '看够了。点右下角「' + g.hall.btn + '」。' };
        return null;
      }
      const m = /_l(\d)$/.exec(s.step);
      if (m) {
        const key = 'guide_x' + ch + '_l' + m[1];
        if (gst.seen[key]) return null;
        if (blocked) return null;
        return { key: key, target: '#gSheet .pick', text: G(ch).guide.labs[Number(m[1])] };
      }
      if (s.step === pre + 'boss') {
        const key = 'x' + ch + 'boss';
        if (gst.seen[key] || blocked) return null;
        return { key: key, target: '.boss-hand .reagent', text: G(ch).boss.guide };
      }
      return undefined;
    });
  });
})();
