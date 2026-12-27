/* 第三至十章 · 通用三相 Boss 引擎（章节数据 D.g[ch].boss；步骤 x<ch>_bintro / x<ch>_boss） */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];
  const CHS = [3, 4, 5, 6, 7, 8, 9, 10];

  function S() { return H.core.state(); }
  function later(fn, ms) { return H.core.later(fn, ms); }

  CHS.forEach(function (ch) {
    const g = D.g[ch]; if (!g || !g.boss) return;
    const d = g.boss;

    /* ── 登场 ── */
    H.scenes['x' + ch + '_bintro'] = function () {
      audio.setMood('x' + ch + 'bintro', { tension: 3 });
      U.setScene('bossIntro', '<div class="scene scene-bossintro scene-c2bossintro scene-f3bossintro scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '"><div class="scene-art">' + A.gBoss(ch, d.phases[0].key) + '</div></div>');
      U.say(g.bossIntro, function () {
        const p0 = d.phases[0];
        const s = S(); s.sub['x' + ch + 'boss'] = { p: 0, hp: p0.hp, pressure: 0, flame: d.maxFlame };
        H.core.save();
        H.core.enterStep('x' + ch + '_boss');
      }, {
        onLine: function (l, i) {
          const scene = $('.scene-gx' + ch);
          if (l.mood) audio.setMood(l.mood, { tension: 3 });
          if (l.sfx) audio.sfx(l.sfx);
          if (l.fx === 'bossEnter' && scene) {
            scene.classList.add('entered');
            audio.setMood('x' + ch + 'boss', { tension: 4, phase: 0 });
            audio.sfx('boom'); U.flash('amber'); U.shake(scene, 'shake-hard');
            later(function () { if (U.jumpscare) U.jumpscare({ slot: 'x' + ch + 'benter', pool: g.peak.pool, cap: 'heavy', cooldown: 0 }); }, 320);
          }
        }
      });
    };

    /* ── Boss 战 ── */
    H.scenes['x' + ch + '_boss'] = function () {
      const s0 = S(), BKEY = 'x' + ch + 'boss';
      if (!s0.sub[BKEY]) s0.sub[BKEY] = { p: 0, hp: d.phases[0].hp, pressure: 0, flame: d.maxFlame };
      const B = s0.sub[BKEY];
      if (B.p >= d.phases.length) { B.p = d.phases.length - 1; B.hp = 1; }
      if (B.hp === undefined || B.hp === null) B.hp = d.phases[B.p].hp;
      if (B.hp <= 0) B.hp = 1;
      if (B.pressure === undefined) B.pressure = 0;
      if (B.flame === undefined || B.flame <= 0) B.flame = d.maxFlame;
      if (B.flame > d.maxFlame) B.flame = d.maxFlame;
      let hintLv = 0, surgeN = Number(B.surgeN) || 0, bossBusy = false;

      const pips = d.phases.map(function (ph, i) {
        return '<span class="boss-phase-pip ' + (i < B.p ? 'done' : i === B.p ? 'on' : '') + '" data-i="' + i + '"><i></i>' + ph.name + '</span>';
      }).join('');
      const flames = [];
      for (let i = 0; i < d.maxFlame; i++) flames.push('<span class="fl ' + (i >= B.flame ? 'off' : '') + '">' + U.icon('flame') + '</span>');
      const psegs = [];
      for (let i = 0; i < d.pressureMax; i++) psegs.push('<span class="pseg ' + (i < B.pressure ? 'on' : '') + '"></span>');

      U.setScene('boss',
        '<div class="scene scene-boss scene-f3boss scene-gboss scene-gx' + ch + '" style="--g-a:' + g.accent + ';--g-b:' + g.accent2 + '">' +
          '<div class="boss-root" id="bossRoot">' +
            '<div class="boss-art" id="bossArt">' + A.gBoss(ch, d.phases[B.p].key) + '</div>' +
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
            '<div class="boss-out" id="bossOut"><h3>' + (d.outTitle || '散了') + '</h3><p>' + (d.outText || '') + '</p><button class="btn primary" id="bossOutBtn" type="button">' + (d.outBtn || '继续 →') + '</button><div class="bo-tip"></div></div>' +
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
        const MAP = { coal: ['pf-coal', 'spark', 'pf-coal'], sand: ['pf-sand', 'pf-sand', 'ash', 'steam'], blue: ['pf-blue', 'pf-blue', 'spark', 'steam'], acid: ['pf-blue', 'steam', 'spark', 'pf-blue'], silver: ['spark', 'steam', 'pf-blue'], crystal: ['spark', 'pf-blue', 'steam'], ember: ['pf-coal', 'spark', 'pf-coal', 'ash'], petal: ['pf-sand', 'spark', 'steam'], grease: ['pf-coal', 'ash', 'steam'], steel: ['spark', 'ash', 'pf-coal'] };
        const types = MAP[fxType] || ['ash', 'ash', 'ash', 'spark'];
        let html = '';
        for (let i = 0; i < 30; i++) {
          const t = types[Math.floor(Math.random() * types.length)];
          const x = 50 + (Math.random() * 14 - 7), y = 36 + (Math.random() * 22 - 11);
          const sz = t === 'steam' ? (20 + Math.random() * 26) : (5 + Math.random() * 10);
          const dx = Math.round(Math.random() * 280 - 140), dy = Math.round(-10 - Math.random() * 210), rot = Math.round(Math.random() * 360);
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
        $('#bossOutBtn').addEventListener('click', function () {
          if ($('#bossOutBtn').dataset.locked) return;
          $('#bossOutBtn').dataset.locked = '1';
          audio.sfx('ui');
          const st = S(); delete st.sub[BKEY];
          st.sub['x' + ch] = st.sub['x' + ch] || {}; st.sub['x' + ch].out = true;
          H.core.save();
          H.core.enterStep('x' + ch + '_after');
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
        const fxS = p.valid ? (p.valid[Object.keys(p.valid)[0]].fx) : 'coal';
        audio.sfx(fxS === 'blue' || fxS === 'acid' ? 'blue' : fxS === 'coal' || fxS === 'ember' ? 'coal' : 'sand');
        U.shake(root, 'shake-hard'); U.flash(B.p === 0 ? 'amber' : B.p === 1 ? 'teal' : 'red');
        if (B.p < d.phases.length - 1) {
          const np = d.phases[B.p + 1];
          later(function () {
            B.p++; B.hp = np.hp; B.pressure = 0; H.core.save();
            artEl.innerHTML = A.gBoss(ch, np.key);
            artEl.classList.remove('entering'); void artEl.offsetWidth; artEl.classList.add('entering');
            later(function () { artEl.classList.remove('entering'); }, 950);
            renderPips(); renderHp(); renderFlame(); renderPress(); renderHand();
            hintLv = 0; renderHint();
            audio.setMood('x' + ch + 'boss', { tension: 4 + B.p * 0.6, phase: B.p });
            setQuip(d.name + ' · ' + np.name, np.enterLine, '');
            U.flash(B.p === 1 ? 'teal' : 'red');
          }, 560);
          later(function () { banner.className = 'boss-banner'; setBusy(false); H.core.save(); }, 2000);
        } else {
          H.core.save();
          later(function () {
            banner.className = 'boss-banner';
            showOut(); H.core.save();
            audio.sfx('lampOut'); U.flash('dark');
            later(function () { audio.sfx('boom'); audio.setMood('x' + ch + 'after', { tension: 1 }); }, 700);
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
          audio.sfx(v.fx === 'coal' || v.fx === 'ember' ? 'coal' : (v.fx === 'blue' || v.fx === 'acid' || v.fx === 'silver' || v.fx === 'crystal' || v.fx === 'steel') ? 'blue' : 'sand');
          if (v.fx === 'blue' || v.fx === 'acid' || v.fx === 'acid' || v.fx === 'silver' || v.fx === 'crystal') U.flash('teal'); else if (v.fx === 'coal' || v.fx === 'ember') U.flash('amber'); else U.flash('dark');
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
          if (U.jumpscare) U.jumpscare({ slot: 'x' + ch + 'boss', pool: g.peak.pool, cap: 'mid' });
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
        if (!S().guide.seen['x' + ch + 'boss']) { H.core.guideMark('x' + ch + 'boss'); H.core.guideSync(); }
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

      audio.setMood('x' + ch + 'boss', { tension: 4 + B.p * 0.6 + B.pressure * 0.25, phase: B.p });
      renderHp(); renderFlame(); renderPress(); renderHand(); renderHint();
      setQuip(d.name + ' · ' + ph().name, ph().enterLine, '');
      if (B.out) showOut();
      H.core.guideSync();
    };
  });
})();
