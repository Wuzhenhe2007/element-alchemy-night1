/* 元素炼金屋 · 手动存档 / 读档（3 个独立 localStorage 存档位 + 导入导出）
 * 与自动存档键 D.saveKey 完全分离：手动槽永不覆盖自动态，读手动档时主动同步自动态。
 * 每条存档带格式版本与 FNV-1a 校验；损坏 / 旧版本 / 缺字段安全拒绝，不半恢复。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const U = H.ui;
  const $ = U.$, $$ = U.$$;
  const KEY = 'element-alchemy-manual-slots';
  const FORMAT = 'element-alchemy-slot';
  const EXP_FORMAT = 'element-alchemy-export';
  const SLOTS = [1, 2, 3];
  const VER = 1;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function digest(payload) {
    const s = JSON.stringify(payload);
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }
  function nowText(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '时间未知';
    const p = n => ('0' + n).slice(-2);
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function toast(t, ms) { if (U && U.toast) U.toast(t, ms || 2600); }
  function sfx(n) { if (H.audio && H.audio.sfx) H.audio.sfx(n); }

  function readStore() {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { return { v: VER, slots: {} }; }
    if (!raw) return { v: VER, slots: {} };
    try {
      const o = JSON.parse(raw);
      if (!o || o.v !== VER || !o.slots || typeof o.slots !== 'object') return { v: VER, slots: {}, brokenTop: true };
      return o;
    } catch (e) { return { v: VER, slots: {}, brokenTop: true }; }
  }
  function writeStore(store) {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      return true;
    } catch (e) {
      toast('存档失败：本机存储空间不足，或浏览器禁用了本地存储。', 3200);
      return false;
    }
  }

  /* 校验单条存档：版本、格式、槽位号、校验和、完整状态、合法步骤 */
  function checkRec(rec, slotNo) {
    if (!rec || typeof rec !== 'object') return 'corrupt';
    if (rec.v !== VER || rec.format !== FORMAT) return 'version';
    if (slotNo !== undefined && Number(rec.slot) !== Number(slotNo)) return 'corrupt';
    if (!rec.state || typeof rec.state !== 'object' || !rec.state.step) return 'corrupt';
    if (rec.digest !== digest({ state: rec.state, dlg: rec.dlg || null })) return 'corrupt';
    if (!H.core || !H.core.hasStep || !H.core.hasStep(rec.state.step)) return 'corrupt';
    return 'ok';
  }
  function readSlot(n) {
    const store = readStore();
    const rec = store.slots[String(n)];
    if (!rec) return { ok: false, reason: 'empty' };
    const r = checkRec(rec, n);
    return r === 'ok' ? { ok: true, rec: rec } : { ok: false, reason: r, rec: rec };
  }

  function clearedCount(st) {
    const f = st.flags || {};
    let c = 0;
    if (f.p0Done) c++;
    if (f.ch1Done) c++;
    if (f.c2Done) c++;
    for (let k = 3; k <= 10; k++) if (f.chDone && f.chDone[k]) c++;
    if (f.finalDone) c++;
    return c;
  }
  function summary(st) {
    let label = (H.core && H.core.stepLabel) ? H.core.stepLabel(st.step) : st.step;
    const ch = (H.data && H.data.chapters || [])[st.chapter || 0];
    if (ch && label.indexOf(ch.night) !== 0) label = ch.night + '《' + ch.title + '》 · ' + label;
    const notes = Array.isArray(st.notes) ? st.notes.length : 0;
    const clues = Array.isArray(st.clues) ? st.clues.length : 0;
    const cleared = clearedCount(st);
    let progress = '手记 ' + notes + ' · 线索 ' + clues + ' · 已通关 ' + cleared + '/12';
    const sub = st.sub || {};
    const E = sub.c3exam;
    if (st.step === 'f3_exam' && E) {
      progress += ' · 终章·模拟中（第 ' + (Math.min(12, (Number(E.i) || 0) + 1)) + '/12 题' +
        (E.firstScore !== null && E.firstScore !== undefined ? ' · 首答 ' + E.firstScore + ' 分' : '') + '）';
    } else if (/_boss$/.test(st.step) && sub && sub.boss) {
      progress += ' · Boss 第 ' + ((Number(sub.boss.p) || 0) + 1) + ' 相';
    } else if (st.flags && st.flags.finalDone) {
      progress += ' · 全十二夜已通关';
    }
    return { label: label, progress: progress, notes: notes, clues: clues, cleared: cleared };
  }
  function autoLine() {
    const S = H.core && H.core.state();
    if (!S || S.step === 'title') return '自动保存：暂无进行中的进度（自动保存照旧在每个进度点更新，与手动存档位互不覆盖）';
    const m = summary(S);
    return '自动保存 · 续夜：' + m.label + '｜' + m.progress + '（手动存档不会覆盖它）';
  }

  function makeRec(S, slotNo) {
    const st = clone(S);
    st.atTitle = false;
    const dlg = U.dlgProgress ? U.dlgProgress() : null;
    return {
      v: VER,
      format: FORMAT,
      slot: slotNo,
      savedAt: new Date().toISOString(),
      digest: digest({ state: st, dlg: dlg }),
      dlg: dlg,
      state: st
    };
  }

  /* ───────── 核心操作 ───────── */
  function saveTo(n, force) {
    const S = H.core && H.core.state();
    if (!S || S.step === 'title') { toast('当前还没有可存档的进度，请先开始一夜。'); return false; }
    const cur = readSlot(n);
    const rawHas = !!readStore().slots[String(n)];
    if (rawHas && !force) {
      const oldHtml = cur.ok
        ? '<b>' + esc(summary(H.core.normalize(clone(cur.rec.state))).label) + '</b>（' + esc(summary(H.core.normalize(clone(cur.rec.state))).progress) + '，' + nowText(cur.rec.savedAt) + '）'
        : (cur.reason === 'version' ? '旧版本存档（版本不兼容，不可读）' : '损坏存档（校验未通过，不可读）');
      const next = summary(S);
      U.modal({
        title: '覆盖存档位 ' + n + '？',
        text: '此槽已有：' + oldHtml + '。<br>覆盖后将写入当前进度：<b>' + esc(next.label) + '</b>（' + esc(next.progress) + '）。',
        ok: '覆盖并存档', cancel: '取消', danger: true,
        onOk: function () { saveTo(n, true); }
      });
      return false;
    }
    const rec = makeRec(S, n);
    const store = readStore();
    store.v = VER;
    store.slots[String(n)] = rec;
    if (!writeStore(store)) return false;
    sfx('page');
    toast('已存入存档位 ' + n + ' · ' + summary(rec.state).label, 2800);
    render();
    return true;
  }
  function loadFrom(n, force) {
    const r = readSlot(n);
    if (!r.ok) {
      if (r.reason === 'empty') toast('存档位 ' + n + ' 是空存档。');
      else toast('读档失败：存档位 ' + n + ' 已损坏或版本不兼容。', 3200);
      return false;
    }
    let next;
    try { next = H.core.normalize(clone(r.rec.state)); }
    catch (e) { toast('读档失败：存档数据不完整。', 3200); return false; }
    if (!H.core.hasStep(next.step)) { toast('读档失败：存档步骤无法识别。', 3200); return false; }
    const m = summary(next);
    if (!force) {
      const curS = H.core.state();
      const curM = curS && curS.step !== 'title' ? summary(curS) : null;
      U.modal({
        title: '读取存档位 ' + n + '？',
        text: '将回到：<b>' + esc(m.label) + '</b>（' + esc(m.progress) + '，' + nowText(r.rec.savedAt) + '）。<br>' +
          (curM ? '当前进度「' + esc(curM.label) + '」会被替换，自动保存也会同步到此档。' : '读取后自动保存会同步到此档，刷新后继续这一夜。') +
          '<br>弱闪、音量等偏好设置保持当前状态不变。',
        ok: '读取并继续', cancel: '取消',
        onOk: function () { loadFrom(n, true); }
      });
      return false;
    }
    /* 读档：保留当前偏好设置与新手提示开关，其余剧情 / 收集 / 子进度全部回退 */
    const cur = H.core.state() || {};
    const keepSettings = clone(cur.settings || { muted: false, vol: 0.7, flash: true });
    const keepGuideOff = !!(cur.guide && cur.guide.off);
    next.settings = keepSettings;
    if (!next.guide || typeof next.guide !== 'object') next.guide = { off: false, seen: {} };
    next.guide.off = keepGuideOff;
    next.atTitle = false;
    close();
    H.core.replaceState(next);          /* 自动保存同步为所读进度 */
    H.core.enterStep(next.step);        /* 重建稳定场景、清瞬态计时器与对话 */
    if (r.rec.dlg && U.dlgRestore) U.dlgRestore(r.rec.dlg);
    sfx('page');
    toast('已读取存档位 ' + n + ' · ' + m.label, 3000);
    return true;
  }
  function deleteSlot(n, force) {
    const r = readSlot(n);
    if (!r.ok && r.reason === 'empty') { toast('存档位 ' + n + ' 是空存档，无需清空。'); return false; }
    if (!force) {
      const label = r.ok ? summary(H.core.normalize(clone(r.rec.state))).label : '损坏存档';
      U.modal({
        title: '清空存档位 ' + n + '？',
        text: '将删除此槽的「' + esc(label) + '」（' + (r.ok ? nowText(r.rec.savedAt) : '不可读取') + '），此操作无法撤销。自动保存与其余存档位不受影响。',
        ok: '清空此槽', cancel: '取消', danger: true,
        onOk: function () { deleteSlot(n, true); }
      });
      return false;
    }
    const store = readStore();
    delete store.slots[String(n)];
    store.v = VER;
    if (!writeStore(store)) return false;
    sfx('ui');
    toast('已清空存档位 ' + n + '。');
    render();
    return true;
  }

  /* ───────── 导入 / 导出 ───────── */
  function exportFile() {
    const store = readStore();
    const valid = {};
    SLOTS.forEach(function (n) {
      const r = readSlot(n);
      if (r.ok) valid[String(n)] = r.rec;
    });
    if (!Object.keys(valid).length) { toast('还没有可导出的有效手动存档。'); return false; }
    try {
      const payload = { v: VER, format: EXP_FORMAT, exportedAt: new Date().toISOString(), slots: valid };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const d = new Date(), p = x => ('0' + x).slice(-2);
      a.href = url; a.download = '元素炼金屋-存档-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
      toast('已导出 ' + Object.keys(valid).length + ' 个存档位到 .json 文件。', 3000);
      return true;
    } catch (e) { toast('导出失败：浏览器不允许下载文件。', 3200); return false; }
  }
  function importPayload(data) {
    if (!data || typeof data !== 'object') return null;
    const got = {};
    if (data.format === EXP_FORMAT && data.slots && typeof data.slots === 'object') {
      SLOTS.forEach(function (n) {
        const rec = data.slots[String(n)];
        if (checkRec(rec, n) === 'ok') got[String(n)] = rec;
      });
    } else if (data.format === FORMAT && checkRec(data, Number(data.slot)) === 'ok' && SLOTS.indexOf(Number(data.slot)) >= 0) {
      got[String(data.slot)] = data;
    } else if (data.state && data.state.step && !data.format) {
      /* 兼容单个无 format 头的旧快照：必须含有效 state 且步骤合法，才按槽 1 迁移 */
      const rec = Object.assign({}, data, { v: VER, format: FORMAT, slot: 1 });
      rec.digest = digest({ state: rec.state, dlg: rec.dlg || null });
      if (checkRec(rec, 1) === 'ok') got['1'] = rec;
    }
    return Object.keys(got).length ? got : null;
  }
  function importText(text) {
    let data;
    try { data = JSON.parse(text); } catch (e) { toast('导入失败：文件不是有效的 JSON 存档。', 3200); return false; }
    const got = importPayload(data);
    if (!got) { toast('导入失败：存档已损坏、版本不兼容或缺少必要字段。', 3400); return false; }
    const keys = Object.keys(got);
    U.modal({
      title: '导入 ' + keys.length + ' 个存档位？',
      text: '将写入存档位 ' + keys.join('、') + '；同号槽原有存档会被覆盖。自动保存不受影响。',
      ok: '导入存档', cancel: '取消',
      onOk: function () {
        const store = readStore();
        store.v = VER;
        keys.forEach(function (k) { store.slots[k] = got[k]; });
        if (!writeStore(store)) return;
        sfx('page');
        toast('已导入 ' + keys.length + ' 个存档位。', 2800);
        render();
      }
    });
    return true;
  }

  /* ───────── 面板 ───────── */
  let opened = false;
  function slotHtml(n) {
    const r = readSlot(n);
    if (!r.ok && r.reason === 'empty') {
      return '<div class="sp-slot empty" data-slot="' + n + '">' +
        '<div class="sp-slot-head"><b>存档位 ' + n + '</b><span class="sp-tag">空存档</span></div>' +
        '<div class="sp-slot-main">尚未存入手记进度</div>' +
        '<div class="sp-slot-foot"><button class="btn small" data-act="save" data-slot="' + n + '" type="button">存入此槽</button>' +
        '<button class="btn small ghost" data-act="load" data-slot="' + n + '" type="button" disabled>读取</button>' +
        '<button class="btn small ghost" data-act="del" data-slot="' + n + '" type="button" disabled>删除</button></div></div>';
    }
    if (!r.ok) {
      return '<div class="sp-slot bad" data-slot="' + n + '">' +
        '<div class="sp-slot-head"><b>存档位 ' + n + '</b><span class="sp-tag bad">' + (r.reason === 'version' ? '旧版本 · 不可读' : '损坏存档') + '</span></div>' +
        '<div class="sp-slot-main">无法读取该存档，已安全拦截（自动保存未受影响）</div>' +
        '<div class="sp-slot-foot"><button class="btn small" data-act="save" data-slot="' + n + '" type="button">覆盖存入</button>' +
        '<button class="btn small ghost" data-act="load" data-slot="' + n + '" type="button">读取</button>' +
        '<button class="btn small danger" data-act="del" data-slot="' + n + '" type="button">清空此槽</button></div></div>';
    }
    let m;
    try { m = summary(H.core.normalize(clone(r.rec.state))); }
    catch (e) { m = { label: '不可读存档', progress: '' }; }
    return '<div class="sp-slot filled" data-slot="' + n + '">' +
      '<div class="sp-slot-head"><b>存档位 ' + n + '</b><span class="sp-time">' + nowText(r.rec.savedAt) + '</span></div>' +
      '<div class="sp-slot-title">' + esc(m.label) + '</div>' +
      '<div class="sp-slot-main">' + esc(m.progress) + (r.rec.dlg ? ' · 对话中' : '') + '</div>' +
      '<div class="sp-slot-foot"><button class="btn small" data-act="save" data-slot="' + n + '" type="button">覆盖存入</button>' +
      '<button class="btn small primary" data-act="load" data-slot="' + n + '" type="button">读取</button>' +
      '<button class="btn small danger" data-act="del" data-slot="' + n + '" type="button">删除</button></div></div>';
  }
  function render() {
    const auto = $('#spAuto'), body = $('#spSlots');
    if (auto) auto.textContent = autoLine();
    if (body) body.innerHTML = SLOTS.map(slotHtml).join('');
  }
  function open() {
    const p = $('#savePanel'); if (!p) return;
    opened = true;
    render();
    p.classList.add('on'); p.setAttribute('aria-hidden', 'false');
    $('#saveScrim').classList.add('on');
    $('#app').classList.add('saves-on');
    const st = readStore();
    if (st.brokenTop) toast('手动存档区曾损坏，已按空槽显示；写入新存档会修复它。', 3200);
    const b = p.querySelector('[data-act="save"]'); if (b) b.focus();
  }
  function close() {
    const p = $('#savePanel'); if (!p) return;
    opened = false;
    p.classList.remove('on'); p.setAttribute('aria-hidden', 'true');
    $('#saveScrim').classList.remove('on');
    $('#app').classList.remove('saves-on');
  }
  U.closeSaves = close;

  function init() {
    const p = $('#savePanel'); if (!p || p.dataset.ready) return;
    p.dataset.ready = '1';
    $('#spClose').addEventListener('click', function () { sfx('ui'); close(); });
    $('#saveScrim').addEventListener('click', function () { close(); });
    $('#spSlots').addEventListener('click', function (e) {
      const b = e.target.closest && e.target.closest('button[data-act]');
      if (!b || b.disabled) return;
      const n = Number(b.getAttribute('data-slot')), act = b.getAttribute('data-act');
      sfx('ui');
      if (act === 'save') saveTo(n);
      else if (act === 'load') loadFrom(n);
      else if (act === 'del') deleteSlot(n);
    });
    $('#spExport').addEventListener('click', function () { sfx('ui'); exportFile(); });
    const fi = $('#spImportFile');
    if (fi) fi.addEventListener('change', function () {
      const f = fi.files && fi.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = function () { importText(String(rd.result || '')); };
      rd.onerror = function () { toast('导入失败：无法读取所选文件。', 3200); };
      try { rd.readAsText(f, 'utf-8'); } catch (err) { toast('导入失败：无法读取所选文件。', 3200); }
      fi.value = '';
    });
  }

  H.saves = {
    KEY: KEY, SLOTS: SLOTS, VER: VER,
    open: function () { init(); open(); },
    close: close,
    render: render,
    isOpen: function () { return opened; },
    saveTo: saveTo, loadFrom: loadFrom, deleteSlot: deleteSlot,
    exportFile: exportFile, importText: importText,
    readSlot: readSlot, readStore: readStore,
    digest: digest, checkRec: checkRec
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
