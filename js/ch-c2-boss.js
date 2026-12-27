/* 第二章《哑掉的石灰窑》下半 —— 窑母三相 Boss、余波、回魂三问、天亮结局、终章钩子、完成卡 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function later(fn, ms) { return H.core.later(fn, ms); }

  /* ══════════════ 窑母 · 白垩匠（三相 Boss） ══════════════ */
  let bossBusy = false;
  H.scenes.c2_boss = function () {
    const d = D.c2.boss, s = S();
    if (!s.sub.c2boss) s.sub.c2boss = { p: 0, hp: d.phases[0].hp, pressure: 0, flame: d.maxFlame };
    const B = s.sub.c2boss;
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
    const flames = [];
    for (let i = 0; i < d.maxFlame; i++) flames.push('<span class="fl ' + (i >= B.flame ? 'off' : '') + '">' + U.icon('flame') + '</span>');
    const psegs = [];
    for (let i = 0; i < d.pressureMax; i++) psegs.push('<span class="pseg ' + (i < B.pressure ? 'on' : '') + '"></span>');

    U.setScene('boss',
      '<div class="scene scene-boss scene-c2boss">' +
        '<div class="boss-root" id="bossRoot">' +
          '<div class="boss-art" id="bossArt">' + A.c2Boss(d.phases[B.p].key) + '</div>' +
          '<div class="boss-fx" id="bossFx"></div>' +
          '<div class="boss-top">' +
            '<div class="boss-name">' + d.name + '<small>' + d.sub + '</small></div>' +
            '<div class="boss-phases" id="bossPips">' + pips + '</div>' +
            '<div class="boss-hpwrap"><span class="boss-hp-label" id="bossHpLabel"></span><div class="boss-hpbar" id="bossHpbar"></div></div>' +
          '</div>' +
          '<div class="boss-flame" id="bossFlame"><span>' + d.flameLabel + '</span>' + flames.join('') + '</div>' +
          '<div class="boss-press ' + (B.pressure >= 4 ? 'high' : '') + '" id="bossPress">' + d.pressLabel + '<span class="psegs" id="bossPsegs">' + psegs.join('') + '</span></div>' +
          '<div class="boss-quip" id="bossQuip"><div class="bq-who" id="bqWho"></div><div class="bq-text" id="bqText"></div><div class="bq-eq" id="bqEq" hidden></div></div>' +
          '<div class="boss-bottom" id="bossBottom">' +
            '<div class="boss-hintbar"><button class="boss-hint-btn" id="bossHint" type="button">' + U.icon('hint') + ' 提示 <span id="bossHintN">0/2</span></button><span class="boss-hint-txt muted" id="bossHintTxt"></span></div>' +
            '<div class="boss-hand" id="bossHand"></div>' +
          '</div>' +
          '<div class="boss-banner" id="bossBanner"><div class="bb-k" id="bbK"></div><div class="bb-t" id="bbT"></div><div class="bb-s" id="bbS"></div></div>' +
          '<div class="boss-out" id="bossOut"><h3>窑息散了</h3><p></p><button class="btn primary" id="bossOutBtn" type="button">往窑膛里看 →</button><div class="bo-tip"></div></div>' +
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
      let html = '';
      for (let i = 0; i < p.hp; i++) html += '<span class="boss-hpseg ' + (i < B.hp ? 'on ' + p.key : '') + '"></span>';
      $('#bossHpbar').innerHTML = html;
      $('#bossHpLabel').textContent = p.name + ' · ' + d.pressLabel + ' ' + B.hp + ' / ' + p.hp;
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
      const types = fxType === 'acid' ? ['acid', 'acid', 'drip'] : fxType === 'steam' ? ['ash', 'ash', 'steam', 'spark'] : ['ash', 'ash', 'ash', 'spark'];
      let html = '';
      for (let i = 0; i < 26; i++) {
        const t = types[Math.floor(Math.random() * types.length)];
        const x = 50 + (Math.random() * 14 - 7);
        const y = 36 + (Math.random() * 20 - 10);
        const sz = t === 'steam' ? (20 + Math.random() * 26) : (5 + Math.random() * 9);
        const dx = Math.round(Math.random() * 280 - 140);
        const dy = Math.round(-10 - Math.random() * 200);
        const rot = Math.round(Math.random() * 360);
        html += '<span class="pf ' + t + '" style="--x:' + x.toFixed(1) + '%;--y:' + y.toFixed(1) + '%;--s:' + sz.toFixed(0) + 'px;--d:' + (0.9 + Math.random() * 0.7).toFixed(2) + 's;--dl:' + (Math.random() * 0.12).toFixed(2) + 's;--dx:' + dx + 'px;--dy:' + dy + 'px;--gs:' + (0.9 + Math.random() * 0.9).toFixed(2) + ';--rot:' + rot + 'deg"></span>';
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
      B.out = true;
      setQuip(d.name, ph().breakLine, 'bad');
      $('#bossOut p').textContent = '最后一片白垩壳落地。窑母站在一地白末里，白得发灰，慢慢低下头。窑膛深处，火光重新亮了起来。';
      $('#bossOutBtn').textContent = '往窑膛里看 →';
      const tip = $('.bo-tip', root); if (tip) tip.textContent = '第二章 · Boss 战结束 · 小燧还剩 ' + B.flame + ' 簇火';
      $('#bossOutBtn').addEventListener('click', function () {
        if ($('#bossOutBtn').dataset.locked) return;
        $('#bossOutBtn').dataset.locked = '1';
        audio.sfx('ui');
        const st = S(); delete st.sub.c2boss;
        st.sub.c2 = st.sub.c2 || {}; st.sub.c2.out = true;
        H.core.save();
        H.core.enterStep('c2_after');
      });
    }
    function breakPhase() {
      const p = ph();
      setBusy(true);
      H.core.addNote(d.victoryNotes[B.p]);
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
          B.p++; B.hp = np.hp; B.pressure = 0; H.core.save();
          artEl.innerHTML = A.c2Boss(np.key);
          artEl.classList.remove('entering'); void artEl.offsetWidth; artEl.classList.add('entering');
          later(function () { artEl.classList.remove('entering'); }, 950);
          renderPips(); renderHp(); renderFlame(); renderPress(); renderHand();
          hintLv = 0; renderHint();
          audio.setMood('c2boss', { tension: 4 + B.p * 0.6, phase: B.p });
          setQuip(d.name + ' · ' + np.name, np.enterLine, '');
          U.flash(B.p === 2 ? 'red' : 'amber');
        }, 520);
        later(function () {
          banner.className = 'boss-banner';
          setBusy(false); H.core.save();
        }, 1900);
      } else {
        H.core.save();
        later(function () {
          banner.className = 'boss-banner';
          showOut();
          H.core.save();
          audio.sfx('lampOut'); U.flash('dark');
          later(function () { audio.sfx('boom'); audio.setMood('c2dawn', { tension: 1 }); }, 650);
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
        audio.sfx(v.fx === 'acid' ? 'hitAcid' : v.fx === 'steam' ? 'steam' : 'hitCopper');
        U.flashFor(v.fx);
        setQuip(d.name + ' · ' + p.name, v.line, 'good', v.eq);
        S().stats.hitsOk = (S().stats.hitsOk || 0) + 1;
        renderHp(); H.core.save();
        if (B.hp <= 0) later(function () { breakPhase(); }, 820);
        else later(function () { setBusy(false); }, 640);
      } else {
        const txt = p.wrong[k] || '药水泼上去，什么也没发生。';
        const st = S();
        st.stats.wrong++; st.stats.wrongBoss = (st.stats.wrongBoss || 0) + 1;
        B.pressure++;
        renderPress();
        let line = txt, tone = 'bad';
        if (U.jumpscare) U.jumpscare({ slot: 'c2boss', pool: ['chalk', 'maw', 'well'], cap: 'mid' });
        if (B.pressure >= d.pressureMax) {
          line = d.surgeLines[surgeN % d.surgeLines.length]; surgeN++;
          B.surgeN = surgeN;
          B.pressure = 0; renderPress();
          B.flame = Math.max(0, B.flame - 1); renderFlame();
          audio.sfx('hurt'); U.flash('red'); U.shake(root, 'shake-hard');
          if (B.flame <= 0) {
            setQuip(d.name + ' · ' + d.pressLabel, d.flameOut, 'bad');
            audio.sfx('lampOut'); U.flash('dark');
            H.core.save();
            later(function () {
              B.flame = 1; renderFlame(); H.core.save();
              audio.sfx('lampOn'); U.flash('amber');
              setQuip(d.name + ' · ' + ph().name, ph().enterLine, '');
              setBusy(false);
            }, 2500);
            return;
          }
        } else {
          audio.sfx('wrong'); U.shake(quipEl, 'shake-soft');
        }
        audio.setTension(4 + B.p * 0.6 + B.pressure * 0.3);
        setQuip(d.name + ' · ' + d.pressLabel, line, tone);
        H.core.save();
        later(function () { setBusy(false); }, 650);
      }
    }
    function throwReagent(k, btn) {
      if (bossBusy || root.classList.contains('is-out')) return;
      if (!S().guide.seen.c2boss) { H.core.guideMark('c2boss'); H.core.guideSync(); }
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
      hintLv++; audio.sfx('ui'); S().stats.hints++; H.core.save();
      renderHint();
    });

    audio.setMood('c2boss', { tension: 4 + B.p * 0.6 + B.pressure * 0.25, phase: B.p });
    renderHp(); renderFlame(); renderPress(); renderHand(); renderHint();
    setQuip(d.name + ' · ' + ph().name, ph().enterLine, '');
    if (B.out) showOut();
    H.core.guideSync();
  };

  /* ══════════════ 余波 · 半张第七页 ══════════════ */
  H.scenes.c2_after = function () {
    audio.setMood('c2dawn', { tension: 1 });
    U.setScene('bossEnd', '<div class="scene scene-bossend scene-c2after"><div class="scene-art">' + A.c2Boss('mist') + '</div></div>');
    U.say(D.c2.after, function () {
      const st = S();
      st.sub.c2quiz = { i: 0, lit: [false, false, false], done: [], finished: false };
      st.sub.c2 = st.sub.c2 || {}; st.sub.c2.afterDone = true;
      H.core.save();
      H.core.enterStep('c2_quiz');
    }, {
      onLine: function (l, i) {
        if (l.fx === 'calm') { audio.setMood('c2dawn', { tension: 1 }); audio.sfx('steam'); }
        if (i === 4) H.core.addClue('c2_truth');
        if (l.fx === 'pageGlow') { audio.sfx('whisper'); H.core.addClue('c2_page'); }
      }
    });
  };

  /* ══════════════ 窑棚考卷 · 回魂三问（三盏窑灯） ══════════════ */
  H.scenes.c2_quiz = function () {
    const q = D.c2.quiz, s = S();
    if (!s.sub.c2quiz) s.sub.c2quiz = { i: 0, lit: [false, false, false], done: [], finished: false };
    const Q = s.sub.c2quiz;
    if (!Array.isArray(Q.lit) || Q.lit.length !== 3) Q.lit = [false, false, false];
    if (!Array.isArray(Q.done)) Q.done = [];
    audio.setMood('c2dawn', { tension: 2 });

    U.setScene('quiz',
      '<div class="scene scene-quiz scene-c2quiz' + (Q.lit.every(Boolean) ? ' all-lit' : '') + '">' +
        '<div class="scene-art" id="c2QuizArt">' + A.c2End() + '<div class="c2quiz-shade"></div></div>' +
        '<div class="quiz-card" id="quizCard" style="visibility:hidden">' +
          '<div class="quiz-kicker">' + q.kicker + '</div>' +
          '<h2 class="quiz-title">' + q.title + '</h2>' +
          '<div class="quiz-sub">' + q.sub + '</div>' +
          '<div class="quiz-lamps c2-lamps">' + q.lamps.map(function (_, i) {
            return '<span class="quiz-lampchip c2-lampchip ' + (Q.lit[i] ? 'on' : '') + '" data-i="' + i + '"><span class="fl">' + U.icon('lamp') + '</span>窑灯' + ['一', '二', '三'][i] + '</span>';
          }).join('') + '</div>' +
          '<div id="quizStage"></div>' +
        '</div>' +
      '</div>');

    const card = $('#quizCard'), stage = $('#quizStage'), sceneEl = $('.scene-c2quiz');
    function redrawLamps() {
      $$('.c2-lampchip', card).forEach(function (el, j) { el.classList.toggle('on', !!Q.lit[j]); });
      if (sceneEl) sceneEl.classList.toggle('all-lit', Q.lit.every(Boolean));
    }
    function showStage() {
      card.style.visibility = 'visible';
      if (!Q.finished && Q.lit.every(Boolean)) { Q.finished = true; H.core.save(); }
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
          H.core.guideMark('c2quiz');
          if (o.ok) {
            b.classList.add('right');
            if (U.clearScare) U.clearScare();
            $$('.quiz-opt', stage).forEach(function (x) { x.disabled = true; });
            fb.style.display = ''; fb.className = 'quiz-fb good'; fb.textContent = '答对了。' + o.why;
            Q.lit[i] = true;
            if (Q.done.indexOf(k) < 0) Q.done.push(k);
            audio.sfx('chime'); U.flash('amber'); U.shake(card, 'shake-soft');
            redrawLamps();
            nextBtn.style.display = '';
            nextBtn.textContent = i < 2 ? '下一盏窑灯 →' : '三盏窑灯都亮了 →';
            if (Q.lit.every(Boolean)) { Q.finished = true; H.core.addNote('n_quiz2'); audio.sfx('spark'); }
            H.core.save();
            H.core.guideSync();
          } else {
            b.classList.add('wrong'); b.disabled = true;
            fb.style.display = ''; fb.className = 'quiz-fb bad'; fb.textContent = '不对。' + o.why;
            audio.sfx('wrong'); U.shake(card, 'shake-soft');
            if (U.jumpscare) U.jumpscare({ slot: 'c2quiz', pool: ['chalk', 'maw', 'well'], cap: 'heavy' });
            S().stats.wrong++; H.core.save();
            H.core.guideSync();
          }
        });
      });
      nextBtn.addEventListener('click', function () {
        if (Q.finished) { showStage(); return; }
        if (i < 2 && Q.lit[i]) { Q.i = i + 1; H.core.save(); audio.sfx('ui'); showStage(); }
        else if (i === 2 && Q.lit[2]) { Q.finished = true; H.core.save(); audio.sfx('spark'); U.flash('amber'); showStage(); }
      });
      if (Q.lit[i]) {
        $$('.quiz-opt', stage).forEach(function (x) { x.disabled = true; });
        fb.style.display = ''; fb.className = 'quiz-fb good'; fb.textContent = '这盏窑灯已经亮了。';
        nextBtn.style.display = ''; nextBtn.textContent = i < 2 ? '下一盏窑灯 →' : '三盏窑灯都亮了 →';
      }
      H.core.guideSync();
    }
    function renderDoneStage() {
      stage.innerHTML = '<div class="quiz-done"><p>' + q.allLit + '</p>' +
        '<button class="btn primary" id="c2QuizToEnd" type="button">天亮了，回窑口去 →</button>' +
        '<div class="quiz-note">第二章 · 窑棚考卷完成。手记里已补上“石灰三态”一条。</div></div>';
      $('#c2QuizToEnd').addEventListener('click', function () {
        audio.sfx('ui');
        const st = S(); st.sub.c2 = st.sub.c2 || {}; st.sub.c2.quizDone = true; H.core.save();
        H.core.enterStep('c2_ending');
      });
      redrawLamps();
    }
    if (!S().flags.c2QuizIntro) {
      U.say(q.intro, function () { S().flags.c2QuizIntro = true; H.core.save(); showStage(); });
    } else {
      showStage();
    }
  };

  /* ══════════════ 结局 · 天亮 ══════════════ */
  H.scenes.c2_ending = function () {
    audio.setMood('c2dawn', { tension: 0 });
    U.setScene('ending',
      '<div class="scene scene-ending scene-c2ending">' +
        '<div class="scene-art">' + A.c2End() + '</div>' +
      '</div>');
    U.say(D.c2.ending, function () {
      const st = S(); st.sub.c2 = st.sub.c2 || {}; st.sub.c2.ended = true; H.core.save();
      H.core.enterStep('c2_hook');
    }, {
      onLine: function (l) { if (l.fx === 'dawn') { audio.setMood('c2dawn', { tension: 0 }); audio.sfx('dawn'); U.flash('amber'); } }
    });
  };

  /* ══════════════ 终章钩子 ══════════════ */
  H.scenes.c2_hook = function () {
    audio.setMood('c2hook', { tension: 3 });
    U.setScene('ending',
      '<div class="scene scene-ending scene-c2hook">' +
        '<div class="scene-art">' + A.c2Hook() + '</div>' +
      '</div>', 'hook');
    U.say(D.c2.hook, function () {
      /* 第二章到此通关：解锁第三章《酸雾高地》；此时还不是全部通关，done 留给终章写 */
      const st = S();
      st.flags.c2Done = true;
      st.done = false;
      H.core.unlock(3);
      st.sub.end = 'done';
      H.core.save();
      H.core.enterStep('c2_end');
    }, {
      onLine: function (l) {
        if (l.fx === 'pageGlow') audio.setMood('c2hook', { tension: 4 });
      }
    });
  };

  /* ══════════════ 第二章完成卡 ══════════════ */
  H.scenes.c2_end = function () {
    audio.setMood('c2dawn', { tension: 0 });
    const s = S(), E = D.c2.endCard;
    const mins = Math.max(1, Math.round((Date.now() - (s.stats.t0 || Date.now())) / 60000));
    function stat(b, txt) { return '<div class="end-stat"><b>' + b + '</b><span>' + txt + '</span></div>'; }
    const stats = stat(s.notes.length + ' / ' + Object.keys(D.notes).length, '手记笔记') +
      stat(s.clues.length + ' / ' + D.clueOrder.length, '线索') +
      stat('3 / 3', '回魂窑灯') +
      stat(String(s.stats.wrong || 0), '试错次数') +
      stat(String(s.stats.hints || 0), '用过的提示') +
      stat(mins + ' 分', '守夜累计用时');
    const out = s.flags && s.flags.finalDone;
    const html = '<div class="end-card c2-endcard" id="endCard">' +
      '<div class="end-left">' +
        '<div class="end-seal-row"><span class="end-seal">' + (out ? '完' : '封') + '</span><span class="end-kicker">' + E.kicker + '</span></div>' +
        '<h2 class="end-title">' + E.title + '</h2>' +
        '<div class="end-tag">' + E.tag + '</div>' +
        '<div class="end-next"><small>' + E.next + '</small><b>' + (out ? '十二夜 · 已通关' : '酸雾高地，纸上的字还没干') + '</b><span>' + (out ? '十二夜已走完。重走任一章，手记与线索不会丢；也可以回到最后一夜，换一条路。' : E.nextText) + '</span></div>' +
      '</div>' +
      '<div class="end-right">' +
        '<div class="end-stats">' + stats + '</div>' +
        '<div class="end-actions"><button class="btn primary" id="btnToF3" type="button">' + E.btnNext + '</button><button class="btn ghost" id="btnReplayC2" type="button">' + E.btnReplay + '</button><button class="btn ghost" id="btnEndTitle" type="button">' + E.btnTitle + '</button></div>' +
        '<div class="end-note">第三章《酸雾高地》已解锁：顺着白垩村北坡的酸雾往上走。手记、线索与这一夜的进度都已存好。</div>' +
      '</div>' +
    '</div>';
    U.setScene('ending', '<div class="scene scene-ending end-done scene-c2end"><div class="scene-art">' + A.c2Hook() + '</div>' + html + '</div>', 'done');
    const bf = $('#btnToF3');
    if (bf) bf.addEventListener('click', function () { audio.sfx('page'); H.core.startChapter(3); });
    const bt = $('#btnEndTitle');
    if (bt) bt.addEventListener('click', function () { audio.sfx('ui'); H.core.toTitle(); });
    const rp = $('#btnReplayC2');
    if (rp) rp.addEventListener('click', function () { audio.sfx('ui'); H.core.startChapter(2); });
  };

  /* ══════════════ 第二章 Boss 引导 ══════════════ */
  H.guides.push(function (s, g, blocked) {
    if (s.step === 'c2_boss') {
      if (g.seen.c2boss || blocked) return null;
      return {
        key: 'c2boss', target: '.boss-hand .reagent',
        text: '点下方一瓶药水泼向窑母。先看她此刻是哪一相：白垩壳、生石灰心、还是碱雾；拿不准点「提示」。'
      };
    }
    return undefined;
  });
})();
