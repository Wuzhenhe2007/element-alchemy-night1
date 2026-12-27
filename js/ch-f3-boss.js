/* 终章《第七页 · 最后一夜》下篇 —— 炉主「三缺」三相 Boss、顾伯余波、终局三问、炉前选择、多结局、演职员与「全十二夜 · 完」完成卡 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function later(fn, ms) { return H.core.later(fn, ms); }

  /* ══════════════ 炉主 · 三缺（锈名相 / 冷火相 / 炉心相） ══════════════ */
  let bossBusy = false;
  const OUT_TEXT = {
    rust: '锈壳落尽，木片翻卷起来，露出底下的青白。',
    cold: '青白的磷火一处一处闷灭，白烟贴着地皮散开。',
    core: '炉心那团黄红的火褪成一层薄蓝，黑烟收住了。'
  };
  H.scenes.f3_boss = function () {
    const d = D.f3.boss, s = S();
    if (!s.sub.c3boss) s.sub.c3boss = { p: 0, hp: d.phases[0].hp, pressure: 0, flame: d.maxFlame };
    const B = s.sub.c3boss;
    if (B.p >= d.phases.length) { B.p = d.phases.length - 1; B.hp = 1; }
    if (B.hp === undefined || B.hp === null) B.hp = d.phases[B.p].hp;
    if (B.hp <= 0) B.hp = 1;
    if (B.pressure === undefined) B.pressure = 0;
    if (B.flame === undefined || B.flame <= 0) B.flame = d.maxFlame;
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
      '<div class="scene scene-boss scene-f3boss">' +
        '<div class="boss-root" id="bossRoot">' +
          '<div class="boss-art" id="bossArt">' + A.f3Boss(d.phases[B.p].key) + '</div>' +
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
          '<div class="boss-out" id="bossOut"><h3>三缺散了</h3><p></p><button class="btn primary" id="bossOutBtn" type="button">听炉底那点残火说话 →</button><div class="bo-tip"></div></div>' +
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
      if (hintLv === 0) { hintTxt.className = 'boss-hint-txt muted'; hintTxt.textContent = '看准它现在这一相，从下面选一瓶泼上去；拿不准再点「提示」。'; }
      else { hintTxt.className = 'boss-hint-txt show'; hintTxt.textContent = ph().hints[hintLv - 1]; }
      hintBtn.disabled = hintLv >= 2;
    }
    function renderHand() {
      hand.innerHTML = ph().hand.map(function (k) {
        const r = D.reagents[k] || { name: k, f: '' };
        return '<button class="reagent" data-k="' + k + '" type="button">' + A.bottleSVG(k) + '<span class="rt"><b>' + r.name + '</b><em>' + r.f + '</em></span></button>';
      }).join('');
      $$('.reagent', hand).forEach(function (b) { b.addEventListener('click', function () { throwReagent(b.getAttribute('data-k'), b); }); });
    }
    function spawnBurst(fxType) {
      const MAP = { coal: ['pf-coal', 'spark', 'pf-coal'], sand: ['pf-sand', 'pf-sand', 'ash', 'steam'], blue: ['pf-blue', 'pf-blue', 'spark', 'steam'] };
      const types = MAP[fxType] || ['ash', 'ash', 'ash', 'spark'];
      let html = '';
      for (let i = 0; i < 30; i++) {
        const t = types[Math.floor(Math.random() * types.length)];
        const x = 50 + (Math.random() * 14 - 7);
        const y = 36 + (Math.random() * 22 - 11);
        const sz = t === 'steam' ? (20 + Math.random() * 26) : (5 + Math.random() * 10);
        const dx = Math.round(Math.random() * 280 - 140);
        const dy = Math.round(-10 - Math.random() * 210);
        const rot = Math.round(Math.random() * 360);
        html += '<span class="pf ' + t + '" style="--x:' + x.toFixed(1) + '%;--y:' + y.toFixed(1) + '%;--s:' + sz.toFixed(0) + 'px;--d:' + (0.95 + Math.random() * 0.75).toFixed(2) + 's;--dl:' + (Math.random() * 0.12).toFixed(2) + 's;--dx:' + dx + 'px;--dy:' + dy + 'px;--gs:' + (0.9 + Math.random() * 0.9).toFixed(2) + ';--rot:' + rot + 'deg"></span>';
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
      $('#bossOut h3').textContent = '三缺散了';
      $('#bossOut p').textContent = '姓名木片一片片落进炉灰里，倒悬的灶膛空了。地炉的水面慢慢静下来，映出一点青灰的光。';
      $('#bossOutBtn').textContent = '听炉底那点残火说话 →';
      const tip = $('.bo-tip', root); if (tip) tip.textContent = '终章 · 炉主战结束 · 小燧还剩 ' + B.flame + ' 簇火';
      $('#bossOutBtn').addEventListener('click', function () {
        if ($('#bossOutBtn').dataset.locked) return;
        $('#bossOutBtn').dataset.locked = '1';
        audio.sfx('ui');
        const st = S(); delete st.sub.c3boss;
        st.sub.f3 = st.sub.f3 || {}; st.sub.f3.out = true;
        H.core.save();
        H.core.enterStep('f3_after');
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
      audio.sfx('phase');
      if (B.p === 0) audio.sfx('coal'); else if (B.p === 1) audio.sfx('sand'); else audio.sfx('blue');
      U.shake(root, 'shake-hard'); U.flash(B.p === 0 ? 'amber' : B.p === 1 ? 'teal' : 'red');
      if (B.p < d.phases.length - 1) {
        const np = d.phases[B.p + 1];
        later(function () {
          B.p++; B.hp = np.hp; B.pressure = 0; H.core.save();
          artEl.innerHTML = A.f3Boss(np.key);
          artEl.classList.remove('entering'); void artEl.offsetWidth; artEl.classList.add('entering');
          later(function () { artEl.classList.remove('entering'); }, 950);
          renderPips(); renderHp(); renderFlame(); renderPress(); renderHand();
          hintLv = 0; renderHint();
          audio.setMood('f3boss', { tension: 4 + B.p * 0.6, phase: B.p });
          setQuip(d.name + ' · ' + np.name, np.enterLine, '');
          U.flash(B.p === 1 ? 'teal' : 'red');
        }, 560);
        later(function () {
          banner.className = 'boss-banner';
          setBusy(false); H.core.save();
        }, 2000);
      } else {
        H.core.save();
        later(function () {
          banner.className = 'boss-banner';
          showOut();
          H.core.save();
          audio.sfx('lampOut'); U.flash('dark');
          later(function () { audio.sfx('boom'); audio.setMood('f3after', { tension: 1 }); }, 700);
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
        audio.sfx(v.fx === 'coal' ? 'coal' : v.fx === 'sand' ? 'sand' : v.fx === 'blue' ? 'blue' : 'hitCopper');
        if (v.fx === 'blue') U.flash('teal'); else if (v.fx === 'sand') U.flash('dark'); else U.flash('amber');
        setQuip(d.name + ' · ' + p.name, v.line, 'good', v.eq);
        S().stats.hitsOk = (S().stats.hitsOk || 0) + 1;
        renderHp(); H.core.save();
        if (B.hp <= 0) later(function () { breakPhase(); }, 860);
        else later(function () { setBusy(false); }, 650);
      } else {
        const txt = p.wrong[k] || '泼上去，什么也没发生。';
        const st = S();
        st.stats.wrong++; st.stats.wrongBoss = (st.stats.wrongBoss || 0) + 1;
        B.pressure++;
        renderPress();
        let line = txt, tone = 'bad';
        if (U.jumpscare) U.jumpscare({ slot: 'f3boss', pool: ['namesake', 'furnace', 'self'], cap: 'mid' });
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
      if (!S().guide.seen.c3boss) { H.core.guideMark('c3boss'); H.core.guideSync(); }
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

    audio.setMood('f3boss', { tension: 4 + B.p * 0.6 + B.pressure * 0.25, phase: B.p });
    renderHp(); renderFlame(); renderPress(); renderHand(); renderHint();
    setQuip(d.name + ' · ' + ph().name, ph().enterLine, '');
    if (B.out) showOut();
    H.core.guideSync();
  };

  /* ══════════════ 余波 · 顾伯的火 ══════════════ */
  H.scenes.f3_after = function () {
    audio.setMood('f3after', { tension: 1 });
    U.setScene('bossEnd', '<div class="scene scene-bossend scene-c2after scene-f3after"><div class="scene-art">' + A.f3Boss('core') + '</div><div class="f3-after-shade"></div></div>');
    U.say(D.f3.after, function () {
      const st = S();
      st.sub.c3quiz = { i: 0, lit: [false, false, false], done: [], finished: false };
      st.sub.f3 = st.sub.f3 || {}; st.sub.f3.afterDone = true;
      H.core.save();
      H.core.enterStep('f3_quiz');
    }, {
      onLine: function (l, i) {
        const sc = $('.scene-f3after');
        if (l.fx === 'calm') audio.setMood('f3after', { tension: 1 });
        if (i === 10) H.core.addClue('c3_truth');
        if (i === 18) H.core.addClue('c3_page');
        if (l.fx === 'pageGlow') { audio.sfx('whisper'); if (sc) U.flash('amber'); }
        if (i === 26) audio.setMood('f3choice', { tension: 1 });
      }
    });
  };

  /* ══════════════ 炉前问对 · 终局三问（三盏灯） ══════════════ */
  H.scenes.f3_quiz = function () {
    const q = D.f3.quiz, s = S();
    if (!s.sub.c3quiz) s.sub.c3quiz = { i: 0, lit: [false, false, false], done: [], finished: false };
    const Q = s.sub.c3quiz;
    if (!Array.isArray(Q.lit) || Q.lit.length !== 3) Q.lit = [false, false, false];
    if (!Array.isArray(Q.done)) Q.done = [];
    audio.setMood('f3quiz', { tension: 2 });

    U.setScene('quiz',
      '<div class="scene scene-quiz scene-c2quiz scene-f3quiz' + (Q.lit.every(Boolean) ? ' all-lit' : '') + '">' +
        '<div class="scene-art" id="f3QuizArt">' + A.f3Peak() + '<div class="c2quiz-shade"></div></div>' +
        '<div class="quiz-card" id="f3QuizCard" style="visibility:hidden">' +
          '<div class="quiz-kicker">' + q.kicker + '</div>' +
          '<h2 class="quiz-title">' + q.title + '</h2>' +
          '<div class="quiz-sub">' + q.sub + '</div>' +
          '<div class="quiz-lamps c2-lamps f3-lamps">' + q.lamps.map(function (_, i) {
            return '<span class="quiz-lampchip c2-lampchip f3-lampchip ' + (Q.lit[i] ? 'on' : '') + '" data-i="' + i + '"><span class="fl">' + U.icon('lamp') + '</span>' + ['门灯', '窑灯', '炉灯'][i] + '</span>';
          }).join('') + '</div>' +
          '<div id="f3QuizStage"></div>' +
        '</div>' +
      '</div>');

    const card = $('#f3QuizCard'), stage = $('#f3QuizStage'), sceneEl = $('.scene-f3quiz');
    function redrawLamps() {
      $$('.f3-lampchip', card).forEach(function (el, j) { el.classList.toggle('on', !!Q.lit[j]); });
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
        '<div class="quiz-fb" id="f3QuizFb" style="display:none"></div>' +
        '<button class="quiz-next btn primary" id="f3QuizNext" type="button" style="display:none"></button>';
      const fb = $('#f3QuizFb'), nextBtn = $('#f3QuizNext');
      $$('.quiz-opt', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled || b.classList.contains('wrong')) return;
          const k = b.getAttribute('data-k');
          const o = L.opts.filter(function (x) { return x.k === k; })[0];
          if (!o || Q.lit[i]) return;
          H.core.guideMark('f3quiz');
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
            nextBtn.textContent = i < 2 ? '下一盏灯 →' : '三盏灯都亮了 →';
            if (Q.lit.every(Boolean)) { Q.finished = true; H.core.addNote('n_f3_quiz'); audio.sfx('spark'); }
            H.core.save();
            H.core.guideSync();
          } else {
            b.classList.add('wrong'); b.disabled = true;
            fb.style.display = ''; fb.className = 'quiz-fb bad'; fb.textContent = '不对。' + o.why;
            audio.sfx('wrong'); U.shake(card, 'shake-soft');
            if (U.jumpscare) U.jumpscare({ slot: 'f3quiz', pool: ['namesake', 'self', 'furnace'], cap: 'heavy' });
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
        fb.style.display = ''; fb.className = 'quiz-fb good'; fb.textContent = '这盏灯已经亮了。';
        nextBtn.style.display = ''; nextBtn.textContent = i < 2 ? '下一盏灯 →' : '三盏灯都亮了 →';
      }
      H.core.guideSync();
    }
    function renderDoneStage() {
      stage.innerHTML = '<div class="quiz-done"><p>' + q.allLit + '</p>' +
        '<button class="btn primary" id="f3QuizToChoice" type="button">先坐进最后一夜的考场 →</button>' +
        '<div class="quiz-note">三盏灯已亮。终章后半场：75 分钟高考综合模拟卷——答完诊断、错题回炉，再走到炉前落最后一笔。</div></div>';
      $('#f3QuizToChoice').addEventListener('click', function () {
        audio.sfx('ui');
        const st = S(); st.sub.c3end = st.sub.c3end || {}; st.sub.c3end.quizDone = true; H.core.save();
        H.core.enterStep('f3_exam');
      });
      redrawLamps();
    }
    if (!S().flags.c3QuizIntro) {
      U.say(q.intro, function () { S().flags.c3QuizIntro = true; H.core.save(); showStage(); });
    } else {
      showStage();
    }
  };

  /* ══════════════ 炉前 · 第七页的落笔 ══════════════ */
  H.scenes.f3_choice = function () {
    audio.setMood('f3choice', { tension: 2 });
    const C = D.f3.choice, s = S();
    const tried = !!(s.sub.c3choice && s.sub.c3choice.triedFill);
    const hiddenOk = H.fin ? H.fin.hiddenUnlocked(s) : false;
    const ledger = H.fin ? H.fin.ledger(s) : [];
    const ex = (s.sub && s.sub.c3exam && s.sub.c3exam.finished) ? s.sub.c3exam : null;
    const exTxt = ex ? ('首答 ' + ex.firstScore + ' 分' + (ex.reheatDone ? ' · 回炉已清零' : ' · 错题待回炉')) : '还没测';
    const opts = [C.optBurn, C.optReturn, C.optHidden, C.optFill];
    U.setScene('f3mode',
      '<div class="scene scene-f3choice">' +
        '<div class="scene-art">' + A.f3Choice() + '<div class="f3choice-shade"></div></div>' +
        '<div class="f3-choice-panel" id="f3ChoicePanel">' +
          '<div class="f3c-kicker">终章 · 炉前 · 第七页</div>' +
          '<h2 class="f3c-title">' + C.title + '：' + C.ask + '</h2>' +
          '<p class="f3c-lead">' + C.lead + '</p>' +
          '<div class="f3c-ledger"><div class="f3cl-h">第七页 · 它替你记下的账</div><div class="f3cl-rows">' +
            ledger.map(function (x) { return '<span><em>' + x.k + '</em><b>' + x.v + '</b></span>'; }).join('') +
          '</div></div>' +
          '<div class="f3-choice-list">' + opts.map(function (o) {
            const refused = o.k === 'fill' && tried;
            const lockedH = o.k === 'hidden' && !hiddenOk;
            return '<button class="f3-choice-btn f3c-' + o.k + (refused ? ' refused' : '') + (lockedH ? ' lockedh' : '') + '" data-k="' + o.k + '" type="button"' + (refused ? ' disabled' : '') + '>' +
              '<b>' + (refused ? C.askedText + '——这一条，走不通' : o.t) + '</b><em>' + (lockedH ? ('尚未解锁：高考模拟卷首答 ≥ ' + D.fin.exam.passScore + ' 分且错题回炉清零（当前：' + exTxt + '）') : o.d) + '</em></button>';
          }).join('') + '</div>' +
          '<div class="f3c-foot" id="f3ChoiceFoot">' + C.footer + '</div>' +
        '</div>' +
      '</div>');
    const panel = $('#f3ChoicePanel');
    let busy = false;
    $$('.f3-choice-btn', panel).forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy || b.disabled) return;
        const k = b.getAttribute('data-k');
        if (k === 'hidden' && !hiddenOk) {
          audio.sfx('wrong');
          U.toast('隐藏结局还没解锁：高考模拟卷首答 ≥ ' + D.fin.exam.passScore + ' 分，且错题回炉全部清零。', 3200);
          U.shake(panel, 'shake-soft');
          return;
        }
        audio.sfx('ui');
        if (k === 'fill') {
          /* 第三条路走不通：顾伯按住你的手，再让你重新选 */
          busy = true;
          H.core.guideMark('f3choice');
          const sc = $('.scene-f3choice');
          U.flash('red'); if (sc) U.shake(sc, 'shake-hard'); audio.sfx('sting');
          U.say(C.stop, function () {
            const st = S(); st.sub.c3choice = { triedFill: true }; st.stats.wrong = (st.stats.wrong || 0) + 1; H.core.save();
            audio.sfx('wrong');
            U.toast(C.askedText + '。换一条路。', 2600);
            H.core.enterStep('f3_choice');
          }, {
            onLine: function (l, i) {
              if (i === 3) { audio.sfx('lowknock'); }
              if (l.fx === 'stare') { audio.sfx('whisper'); if (sc) U.shake(sc, 'shake-soft'); }
            }
          });
          return;
        }
        busy = true;
        b.classList.add('picked');
        const st = S(); st.sub.c3choice = st.sub.c3choice || {}; st.sub.c3choice.final = k;
        st.sub.c3end = st.sub.c3end || {}; st.sub.c3end.choice = k; st.sub.c3end.quizDone = true;
        H.core.save();
        audio.sfx('page');
        U.flash(k === 'hidden' ? 'teal' : 'amber');
        H.core.later(function () { H.core.enterStep('f3_ending'); }, 320);
      });
    });
    H.core.guideSync();
  };

  /* ══════════════ 结局 · 救小燧 / 烧掉第七页 / 隐藏结局 ══════════════ */
  H.scenes.f3_ending = function () {
    const s = S();
    const raw = (s.sub.c3end && s.sub.c3end.choice) || '';
    const kind = raw === 'return' ? 'return' : (raw === 'hidden' ? 'hidden' : 'burn');
    const base = kind === 'return' ? D.f3.endingReturn : (kind === 'hidden' ? D.f3.endingHidden : D.f3.endingBurn);
    const lines = base.slice();
    if (H.fin) lines.unshift({ who: '旁白', text: H.fin.ledgerText(s), fx: 'pageGlow' });
    const artKind = kind === 'burn' ? 'stove' : 'return';
    audio.setMood(kind === 'burn' ? 'f3stove' : 'f3dawn', { tension: 1 });
    U.setScene('ending',
      '<div class="scene scene-ending scene-f3ending scene-f3ending-' + kind + '">' +
        '<div class="scene-art">' + A.f3End(artKind) + '</div>' +
      '</div>', kind);
    U.say(lines, function () {
      const st = S();
      st.flags.finalDone = true; st.flags.c2Done = true; st.done = true;
      st.sub.c3end = st.sub.c3end || {}; st.sub.c3end.ended = true; st.sub.c3end.choice = kind;
      H.core.addClue('c3_final');
      if (kind === 'hidden') H.core.addClue('c3_hidden');
      H.core.addNote('n_f3_end');
      if (kind === 'hidden') H.core.addNote('n_f3_hidden');
      H.core.save();
      H.core.enterStep('f3_staff');
    }, {
      onLine: function (l) {
        if (l.fx === 'dawn') {
          audio.setMood('f3dawn', { tension: 0 });
          audio.sfx('dawn'); U.flash('amber');
        }
        if (l.fx === 'warm') audio.sfx('warm');
        if (l.fx === 'pageGlow') audio.sfx('whisper');
      }
    });
  };

  /* ══════════════ 演职员 · 落幕 ══════════════ */
  H.scenes.f3_staff = function () {
    const s = S(), T = D.f3.staff;
    const raw = (s.sub.c3end && s.sub.c3end.choice) || 'return';
    const kind = raw === 'return' ? 'return' : (raw === 'hidden' ? 'hidden' : 'burn');
    const artKind = kind === 'burn' ? 'stove' : 'return';
    audio.setMood(kind === 'burn' ? 'f3stove' : 'f3dawn', { tension: 0 });
    U.setScene('ending',
      '<div class="scene scene-ending end-done scene-f3staff">' +
        '<div class="scene-art">' + A.f3End(artKind) + '</div>' +
        '<div class="f3-staff-card" id="f3StaffCard">' +
          '<div class="f3s-kicker">' + T.kicker + '</div>' +
          '<h2 class="f3s-title">' + T.title + '</h2>' +
          '<p class="f3s-sub">' + T.sub + '</p>' +
          '<div class="f3s-rows">' + T.rows.map(function (r) { return '<div class="f3s-row"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div>' +
          '<div class="f3s-end">' + T.end + '</div>' +
          '<div class="f3s-actions"><button class="btn primary" id="f3StaffEnd" type="button">合上手记 →</button></div>' +
        '</div>' +
      '</div>', 'done');
    const b = $('#f3StaffEnd');
    if (b) b.addEventListener('click', function () {
      if (b.dataset.locked) return; b.dataset.locked = '1';
      audio.sfx('page');
      const st = S();
      st.flags.finalDone = true; st.flags.c2Done = true; st.done = true;
      st.sub.c3end = st.sub.c3end || {}; st.sub.c3end.staffDone = true;
      H.core.save();
      H.core.enterStep('f3_end');
    });
  };

  /* ══════════════ 完成卡 · 全十二夜 · 完 ══════════════ */
  H.scenes.f3_end = function () {
    const s = S(), E = D.f3.endCard;
    s.flags.finalDone = true; s.flags.c2Done = true; s.done = true;
    if (!s.sub.c3end) s.sub.c3end = {};
    const raw = s.sub.c3end.choice;
    const kind = raw === 'return' ? 'return' : (raw === 'hidden' ? 'hidden' : 'burn');
    s.sub.c3end.choice = kind;
    s.sub.c3end.ended = true; s.sub.c3end.staffDone = true;
    H.core.save();
    audio.setMood(kind === 'burn' ? 'f3stove' : 'f3dawn', { tension: 0 });
    const artKind = kind === 'burn' ? 'stove' : 'return';
    const mins = Math.max(1, Math.round((Date.now() - (s.stats.t0 || Date.now())) / 60000));
    function stat(b, txt) { return '<div class="end-stat"><b>' + b + '</b><span>' + txt + '</span></div>'; }
    const exTxt = (s.sub.c3exam && s.sub.c3exam.finished) ? (s.sub.c3exam.firstScore + ' 分') : '—';
    const clearedN = H.fin ? H.fin.clearedCount(s) : 12;
    const stats = stat(s.notes.length + ' / ' + Object.keys(D.notes).length, '手记笔记') +
      stat(s.clues.length + ' / ' + D.clueOrder.length, '线索') +
      stat('3 / 3', '终局三盏灯') +
      stat(exTxt, '模拟卷首答') +
      stat(String(s.stats.wrong || 0), '试错次数') +
      stat(mins + ' 分', '全程守夜用时');
    const kindName = kind === 'return' ? '救小燧' : (kind === 'hidden' ? '隐藏结局 · 第七页的背面' : '烧掉第七页 · 真结局');
    const tag = kind === 'return' ? E.returnTag : (kind === 'hidden' ? E.hiddenTag : E.burnTag);
    const subTxt = kind === 'return' ? E.returnSub : (kind === 'hidden' ? E.hiddenSub : E.burnSub);
    const html = '<div class="end-card f3-endcard" id="endCard">' +
        '<div class="end-left">' +
          '<div class="end-seal-row"><span class="end-seal">完</span><span class="end-kicker">' + E.kicker + '</span></div>' +
          '<h2 class="end-title">' + E.title + '</h2>' +
          '<div class="end-tag">' + tag + '</div>' +
          '<div class="end-next f3-end-final"><small>终章 · ' + kindName + '</small><b>全十二夜 · 完</b><span>' + subTxt + '</span></div>' +
        '</div>' +
        '<div class="end-right">' +
          '<div class="end-stats">' + stats + '</div>' +
          '<div class="end-actions"><button class="btn primary" id="btnEndTitle" type="button">回标题 · 章节选择</button><button class="btn ghost" id="btnReplayF3" type="button">重走终章</button><button class="btn ghost" id="btnOpenBookFinal" type="button">翻一遍手记</button></div>' +
          '<div class="end-note">全十二夜已通关并存档（' + clearedN + ' / 12 夜）。从标题页可以重看任意一章，换成另一种结局也可以；手记与线索不会丢。</div>' +
        '</div>' +
      '</div>';
    U.setScene('ending', '<div class="scene scene-ending end-done scene-f3end scene-f3end-' + kind + '"><div class="scene-art">' + A.f3End(artKind) + '</div>' + html + '</div>', 'done');
    const bt = $('#btnEndTitle');
    if (bt) bt.addEventListener('click', function () { audio.sfx('ui'); H.core.toTitle(); });
    const rp = $('#btnReplayF3');
    if (rp) rp.addEventListener('click', function () { audio.sfx('ui'); H.core.startChapter(11); });
    const bk = $('#btnOpenBookFinal');
    if (bk) bk.addEventListener('click', function () { audio.sfx('page'); U.openBook('note'); });
  };

  /* ══════════════ 终章 Boss 引导 ══════════════ */
  H.guides.push(function (s, g, blocked) {
    if (s.step === 'f3_boss') {
      if (g.seen.c3boss || blocked) return null;
      return {
        key: 'c3boss', target: '.boss-hand .reagent',
        text: '点下方一瓶试剂泼向三缺。先看它现在是哪一相：锈名相、冷火相、还是炉心相；拿不准点「提示」。'
      };
    }
    if (s.step === 'f3_quiz') {
      if (g.seen.f3quiz || blocked) return null;
      if (S().sub && S().sub.c3quiz && S().sub.c3quiz.finished) return null;
      return { key: 'f3quiz', target: '#f3QuizCard .quiz-opt', text: '点一个你认为对的选项。三盏灯各问一处旧学：答对亮灯，答错会解释，换一项再选。' };
    }
    return undefined;
  });
})();
