/* 主线任务引擎（c19）
 * 职责：
 *  1) 按存档状态（S.step / S.sub / S.flags / S.ruleMatched / S.gate）实时推导「主线目标 → 当前步骤 → 进度 → 下一步方向」；
 *     不把进度单独存进 S.sub（各章脚本会清空 S.sub），只在 S.q 里存已触发的揭示 / 反应与最近一次快照；
 *  2) 渲染顶部主线任务条 #qbar；步骤切换时 toast「主线任务更新」；实验 / 夜规配对成功弹出非阻塞揭示条 #qReveal；
 *  3) 提供手记「任务 / 人物 / 反应」三页的 HTML（ui.js 的 renderBook 调用）；
 *  4) 死亡重来 / 重走本章时由 resetChapter 清掉本章的揭示记录（进度随 S.sub 自动回退）。
 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data || {};
  const U = H.ui || {};
  const Q = H.quest = {};
  const V = D.questVersion || 'c19';
  let ready = false, last = null, revealT = null, flashT = null;

  function $(s) { return document.querySelector(s); }
  function arr(x) { return Array.isArray(x) ? x : []; }
  function num(x) { return Number(x) || 0; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function cut(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  function ensureQ(S) {
    if (!S.q || typeof S.q !== 'object') S.q = {};
    const q = S.q;
    if (!q.labs || typeof q.labs !== 'object') q.labs = {};
    if (!q.reacts || typeof q.reacts !== 'object') q.reacts = {};
    if (!q.v) q.v = V;
    return q;
  }

  /* ───────── 完成状态 ───────── */
  function chDone(S, ch) {
    const f = (S && S.flags) || {};
    if (ch === 0) return !!f.p0Done;
    if (ch === 1) return !!(f.ch1Done || S.step === 'done' || (S.sub && S.sub.end === 'done'));
    if (ch === 2) return !!f.c2Done;
    if (ch >= 3 && ch <= 10) return !!(f.chDone && f.chDone[ch]);
    if (ch === 11) return !!f.finalDone;
    return false;
  }
  function completedList(S) {
    const out = [];
    for (let ch = 0; ch <= 11; ch++) if (chDone(S, ch)) out.push(ch);
    return out;
  }
  function chapterMeta(ch) {
    const c = (D.chapters || [])[ch] || {};
    return { night: c.night || '', title: c.title || '', en: c.en || '' };
  }
  function chapterStartStep(ch) {
    if (ch === 0) return 'p0_intro';
    if (ch === 1) return 'ch1_card';
    if (ch === 2) return 'c2_card';
    if (ch >= 3 && ch <= 10) return 'x' + ch + '_card';
    return 'f3_card';
  }

  /* ───────── 步骤 → 章 ───────── */
  function chapterOf(S, step) {
    if (/^p0_/.test(step)) return 0;
    if (step === 'ch1_card' || /^(prologue|explore|rule|hold|lock|safe1|window|safe2|cu|bossIntro|boss|bossEnd|quiz|ending|hook|done)$/.test(step)) return 1;
    if (/^c2_/.test(step)) return 2;
    const m = /^x(\d+)_/.exec(step); if (m) return clamp(Number(m[1]) || 3, 3, 10);
    if (/^f3_/.test(step)) return 11;
    if (step === 'title' || !step) { const c = Number(S.chapter); return (c >= 0 && c <= 11) ? c : 0; }
    const c = Number(S.chapter); return (c >= 0 && c <= 11) ? c : 0;
  }

  /* ══════════════ 各章推导 ══════════════ */
  const ORD0 = ['p0_intro', 'p0_explore', 'p0_lab', 'p0_end'];
  const ORD1 = ['ch1_card', 'prologue', 'explore', 'rule', 'hold', 'lock', 'safe1', 'window', 'safe2', 'cu', 'bossIntro', 'boss', 'bossEnd', 'quiz', 'ending', 'hook', 'done'];
  const ORD2 = ['c2_card', 'c2_intro', 'c2_village', 'c2_talk', 'c2_well', 'c2_powder', 'c2_clog', 'c2_peak', 'c2_bossintro', 'c2_boss', 'c2_after', 'c2_quiz', 'c2_ending', 'c2_hook', 'c2_end'];
  const ORD11 = ['f3_card', 'f3_intro', 'f3_hall', 'f3_deduce', 'f3_fe', 'f3_burn', 'f3_cell', 'f3_peak', 'f3_bossintro', 'f3_boss', 'f3_after', 'f3_quiz', 'f3_exam', 'f3_map', 'f3_choice', 'f3_ending', 'f3_staff', 'f3_end'];

  function det0(S) {
    const st = S.step || 'p0_intro';
    const p0 = S.sub.p0 || {};
    const gate = arr(p0.gate).length;
    const lab = p0.lab || {};
    const stage = clamp(num(lab.stage), 0, 3);
    const d = { ch: 0, id: st, step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    if (st === 'p0_intro') {
      d.step = '听小燧把话说完'; d.next = '先看清三足屋（细看发光的标记）';
    } else if (st === 'p0_explore') {
      d.step = '勘查三足屋：细看三处发光的标记';
      d.prog = { d: Math.min(gate, 3), t: 3 };
      d.next = '去炉前生火（配出并检验氧气）';
    } else if (st === 'p0_lab') {
      if (stage >= 3) { d.step = '听小燧把话说完'; d.prog = { d: 3, t: 3 }; d.next = '带上小燧，去熄炉巷'; }
      else {
        d.step = '炉前实验：配出并检验氧气';
        d.prog = { d: stage, t: 3 };
        d.next = ['挑能放出氧气的液体', '挑能当引子的黑色粉末', '用带火星的木条检验'][stage] || '';
      }
    } else {
      d.step = '带上小燧，去熄炉巷'; d.next = '进入第一章《生锈的守门人》'; d.done = true;
      d.prog = { d: 3, t: 3 };
    }
    d.steps = [
      { t: '勘查三足屋（细看三处标记）', d: st !== 'p0_intro' && st !== 'p0_explore' ? true : gate >= 3 },
      { t: '炉前配出并检验氧气', d: st === 'p0_end' || stage >= 3 },
      { t: '听小燧说完，带上它出发', d: st === 'p0_end' || chDone(S, 0) }
    ];
    return d;
  }

  function det1(S) {
    const st = S.step || 'ch1_card';
    const o = ORD1.indexOf(st);
    const past = function (n) { const i = ORD1.indexOf(n); return i >= 0 && o > i; };
    const sub = S.sub || {};
    const gate = arr(S.gate).length;
    const rm = arr(S.ruleMatched).length;
    const holdDone = sub.hold === 'done';
    const lockSolved = sub.lock === 'solved';
    const winSolved = sub.win === 'choice' || sub.win === 'outro';
    const cuSolved = sub.cu === 'solved';
    const B = sub.boss;
    const ph = clamp(B ? (B.out ? 3 : num(B.p)) : 0, 0, 3);
    const lit = sub.quiz && arr(sub.quiz.lit) ? arr(sub.quiz.lit).filter(Boolean).length : 0;
    const d = { ch: 1, id: st, step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    if (st === 'ch1_card') { d.step = '推门进入熄炉巷'; d.next = '听清门里的声音（别应它）'; }
    else if (st === 'prologue') { d.step = '听清门里的声音，别应它'; d.next = '勘查熄炉巷：细看三处异常'; }
    else if (st === 'explore') { d.step = '勘查熄炉巷：细看三处异常'; d.prog = { d: Math.min(gate, 3), t: 3 }; d.next = '檐下看夜规牌：把四条夜规配成对'; }
    else if (st === 'rule') { d.step = '对照夜规：把四条规矩配成对'; d.prog = { d: rm, t: 4 }; d.next = rm >= 4 ? '屏住呼吸，靠近铜锁' : '再配对 ' + (4 - rm) + ' 条夜规，铜锁才肯认你'; }
    else if (st === 'hold') { d.step = '屏住呼吸，靠近铜锁'; d.prog = { d: holdDone ? 1 : 0, t: 1 }; d.next = '用酸洗掉锁上的铜绿'; }
    else if (st === 'lock') { d.step = lockSolved ? '铜绿化了，看清锁面的刻字' : '用酸洗掉铜锁上的铜绿（短擦即冲）'; d.prog = { d: lockSolved ? 1 : 0, t: 1 }; d.next = '退回守夜棚，听小燧说铜绿'; }
    else if (st === 'safe1') { d.step = '守在守夜棚，听小燧讲铜绿的来历'; d.next = '去窗边看玻璃上的血手印'; }
    else if (st === 'window') {
      d.prog = { d: winSolved ? 1 : 0, t: 1 };
      if (!winSolved) { d.step = '窗上显形：找出能与 Fe³⁺ 显血红的试剂'; d.next = '在四瓶试剂里选一瓶喷上去'; }
      else if (sub.win === 'outro') { d.step = '看玻璃上的字渗完'; d.next = '退回守夜棚'; }
      else { d.step = '按第四条夜规回应它：盯住倒影，别回头'; d.next = '盯住玻璃里的倒影，绝不回头'; }
    }
    else if (st === 'safe2') { d.step = '退回守夜棚：把第四条夜规改过来'; d.next = '去听名门，念出守夜人的真名'; }
    else if (st === 'cu') { d.step = cuSolved ? '听名门认出“顾长庚”' : '在听名门铁牌上显出真名'; d.prog = { d: cuSolved ? 1 : 0, t: 1 }; d.next = '念出真名，推开内门'; }
    else if (st === 'bossIntro') { d.step = '对着听名门念出真名'; d.next = '击破铜锈守门人（锈甲 / 铜封 / 红雾）'; }
    else if (st === 'boss') { d.step = '击破铜锈守门人'; d.prog = { d: ph, t: 3 }; d.next = '扶住顾伯，准备点回魂灯'; }
    else if (st === 'bossEnd') { d.step = '扶住顾伯，听他把话说完'; d.next = '盘膝坐下，点亮三盏回魂灯'; }
    else if (st === 'quiz') { d.step = '点亮三盏回魂灯（回魂三问）'; d.prog = { d: lit, t: 3 }; d.next = '等熄炉巷的雨停'; }
    else if (st === 'ending') { d.step = '等熄炉巷的雨停'; d.next = '看手记自己翻到第七页'; }
    else if (st === 'hook') { d.step = '听门外的新托付'; d.next = '合上手记，结束第一夜'; }
    else { d.step = '第一夜已收束 · 第七页翻到白垩村'; d.next = '前往第二章《哑掉的石灰窑》'; d.done = true; d.prog = { d: 3, t: 3 }; }
    d.steps = [
      { t: '勘查巷子、把四条夜规配成对', d: past('rule') || (st === 'rule' && rm >= 4) },
      { t: '屏息开锁，用酸洗掉铜绿', d: past('lock') || (st === 'lock' && lockSolved) },
      { t: '窗上显形，退回守夜棚改夜规', d: past('safe2') || (st === 'window' && winSolved) },
      { t: '听名门铁牌显出真名', d: past('cu') || (st === 'cu' && cuSolved) },
      { t: '击破铜锈守门人（三相）', d: past('boss') || (st === 'boss' && B && B.out) },
      { t: '点三盏回魂灯，听第七页的下一页', d: chDone(S, 1) || past('hook') }
    ];
    return d;
  }

  function det2(S) {
    const st = S.step || 'c2_card';
    const o = ORD2.indexOf(st);
    const past = function (n) { const i = ORD2.indexOf(n); return i >= 0 && o > i; };
    const sub = S.sub || {};
    const c2 = sub.c2 || {};
    const gate = arr(c2.gate).length;
    const labs = c2.labs || {};
    function lst(slot) {
      const cfg = (D.c2 && D.c2[slot]) || { steps: [] };
      const tot = arr(cfg.steps).length || 1;
      const L = labs[slot] || {};
      return { d: clamp(Math.max(num(L.stage), arr(L.solved).filter(Boolean).length), 0, tot), t: tot };
    }
    const B = sub.c2boss;
    const ph = clamp(B ? (B.out ? 3 : num(B.p)) : 0, 0, 3);
    const lit = sub.c2quiz && arr(sub.c2quiz.lit) ? arr(sub.c2quiz.lit).filter(Boolean).length : 0;
    const d = { ch: 2, id: st, step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    if (st === 'c2_card') { d.step = '第二夜 · 进入白垩村'; d.next = '看清那口哑了三天的窑'; }
    else if (st === 'c2_intro') { d.step = '听小燧说白垩村的怪事'; d.next = '勘查村口：细看四处白灰异样'; }
    else if (st === 'c2_village') { d.step = '勘查白垩村：细看四处异样'; d.prog = { d: Math.min(gate, 4), t: 4 }; d.next = '去窑棚问老秦'; }
    else if (st === 'c2_talk') { d.step = '问老秦：窑为什么哑了三天'; d.next = '查井水、三罐白粉和堵死的窑道'; }
    else if (st === 'c2_well') { d.step = '查井水：这水为什么发涩'; d.prog = lst('well'); d.next = '查窑棚三罐白粉'; }
    else if (st === 'c2_powder') { d.step = '查三罐白粉：哪罐是生石灰'; d.prog = lst('powder'); d.next = '查堵死窑道的硬壳'; }
    else if (st === 'c2_clog') {
      d.prog = lst('clog');
      const doneClog = d.prog.d >= d.prog.t;
      d.step = doneClog ? '硬壳溶了，窑道通了' : '查窑道：硬壳是什么、怎么溶';
      d.next = doneClog ? '听窑膛里的动静（别回头）' : '配酸溶掉硬壳，别伤窑壁';
    }
    else if (st === 'c2_peak') { d.step = '听窑膛里的动静（别回头）'; d.next = '看清窑母的壳'; }
    else if (st === 'c2_bossintro') { d.step = '看清窑母的壳（白垩壳 / 生石灰心 / 碱雾）'; d.next = '击破窑母'; }
    else if (st === 'c2_boss') { d.step = '击破窑母'; d.prog = { d: ph, t: 3 }; d.next = '听老秦说三根香炉脚'; }
    else if (st === 'c2_after') { d.step = '听老秦说三根香炉脚和第七页'; d.next = '在窑棚点亮三盏窑灯'; }
    else if (st === 'c2_quiz') { d.step = '点亮三盏窑灯（窑棚考卷）'; d.prog = { d: lit, t: 3 }; d.next = '看白垩村天亮'; }
    else if (st === 'c2_ending') { d.step = '看白垩村天亮'; d.next = '回三足屋门口'; }
    else if (st === 'c2_hook') { d.step = '听冷炉底下的三声叩响'; d.next = '结束第二夜'; }
    else { d.step = '第二夜已收束 · 三足还缺一只脚'; d.next = '进入第三章《酸雾高地》'; d.done = true; d.prog = { d: 3, t: 3 }; }
    const clog = lst('clog');
    d.steps = [
      { t: '勘查白垩村，问清老秦的窑规', d: past('c2_talk') || (st === 'c2_talk' && !!(c2.talkDone)) },
      { t: '查清井水、白粉、窑道三组实验', d: past('c2_clog') || (st === 'c2_clog' && clog.d >= clog.t) },
      { t: '撑过窑膛里的窑母（别回头）', d: past('c2_peak') },
      { t: '击破窑母（三层壳）', d: past('c2_boss') || (st === 'c2_boss' && B && B.out) },
      { t: '点亮三盏窑灯，看白垩村天亮', d: chDone(S, 2) || past('c2_hook') }
    ];
    return d;
  }

  const GKEYS = ['card', 'intro', 'hall', 'l0', 'l1', 'l2', 'peak', 'bintro', 'boss', 'after', 'end', 'fin'];
  function detG(ch, S) {
    const g = (D.g || {})[ch] || {};
    const QG = (D.questG || {})[ch] || {};
    const st = S.step || ('x' + ch + '_card');
    const pre = 'x' + ch + '_';
    let key = st.indexOf(pre) === 0 ? st.slice(pre.length) : 'card';
    if (/^l[0-2]$/.test(key) === false && GKEYS.indexOf(key) < 0) key = 'card';
    const idx = GKEYS.indexOf(key);
    const xs = (S.sub && S.sub['x' + ch]) || {};
    const gate = arr(xs.gate).length;
    const need = (g.hall && g.hall.need) || 4;
    const labs = xs.labs || {};
    function labPr(i) {
      const cfg = (g.labs && g.labs[i]) || { steps: [], title: '' };
      const tot = arr(cfg.steps).length || 1;
      const L = labs['l' + i] || {};
      return { d: clamp(Math.max(num(L.stage), arr(L.solved).filter(Boolean).length), 0, tot), t: tot, title: cfg.title || ('实验 ' + (i + 1)) };
    }
    const B = S.sub && S.sub['x' + ch + 'boss'];
    const ph = clamp(B ? (B.out ? 3 : num(B.p)) : 0, 0, 3);
    const nextCh = (D.chapters || [])[ch + 1] || null;
    const d = { ch: ch, id: st, step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    if (key === 'card') { d.step = '进入' + ((g.card && g.card.title) || '这一夜'); d.next = (g.card && g.card.btn) || '推门进去'; }
    else if (key === 'intro') { d.step = QG.intro || '听清这里的怪事'; d.next = '勘查现场：细看 ' + need + ' 处'; }
    else if (key === 'hall') {
      d.step = QG.hall || '勘查现场';
      d.prog = { d: Math.min(gate, need), t: need };
      d.next = gate >= need ? ((g.hall && g.hall.btn) || '去做三组实验') : '再细看 ' + (need - gate) + ' 处';
    }
    else if (/^l[0-2]$/.test(key)) {
      const i = Number(key[1]);
      const pr = labPr(i);
      d.step = '实验：' + pr.title;
      d.prog = { d: pr.d, t: pr.t };
      const doneLab = pr.d >= pr.t;
      if (i < 2) { const nx = labPr(i + 1); d.next = (doneLab ? '下一组：' : '做完这组，接着：') + nx.title; }
      else d.next = doneLab ? (QG.peak || '去听下一处动静') : '做完这组，去听下一处动静';
    }
    else if (key === 'peak') { d.step = QG.peak || '别照它说的做'; d.next = QG.bintro || '看清它现形'; }
    else if (key === 'bintro') { d.step = QG.bintro || '看清它的相'; d.next = QG.boss || '击破它'; }
    else if (key === 'boss') { d.step = QG.boss || '击破它'; d.prog = { d: ph, t: 3 }; d.next = QG.after || '听余波里的话'; }
    else if (key === 'after') { d.step = QG.after || '听余波里的话'; d.next = QG.end || '等天亮'; }
    else if (key === 'end') { d.step = QG.end || '等天亮'; d.next = '看本章完成卡'; }
    else {
      d.step = '《' + ((g.card && g.card.title) || '本章') + '》已收束';
      d.next = nextCh ? ('前往' + (nextCh.night || '') + '《' + (nextCh.title || '') + '》') : '进入终章《第七页 · 最后一夜》';
      d.done = true; d.prog = { d: 3, t: 3 };
    }
    const l2 = labPr(2);
    d.steps = [
      { t: '勘查现场，细看 ' + need + ' 处', d: idx > GKEYS.indexOf('hall') || (key === 'hall' && gate >= need) },
      { t: '做完三组化学实验', d: idx > GKEYS.indexOf('l2') || (key === 'l2' && l2.d >= l2.t) },
      { t: '撑过峰值名场面', d: idx > GKEYS.indexOf('peak') },
      { t: '击破 Boss（三相）', d: idx > GKEYS.indexOf('boss') || (key === 'boss' && B && B.out) },
      { t: '听完余波与结局，拿满手记', d: chDone(S, ch) || idx >= GKEYS.indexOf('fin') }
    ];
    return d;
  }

  function detF3(S) {
    const st = S.step || 'f3_card';
    const o = ORD11.indexOf(st);
    const past = function (n) { const i = ORD11.indexOf(n); return i >= 0 && o > i; };
    const sub = S.sub || {};
    const f3 = sub.f3 || {};
    const gate = arr(f3.gate).length;
    const labs = f3.labs || {};
    function labPr(slot) {
      const cfg = (D.f3 && D.f3[slot]) || { steps: [], title: '' };
      const tot = arr(cfg.steps).length || 1;
      const L = labs[slot] || {};
      return { d: clamp(Math.max(num(L.stage), arr(L.solved).filter(Boolean).length), 0, tot), t: tot, title: cfg.title || '' };
    }
    const B = sub.c3boss;
    const ph = clamp(B ? (B.out ? 3 : num(B.p)) : 0, 0, 3);
    const lit = sub.c3quiz && arr(sub.c3quiz.lit) ? arr(sub.c3quiz.lit).filter(Boolean).length : 0;
    const E = sub.c3exam || null;
    const clearedN = (H.fin && H.fin.cleared) ? H.fin.cleared(S).filter(Boolean).length : 0;
    const d = { ch: 11, id: st, step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    if (st === 'f3_card') { d.step = '终章 · 走进三足屋地底'; d.next = '听小燧最后一句话'; }
    else if (st === 'f3_intro') { d.step = '听小燧把话说完（先别喊她的名字）'; d.next = '勘查地炉大厅：看全五处关键'; }
    else if (st === 'f3_hall') { d.step = '勘查地炉大厅：看全五处关键'; d.prog = { d: Math.min(gate, 5), t: 5 }; d.next = gate >= 5 ? '推演三只脚各管哪一桩' : '再看 ' + (5 - gate) + ' 处'; }
    else if (st === 'f3_deduce') { const p = labPr('deduce'); d.step = '推演：' + p.title; d.prog = p; d.next = '验炉底锈水：Fe³⁺ 的检验'; }
    else if (st === 'f3_fe') { const p = labPr('fe'); d.step = '实验：' + p.title; d.prog = p; d.next = '看火要凑齐哪三样'; }
    else if (st === 'f3_burn') { const p = labPr('burn'); d.step = '实验：' + p.title; d.prog = p; d.next = '给空脚接一条回路'; }
    else if (st === 'f3_cell') { const p = labPr('cell'); d.step = '实验：' + p.title; d.prog = p; d.next = '三足接上了，抬头看倒悬灶膛'; }
    else if (st === 'f3_peak') { d.step = '别照炉底倒影的动作走'; d.next = '看清“三缺”的来历'; }
    else if (st === 'f3_bossintro') { d.step = '看清三缺（锈名相 / 冷火相 / 炉心相）'; d.next = '击破三缺'; }
    else if (st === 'f3_boss') { d.step = '击破三缺'; d.prog = { d: ph, t: 3 }; d.next = '听顾伯把话说完'; }
    else if (st === 'f3_after') { d.step = '听完顾伯的话，认出小燧的真名'; d.next = '点亮门、窑、炉三盏灯'; }
    else if (st === 'f3_quiz') { d.step = '点亮门、窑、炉三盏灯（终局三问）'; d.prog = { d: lit, t: 3 }; d.next = '完成终局模拟卷'; }
    else if (st === 'f3_exam') {
      if (E && E.finished) {
        d.step = '终局模拟卷：' + (E.reheatDone ? '全对通过' : '回炉重做错题');
        d.prog = { d: 12, t: 12 };
        d.next = E.reheatDone ? '去点亮十二夜地图' : '把错题回炉，直到整卷全对';
      } else {
        const i = clamp(E ? num(E.i) : 0, 0, 12);
        d.step = '终局模拟卷：十二题（75 分钟）';
        d.prog = { d: i, t: 12 };
        d.next = '答完十二题交卷';
      }
    }
    else if (st === 'f3_map') { d.step = '点亮十二夜地图的十一处灯火'; d.prog = { d: clearedN, t: 12 }; d.next = '在炉前写下最后一页的选择'; }
    else if (st === 'f3_choice') { d.step = '在炉前写下最后一页的选择'; d.next = '看第七页的结局'; }
    else if (st === 'f3_ending') { d.step = '看完第七页的最后一页'; d.next = '看十二夜的名单'; }
    else if (st === 'f3_staff') { d.step = '看完十二夜的名单'; d.next = '收好这一夜的手记'; }
    else { d.step = '十二夜 · 已通关'; d.next = '可回标题重玩任意章节'; d.done = true; d.prog = { d: 3, t: 3 }; }
    const cell = labPr('cell');
    d.steps = [
      { t: '勘查大厅，做完四组推演与实验', d: past('f3_cell') || (st === 'f3_cell' && cell.d >= cell.t) },
      { t: '撑过倒悬灶膛（别照倒影动）', d: past('f3_peak') },
      { t: '击破三缺（三相）', d: past('f3_boss') || (st === 'f3_boss' && B && B.out) },
      { t: '点三盏灯、答完整卷、走完地图', d: past('f3_map') || (st === 'f3_choice') || (st === 'f3_map' && clearedN >= 12) || chDone(S, 11) },
      { t: '写下结局，看完十二夜名单', d: chDone(S, 11) || past('f3_staff') }
    ];
    return d;
  }

  function detect(S) {
    const step = String((S && S.step) || 'title');
    const ch = chapterOf(S, step);
    let det = null;
    try {
      if (step === 'title') {
        det = { ch: ch, id: 'title', step: '', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
      } else if (ch === 0) det = det0(S);
      else if (ch === 1) det = det1(S);
      else if (ch === 2) det = det2(S);
      else if (ch >= 3 && ch <= 10) det = detG(ch, S);
      else det = detF3(S);
    } catch (e) { det = null; }
    if (!det) det = { ch: ch, id: step, step: '继续守夜', prog: { d: 0, t: 0 }, next: '', done: false, steps: [] };
    det.ch = ch;
    det.goal = (D.questGoals || {})[ch] || '';
    return det;
  }
  Q.detect = detect;

  /* ══════════════ 实验 / 揭示记录 ══════════════ */
  function lastEq(cfg) { const st = arr(cfg && cfg.steps); const l = st[st.length - 1] || {}; return l.eq || ''; }
  function gLabDone(S, ch, i) {
    const g = ((D.g || {})[ch]) || {}; const cfg = (g.labs || [])[i]; if (!cfg) return false;
    const xs = (S.sub && S.sub['x' + ch]) || {}; const L = (xs.labs || {})['l' + i] || {};
    const tot = arr(cfg.steps).length || 1;
    return Math.max(num(L.stage), arr(L.solved).filter(Boolean).length) >= tot;
  }
  function f3LabDone(S, slot) {
    const cfg = (D.f3 || {})[slot]; if (!cfg) return false;
    const L = (((S.sub && S.sub.f3) || {}).labs || {})[slot] || {};
    const tot = arr(cfg.steps).length || 1;
    return Math.max(num(L.stage), arr(L.solved).filter(Boolean).length) >= tot;
  }
  function c2Labs(S) { return (((S.sub && S.sub.c2) || {}).labs) || {}; }
  function c2LabDone(S, slot) {
    const cfg = (D.c2 || {})[slot]; if (!cfg) return false;
    const L = c2Labs(S)[slot] || {};
    const tot = arr(cfg.steps).length || 1;
    return Math.max(num(L.stage), arr(L.solved).filter(Boolean).length) >= tot;
  }

  const LAB_KEYS = [
    { key: 'p0_lab', ch: 0, done: function (S) { const L = ((S.sub.p0 || {}).lab) || {}; return num(L.stage) >= 3; } },
    { key: 'c1_lock', ch: 1, done: function (S) { return (S.sub || {}).lock === 'solved'; } },
    { key: 'c1_window', ch: 1, done: function (S) { const w = (S.sub || {}).win; return S.step === 'window' && (w === 'choice' || w === 'outro'); } },
    { key: 'c1_cu', ch: 1, done: function (S) { return (S.sub || {}).cu === 'solved'; } },
    { key: 'c2_well', ch: 2, done: function (S) { return c2LabDone(S, 'well'); } },
    { key: 'c2_powder', ch: 2, done: function (S) { return c2LabDone(S, 'powder'); } },
    { key: 'c2_clog', ch: 2, done: function (S) { return c2LabDone(S, 'clog'); } }
  ];
  const REVEAL_EQ = {
    p0_lab: '2H₂O₂ —MnO₂→ 2H₂O + O₂↑　｜　O₂ 使带火星的木条复燃',
    c1_lock: 'Cu₂(OH)₂CO₃ + 4HCl = CuCl₂ + 3H₂O + CO₂↑',
    c1_window: 'Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃（血红色）',
    c1_cu: 'Fe + Cu²⁺ = Fe²⁺ + Cu',
    c2_well: lastEq(D.c2 && D.c2.well),
    c2_powder: lastEq(D.c2 && D.c2.powder),
    c2_clog: lastEq(D.c2 && D.c2.clog)
  };
  Q.REVEAL_EQ = REVEAL_EQ;

  function showReveal(key) {
    const el = document.getElementById('qReveal'); if (!el) return;
    const text = (D.questReveals && D.questReveals[key]) || '';
    const eq = REVEAL_EQ[key] || '';
    if (!text) return;
    el.innerHTML = '<div class="qr-tag">任务揭示 · 实验成了</div><div class="qr-text">' + esc(text) + '</div>' + (eq ? '<div class="qr-eq">' + esc(eq) + '</div>' : '');
    el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
    clearTimeout(revealT);
    revealT = setTimeout(function () { el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); }, 4400);
  }
  Q.reveal = showReveal;

  function pulse() {
    const bar = document.getElementById('qbar'); if (!bar) return;
    bar.classList.remove('flash'); void bar.offsetWidth; bar.classList.add('flash');
    clearTimeout(flashT);
    flashT = setTimeout(function () { bar.classList.remove('flash'); }, 1500);
  }

  /* ══════════════ HUD ══════════════ */
  function renderHud(S, det) {
    const app = document.getElementById('app'); if (!app) return;
    const show = !(S.atTitle || S.step === 'title');
    app.classList.toggle('q-on', show);
    const g = document.getElementById('qGoal'), st = document.getElementById('qStep'),
      pg = document.getElementById('qProg'), nx = document.getElementById('qNext'), main = document.getElementById('qMain');
    if (g) g.textContent = det.goal || '';
    if (st) st.textContent = det.step || '';
    if (pg) {
      if (det.prog && det.prog.t > 0) { pg.textContent = det.prog.d + '/' + det.prog.t; pg.style.display = ''; }
      else { pg.textContent = ''; pg.style.display = 'none'; }
    }
    if (nx) nx.textContent = det.next ? ('下一步：' + det.next) : '';
    if (main) {
      main.title = '主线目标：' + (det.goal || '') + '\n当前步骤：' + (det.step || '') +
        (det.prog && det.prog.t > 0 ? '（' + det.prog.d + '/' + det.prog.t + '）' : '') +
        (det.next ? '\n下一步：' + det.next : '') + '\n（点一下打开手记 · 任务日志）';
    }
  }

  /* ══════════════ 写入存档 + 推进提示 ══════════════ */
  Q.apply = function (S) {
    if (!S) return null;
    const q = ensureQ(S);
    const det = detect(S);
    const newly = [];
    for (let i = 0; i < LAB_KEYS.length; i++) {
      const L = LAB_KEYS[i];
      if (q.labs[L.key]) continue;
      let ok = false;
      try { ok = !!L.done(S); } catch (e) { ok = false; }
      if (ok) { q.labs[L.key] = true; newly.push(L); }
    }
    const key = det.ch + '|' + det.id + '|' + det.prog.d + '/' + det.prog.t;
    const prev = last || { key: '', id: '', ch: det.ch };
    const changed = !prev.key || prev.key !== key;
    const stepChanged = !!(prev.key && prev.id !== det.id);
    const chSwitched = !!(prev.key && prev.ch !== det.ch);
    q.v = V; q.ch = det.ch; q.goal = det.goal || ''; q.id = det.id; q.step = det.step || '';
    q.prog = { d: det.prog.d, t: det.prog.t }; q.next = det.next || ''; q.done = !!det.done;
    q.completed = completedList(S).length;
    if (changed) q.updatedAt = Date.now();
    last = { key: key, id: det.id, ch: det.ch };
    renderHud(S, det);
    if (ready) {
      const quiet = S.atTitle || S.step === 'title' || !!S.deathPending || !!Q._mute;
      if (changed && !quiet) pulse();
      if ((stepChanged || chSwitched) && !quiet) {
        U.toast('<b>主线任务更新</b> · ' + esc(cut(det.step || det.goal, 26)), 2200);
      }
      if (newly.length && !quiet) showReveal(newly[newly.length - 1].key);
    }
    return det;
  };

  Q.sync = function (S) {
    S = S || (U.stateRef && U.stateRef());
    if (!S) return null;
    const det = Q.apply(S);
    if (H.core && H.core.save) H.core.save();
    return det;
  };

  /* 启动 / 读档后的第一次同步：只恢复状态与 HUD，不重放「任务更新」toast 与揭示条 */
  Q.first = function (S) {
    if (!S) return;
    ready = false; last = null;
    Q.apply(S);
    ready = true;
  };

  /* 死亡重来 / 重走本章：清掉本章的揭示与反应记录（进度由 S.sub 重置自然回退） */
  Q.resetChapter = function (S, ch) {
    ch = Number(ch);
    if (S && S.q) {
      const q = ensureQ(S);
      for (let i = 0; i < LAB_KEYS.length; i++) if (LAB_KEYS[i].ch === ch) delete q.labs[LAB_KEYS[i].key];
      if (ch === 1) q.reacts = {};
    }
    last = null;
  };

  /* 夜规配对成功：记录反应 + 追加到 #ruleMsg（不打断操作） */
  Q.ruleReact = function (rid, msgEl) {
    const txt = (D.ruleReact || {})[rid] || '';
    if (!txt) return;
    const S = U.stateRef ? U.stateRef() : null;
    if (S) {
      const q = ensureQ(S);
      if (!q.reacts[rid]) {
        q.reacts[rid] = Date.now();
        if (H.core && H.core.save) { try { H.core.save(); } catch (e) { /* 忽略 */ } }
      }
    }
    if (msgEl) {
      const old = msgEl.querySelector ? msgEl.querySelector('.rule-react') : null;
      if (old && old.parentNode) old.parentNode.removeChild(old);
      const br = document.createElement('br');
      const span = document.createElement('span');
      span.className = 'rule-react';
      span.textContent = txt;
      msgEl.appendChild(br); msgEl.appendChild(span);
    }
  };

  /* ══════════════ 手记 · 任务 / 人物 / 反应 ══════════════ */
  function personShown(p, S) { try { return !!(p && p.when && p.when(S)); } catch (e) { return false; } }

  Q.tabCounts = function (S) {
    if (!S) return { quest: 0, person: 0, react: 0 };
    const q = ensureQ(S);
    const done = completedList(S).length;
    const pn = arr(D.persons).filter(function (p) { return personShown(p, S); }).length;
    const rk = Object.keys(D.ruleReact || {}).filter(function (id) { return q.reacts && q.reacts[id]; }).length;
    const rv = Object.keys(D.questReveals || {}).filter(function (k) { return q.labs && q.labs[k]; }).length;
    return { quest: done, person: pn, react: rk + rv };
  };

  function questTabHtml(S, det) {
    const q = ensureQ(S);
    const meta = chapterMeta(det.ch);
    const prog = det.prog || { d: 0, t: 0 };
    const pct = prog.t > 0 ? Math.round(100 * clamp(prog.d / prog.t, 0, 1)) : 0;
    let html = '';
    html += '<div class="qb-card">' +
      '<div class="qb-kicker">当前主线任务' + (meta.night ? ' · ' + esc(meta.night) + '《' + esc(meta.title) + '》' : '') + '</div>' +
      '<h3 class="qb-goal">' + esc(det.goal || '') + '</h3>' +
      '<div class="qb-row"><span class="qb-lab">当前步骤</span><b>' + esc(det.step || '—') + '</b></div>' +
      (prog.t > 0 ? '<div class="qb-row qb-progrow"><span class="qb-lab">进度</span><b>' + prog.d + ' / ' + prog.t + '</b><div class="qb-bar"><i style="width:' + pct + '%"></i></div></div>' : '') +
      (det.steps && det.steps.length ? '<ul class="qb-checks">' + det.steps.map(function (x) {
        return '<li class="' + (x.d ? 'done' : '') + '"><i>' + (x.d ? '✓' : '○') + '</i><span>' + esc(x.t) + '</span></li>';
      }).join('') + '</ul>' : '') +
      '<div class="qb-next"><span class="qb-lab">下一步方向</span>' + esc(det.next || '继续往前。') + '</div>' +
      (det.done ? '<div class="qb-finished">本章主线已完成 · 手记与线索会带进下一夜</div>' : '') +
      '</div>';
    html += '<div class="book-hint">主线任务会随你的调查、实验与选择自动更新；点屏幕顶部任务条可随时回到这里。</div>';

    const done = completedList(S);
    html += '<div class="book-section-title">任务回顾 · 已完成 ' + done.length + ' / 12</div>';
    if (!done.length) {
      html += '<div class="book-empty">还没有收束的主线。<br>先把眼前这一夜走完，它会被收进这里。</div>';
    } else {
      html += '<div class="qb-hist">' + done.map(function (ch) {
        const c = chapterMeta(ch);
        return '<div class="qb-hist-item"><span class="qb-seal">' + (ch === 11 ? '终' : ch === 0 ? '序' : ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][ch - 1] || ch) + '</span>' +
          '<div><b>' + esc((c.night || '') + '《' + (c.title || '') + '》') + '</b><em>✓ ' + esc((D.questGoals || {})[ch] || '') + '</em></div></div>';
      }).join('') + '</div>';
    }
    return { html: html, foot: '任务会一直更新。' };
  }

  function personTabHtml(S) {
    const all = arr(D.persons);
    const shown = all.filter(function (p) { return personShown(p, S); });
    let html = '<div class="book-section-title">人物 · 已照面 ' + shown.length + ' / ' + all.length + '</div>';
    if (!shown.length) html += '<div class="book-empty">还没遇上什么人。</div>';
    else {
      html += shown.map(function (p) {
        return '<article class="person-card"><div class="pc-head"><b>' + esc(p.name) + '</b><em>' + esc(p.role || '') + '</em></div><p>' + esc(p.desc || '') + '</p></article>';
      }).join('');
    }
    const rest = all.length - shown.length;
    if (rest > 0) html += '<div class="book-hint">还有 ' + rest + ' 位人物没照面。继续往前守夜，他们会自己记到这里。</div>';
    return { html: html, foot: '人记清了，才不认错。' };
  }

  function reactTabHtml(S) {
    const q = ensureQ(S);
    const rr = D.ruleReact || {};
    const qv = D.questReveals || {};
    const rk = Object.keys(rr).filter(function (id) { return q.reacts && q.reacts[id]; });
    const rv = Object.keys(qv).filter(function (k) { return q.labs && q.labs[k]; });
    let html = '';
    html += '<div class="book-section-title">夜规配对反应 · ' + rk.length + ' / ' + Object.keys(rr).length + '</div>';
    if (!rk.length) html += '<div class="book-empty">还没在檐下配对夜规。<br>四条夜规对上四段亲眼所见，它们会自己开口。</div>';
    else {
      html += rk.map(function (id) {
        const r = (D.rules || {})[id] || {};
        return '<article class="react-card"><div class="rc-head"><b>夜规' + (r.n ? '第' + r.n + '条「' + esc(r.title) + '」' : '') + '</b><em>配上了「' + esc(((D.rulePairs || []).filter(function (e) { return e.id === id; })[0] || {}).eTitle || '') + '」</em></div><p>' + esc(rr[id]) + '</p></article>';
      }).join('');
    }
    html += '<div class="book-section-title">实验后的揭示 · ' + rv.length + ' / ' + Object.keys(qv).length + '</div>';
    if (!rv.length) html += '<div class="book-empty">还没把实验做到底。<br>亲手做完一组，现象会自己说话。</div>';
    else {
      html += rv.map(function (k) {
        const RL = { p0_lab: '序章 · 烧杯里的火', c1_lock: '第一章 · 铜锁', c1_window: '第一章 · 窗上显影', c1_cu: '第一章 · 听名门', c2_well: '第二章 · 井水', c2_powder: '第二章 · 三罐白粉', c2_clog: '第二章 · 窑道' };
        return '<article class="react-card"><div class="rc-head"><b>' + esc(RL[k] || '实验成了') + '</b><em>实验成了</em></div><p>' + esc(qv[k]) + '</p>' +
          (REVEAL_EQ[k] ? '<div class="note-eq">' + esc(REVEAL_EQ[k]) + '</div>' : '') + '</article>';
      }).join('');
    }
    return { html: html, foot: '它们说过的话。' };
  }

  Q.bookTab = function (tab, S) {
    if (!S) return { html: '', foot: '' };
    if (tab === 'quest') return questTabHtml(S, detect(S));
    if (tab === 'person') return personTabHtml(S);
    return reactTabHtml(S);
  };

  /* ══════════════ 绑定 ══════════════ */
  function bind() {
    const main = document.getElementById('qMain');
    if (main && !main.dataset.qbound) {
      main.dataset.qbound = '1';
      main.addEventListener('click', function () {
        if (U.openBook) U.openBook('quest');
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
