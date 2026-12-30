/* 元素炼金屋 · 原创恐怖配乐层（H.music）
 * - 离线合成的 18 首无缝循环 MP3（audio/bgm/，共约 2.3MB）：走调八音盒/旧钢琴《熄炉谣》动机 +
 *   低频持续 drone + 连续暗色弓弦 + 金属共鸣 + 不稳定心跳/仪式鼓 + 反向纹理 + 气声童谣哼唱。
 * - 双层（章节床 bed + 紧张/刷怪层 tension）交叠淡入淡出，标题/探索/峰值/Boss/安全锚/各结局不同编配；
 *   旁白朗读自动 duck，突脸短促压低；独立「配乐」开关与音量，持久化到 S.settings.bgm / bgmVol。
 * - 使用 HTMLAudioElement（单例，不重复实例化），兼容 file://、微信内置浏览器与手机；
 *   Web Audio 不可用时游戏照常运行；页面切后台暂停、回前台从原进度恢复。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const M = H.music = {};
  const VER = 'night1-20270102-c19';
  const BASE = 'audio/bgm/';
  const tracks = Object.create(null);
  const ENDS = { return: 'end_return', burn: 'end_burn', hidden: 'end_hidden' };
  const SAFE = /^(safe|safe1|safe2|dawn|c2dawn|bossend|f3after|f3dawn|f3stove|f3staff)$/;
  const PEAK = /^(f3peak|x\d+peak)$/;
  const BINTRO = /^(bossintro|c2bossintro|f3bossintro|x\d+bintro)$/;
  const BOSS = /^(boss|c2boss|f3boss|x\d+boss)$/;

  let enabled = true, unlocked = false, muted = false, masterVol = 0.7, bgmVol = 0.62;
  let hidden = false, tickTimer = null, lastTick = 0;
  let mode = 'title', bedId = 'title', tensionId = '', tensionLevel = 0, stateObj = { bed: 'title', tension: 0, kind: 'title' };
  let duckCur = 1, hitUntil = 0;

  function now() { return Date.now(); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, Number(v) || 0)); }
  function get(id) {
    if (!id) return null;
    if (tracks[id]) return tracks[id];
    let el;
    try {
      el = new Audio(BASE + id + '.mp3?v=' + VER);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.muted = false;
      tracks[id] = { el: el, cur: 0, target: 0, playErr: 0 };
    } catch (e) {
      return null;
    }
    return tracks[id];
  }

  function chapterOf(mood) {
    const S = H.core && H.core.state && H.core.state();
    const sCh = S ? Number(S.chapter) || 0 : 0;
    if (/^p0/.test(mood)) return 'ch00';
    if (mood === 'gate') return sCh === 0 ? 'ch00' : 'ch' + String(Math.max(1, Math.min(11, sCh))).padStart(2, '0');
    if (/^(hold|lock|window|cu)$/.test(mood)) return 'ch01';
    if (/^c2|^village$/.test(mood)) return 'ch02';
    if (/^f3/.test(mood)) return 'ch11';
    const m = mood.match(/^x(\d+)/);
    if (m) return 'ch' + String(Math.max(3, Math.min(10, Number(m[1])))).padStart(2, '0');
    if (sCh === 1) return 'ch01';
    return 'ch' + String(Math.max(0, Math.min(11, sCh))).padStart(2, '0');
  }
  function endingId() {
    const S = H.core && H.core.state && H.core.state();
    if (!S) return '';
    if (!(S.flags && S.flags.finalDone)) return '';
    const k = S.sub && S.sub.c3choice;
    return ENDS[k] || 'end_return';
  }
  function mapMood(m, opts) {
    opts = opts || {};
    if (m === 'title') return { bed: 'title', tension: 0, kind: 'title' };
    const e = endingId();
    if (e && (SAFE.test(m) || /^done$/.test(m))) return { bed: e, tension: 0, kind: 'ending' };
    if (BOSS.test(m)) return { bed: chapterOf(m), tension: 1, kind: 'boss' };
    if (PEAK.test(m)) return { bed: chapterOf(m), tension: 0.62, kind: 'peak' };
    if (BINTRO.test(m)) return { bed: chapterOf(m), tension: 0.42, kind: 'bossintro' };
    if (SAFE.test(m)) return { bed: 'safe', tension: 0, kind: 'safe' };
    /* 对话/勘查/解谜：章节床持续铺底，紧张度仅作细微起伏 */
    const tens = clamp(opts.tension || 0, 0, 5);
    return { bed: chapterOf(m), tension: tens >= 3 ? 0.16 : 0, kind: tens >= 3 ? 'tense' : 'story' };
  }

  /* 依据当前编配计算两层权重（交叉渐变，绝不突然断成静音） */
  function weights() {
    const w = Object.create(null);
    const k = stateObj.kind;
    if (k === 'ending') {
      w[stateObj.bed] = 0.95;
    } else if (k === 'boss') {
      w[stateObj.bed] = 0.40; w.boss = 0.80;
    } else if (k === 'peak') {
      w[stateObj.bed] = 0.52; w.boss = 0.56;
    } else if (k === 'bossintro') {
      w[stateObj.bed] = 0.62; w.boss = 0.40;
    } else if (k === 'tense') {
      w[stateObj.bed] = 0.70; w.boss = 0.20;
    } else if (k === 'safe') {
      w.safe = 0.86;
    } else {
      w[stateObj.bed] = 0.78;
    }
    return w;
  }

  function shouldDuck() {
    if (hitUntil > now()) return 0.08;
    try { if (H.narr && H.narr.speaking && H.narr.speaking()) return 0.30; } catch (e) {}
    return 1;
  }

  function tick() {
    const t = now(), dt = Math.min(0.3, Math.max(0.04, (t - lastTick) / 1000));
    lastTick = t;
    const dTarget = shouldDuck();
    const dRate = dTarget < duckCur ? 6.5 : 1.6;
    duckCur += (dTarget - duckCur) * Math.min(1, dt * dRate);
    const global = (enabled && !muted && !hidden) ? clamp(masterVol, 0, 1) * clamp(bgmVol, 0, 1) : 0;
    const w = weights();
    /* 先清零所有已建音轨目标，旧层平滑淡出并暂停，绝不遗留叠播 */
    Object.keys(tracks).forEach(function (id) { tracks[id].target = 0; });
    const ids = Object.keys(w);
    for (let i = 0; i < ids.length; i++) {
      const tr = get(ids[i]);
      if (tr) tr.target = clamp(w[ids[i]] * global * duckCur * 0.98, 0, 0.9);
    }
    Object.keys(tracks).forEach(function (id) {
      const tr = tracks[id];
      if (tr.target === undefined) tr.target = 0;
      const rate = tr.target > tr.cur ? 2.6 : 3.6;
      tr.cur += (tr.target - tr.cur) * Math.min(1, dt * rate);
      /* 淡出尾音低于 0.02（-34dB）即收干净并暂停，避免旧层长时间残留叠播 */
      if (tr.target === 0 && tr.cur < 0.02) tr.cur = 0;
      try { tr.el.volume = clamp(tr.cur, 0, 0.9); } catch (e) {}
      if (tr.cur > 0.004 && !hidden && unlocked) {
        if (tr.el.paused) {
          const p = tr.el.play();
          if (p && p.catch) p.catch(function () { tr.playErr++; });
        }
      } else if (tr.cur === 0 && !tr.el.paused) {
        try { tr.el.pause(); } catch (e) {}
      }
    });
  }

  function startTick() {
    if (tickTimer) return;
    lastTick = now();
    tickTimer = setInterval(tick, 90);
  }
  M.unlock = function () {
    unlocked = true;
    startTick();
    tick();
    return true;
  };
  M.setMood = function (m, opts) {
    mode = m || 'title';
    stateObj = mapMood(mode, opts);
    bedId = stateObj.bed;
    tensionId = stateObj.kind === 'boss' || stateObj.kind === 'peak' || stateObj.kind === 'bossintro' || stateObj.kind === 'tense' ? 'boss' : '';
    tensionLevel = stateObj.tension;
    /* 提前预热当前章节床，避免首次切换时加载延迟 */
    get(bedId); if (tensionId) get(tensionId);
    if (unlocked) tick();
    return stateObj;
  };
  M.applySettings = function (s) {
    s = s || {};
    enabled = s.bgm !== false;
    if (s.bgmVol !== undefined) bgmVol = clamp(s.bgmVol, 0, 1);
    if (H.audio && H.audio.setBedScale) H.audio.setBedScale(enabled ? 0.26 : 0.72);
    if (enabled && unlocked) startTick();
    if (unlocked) tick();
  };
  M.setEnabled = function (b) { enabled = !!b; M.applySettings({ bgm: enabled, bgmVol: bgmVol }); return enabled; };
  M.isEnabled = function () { return enabled; };
  M.setVolume = function (v) { bgmVol = clamp(v, 0, 1); M.applySettings({ bgm: enabled, bgmVol: bgmVol }); return bgmVol; };
  M.getVolume = function () { return bgmVol; };
  M.setMaster = function (m, v) { muted = !!m; masterVol = clamp(v, 0, 1); if (unlocked) tick(); };
  M.hit = function (ms) { hitUntil = now() + Math.max(120, Math.min(2200, Number(ms) || 650)); };
  M.duck = function (on) { duckCur = on ? 0.30 : duckCur; };
  M.suspend = function () {
    hidden = true;
    Object.keys(tracks).forEach(function (id) {
      try { if (!tracks[id].el.paused) tracks[id].el.pause(); } catch (e) {}
    });
  };
  M.resume = function () {
    hidden = false;
    if (!unlocked) return;
    startTick();
    tick();
  };
  M.state = function () {
    const active = [], playing = [];
    Object.keys(tracks).forEach(function (id) {
      const tr = tracks[id];
      if (tr.cur > 0.01) active.push(id);
      if (!tr.el.paused && !tr.el.ended && tr.cur > 0.01) playing.push({ id: id, t: Number(tr.el.currentTime || 0), dur: Number(tr.el.duration || 0), vol: Number(tr.el.volume || 0) });
    });
    return {
      enabled: enabled, unlocked: unlocked, muted: muted, hidden: hidden,
      masterVol: masterVol, bgmVol: bgmVol, duck: Number(duckCur.toFixed(3)),
      mode: mode, bed: bedId, tension: tensionId, tensionLevel: tensionLevel, kind: stateObj.kind,
      elements: Object.keys(tracks).length, active: active, playing: playing,
      isPlaying: playing.length > 0,
      ctx: (H.audio && H.audio.ctxState) ? H.audio.ctxState() : ''
    };
  };

  /* 首次真实手势（点击/触屏/键盘）后启动，遵守自动播放限制；不重复绑定 */
  let bound = false;
  function bindGesture() {
    if (bound) return;
    bound = true;
    const once = function () {
      M.unlock();
      try { M.applySettings(H.core && H.core.state && H.core.state().settings); } catch (e) {}
    };
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      document.addEventListener(ev, once, { passive: true, once: true });
    });
  }
  bindGesture();
  try {
    document.addEventListener('visibilitychange', function () { if (document.hidden) M.suspend(); else M.resume(); });
    window.addEventListener('pageshow', function () { if (!document.hidden) M.resume(); });
    window.addEventListener('focus', function () { if (!document.hidden) M.resume(); });
  } catch (e) {}
})();
