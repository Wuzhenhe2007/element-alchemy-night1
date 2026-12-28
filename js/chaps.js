/* 元素炼金屋 · 永久章节选择（H.chaps）
 * - 永久解锁记录单独存放 localStorage 键 element-alchemy-permanent-clears：首次通关一章即写入，之后新开旅程 / 死亡 / 读较旧手动档 / 清自动档 都不会抹掉。
 * - 12 项：序章 + 第一至十章 + 终章。状态：已通关·可重玩 / 当前进行中 / 已解锁·可进入 / 未解锁（显示条件）。
 * - 从列表选已通关或其它章：从该章开头干净重玩；若当前有进行中的进度，先快照进 S.replay.back，可随时「退出重玩」回原进度，绝不清掉/降级更后面的自动进度。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const U = H.ui;
  const $ = U.$;
  const PKEY = 'element-alchemy-permanent-clears';
  const PVER = 1;
  const N_CN = ['序章', '第一夜', '第二夜', '第三夜', '第四夜', '第五夜', '第六夜', '第七夜', '第八夜', '第九夜', '第十夜', '终章'];
  let onOpenCb = null;

  function readPerm() {
    let raw = null;
    try { raw = localStorage.getItem(PKEY); } catch (e) { return { v: PVER, cleared: {}, updatedAt: 0 }; }
    if (!raw) return { v: PVER, cleared: {}, updatedAt: 0 };
    try {
      const o = JSON.parse(raw);
      if (o && o.v === PVER && o.cleared && typeof o.cleared === 'object') return o;
    } catch (e) {}
    return { v: PVER, cleared: {}, updatedAt: 0 };
  }
  function writePerm(p) {
    try { localStorage.setItem(PKEY, JSON.stringify(p)); return true; } catch (e) { return false; }
  }
  function clearedFromFlags(S) {
    const f = (S && S.flags) || {};
    const cd = f.chDone || {};
    const arr = [!!f.p0Done, !!(f.ch1Done || S.step === 'done'), !!f.c2Done];
    for (let k = 3; k <= 10; k++) arr.push(!!cd[k]);
    arr.push(!!f.finalDone);
    if (f.finalDone) for (let k = 0; k < arr.length; k++) arr[k] = true;
    return arr;
  }
  function isCleared(i) { return !!readPerm().cleared[String(i)]; }
  function permCleared() { const p = readPerm(); const a = []; for (let i = 0; i < 12; i++) a.push(!!p.cleared[String(i)]); return a; }
  /* 把当前状态里"已通关"的章并入永久记录（只增不减），并把永久已通关的章补回 S.unlocked */
  function sync(S) {
    if (!S) return readPerm();
    const p = readPerm();
    const arr = clearedFromFlags(S);
    let changed = false;
    arr.forEach(function (b, i) { if (b && !p.cleared[String(i)]) { p.cleared[String(i)] = true; changed = true; } });
    if (S.flags && S.flags.finalDone) for (let i = 0; i < 12; i++) if (!p.cleared[String(i)]) { p.cleared[String(i)] = true; changed = true; }
    if (changed || !p.updatedAt) { p.updatedAt = Date.now(); writePerm(p); }
    if (!Array.isArray(S.unlocked)) S.unlocked = [0];
    for (let i = 0; i < 12; i++) if (p.cleared[String(i)] && S.unlocked.indexOf(i) < 0) S.unlocked.push(i);
    S.unlocked = S.unlocked.filter(function (k, idx, a) { return a.indexOf(k) === idx; }).sort(function (a, b) { return a - b; });
    return p;
  }
  function mergeUnlocked(base) {
    const p = readPerm(); const out = (base || [0]).slice();
    for (let i = 0; i < 12; i++) if (p.cleared[String(i)] && out.indexOf(i) < 0) out.push(i);
    if (out.indexOf(0) < 0) out.push(0);
    return out.sort(function (a, b) { return a - b; });
  }
  function setOnOpen(fn) { onOpenCb = fn; }

  function statusOf(S, i) {
    const cleared = permCleared();
    const un = Array.isArray(S.unlocked) ? S.unlocked : [0];
    const curCh = (H.core && H.core.inProgressChapter) ? H.core.inProgressChapter() : -1;
    const cur = curCh === i;
    if (cleared[i]) return { key: cur ? 'replaying-cleared' : 'cleared', label: cur ? '当前进行中 · 可重玩' : '已通关 · 可重玩', can: true, act: cur ? '继续本章' : '重玩本章' };
    if (cur) return { key: 'current', label: '当前进行中', can: true, act: '继续本章' };
    if (un.indexOf(i) >= 0) return { key: 'open', label: '已解锁 · 可进入', can: true, act: '从本章开始' };
    return { key: 'locked', label: '未解锁', can: false, act: '未解锁' };
  }

  function render() {
    const S = H.core.state();
    const list = $('#cpList'); if (!list || !S) return;
    const CH = (H.data && H.data.chapters) || [];
    const cleared = permCleared();
    const curCh = H.core.inProgressChapter ? H.core.inProgressChapter() : -1;
    const nClear = cleared.filter(Boolean).length;
    const subEl = $('#cpSub');
    if (subEl) {
      let t = '已永久通关 <b>' + nClear + ' / 12</b> 夜 · 通关过的章永久可重玩（新开旅程、死亡、读档都不会丢）';
      if (S.replay && S.replay.ch !== undefined) t += '<br><span class="cp-replay">正在重玩第 ' + (S.replay.ch + 1) + ' 项（原进度已快照保留，可随时退出重玩回去）</span>';
      subEl.innerHTML = t;
    }
    const rows = CH.map(function (c, i) {
      const st = statusOf(S, i);
      const isCur = curCh === i;
      const cond = st.key === 'locked' ? ('先通关《' + ((CH[i - 1] && CH[i - 1].title) || '上一章') + '》，这一夜才会亮') : '';
      const marks = (cleared[i] ? '<span class="cp-mark ok">✓ 已通关</span>' : '') + (isCur ? '<span class="cp-mark cur">◆ 当前</span>' : '') + (S.replay && S.replay.ch === i ? '<span class="cp-mark rep">重玩中</span>' : '');
      return '<button class="cp-item cp-' + st.key + (isCur ? ' is-cur' : '') + '" data-ch="' + i + '" type="button"' + (st.can ? '' : ' disabled aria-disabled="true"') + '>' +
        '<span class="cp-no">' + (i === 0 ? '序' : i === 11 ? '终' : i) + '</span>' +
        '<span class="cp-main"><b>' + c.night + '《' + c.title + '》</b>' +
        '<em class="cp-status">' + st.label + '</em>' +
        '<small class="cp-meta">' + (cond || (c.minutes ? (typeof c.minutes === 'number' ? ('约 ' + c.minutes + ' 分钟') : c.minutes) : '')) + '</small></span>' +
        '<span class="cp-marks">' + marks + '</span>' +
        '<span class="cp-go">' + st.act + ' →</span></button>';
    }).join('');
    list.innerHTML = rows;
    const ex = $('#cpExitReplay');
    if (ex) ex.style.display = (S.replay && S.replay.back) ? '' : 'none';
    const cn = $('#cpContinue');
    if (cn) { cn.disabled = !(S.step && S.step !== 'title'); cn.style.display = (S.step && S.step !== 'title') ? '' : 'none'; }
    list.querySelectorAll('.cp-item').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (onOpenCb) onOpenCb(Number(b.getAttribute('data-ch')));
      });
    });
  }
  function open() {
    const p = $('#chapPanel'); if (!p) return;
    render();
    const over = !!(H.death && H.death.isOn && H.death.isOn());
    p.classList.add('on'); p.setAttribute('aria-hidden', 'false');
    p.classList.toggle('over-death', over);
    const sc = $('#chapScrim'); if (sc) { sc.classList.add('on'); sc.classList.toggle('over-death', over); }
    if (H.audio && H.audio.sfx) H.audio.sfx('page');
  }
  function close() {
    const p = $('#chapPanel'); if (!p) return;
    p.classList.remove('on', 'over-death'); p.setAttribute('aria-hidden', 'true');
    const sc = $('#chapScrim'); if (sc) sc.classList.remove('on', 'over-death');
  }
  function isOpen() { const p = $('#chapPanel'); return !!(p && p.classList.contains('on')); }

  /* 绑定静态按钮（脚本加载在 main.js 之后、boot 之前？——在 init 里调用） */
  function bind() {
    const cl = $('#cpClose'); if (cl && !cl._b) { cl._b = 1; cl.addEventListener('click', function () { close(); }); }
    const sc = $('#chapScrim'); if (sc && !sc._b) { sc._b = 1; sc.addEventListener('click', function () { close(); }); }
    const tt = $('#cpTitle'); if (tt && !tt._b) { tt._b = 1; tt.addEventListener('click', function () { close(); if (H.audio) H.audio.sfx('ui'); H.core.toTitle(); }); }
    const cn = $('#cpContinue'); if (cn && !cn._b) { cn._b = 1; cn.addEventListener('click', function () { H.core.continueCurrent(); }); }
    const ex = $('#cpExitReplay'); if (ex && !ex._b) { ex._b = 1; ex.addEventListener('click', function () { H.core.exitReplay(); }); }
  }
  H.chaps = {
    KEY: PKEY, open: open, close: close, isOpen: isOpen, render: render, bind: bind, setOnOpen: setOnOpen,
    sync: sync, isCleared: isCleared, permCleared: permCleared, mergeUnlocked: mergeUnlocked, readPerm: readPerm, statusOf: statusOf, N_CN: N_CN
  };
})();
