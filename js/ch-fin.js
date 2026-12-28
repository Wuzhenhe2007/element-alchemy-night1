/* 终章《第七页 · 最后一夜》下篇 —— 高考综合模拟卷（75 分钟 / 每题提交即判，答错即死）与知识地图 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data, U = H.ui, audio = H.audio;
  const $ = U.$, $$ = U.$$;
  H.scenes = H.scenes || {};
  H.guides = H.guides || [];

  function S() { return H.core.state(); }
  function clearedArr(s) {
    const chDone = (s.flags && s.flags.chDone) || {};
    const arr = [!!(s.flags && s.flags.p0Done), !!((s.flags && s.flags.ch1Done) || s.step === 'done'), !!(s.flags && s.flags.c2Done)];
    for (let k = 3; k <= 10; k++) arr.push(!!chDone[k]);
    arr.push(!!(s.flags && s.flags.finalDone));
    if (s.flags && s.flags.finalDone) { for (let k = 0; k < arr.length; k++) arr[k] = true; }
    return arr;
  }
  function examOf(s) {
    s = s || S();
    if (!s.sub) s.sub = {};
    let E = s.sub.c3exam;
    if (!E || typeof E !== 'object') { E = s.sub.c3exam = { i: 0, ans: {}, startedAt: Date.now(), finished: false, firstScore: null, wrongIds: [], reheatDone: false, qi: 0, reheatActive: false }; }
    if (!E.ans || typeof E.ans !== 'object') E.ans = {};
    if (typeof E.i !== 'number' || isNaN(E.i)) E.i = 0;
    if (!Array.isArray(E.wrongIds)) E.wrongIds = [];
    if (!E.startedAt) E.startedAt = Date.now();
    if (typeof E.qi !== 'number' || isNaN(E.qi)) E.qi = 0;
    return E;
  }

  /* ══════════════ 对外小工具：账本与隐藏结局条件 ══════════════ */
  H.fin = {
    cleared: clearedArr,
    clearedCount: function (s) { return clearedArr(s || S()).filter(Boolean).length; },
    exam: examOf,
    hiddenUnlocked: function (s) {
      s = s || S();
      const E = (s.sub && s.sub.c3exam) || null;
      const pass = (D.fin && D.fin.exam.passScore) || 70;
      return !!(E && E.finished && (E.firstScore || 0) >= pass && E.reheatDone);
    },
    ledger: function (s) {
      s = s || S();
      const E = (s.sub && s.sub.c3exam) || null;
      const scoreTxt = (E && E.finished) ? (E.firstScore + ' / 100') : '还没测';
      const wrongTxt = (E && E.finished) ? '整卷全对' : '—';
      return [
        { k: '已通关', v: clearedArr(s).filter(Boolean).length + ' / 12 夜' },
        { k: '死亡', v: (s.stats.deaths || 0) + ' 次' },
        { k: '用过提示', v: (s.stats.hints || 0) + ' 次' },
        { k: '模拟卷得分', v: scoreTxt },
        { k: '终章模拟卷', v: wrongTxt }
      ];
    },
    ledgerText: function (s) {
      s = s || S();
      const E = (s.sub && s.sub.c3exam) || null;
      const scoreTxt = (E && E.finished) ? ('得分 ' + E.firstScore + ' 分') : '还没测';
      return '第七页最上面浮着几行小字，是它替你记的账：已通关 ' + clearedArr(s).filter(Boolean).length + ' / 12 夜，死过 ' + (s.stats.deaths || 0) + ' 次，用过提示 ' + (s.stats.hints || 0) + ' 次，模拟卷' + scoreTxt + '。它照着这些字，把结尾写好了大半——剩下的，由你落笔。';
    }
  };

  /* ══════════════ 交卷与诊断 ══════════════ */
  function finishExam(E, s) {
    if (E.finished) return;
    const X = D.fin.exam;
    let sc = 0; const wrong = [];
    X.qs.forEach(function (q) {
      if (E.ans[q.id] === q.ok) sc += q.pts; else wrong.push(q.id);
    });
    E.finished = true; E.finishAt = Date.now();
    E.firstScore = sc; E.wrongIds = wrong; E.qi = 0; E.reheatActive = false;
    E.reheatDone = wrong.length === 0;
    s.stats.examScore = sc;
    if (sc >= X.passScore) s.stats.examPass = true;
    H.core.addClue('c3_exam');
    H.core.addNote('n_f3_exam');
    H.core.save();
  }
  function fmt(ms) {
    ms = Math.max(0, ms);
    const t = Math.floor(ms / 1000), m = Math.floor(t / 60), sec = t % 60;
    return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
  }
  let timerId = null;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  /* ══════════════ 场景：高考综合模拟卷 ══════════════ */
  H.scenes.f3_exam = function () {
    stopTimer();
    const X = D.fin.exam, s = S();
    let E = examOf(s);
    /* 旧存档兼容：旧规则下“交卷有错题”的卷子，新规则里必须整卷重考 */
    if (E.finished && ((E.wrongIds || []).length > 0 || !E.reheatDone)) {
      delete s.sub.c3exam;
      E = examOf(s);
      H.core.save();
    }
    audio.setMood(E.finished ? 'f3after' : 'f3quiz', { tension: E.finished ? 1 : 2 });
    const TOTAL = (X.minutes || 75) * 60 * 1000;

    function shell(inner, cls) {
      U.setScene('exam',
        '<div class="scene scene-f3exam ' + (cls || '') + '">' +
          '<div class="fexam-wrap" id="fexamWrap">' + inner + '</div>' +
        '</div>');
    }

    /* ── 答题界面 ── */
    function renderRun() {
      const idx = Math.max(0, Math.min(X.qs.length - 1, E.i | 0));
      const q = X.qs[idx];
      const sel = E.ans[q.id];
      const dots = X.qs.map(function (qq, k) {
        const done = E.ans[qq.id] !== undefined;
        return '<i class="' + (k === idx ? 'cur' : (done ? 'done' : '')) + '"></i>';
      }).join('');
      const opts = q.opts.map(function (t, k) {
        return '<button class="fe-opt' + (sel === k ? ' sel' : '') + '" data-k="' + k + '" type="button"><span class="fe-l">' + 'ABCD'[k] + '</span><span class="fe-t">' + t + '</span></button>';
      }).join('');
      const html =
        '<div class="fe-top">' +
          '<div class="fe-top-l"><div class="fe-kicker">' + X.kicker + '</div><div class="fe-title">' + X.title + '</div></div>' +
          '<div class="fe-top-r"><div class="fe-timer" id="feTimer">' + fmt(TOTAL - (Date.now() - E.startedAt)) + '</div><div class="fe-timer-lab">剩余 75:00</div></div>' +
        '</div>' +
        '<div class="fe-bar"><div class="fe-prog">第 <b>' + (idx + 1) + '</b> / ' + X.qs.length + ' 题 <span class="fe-dots">' + dots + '</span></div><div class="fe-score-live">本卷满分 100 · 每题提交即判，错一题就从头再来</div></div>' +
        '<div class="fe-card" id="feCard">' +
          '<div class="fe-modhead"><span class="fe-mod">' + q.mod + '</span><em>' + q.pts + ' 分</em><small>' + (X.modules.filter(function (m) { return m.name === q.mod; })[0] || {}).desc + '</small></div>' +
          '<div class="fe-q">' + q.q + '</div>' +
          '<div class="fe-opts" id="feOpts">' + opts + '</div>' +
          '<div class="fe-foot"><small id="feTip">' + (sel === undefined ? '先选一个选项，再点「' + (idx === X.qs.length - 1 ? '交卷' : '下一题') + '」。' : '已选 ' + 'ABCD'[sel] + '，提交前还能改；点「' + (idx === X.qs.length - 1 ? '交卷' : '下一题') + '」就算交定，答错即死。') + '</small>' +
          '<button class="btn primary fe-next" id="feNext" type="button"' + (sel === undefined ? ' disabled' : '') + '>' + (idx === X.qs.length - 1 ? '交卷 · 看诊断' : '下一题 →') + '</button></div>' +
        '</div>' +
        '<div class="fe-note">中途退出会从这一题接着计时；手记里已存下这一夜的进度。</div>';
      shell(html, 'is-run');

      $$('.fe-opt', $('#feOpts')).forEach(function (b) {
        b.addEventListener('click', function () {
          const k = Number(b.getAttribute('data-k'));
          E.ans[q.id] = k; H.core.save();
          $$('.fe-opt', $('#feOpts')).forEach(function (x) { x.classList.toggle('sel', x === b); });
          const nx = $('#feNext'); if (nx) nx.disabled = false;
          const tip = $('#feTip'); if (tip) tip.textContent = '已选 ' + 'ABCD'[k] + '，提交前还能改；点「' + (idx === X.qs.length - 1 ? '交卷' : '下一题') + '」就算交定，答错即死。';
          audio.sfx('ui'); H.core.guideMark('f3exam'); H.core.guideSync();
        });
      });
      const nx = $('#feNext');
      if (nx) nx.addEventListener('click', function () {
        if (nx.dataset.locked) return;
        const pick = E.ans[q.id];
        if (pick === undefined) { U.toast('先选一个选项。'); return; }
        /* 提交即判：答错就是死，本章从头重来 */
        if (pick !== q.ok) {
          nx.dataset.locked = '1';
          audio.sfx('wrong'); U.shake($('#feCard'), 'shake-hard');
          const cause = '模拟卷第 ' + (idx + 1) + ' 题（' + q.mod + '），你选了 ' + 'ABCD'[pick] + '。';
          const lesson = 'ABCD'[q.ok] + '。' + q.why + ' ' + q.reheat;
          if (H.core && H.core.dieQuiz) H.core.dieQuiz(11, cause, lesson);
          return;
        }
        nx.dataset.locked = '1';
        audio.sfx('ui');
        if (idx < X.qs.length - 1) { E.i = idx + 1; H.core.save(); renderRun(); }
        else {
          finishExam(E, S());
          audio.sfx('page'); U.flash('amber');
          renderResult();
        }
      });
      H.core.guideSync();
    }

    /* ── 结果 + 诊断 ── */
    function renderResult() {
      const sc = E.firstScore || 0;
      const pass = sc >= X.passScore;
      const rows = X.modules.map(function (m) {
        const qs = X.qs.filter(function (q) { return q.mod === m.name; });
        const full = qs.reduce(function (a, q) { return a + q.pts; }, 0);
        const got = qs.reduce(function (a, q) { return a + (E.ans[q.id] === q.ok ? q.pts : 0); }, 0);
        return '<div class="fe-modrow"><span>' + m.name + '</span><b>' + got + ' / ' + full + '</b><small>' + m.desc + '</small></div>';
      }).join('');
      const wrongQs = (E.wrongIds || []).map(function (id) { return X.qs.filter(function (q) { return q.id === id; })[0]; }).filter(Boolean);
      const wrongHtml = wrongQs.length ? wrongQs.map(function (q) {
        const pick = E.ans[q.id];
        return '<div class="fe-wrong"><div class="fe-wrong-h"><b>' + q.mod + ' · ' + q.pts + ' 分题</b><span>你的答案：' + (pick === undefined ? '未作答' : 'ABCD'[pick]) + '　正确答案：' + 'ABCD'[q.ok] + '</span></div>' +
          '<div class="fe-wrong-q">' + q.q + '</div>' +
          '<p>' + q.why + '</p>' +
          '<p class="fe-reheat-tip"><em>要点</em>' + q.reheat + '</p></div>';
      }).join('') : '<div class="fe-nowrong">十二题全对，一道错题都没有。第七页的背面，正对着你慢慢翻开。</div>';
      const btn = '<button class="btn primary" id="feToMap" type="button">翻开知识地图 →</button>';
      const html =
        '<div class="fe-top">' +
          '<div class="fe-top-l"><div class="fe-kicker">' + X.kicker + '</div><div class="fe-title">交卷 · 全卷判定</div></div>' +
          '<div class="fe-top-r"><div class="fe-timer done" id="feTimer">' + sc + '</div><div class="fe-timer-lab">卷面得分 / 100</div></div>' +
        '</div>' +
        '<div class="fe-result ' + (pass ? 'pass' : 'fail') + '">' +
          '<div class="fe-result-head"><b>' + (pass ? '整卷全对，过了 ' + X.passScore + ' 分线' : '还没到 ' + X.passScore + ' 分线') + '</b>' +
            '<span>' + (pass ? '十二题没有一题选错——炉前多出一条隐藏的路。' : '这张卷子要的是全对；回到终章开头，再来一遍。') + '</span></div>' +
          '<div class="fe-mods">' + rows + '</div>' +
          '<div class="fe-diagnosis"><div class="fe-diag-h">全卷复盘 · 错题 ' + wrongQs.length + ' 题' + (E.reheatDone ? '（整卷全对）' : '') + '</div>' + wrongHtml + '</div>' +
          '<div class="fe-foot"><small>诊断完毕。去看看这十二夜连成的那条线。</small>' + btn + '</div>' +
        '</div>';
      shell(html, 'is-result');
      const mp = $('#feToMap');
      if (mp) mp.addEventListener('click', function () { audio.sfx('page'); H.core.enterStep('f3_map'); });
      H.core.guideSync();
    }

    if (!E.finished) {
      renderRun();
      timerId = setInterval(function () {
        if (S().step !== 'f3_exam') { stopTimer(); return; }
        const cur = examOf(S());
        if (cur.finished) { stopTimer(); return; }
        const left = TOTAL - (Date.now() - cur.startedAt);
        const el = $('#feTimer');
        if (el) el.textContent = fmt(left);
        if (left <= 0) {
          stopTimer();
          if (H.core && H.core.dieQuiz) H.core.dieQuiz(11, '时间到了，卷子没写完。', '这卷没有第二次机会：每题想清楚再提交，整卷全对才算过关。');
        }
      }, 500);
    } else {
      renderResult();
    }
  };

  /* ══════════════ 场景：知识地图 ══════════════ */
  H.scenes.f3_map = function () {
    const M = D.fin.map, s = S();
    audio.setMood('f3dawn', { tension: 1 });
    const cl = clearedArr(s);
    const E = (s.sub && s.sub.c3exam) || null;
    const nodes = M.nodes.map(function (n, i) {
      const on = !!cl[i];
      return '<div class="fmap-node' + (on ? ' on' : '') + (i === 11 ? ' fin' : '') + '">' +
        '<i>' + (on ? '✓' : (i === 0 ? '序' : (i === 11 ? '终' : i))) + '</i>' +
        '<div class="fmap-body"><b>' + n.n + ' · 《' + n.title + '》</b>' +
        '<span class="fmap-tags">' + n.tags.map(function (t) { return '<em>' + t + '</em>'; }).join('') + '</span>' +
        '<p>' + n.line + '</p></div></div>';
    }).join('');
    const ex = (E && E.finished)
      ? '<div class="fmap-exam">综合模拟卷：<b>' + E.firstScore + ' / 100</b> · 整卷全对</div>'
      : '<div class="fmap-exam">综合模拟卷：尚未作答</div>';
    const exMap = M.examMap.map(function (x) { return '<span><b>' + x.mod + '</b>' + x.ch + '</span>'; }).join('');
    U.setScene('map',
      '<div class="scene scene-f3map">' +
        '<div class="fmap-wrap">' +
          '<div class="fmap-head">' +
            '<div class="fmap-kicker">' + M.kicker + '</div>' +
            '<h2 class="fmap-title">' + M.title + '</h2>' +
            '<p class="fmap-sub">' + M.sub + '</p>' +
            ex +
          '</div>' +
          '<div class="fmap-grid">' + nodes + '</div>' +
          '<div class="fmap-exam-map"><div class="fmap-em-h">模拟卷六个模块，各落在哪几夜</div>' + exMap + '</div>' +
          '<div class="fmap-foot"><button class="btn primary" id="fmapGo" type="button">走到炉前，落最后一笔 →</button><small>手记与线索不会丢；之后可以回标题重看任意一夜。</small></div>' +
        '</div>' +
      '</div>');
    $('#fmapGo').addEventListener('click', function () { audio.sfx('page'); H.core.enterStep('f3_choice'); });
    H.core.guideSync();
  };

  /* ══════════════ 引导 ══════════════ */
  H.guides.push(function (s, g, blocked) {
    if (s.step === 'f3_exam') {
      const E = examOf(s);
      if (E.finished) {
        if (g.seen.f3exam2 || blocked) return null;
        return { key: 'f3exam2', target: '#feToMap', text: '卷子过了。点「翻开知识地图」看十二夜连成的那条线。' };
      }
      if (g.seen.f3exam || blocked) return null;
      return { key: 'f3exam', target: '#feOpts .fe-opt', text: '先点一个选项，再点右下角的「下一题」提交。75 分钟计时在走；答错即死，终章要从头再来——想清楚再交。' };
    }
    if (s.step === 'f3_map') {
      if (g.seen.f3map || blocked) return null;
      return { key: 'f3map', target: '#fmapGo', text: '金色的是已通关的夜，灰着的可以回标题重看。看够了，就走到炉前落最后一笔。' };
    }
    return undefined;
  });
})();
