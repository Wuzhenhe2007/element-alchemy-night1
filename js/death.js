/* 元素炼金屋 · 错答处决与死亡结算（H.death）
 * 任何“提交后判错”的瞬间：怪物扑近 → 灯灭/画面碎裂/红黑一闪 → 短促死亡音 + 两段恐怖旁白 → 死亡结算层。
 * 状态重置与持久化由 H.core.die() 完成（本章子进度 / 本章新手记线索 / Boss 血量压力 / 死亡统计归零，永久解锁不动）。
 * 结算层只有两个出口：重来本章（回到本章开头检查点）/ 章节列表。刷新不会复活到死前（自动档已写成“本章已重置、等待重来”）。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const U = H.ui;
  const $ = U.$;
  const D = H.data;
  let narrTimer = null, narrTimer2 = null, shownAt = 0, last = null;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function narLines(ch) {
    const N = D.narr && D.narr.death;
    if (!N) return [];
    return [N.common.text, (N.lines[ch] || N.lines[0]).text];
  }
  function hide() {
    const el = $('#death'); if (!el) return;
    if (narrTimer) { clearTimeout(narrTimer); narrTimer = null; }
    if (narrTimer2) { clearTimeout(narrTimer2); narrTimer2 = null; }
    el.className = ''; el.setAttribute('aria-hidden', 'true');
    const app = $('#app'); if (app) app.classList.remove('is-dead');
  }
  function show(opt) {
    opt = opt || {};
    const ch = Math.max(0, Math.min(11, Number(opt.ch) || 0));
    const el = $('#death'); if (!el) return;
    const T = (D.narr && D.narr.death && D.narr.death.titles) || [];
    const title = opt.title || T[ch] || '你死了';
    const lines = narLines(ch);
    last = { ch: ch, title: title, cause: opt.cause || '', lesson: opt.lesson || '', lines: lines, at: Date.now() };
    shownAt = Date.now();
    $('#dtTitle').textContent = title;
    $('#dtCause').textContent = opt.cause || '这一步选错了。';
    $('#dtLesson').textContent = opt.lesson || '看清题面给的现象，再想哪一条才对得上。';
    const nn = $('#dtNarr');
    nn.innerHTML = lines.map(function (t, i) { return '<span class="dt-line' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' + esc(t) + '</span>'; }).join('');
    const chName = ch === 0 ? '序章' : (ch === 11 ? '终章' : '第' + ch + '章');
    $('#dtCount').textContent = chName + ' · 死亡 ' + ((opt.deaths) || 1) + ' 次';
    el.setAttribute('data-ch', String(ch));
    el.className = ''; void el.offsetWidth;
    el.className = 'on stage-lunge'; el.setAttribute('aria-hidden', 'false');
    const app = $('#app'); if (app) app.classList.add('is-dead');
    /* 先放惊跳脸与死亡音，再把结算层推上来 */
    try { if (U.jumpscare) U.jumpscare({ slot: 'death' + ch, pool: ['pale', 'maw', 'namesake'], cap: 'heavy', cooldown: 0, ms: 900 }); } catch (e) {}
    try { if (H.audio && H.audio.sfx) H.audio.sfx('death'); } catch (e) {}
    setTimeout(function () { if (el.classList.contains('on')) el.classList.add('stage-dark'); }, 140);
    setTimeout(function () { if (el.classList.contains('on')) el.classList.add('stage-crack'); }, 320);
    setTimeout(function () { if (el.classList.contains('on')) el.classList.add('stage-show'); }, 720);
    /* 恐怖旁白：“你死了。”→ 章节死亡句（交替高亮） */
    if (H.narr) {
      narrTimer = setTimeout(function () {
        if (!el.classList.contains('on')) return;
        H.narr.speakSeq(lines);
        const l1 = nn.querySelector('.dt-line[data-i="1"]');
        const dur1 = 900;
        narrTimer2 = setTimeout(function () { if (l1) { nn.querySelectorAll('.dt-line').forEach(function (x) { x.classList.remove('on'); }); l1.classList.add('on'); } }, dur1);
      }, 760);
    }
    const rb = $('#dtRetry');
    if (rb && !rb._bound) {
      rb._bound = true;
      rb.addEventListener('click', function () { if (H.core && H.core.retryChapter) H.core.retryChapter(); });
      const cb = $('#dtChaps');
      if (cb) cb.addEventListener('click', function () { if (H.audio) H.audio.sfx('ui'); if (H.chaps) H.chaps.open(); });
    }
    /* 焦点落在唯一主按钮上，键盘可直接回车 */
    setTimeout(function () { try { if (rb) rb.focus(); } catch (e) {} }, 60);
  }
  H.death = {
    show: show,
    hide: hide,
    isOn: function () { const el = $('#death'); return !!(el && el.classList.contains('on')); },
    last: function () { return last; },
    shownAt: function () { return shownAt; },
    narrLines: narLines
  };
})();
