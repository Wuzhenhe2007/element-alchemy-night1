/* 序章《烧杯里的火》—— 场景：雨夜到访 → 三足屋勘查 → 烧杯取火（三步实验）→ 小燧显形 → 序章完成卡 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, A = H.art, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function p0sub() {
    const s = S();
    if (!s.sub.p0 || typeof s.sub.p0 !== 'object') s.sub.p0 = {};
    if (!Array.isArray(s.sub.p0.gate)) s.sub.p0.gate = [];
    return s.sub.p0;
  }

  /* ───────── 入场对话 ───────── */
  H.scenes.p0_intro = function () {
    audio.setMood('p0room', { tension: 1 });
    U.setScene('p0_intro', '<div class="scene scene-prologue scene-p0intro"><div class="gate-bg"><div class="gate-frame">' + A.p0Exterior() + '<div class="gate-shade"></div></div></div></div>');
    U.say(D.p0.intro, function () {
      H.core.guideMark('p0_intro');
      const s = S(); s.sub.p0 = { gate: [] }; H.core.save();
      H.core.enterStep('p0_explore');
    });
  };

  /* ───────── 三足屋勘查 ───────── */
  const ICON = { furnace: 'flame', bench: 'drop', page: 'note', flint: 'lamp', window: 'eye' };
  function renderP0Explore() {
    audio.setMood('p0room', { tension: 1 });
    const p0 = p0sub();
    const HS = D.p0.hotspots;
    const seen = function (id) { return p0.gate.indexOf(id) >= 0; };
    const dots = HS.map(function (h) { return '<i data-dot="' + h.id + '" class="' + (seen(h.id) ? 'on' : '') + '"></i>'; }).join('');
    const hs = HS.map(function (h) {
      return '<button class="hs ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="细看：' + h.name + '"><span class="ring"></span><span class="core"></span><span class="lab">' + h.name + '</span></button>';
    }).join('');
    const chips = HS.map(function (h) {
      return '<button class="hschip ' + (seen(h.id) ? 'seen' : '') + '" data-id="' + h.id + '" type="button">' + U.icon(ICON[h.detail] || 'eye') + '<span>' + h.name + '</span></button>';
    }).join('');
    const E = D.p0.explore;
    U.setScene('explore',
      '<div class="scene scene-explore scene-p0-explore">' +
        '<div class="gate-bg"><div class="gate-frame">' + A.p0Room() + '<div class="gate-shade"></div><div class="hotspot-layer">' + hs + '</div></div><div class="hs-chips">' + chips + '</div></div>' +
        '<div class="explore-hud"><div class="exp-kicker">' + E.kicker + '</div><div class="exp-title">' + E.title + '</div><div class="exp-desc">' + E.desc + '</div></div>' +
        '<div class="exp-progress"><b id="p0Count">0</b>/' + HS.length + ' <span class="dots">' + dots + '</span></div>' +
        '<div class="exp-cta"><small id="p0Tip"></small><button class="btn primary" id="p0Go" type="button" disabled>' + U.icon('flame') + ' ' + E.btn + '</button></div>' +
        '<div class="explore-hint">点标记细看 · 右上角随时打开手记</div>' +
      '</div>');
    $$('.hs, .hschip').forEach(function (el) {
      el.addEventListener('click', function () { inspectP0(el.getAttribute('data-id')); });
    });
    $('#p0Go').addEventListener('click', function () {
      const cur = p0sub();
      if (cur.gate.length < 3) return;
      H.core.guideMark('p0_toLab');
      H.core.unlockAudio(); audio.sfx('ui');
      const s = S(); s.sub.p0 = { gate: cur.gate.slice(), lab: { stage: 0, solved: [] } }; H.core.save();
      H.core.enterStep('p0_lab');
    });
    updP0Explore();
  }
  function updP0Explore() {
    if (!$('#p0Count')) return;
    const p0 = p0sub(), n = p0.gate.length;
    $('#p0Count').textContent = n;
    $$('.exp-progress .dots i').forEach(function (d) { d.classList.toggle('on', p0.gate.indexOf(d.getAttribute('data-dot')) >= 0); });
    $$('.hs, .hschip').forEach(function (el) { el.classList.toggle('seen', p0.gate.indexOf(el.getAttribute('data-id')) >= 0); });
    const btn = $('#p0Go'); if (btn) btn.disabled = n < 3;
    const tip = $('#p0Tip'); const E = D.p0.explore;
    if (tip) tip.textContent = n < 3 ? (E.tipMore + (3 - n) + E.tipMoreEnd) : E.tipDone;
    if (n >= 3 && S().guide && !S().guide.seen.p0_explore) H.core.guideMark('p0_explore');
    H.core.guideSync();
  }
  function inspectP0(id) {
    const h = D.p0.hotspots.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    audio.sfx('ui');
    const p0 = p0sub();
    const freshClue = S().clues.indexOf(h.clue) < 0;
    const freshSpot = p0.gate.indexOf(id) < 0;
    if (freshSpot) p0.gate.push(id);
    H.core.save();
    const html = '<div class="inspect-box">' +
        '<div class="inspect-art">' + A.p0Detail(h.detail) + '</div>' +
        '<div class="inspect-info">' +
          '<div class="insp-kicker">现场细看 · ' + h.name + '</div>' +
          '<div class="insp-title">' + h.name + '</div>' +
          '<div class="insp-obs">' + h.obs.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
          '<div class="insp-note">' + (freshClue ? '<span class="inspect-new">新线索</span> ' : '') + h.note + '</div>' +
          '<div class="insp-foot"><small>' + (freshSpot ? '细看后自动记入手记与线索' : '这条已抄进手记') + '</small>' +
          '<button class="btn primary" id="inspOk" type="button">' + (freshSpot ? '收进手记' : '合上') + '</button></div>' +
        '</div>' +
      '</div><button class="inspect-close" type="button" aria-label="关闭细看">×</button>';
    U.showInspect(html);
    if (freshClue) { H.core.addClue(h.clue); }
    const ok = $('#inspOk'); if (ok) ok.addEventListener('click', function () { audio.sfx('ui'); U.closeInspect(); });
    U.onInspectClose = function () { updP0Explore(); U.syncHud(); if ($('#book').classList.contains('on')) U.renderBook(); H.core.guideSync(); };
    updP0Explore(); U.syncHud(); H.core.guideSync();
  }
  H.scenes.p0_explore = renderP0Explore;

  /* ───────── 烧杯里的火：三步实验 ───────── */
  let p0LabBusy = false;
  function renderP0Lab() {
    const s = S(), d = D.p0.lab;
    if (!s.sub.p0) s.sub.p0 = { gate: [] };
    if (!s.sub.p0.lab) s.sub.p0.lab = { stage: 0, solved: [] };
    const L = s.sub.p0.lab;
    if (!Array.isArray(L.solved)) L.solved = [];
    const stage = Math.max(0, Math.min(3, Number(L.stage) || 0));
    const done = stage >= 3;
    const st = done ? null : d.steps[stage];
    audio.setMood(done ? 'p0fire' : 'p0room', { tension: done ? 0 : 1 });
    p0LabBusy = false;

    let sheetInner = '';
    if (done) {
      sheetInner = '<div class="pz-result good" id="p0Res"><b>火，着了。</b>带火星的木条在杯口复燃，氧气把杯口点亮了。蓝焰从烧杯里升起来，凝成一道寸把高的人形。<br><br><span class="eq-chip">2H₂O₂ —MnO₂→ 2H₂O + O₂↑　｜　O₂ 使带火星的木条复燃</span></div>';
    } else {
      const opts = st.choices.map(function (c) {
        return '<button class="pick" data-k="' + c.k + '" type="button"><b>' + c.name + '</b><em>' + c.sub + '</em></button>';
      }).join('');
      sheetInner = '<div class="pz-label">' + st.label + ' <small>' + st.small + '</small></div>' +
        '<div class="p0-prompt" id="p0Prompt">' + st.prompt + '</div>' +
        '<div class="pick-grid" id="p0Choices">' + opts + '</div>' +
        '<div class="pz-result" id="p0Res">选一样，再点底部的「动手」。</div>';
    }
    const footInner = done
      ? '<button class="btn primary" id="p0Finish" type="button">听小燧把话说完 →</button>'
      : '<button class="btn primary" id="p0Do" type="button">' + U.icon('drop') + ' 动手</button>' +
        '<button class="btn small hint-btn" id="p0Hint" type="button">' + U.icon('hint') + ' 提示 <span id="p0HintN">0/2</span></button>' +
        '<div class="hint-box" id="p0HintBox"></div>';
    const artState = { stage: done ? 3 : stage, done: done };
    if (done) artState.stage = 3;

    U.setScene('lock',
      '<div class="scene scene-lock scene-p0lab">' +
        '<div class="scene-art"><div class="p0-lab-art" id="p0Art">' + A.p0Lab(artState) + '</div></div>' +
        '<div class="pz-sheet p0-sheet" id="p0Sheet">' +
          '<div class="pz-scroll">' +
            '<div class="pz-kicker">' + d.kicker + '</div>' +
            '<h2 class="pz-title">' + d.title + '</h2>' +
            '<p class="pz-sub">' + d.sub + '</p>' +
            '<div class="pz-observe">' + d.observe + '</div>' +
            sheetInner +
          '</div>' +
          '<div class="pz-foot" id="p0Foot">' + footInner + '</div>' +
        '</div>' +
      '</div>');

    if (done) {
      const fin = $('#p0Finish');
      if (fin) fin.addEventListener('click', function () { if (p0LabBusy) return; p0LabBusy = true; playP0Meet(); });
      H.core.guideSync();
      return;
    }

    let pick = null, hintLv = 0, busy = false;
    const sheet = $('#p0Sheet'), res = $('#p0Res');
    const picks = $$('.pick', sheet);
    picks.forEach(function (b) {
      b.addEventListener('click', function () {
        if (busy) return;
        pick = b.getAttribute('data-k');
        picks.forEach(function (x) { x.classList.toggle('sel', x === b); });
        audio.sfx('ui'); H.core.guideSync();
      });
    });
    $('#p0Hint').addEventListener('click', function () {
      if (hintLv >= 2) return;
      hintLv++;
      const ss = S(); ss.stats.hints++; H.core.save();
      const box = $('#p0HintBox'); box.textContent = st.hint[hintLv - 1]; box.classList.add('on');
      $('#p0HintN').textContent = hintLv + '/2';
      if (hintLv >= 2) { const b = $('#p0Hint'); b.disabled = true; b.innerHTML = U.icon('hint') + ' 提示已给完'; }
      audio.sfx('ui');
    });
    $('#p0Do').addEventListener('click', function () {
      if (busy) return;
      if (!pick) { U.toast('先选一样，再点「动手」。'); U.shake(sheet, 'shake-soft'); return; }
      busy = true;
      if (pick === st.ok) {
        if (U.clearScare) U.clearScare();
        const k = pick;
        L.solved[stage] = k;
        L.stage = stage + 1;
        H.core.save();
        res.className = 'pz-result good';
        res.innerHTML = '<b>' + (stage === 0 ? '乙瓶，没错。' : stage === 1 ? '就是它。' : '复燃了。') + '</b>' + st.good + '<br><br><span class="eq-chip">' + st.eq + '</span>';
        audio.sfx(stage === 2 ? 'spark' : stage === 1 ? 'fizz' : 'pour');
        U.flash(stage === 2 ? 'teal' : 'amber');
        H.core.guideMark('p0_lab'); H.core.guideSync();
        if (stage + 1 >= 3) {
          audio.sfx('lampOn'); audio.setMood('p0fire', { tension: 0 });
          U.flash('amber');
          H.core.addNote('n_o2');
          H.core.later(function () { renderP0Lab(); }, 900);
        } else {
          H.core.later(function () { renderP0Lab(); }, 850);
        }
      } else {
        const txt = st.wrong[pick] || '什么也没发生。换一样再想。';
        audio.sfx('wrong');
        if (U.jumpscare) U.jumpscare({ slot: 'p0lab', pool: ['shadow', 'effigy'], cap: 'light' });
        res.className = 'pz-result bad';
        res.innerHTML = '<b>不对。</b>' + txt;
        U.shake(sheet, 'shake-soft');
        U.shake($('#p0Art'), 'shake-soft');
        const ss = S(); ss.stats.wrong++; H.core.save();
        pick = null; picks.forEach(function (x) { x.classList.remove('sel'); });
        busy = false;
        H.core.guideSync();
      }
    });
    H.core.guideSync();
  }
  H.scenes.p0_lab = renderP0Lab;

  function playP0Meet() {
    const run = function () {
      U.say(D.p0.meet, function () {
        const s = S();
        s.flags.p0Done = true;
        if (H.core.unlock) H.core.unlock(1);   /* 序章看完即解锁第一章（回标题也能直接选） */
        s.chapter = 0; s.step = 'p0_end'; H.core.save();
        H.core.enterStep('p0_end');
      });
    };
    // 对话开始前需要场景仍在（p0_lab 的蓝焰画面保留在 U.say 下方）
    const s = S();
    if (audio.setMood) audio.setMood('p0fire', { tension: 1 });
    audio.sfx('lampOn');
    run();
  }

  /* ───────── 序章完成卡 ───────── */
  function p0EndCardHtml() {
    const s = S(), E = D.p0.endCard;
    const mins = Math.max(1, Math.round((Date.now() - (s.stats.t0 || Date.now())) / 60000));
    function stat(b, txt) { return '<div class="end-stat"><b>' + b + '</b><span>' + txt + '</span></div>'; }
    const stats = stat(s.notes.length + ' / ' + Object.keys(D.notes).length, '手记笔记') +
      stat(s.clues.length + ' / ' + D.clueOrder.length, '线索') +
      stat(String(s.stats.wrong || 0), '试错次数') +
      stat(String(s.stats.hints || 0), '用过的提示');
    return '<div class="end-card p0-endcard" id="endCard">' +
      '<div class="end-left">' +
        '<div class="end-seal-row"><span class="end-seal">序</span><span class="end-kicker">' + E.kicker + '</span></div>' +
        '<h2 class="end-title">' + E.title + '</h2>' +
        '<div class="end-tag">' + E.tag + '</div>' +
        '<div class="end-next"><small>下一章</small><b>' + E.next + '</b><span>' + E.nextText + '</span></div>' +
      '</div>' +
      '<div class="end-right">' +
        '<div class="end-stats">' + stats + '</div>' +
        '<div class="end-actions"><button class="btn primary" id="btnP0Next" type="button">' + E.btnNext + ' →</button><button class="btn ghost" id="btnEndTitle" type="button">回标题</button></div>' +
        '<div class="end-note">进度已存在本机。手记与线索会带进第一章。</div>' +
      '</div>' +
    '</div>';
  }
  H.scenes.p0_end = function () {
    audio.setMood('p0fire', { tension: 0 });
    U.setScene('ending', '<div class="scene scene-ending end-done scene-p0end"><div class="scene-art">' + A.p0Lab({ stage: 3, done: true }) + '</div>' + p0EndCardHtml() + '</div>', 'done');
    const nx = $('#btnP0Next');
    if (nx) nx.addEventListener('click', function () {
      audio.sfx('page');
      H.core.startChapter(1);
    });
    const bt = $('#btnEndTitle');
    if (bt) bt.addEventListener('click', function () { audio.sfx('ui'); H.core.toTitle(); });
  };

  /* ───────── 序章新手引导 ───────── */
  H.guides.push(function (s, g) {
    if (s.step === 'p0_intro') {
      if (g.seen.p0_intro || !U.dlgOn()) return null;
      return { key: 'p0_intro', text: '轻点屏幕翻到下一句。看完开场，就知道林昭为什么来三足屋。' };
    }
    if (s.step === 'p0_explore') {
      const n = (s.sub.p0 && Array.isArray(s.sub.p0.gate)) ? s.sub.p0.gate.length : 0;
      if (n < 3) {
        if (g.seen.p0_explore) return null;
        return { key: 'p0_explore', target: '.hs:not(.seen), .hschip:not(.seen)', text: '点发光的标记看看这间屋子。已看 ' + n + ' / ' + D.p0.hotspots.length + ' 处；看满 3 处，炉台才让你动手。' };
      }
      if (!g.seen.p0_toLab) return { key: 'p0_toLab', target: '#p0Go', text: '看够了。点右下角「去炉前生火」。' };
      return null;
    }
    if (s.step === 'p0_lab') {
      const L = s.sub.p0 && s.sub.p0.lab;
      const stage = L ? (Number(L.stage) || 0) : 0;
      if (stage >= 3 || g.seen.p0_lab) return null;
      if (stage === 0) return { key: 'p0_lab', target: '#p0Choices .pick', text: '第一步：从三瓶液体里挑出能放出氧气的那瓶——看瓶签残字「过氧化…」。' };
      if (stage === 1) return { key: 'p0_lab', target: '#p0Choices .pick', text: '第二步：挑一包「引子」。找黑色粉末、能当催化剂的那包。' };
      return { key: 'p0_lab', target: '#p0Choices .pick', text: '第三步：证明杯里是氧气。选那根断口还红着的木条。' };
    }
    return undefined;
  });
})();
