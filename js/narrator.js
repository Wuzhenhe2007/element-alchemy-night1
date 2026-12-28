/* 元素炼金屋 · 恐怖旁白播放器（H.narr）
 * - 音频文件：audio/narr/<12位hash>.mp3（v2 由 tests/narrator/tts_batch_v2.py 离线合成：zh-CN-YunxiNeural 慢速低声 + 耳语化声码 + 不规则抖动/拖停顿 + 贴耳错位呼应 + 灵堂长混响）
 * - 清单：window.NARR_MANIFEST（js/narr-manifest.js）。不在清单里 / 加载失败 / 浏览器不支持 → 静默降级，只留字幕，不报错。
 * - 首次用户手势（H.narr.unlock）后才启动；切句先 stop 再播；静音 / 关闭 / 音量联动 H.audio。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const N = H.narr = {};
  const MAN = (window.NARR_MANIFEST && window.NARR_MANIFEST.files) || {};
  const BASE = 'audio/narr/';
  let enabled = true;       /* 旁白开关：开/关（偏好，存 S.settings.narr） */
  let unlocked = false;     /* 是否已获得用户手势 */
  let cur = null;           /* 正在播放的 Audio */
  let curMeta = null;
  let token = 0;            /* 播放令牌：每次 speak / stop 自增，旧回调作废 */
  let pending = null;       /* 未解锁时排队的当前句（最多一句） */
  let pendingTimer = null;
  let seqTimer = null;
  const log = [];           /* 最近播放记录（调试 / 验收用） */
  const stat = { plays: 0, ends: 0, stops: 0, misses: 0, errors: 0, lastText: '', lastId: '', lastReason: '' };

  function fnv(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    let h2 = (0x9e3779b9 ^ str.length) >>> 0;
    for (let i = str.length - 1; i >= 0; i--) { h2 ^= str.charCodeAt(i); h2 = Math.imul(h2, 0x85ebca6b); }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8) + ('00000000' + (h2 >>> 0).toString(16)).slice(-4);
  }
  function clean(t) {
    return String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/[“”]/g, '"').trim();
  }
  function pushLog(o) { log.push(o); if (log.length > 80) log.shift(); }
  function audioOk() { return !!(H.audio && H.audio.isMuted && !H.audio.isMuted() && H.audio.getVolume && H.audio.getVolume() > 0.001); }
  function targetVolume() {
    try {
      if (!H.audio) return 0.7;
      if (H.audio.isMuted()) return 0;
      return Math.max(0, Math.min(1, Number(H.audio.getVolume()) || 0));
    } catch (e) { return 0.7; }
  }
  function idOf(text) { return fnv(clean(text)); }
  function has(text) { const id = idOf(text); return Object.prototype.hasOwnProperty.call(MAN, id); }

  function teardown(reason) {
    if (cur) {
      try { cur.onended = null; cur.onerror = null; cur.onplaying = null; cur.pause(); } catch (e) {}
      try { cur.removeAttribute('src'); cur.load(); } catch (e) {}
      cur = null;
    }
    curMeta = null;
    if (reason === 'stop') stat.stops++;
  }
  let seqToken = 0;
  N.stop = function () {
    token++; seqToken++;
    if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
    if (seqTimer) { clearTimeout(seqTimer); seqTimer = null; }
    pending = null;
    const was = curMeta;
    teardown('stop');
    if (was) pushLog({ t: Date.now(), ev: 'stop', id: was.id });
  };
  N.stopSoft = function () { N.stop(); };

  function playNow(text, meta) {
    const t = clean(text);
    const id = idOf(t);
    if (!has(t)) {
      stat.misses++; stat.lastReason = 'no-audio';
      pushLog({ t: Date.now(), ev: 'miss', id: id, text: t.slice(0, 16) });
      return false;
    }
    if (!enabled) { stat.lastReason = 'off'; pushLog({ t: Date.now(), ev: 'skip-off', id: id }); return false; }
    if (!audioOk()) { stat.lastReason = 'muted'; pushLog({ t: Date.now(), ev: 'skip-mute', id: id }); return false; }
    const my = ++token;
    teardown();
    let a;
    try { a = new Audio(BASE + id + '.mp3'); } catch (e) { stat.errors++; return false; }
    a.preload = 'auto';
    try { a.volume = targetVolume(); } catch (e) {}
    cur = a; curMeta = { id: id, text: t, meta: meta || null, startedAt: 0 };
    a.onerror = function () {
      if (my !== token) return;
      stat.errors++; stat.lastReason = 'load-error';
      pushLog({ t: Date.now(), ev: 'error', id: id });
      teardown();
    };
    a.onplaying = function () {
      if (my !== token) return;
      stat.plays++; stat.lastText = t; stat.lastId = id; stat.lastReason = 'playing';
      if (curMeta) curMeta.startedAt = Date.now();
      pushLog({ t: Date.now(), ev: 'play', id: id, dur: MAN[id] || 0 });
    };
    a.onended = function () {
      if (my !== token) return;
      stat.ends++;
      pushLog({ t: Date.now(), ev: 'end', id: id });
      const m = curMeta && curMeta.meta;
      cur = null; curMeta = null;
      if (m && m.next) { seqTimer = setTimeout(function () { seqTimer = null; if (my === token) m.next(); }, 70); }
    };
    let p;
    try { p = a.play(); } catch (e) { stat.errors++; teardown(); return false; }
    if (p && p.catch) p.catch(function () {
      if (my !== token) return;
      /* 未解锁 / 浏览器拦截自动播放：不报错，排队等首次手势 */
      stat.lastReason = 'blocked';
      pushLog({ t: Date.now(), ev: 'blocked', id: id });
      teardown();
      pending = { text: t, meta: meta || null, at: Date.now() };
    });
    return true;
  }

  /* 播一句旁白：先停旧句，再播新句。text 不是旁白句（或没有音频）时静默降级。 */
  N.speak = function (text, opt) {
    N.stop();
    const t = clean(text);
    if (!t) return false;
    const meta = opt || null;
    if (!enabled) { stat.lastReason = 'off'; return false; }
    if (!audioOk()) { stat.lastReason = 'muted'; return false; }
    if (!has(t)) { stat.misses++; stat.lastReason = 'no-audio'; pushLog({ t: Date.now(), ev: 'miss', id: idOf(t), text: t.slice(0, 16) }); return false; }
    if (!unlocked) { pending = { text: t, meta: meta, at: Date.now() }; pushLog({ t: Date.now(), ev: 'queue', id: idOf(t) }); return false; }
    return playNow(t, meta);
  };

  /* 顺序播多句（死亡旁白：先“你死了。”再章节句）。每句结束才播下一句；stop() 可随时打断。 */
  N.speakSeq = function (texts, opt) {
    N.stop();
    const mySeq = seqToken;
    const list = (texts || []).map(clean).filter(Boolean);
    if (!list.length || !enabled || !audioOk()) return false;
    if (!unlocked) { pending = { text: list[0], meta: { seq: list } }; pushLog({ t: Date.now(), ev: 'queue', id: idOf(list[0]) }); return false; }
    let k = 0;
    function step() {
      if (mySeq !== seqToken) return;
      while (k < list.length && !has(list[k])) { stat.misses++; k++; }
      if (k >= list.length) return;
      const t = list[k]; k++;
      const more = k < list.length;
      playNow(t, { seq: true, idx: k - 1, next: more ? step : null });
    }
    step();
    return true;
  };

  N.unlock = function () {
    if (unlocked) return;
    unlocked = true;
    if (pending && enabled && audioOk()) {
      const p = pending; pending = null;
      if (pendingTimer) clearTimeout(pendingTimer);
      /* 稍等一拍：若同一手势立刻翻了页（speak 了新句），旧句不再补播 */
      const myTok = token;
      pendingTimer = setTimeout(function () {
        pendingTimer = null;
        if (myTok !== token || !p) return;
        if (p.meta && p.meta.seq) { N.speakSeq(p.meta.seq); return; }
        playNow(p.text, p.meta);
      }, 240);
    }
  };
  N.isUnlocked = function () { return unlocked; };
  /* 供 BGM 层 duck：只要当前有旁白音频（含缓冲中）即为 true */
  N.speaking = function () { return !!cur; };
  N.setEnabled = function (b) {
    enabled = !!b;
    if (!enabled) N.stop();
    return enabled;
  };
  N.isEnabled = function () { return enabled; };
  /* 设置变化（音量 / 静音 / 开关）后调用：静音或关闭立刻停；音量实时作用到当前句 */
  N.applySettings = function () {
    if (!enabled || !audioOk()) { if (cur || pending) N.stop(); return; }
    if (cur) { try { cur.volume = targetVolume(); } catch (e) {} }
  };
  /* 供 main.js / 测试读写的状态快照 */
  N.state = function () {
    return {
      enabled: enabled, unlocked: unlocked, muted: !!(H.audio && H.audio.isMuted && H.audio.isMuted()),
      volume: targetVolume(), manifest: Object.keys(MAN).length,
      playing: !!cur && !cur.paused && !cur.ended,
      src: cur && cur.src ? String(cur.src).split('/').pop() : '',
      id: curMeta ? curMeta.id : (stat.lastId || ''),
      pos: cur ? Number(cur.currentTime || 0) : 0,
      dur: cur ? Number(cur.duration || (curMeta && MAN[curMeta.id]) || 0) : 0,
      stat: Object.assign({}, stat), log: log.slice(-12)
    };
  };
  N.idOf = idOf;
  N.has = has;
  N._resetStats = function () { stat.plays = stat.ends = stat.stops = stat.misses = stat.errors = 0; log.length = 0; };
})();
