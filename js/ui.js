/* 恐怖试玩章 · 通用层：HUD、对话、细看、手记、弹窗、闪光与惊吓 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art;
  const U = H.ui = {};
  const doc = document;
  const $ = function (s, r) { return (r || doc).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  U.$ = $; U.$$ = $$;
  U.stateRef = function () { return null; };
  U.bookTab = 'note';

  function icon(name) { return A.icon(name); }
  U.icon = icon;

  /* ───────── HUD ───────── */
  U.initShell = function () {
    const hud = $('#hud');
    hud.innerHTML =
      '<button class="hud-left" id="btnChapters" type="button" aria-label="打开章节选择" title="章节选择 · 十二夜总目"><span class="hud-night">第一夜</span><span class="hud-title">生锈的守门人</span></button>' +
      '<div class="hud-right">' +
        '<button class="hud-btn" id="btnBook" type="button" aria-label="打开炼金手记">' + icon('note') + '<span>手记</span><span id="noteCount">0</span></button>' +
        '<button class="hud-btn" id="btnSavesHud" type="button" aria-label="打开存档与读档面板" title="手动存档 / 读档 / 导入导出">' + icon('save') + '<span>存档</span></button>' +
        '<button class="hud-btn" id="btnFlash" type="button" aria-label="切换闪烁强度" title="弱闪模式：减少强闪与震动">' + icon('eye') + '<span>弱闪</span></button>' +
        '<button class="hud-btn on" id="btnNarr" type="button" aria-label="恐怖旁白开关" aria-pressed="true" title="恐怖旁白 开 / 关（只念旁白句，不念按钮与选项）">' + icon('voice') + '<span>旁白</span></button>' +
        '<button class="hud-btn on" id="btnBgm" type="button" aria-label="恐怖配乐开关" aria-pressed="true" title="恐怖配乐 开 / 关（独立于旁白与音效）">' + icon('music') + '<span>配乐</span></button>' +
        '<div class="hud-vol">' +
          '<button class="hud-btn" id="btnMute" type="button" aria-label="静音" title="静音 / 恢复" aria-pressed="false">' + icon('sound') + '</button>' +
          '<input id="volRange" type="range" min="0" max="100" step="1" value="70" aria-label="音量">' +
        '</div>' +
        '<button class="hud-btn" id="btnExitReplay" type="button" aria-label="退出重玩，回到原进度" title="退出重玩，回到原来的进度">' + icon('rewind') + '<span>退出重玩</span></button>' +
        '<button class="hud-btn" id="btnRestart" type="button" aria-label="重新开始这一夜">' + icon('rewind') + '<span>重开</span></button>' +
      '</div>';

    /* 对话点击继续 */
    $('#dlg').addEventListener('click', function () { U.advance(); });

    /* 手记 */
    $('#btnBook').addEventListener('click', function () {
      if ($('#book').classList.contains('on')) U.closeBook(); else U.openBook();
    });
    $('#bookClose').addEventListener('click', function () { U.closeBook(); });
    $('#bookScrim').addEventListener('click', function () { U.closeBook(); });
    $$('.book-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        U.bookTab = b.getAttribute('data-tab');
        $$('.book-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
        U.renderBook();
        H.audio.sfx('page');
      });
    });

    /* 细看浮层：关闭按钮 / 点背景 */
    $('#inspect').addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.inspect-close')) { U.closeInspect(); return; }
      if (e.target.id === 'inspect') U.closeInspect();
    });

    /* 弹窗按钮 */
    $('#modalActions').addEventListener('click', function (e) {
      const b = e.target.closest && e.target.closest('button[data-act]');
      if (!b) return;
      const cb = U._modalCb; U.closeModal();
      if (b.getAttribute('data-act') === 'ok' && cb && cb.onOk) cb.onOk();
      if (cb && cb.onCancel) cb.onCancel();
    });

    /* 键盘：回车/空格推进对话，Esc 关浮层 */
    doc.addEventListener('keydown', function (e) {
      const modalOpen = $('#modal').classList.contains('on');
      if (e.key === 'Escape') {
        if (modalOpen) { U.closeModal(); return; }
        if ($('#savePanel').classList.contains('on')) { if (U.closeSaves) U.closeSaves(); return; }
        if ($('#book').classList.contains('on')) { U.closeBook(); return; }
        if ($('#inspect').classList.contains('on')) { U.closeInspect(); return; }
        return;
      }
      if (modalOpen) return;
      if ($('#savePanel').classList.contains('on')) return;
      if ($('#book').classList.contains('on')) return;
      if (dlgState && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) {
        /* 若焦点在按钮上，空格仍让按钮自己响应 */
        const ae = doc.activeElement;
        if (ae && ae.tagName === 'BUTTON' && e.key === ' ' && !$('#dlg').contains(ae)) return;
        e.preventDefault();
        U.advance();
      }
    });
  };

  U.syncHud = function () {
    const S = U.stateRef();
    if (!S) return;
    const nc = $('#noteCount'); if (nc) nc.textContent = S.notes.length;
    const bf = $('#btnFlash'); if (bf) bf.classList.toggle('on', !!S.settings.flash);
    const bm = $('#btnMute'); if (bm) { bm.innerHTML = icon(S.settings.muted ? 'mute' : 'sound'); bm.setAttribute('aria-pressed', S.settings.muted ? 'true' : 'false'); }
    const vr = $('#volRange'); if (vr) vr.value = Math.round(S.settings.vol * 100);
    const ch = (H.data.chapters || [])[S.chapter || 0];
    if (ch) { const hn = $('.hud-night'), ht = $('.hud-title'); if (hn) hn.textContent = ch.night; if (ht) ht.textContent = ch.title; }
    const app = $('#app'); app.classList.toggle('reduce-flash', !S.settings.flash);
    /* 旁白开关按钮：开=琥珀高亮；重玩态显示「退出重玩」 */
    const bn = $('#btnNarr');
    if (bn) {
      const narrOn = S.settings.narr !== false;
      bn.classList.toggle('on', narrOn);
      bn.setAttribute('aria-pressed', narrOn ? 'true' : 'false');
      bn.innerHTML = icon(narrOn ? 'voice' : 'voiceOff') + '<span>旁白</span>';
    }
    const bgBtn = $('#btnBgm');
    if (bgBtn) {
      const bgmOn = S.settings.bgm !== false;
      bgBtn.classList.toggle('on', bgmOn);
      bgBtn.setAttribute('aria-pressed', bgmOn ? 'true' : 'false');
      bgBtn.innerHTML = icon(bgmOn ? 'music' : 'musicOff') + '<span>配乐</span>';
    }
    const br = $('#bgmRange'), brb = $('#bgmRangeBook');
    if (br) br.value = Math.round((S.settings.bgmVol !== undefined ? S.settings.bgmVol : .62) * 100);
    if (brb) brb.value = Math.round((S.settings.bgmVol !== undefined ? S.settings.bgmVol : .62) * 100);
    app.classList.toggle('is-replaying', !!(S.replay && S.replay.back));
  };

  U.markNewNote = function () {
    const b = $('#btnBook'); if (b) b.classList.add('has-new');
  };

  /* ───────── toast ───────── */
  let toastT = null;
  U.toast = function (text, ms) {
    const t = $('#toast'); if (!t) return;
    t.innerHTML = text; t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, ms || 2300);
  };

  /* ───────── 闪光 / 震动 / 惊吓 ───────── */
  U.flash = function (kind) {
    const f = $('#flash'); if (!f) return;
    f.className = ''; void f.offsetWidth; f.className = 'on-' + like(kind);
  };
  function like(k) {
    if (k === 'acid' || k === 'teal' || k === 'patina') return 'teal';
    if (k === 'red' || k === 'blood') return 'red';
    if (k === 'dark') return 'dark';
    return 'amber';
  }
  U.flashFor = function (fx) {
    if (fx === 'acid') U.flash('teal');
    else if (fx === 'copper') U.flash('amber');
    else if (fx === 'iron') U.flash('red');
    else U.flash('amber');
  };
  U.shake = function (sel, cls) {
    let el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
    /* .scene 自带入场动画，震它的画面层，避免震完重播入场淡入 */
    if (el.classList.contains('scene')) { const inner = el.querySelector('.scene-art'); if (inner) el = inner; }
    const c = cls || 'shake-hard';
    el.classList.remove(c); void el.offsetWidth; el.classList.add(c);
    setTimeout(function () { el.classList.remove(c); }, 620);
  };

  let scareT = null;
  function wipeScare() {
    const sc = $('#scare'); if (!sc) return;
    sc.className = '';
    sc.removeAttribute('data-face'); sc.removeAttribute('data-power');
    sc.innerHTML = ''; sc.setAttribute('aria-hidden', 'true');
  }
  U.clearScare = function () { clearTimeout(scareT); scareT = null; wipeScare(); };
  U.scare = function (ms) {
    const sc = $('#scare'); if (!sc) return;
    clearTimeout(scareT); scareT = null;
    sc.className = ''; sc.removeAttribute('data-face'); sc.removeAttribute('data-power');
    sc.innerHTML = A.scare();
    void sc.offsetWidth; sc.className = 'on'; sc.setAttribute('aria-hidden', 'false');
    scareT = setTimeout(function () {
      sc.className = ''; sc.setAttribute('aria-hidden', 'true');
      setTimeout(function () { if (!sc.classList.contains('on')) sc.innerHTML = ''; }, 420);
    }, ms || 1400);
  };

  /* ───────── 答错惊跳：按 强度/部位 轮换 2–3 张脸，同处 8–9 秒冷却，弱闪自动降级 ───────── */
  const FACE_POWER = { pale: 'heavy', patina: 'heavy', mask: 'heavy', glass: 'heavy', hand: 'mid', effigy: 'mid', shadow: 'light', peek: 'light', chalk: 'heavy', maw: 'heavy', well: 'mid', namesake: 'heavy', furnace: 'heavy', self: 'heavy', acid: 'heavy', mirror: 'heavy', facet: 'heavy', clock: 'heavy', brine: 'heavy', bloom: 'heavy', attar: 'heavy', tower: 'heavy' };
  const POWER_RANK = { light: 1, mid: 2, heavy: 3 };
  const JUMP_COOL = { rule: 8000, lock: 8000, cu: 8000, winSpray: 8000, winChoice: 9000, boss: 8500, quiz: 8500, p0lab: 6500, c2well: 8500, c2powder: 8500, c2clog: 8500, c2boss: 8500, c2quiz: 8500, c2talk: 8000, f3deduce: 8500, f3fe: 8500, f3burn: 8500, f3cell: 8500, f3peak: 9000, f3bossenter: 9000, f3boss: 8500, f3quiz: 8500 };
  const JUMP_MS = { heavy: 1060, mid: 860, light: 580 };
  const jumpState = { last: {}, prev: {}, idx: {}, log: [] };
  U.jumpLog = jumpState.log;
  U.jumpscare = function (o) {
    o = o || {};
    const sc = $('#scare'); if (!sc) return null;
    const slot = o.slot || 'misc';
    const pool = (o.pool && o.pool.length) ? o.pool : ['pale'];
    const now = Date.now();
    const cool = o.cooldown !== undefined ? o.cooldown : (JUMP_COOL[slot] !== undefined ? JUMP_COOL[slot] : 8500);
    if (jumpState.last[slot] && now - jumpState.last[slot] < cool) {
      jumpState.log.push({ slot: slot, skipped: true, face: null, power: null, t: now });
      if (jumpState.log.length > 120) jumpState.log.shift();
      return null;
    }
    let face = o.face || pool[(jumpState.idx[slot] || 0) % pool.length];
    if (!o.face && pool.length > 1 && face === jumpState.prev[slot]) {
      jumpState.idx[slot] = (jumpState.idx[slot] || 0) + 1;
      face = pool[jumpState.idx[slot] % pool.length];
    }
    jumpState.idx[slot] = (jumpState.idx[slot] || 0) + 1;
    jumpState.prev[slot] = face;
    let power = FACE_POWER[face] || 'mid';
    const cap = o.cap || 'heavy';
    if (POWER_RANK[power] > POWER_RANK[cap]) power = cap;
    const art = (A.face && A.face.get) ? A.face.get(face) : A.scare();
    jumpState.last[slot] = now;
    clearTimeout(scareT); scareT = null;
    sc.className = ''; sc.removeAttribute('data-face'); sc.removeAttribute('data-power'); sc.innerHTML = '';
    void sc.offsetWidth;
    sc.setAttribute('data-face', face);
    sc.setAttribute('data-power', power);
    sc.innerHTML = art;
    sc.className = 'on jump';
    sc.setAttribute('aria-hidden', 'false');
    const ms = o.ms || JUMP_MS[power] || 860;
    jumpState.log.push({ slot: slot, face: face, power: power, t: now, skipped: false });
    if (jumpState.log.length > 120) jumpState.log.shift();
    try { if (H.audio && H.audio.sfx) H.audio.sfx('jump_' + power); } catch (e) { /* 静音/无音频上下文时仍有画面 */ }
    scareT = setTimeout(function () {
      if (!sc.classList.contains('jump')) return;
      sc.className = ''; sc.removeAttribute('data-face'); sc.removeAttribute('data-power');
      sc.innerHTML = ''; sc.setAttribute('aria-hidden', 'true');
    }, ms + 60);
    return { face: face, power: power, ms: ms };
  };

  /* ───────── 弹窗 ───────── */
  U.modal = function (o) {
    U._modalCb = o || {};
    $('#modalTitle').textContent = o.title || '';
    $('#modalText').innerHTML = o.text || '';
    const acts = $('#modalActions');
    acts.innerHTML =
      (o.cancel ? '<button class="btn ghost" type="button" data-act="cancel">' + o.cancel + '</button>' : '') +
      '<button class="btn ' + (o.danger ? 'danger' : 'primary') + '" type="button" data-act="ok">' + (o.ok || '好') + '</button>';
    $('#modal').classList.add('on');
    const okb = acts.querySelector('[data-act="ok"]'); if (okb) okb.focus();
  };
  U.closeModal = function () { $('#modal').classList.remove('on'); U._modalCb = null; };

  /* ───────── 细看浮层 ───────── */
  U.showInspect = function (html) {
    const el = $('#inspect');
    el.innerHTML = html;
    el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  };
  U.closeInspect = function () {
    const el = $('#inspect');
    if (!el.classList.contains('on')) return;
    el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); el.innerHTML = '';
    if (U.onInspectClose) { const f = U.onInspectClose; U.onInspectClose = null; f(); }
  };

  /* ───────── 场景切换 ───────── */
  U.setScene = function (name, html, endAttr) {
    if (U.clearScare) U.clearScare();
    const app = $('#app');
    app.setAttribute('data-scene', name);
    if (endAttr) app.setAttribute('data-end', endAttr); else app.removeAttribute('data-end');
    $('#scene').innerHTML = html;
  };
  U.setEnd = function (v) {
    const app = $('#app');
    if (v) app.setAttribute('data-end', v); else app.removeAttribute('data-end');
  };

  /* ───────── 对话 ───────── */
  let dlgState = null;
  U.dlgOn = function () { return !!dlgState; };
  U.closeDlg = function () {
    dlgState = null;
    const d = $('#dlg'); if (d) d.classList.remove('on');
    if (H.narr) H.narr.stop();
  };
  U.advance = function () {
    if (!dlgState) return;
    /* 点击 / 空格 / 回车：整句已写全，直接把速显动画收掉并推进到下一句 */
    const t = $('#dlg .dlg-text'); if (t) t.classList.remove('typing');
    dlgState.next();
  };

  const FX = {
    rain: function () { H.audio.setTension(1); },
    lowknock: function () { H.audio.sfx('lowknock'); },
    knock: function () { H.audio.sfx('knock'); },
    rustCreep: function () { H.audio.sfx('scratch'); U.shake('#scene .scene', 'shake-soft'); },
    warm: function () { H.audio.sfx('warm'); U.flash('amber'); },
    calm: function () { H.audio.setTension(1); },
    silence: function () { H.audio.silence(1600); },
    tension3: function () { H.audio.setTension(3); },
    bossEnter: function () { U.shake('#scene .scene'); },
    bossEye: function () { H.audio.sfx('scare'); U.scare(1350); U.flash('red'); },
    pageGlow: function () { H.audio.sfx('whisper'); U.flash('amber'); },
    lamps: function () { H.audio.sfx('chime'); U.flash('amber'); },
    window: function () { H.audio.sfx('knock'); },
    stare: function () { H.audio.setTension(3); H.audio.sfx('whisper'); },
    melt: function () { H.audio.sfx('whisper'); U.flash('teal'); },
    quiz: function () { H.audio.sfx('bell'); },
    dawn: function () { H.audio.sfx('dawn'); U.flash('amber'); },
    hookNight: function () { H.audio.sfx('bell'); },
    note: function () { H.audio.sfx('page'); },
    /* 终章 */
    coal: function () { H.audio.sfx('coal'); U.flash('amber'); },
    sand: function () { H.audio.sfx('sand'); U.flash('dark'); },
    blue: function () { H.audio.sfx('blue'); U.flash('teal'); },
    lampOut: function () { H.audio.sfx('lampOut'); U.flash('dark'); },
    glow: function () { H.audio.sfx('glow'); U.flash('amber'); },
    quiet: function () {}
  };

  /* 对白头像：林昭 / 小燧 的墨线立绘（art-ink-people.js），其余说话人不显示 */
  function setAva(who, l) {
    const ava = $('#dlgAva'), dlgEl = $('#dlg');
    if (!ava || !dlgEl) return;
    const A = H.art || {};
    let html = '', cls = '';
    const expr = (l && (l.expr || l.face)) || '';
    if (who === '小燧' && typeof A.inkSui === 'function') {
      const mood = (expr === 'alarm' || expr === 'wry' || expr === 'warm' || expr === 'calm') ? expr :
        (l && (l.mood === 'shock' || l.mood === 'alert')) ? 'alarm' : 'wry';
      html = A.inkSui(mood); cls = 'ava-sui';
    } else if (who === '林昭' && typeof A.inkLin === 'function') {
      const ex = (expr === 'fear' || expr === 'resolute' || expr === 'calm') ? expr :
        (l && l.mood === 'shock') ? 'fear' : (l && l.mood === 'alert') ? 'resolute' : 'calm';
      html = A.inkLin(ex); cls = 'ava-lin';
    }
    if (html) {
      ava.innerHTML = html;
      ava.className = cls;
      dlgEl.classList.add('ava-on');
    } else {
      ava.innerHTML = '';
      ava.className = '';
      dlgEl.classList.remove('ava-on');
    }
  }

  /* lines: [{who,sub,text,fx,mood,tension,cap}], opts: {onLine(line,i), onDone?} */
  U.say = function (lines, done, opts) {
    opts = opts || {};
    if (!lines || !lines.length) { if (done) done(); return; }
    let i = Math.max(0, Math.min(Number(opts.startAt) || 0, lines.length - 1));
    const dlg = $('#dlg');
    const whoEl = $('.dlg-who', dlg), nameEl = $('.dg-name', dlg), subEl = $('.dg-sub', dlg);
    const textEl = $('.dlg-text', dlg), idxEl = $('.dlg-idx', dlg);
    const st = { lines: lines, done: done, opts: opts, active: true, get i() { return i; } };
    st.next = function () {
      i++;
      if (i >= lines.length) {
        st.active = false; dlgState = null; dlg.classList.remove('on');
        if (H.narr) H.narr.stop();
        if (done) done();
      } else show(false);
    };
    st.jumpTo = function (k) { i = Math.max(0, Math.min(k, lines.length - 1)); show(true); };
    function show(silent) {
      const l = lines[i];
      const who = l.who || '旁白';
      dlg.setAttribute('data-who', who);
      whoEl.setAttribute('data-who', who);
      nameEl.textContent = who;
      subEl.textContent = l.sub || '';
      subEl.style.display = l.sub ? '' : 'none';
      textEl.textContent = l.text;
      textEl.classList.remove('typing'); void textEl.offsetWidth;
      textEl.style.animation = 'none'; void textEl.offsetWidth; textEl.style.animation = '';
      /* 速显：textContent 仍是整句（旁白音频 / 测试断言拿全文），只用 clip-path 做短促擦显，点击即收 */
      textEl.classList.add('typing');
      idxEl.textContent = (i + 1) + ' / ' + lines.length;
      setAva(who, l);
      /* 恐怖旁白：当前句是“旁白”才播（切句先停旧句）；读到角色台词时静默停掉旁白 */
      if (H.narr) {
        if (who === '旁白') H.narr.speak(l.text, { src: 'dlg', i: i });
        else H.narr.stop();
      }
      if (silent) return;   /* 读档恢复对话：只还原那一句文本，不重放突脸 / 音效 / 奖励回调 */
      if (l.fx && FX[l.fx]) FX[l.fx]();
      if (l.mood && H.audio.hasMood && H.audio.hasMood(l.mood)) {
        H.audio.setMood(l.mood, l.tension !== undefined ? { tension: l.tension } : undefined);
      } else {
        if (l.tension !== undefined) H.audio.setTension(l.tension);
        if (l.mood === 'alert') H.audio.setTension(2);
        else if (l.mood === 'shock') H.audio.setTension(3);
      }
      if (l.cap) H.audio.cap(l.cap);
      if (opts.onLine) { try { opts.onLine(l, i); } catch (err) { /* 回调不影响对话 */ } }
    }
    dlgState = st;
    dlg.classList.add('on');
    show(!!opts.restore);
  };

  /* 手动存档：读取对话当前句；读档后静默跳回该句（不重放特效与奖励） */
  U.dlgProgress = function () {
    if (!dlgState || !dlgState.lines || !dlgState.lines.length) return null;
    return { i: dlgState.i, n: dlgState.lines.length, first: String(dlgState.lines[0].text || '').slice(0, 40) };
  };
  U.dlgRestore = function (info) {
    if (!dlgState || !info || typeof info !== 'object') return false;
    if (Number(info.n) !== dlgState.lines.length || String(info.first) !== String(dlgState.lines[0].text || '').slice(0, 40)) return false;
    if (!dlgState.jumpTo) return false;
    dlgState.jumpTo(Number(info.i) || 0);
    return true;
  };

  /* ───────── 炼金手记 ───────── */
  U.openBook = function (tab) {
    if (tab) U.bookTab = tab;
    $$('.book-tab').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-tab') === U.bookTab); });
    U.renderBook();
    $('#book').classList.add('on'); $('#book').setAttribute('aria-hidden', 'false');
    $('#bookScrim').classList.add('on');
    const b = $('#btnBook'); if (b) b.classList.remove('has-new');
    H.audio.sfx('page');
  };
  U.closeBook = function () {
    $('#book').classList.remove('on'); $('#book').setAttribute('aria-hidden', 'true');
    $('#bookScrim').classList.remove('on');
  };
  U.renderBook = function () {
    const S = U.stateRef(); if (!S) return;
    const D = H.data;
    const body = $('#bookBody'); if (!body) return;
    let html = '';
    if (U.bookTab === 'note') {
      $('#bookFootL').textContent = '现象 · 方程式 · 一句话，都记在这里';
      if (!S.notes.length) {
        html = '<div class="book-empty">手记还是白的。<br>去巷口看看，去实验台亲手做一遍——现象和方程式，会自己落到纸上。</div>';
      } else {
        html += '<div class="book-section-title">亲手写下的反应 · ' + S.notes.length + ' / ' + Object.keys(D.notes).length + '</div>';
        S.notes.forEach(function (k) {
          const n = D.notes[k]; if (!n) return;
          html += '<article class="note-card">' +
            '<div class="note-head"><span class="nicon">' + icon(n.icon) + '</span><h4>' + n.title + '</h4><span class="note-tag">' + n.tag + '</span></div>' +
            '<p>' + n.b + '</p>' +
            '<div class="note-eq">' + n.eq + '</div>' +
            '<details><summary>给高一的你</summary><p>' + n.a + '</p></details>' +
            '</article>';
        });
      }
    } else if (U.bookTab === 'rule') {
      $('#bookFootL').textContent = '夜规会改。被吓过一次，才记得住。';
      if (S.clues.indexOf('c_rule') < 0) {
        html = '<div class="book-empty">还没抄下夜规。<br>檐柱上钉着一块被雨泡黑的木牌。白垩村的窑规，要等老秦亲口说。</div>';
      } else {
        html += '<div class="book-section-title">《铜锈巷夜规》· 抄本</div>';
        ['lamp', 'lock', 'paper', 'mirror'].forEach(function (id) {
          const r = D.rules[id];
          html += '<div class="rule-note"><span class="rn">' + r.n + '</span><h4>' + r.title + '</h4><p>' + r.text + '</p></div>';
        });
        if (S.ruleRev) {
          const rv = D.ruleRev;
          html += '<div class="rule-note rev"><span class="rn">改</span><h4>' + rv.title + '</h4><p>' + rv.b + '</p></div>';
        }
        if (D.c2 && D.c2.rules && S.clues.indexOf('c2_rule') >= 0) {
          html += '<div class="book-section-title">《白垩村窑规》· 老秦口述</div>';
          D.c2.rules.forEach(function (r) {
            html += '<div class="rule-note"><span class="rn">' + r.n + '</span><h4>' + r.title + '</h4><p>' + r.text + '</p></div>';
          });
        }
      }
      if (D.f3 && D.f3.rules && S.clues.indexOf('c3_rule') >= 0) {
        html += '<div class="book-section-title">《地炉三律》· 顾伯守了三十年</div>';
        D.f3.rules.forEach(function (r) {
          html += '<div class="rule-note"><span class="rn">' + r.n + '</span><h4>' + r.title + '</h4><p>' + r.text + '</p></div>';
        });
      }
    } else if (U.bookTab === 'clue') {
      $('#bookFootL').textContent = '线索会自己拼起来。';
      html += '<div class="book-section-title">巷子里捡到的线索 · ' + S.clues.length + ' / ' + D.clueOrder.length + '</div>';
      D.clueOrder.forEach(function (id) {
        if (S.clues.indexOf(id) >= 0) {
          html += '<div class="clue-item"><span class="ci">' + icon('check') + '</span><span>' + D.clues[id] + '</span></div>';
        } else {
          html += '<div class="clue-item unknown"><span class="ci">' + icon('hint') + '</span><span>还没发现</span></div>';
        }
      });
    } else if (U.bookTab === 'relic') {
      const AR = H.art || {};
      const items = AR.inkArtifacts || [];
      $('#bookFootL').textContent = '守夜器物 · 十二件旧物，墨线记在纸上';
      html += '<div class="artf-intro">守夜人的行头与巷子里的旧物。每件按「看相 → 辨锈 → 动手」记下形状与道理——形制是编的，化学是真的。</div>';
      html += '<div class="artf-grid">';
      items.forEach(function (it, idx) {
        const pic = (typeof AR.inkArtifact === 'function') ? AR.inkArtifact(idx) : '';
        html += '<article class="artf-card"><div class="artf-pic">' + pic + '</div><div class="artf-info"><span class="artf-no">NO.' + ('0' + (idx + 1)).slice(-2) + '</span><b>' + it.name + '</b><p class="artf-d">' + it.desc + '</p><p class="artf-c">' + it.chem + '</p></div></article>';
      });
      html += '</div>';
    } else if (H.quest && H.quest.bookTab) {
      const r = H.quest.bookTab(U.bookTab, S) || { html: '', foot: '' };
      html = r.html || '';
      if ($('#bookFootL')) $('#bookFootL').textContent = r.foot || '';
    }
    body.innerHTML = html;
    const tn = $('#tabNoteN'), tr = $('#tabRuleN'), tc = $('#tabClueN');
    if (tn) tn.textContent = S.notes.length;
    if (tr) tr.textContent = 4 + (S.ruleRev ? 1 : 0) + ((D.c2 && D.c2.rules && S.clues.indexOf('c2_rule') >= 0) ? D.c2.rules.length : 0) + ((D.f3 && D.f3.rules && S.clues.indexOf('c3_rule') >= 0) ? D.f3.rules.length : 0);
    if (tc) tc.textContent = S.clues.length;
    const trl = $('#tabRelicN');
    if (trl) trl.textContent = ((H.art && H.art.inkArtifacts) || []).length;
    if (H.quest && H.quest.tabCounts) {
      const c = H.quest.tabCounts(S);
      const tq = $('#tabQuestN'), tp = $('#tabPersonN'), trc = $('#tabReactN');
      if (tq) tq.textContent = c.quest;
      if (tp) tp.textContent = c.person;
      if (trc) trc.textContent = c.react;
    }
  };
})();
