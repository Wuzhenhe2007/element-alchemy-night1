/* 十二夜完整版 · 章节元数据重排（序章 + 第一至十章 + 终章《第七页 · 最后一夜》）与通用试剂表 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const D = H.data = H.data || {};
  H.art = H.art || {};

  /* 把原本占第 4 位的终章草稿移到第 12 位（索引 11），中间补上第三至第十章 */
  const fin = D.chapters[3] || { id: 3, key: 'f3' };
  fin.id = 11; fin.key = 'f3'; fin.night = '终章';
  fin.title = '第七页 · 最后一夜';
  fin.en = 'FINALE · THE SEVENTH PAGE, THE LAST NIGHT';
  fin.minutes = '约 45 分钟';
  D.chapters.length = 3;
  [
    { id: 3, key: 'x3', night: '第三章', title: '酸雾高地', en: 'CHAPTER THREE · THE ACID MIST RIDGE', minutes: '约 25 分钟' },
    { id: 4, key: 'x4', night: '第四章', title: '银光矿洞', en: 'CHAPTER FOUR · THE SILVER MINE', minutes: '约 25 分钟' },
    { id: 5, key: 'x5', night: '第五章', title: '水晶回廊', en: 'CHAPTER FIVE · THE CRYSTAL GALLERY', minutes: '约 25 分钟' },
    { id: 6, key: 'x6', night: '第六章', title: '永动钟楼', en: 'CHAPTER SIX · THE UNWINDING CLOCKTOWER', minutes: '约 25 分钟' },
    { id: 7, key: 'x7', night: '第七章', title: '无眠盐井', en: 'CHAPTER SEVEN · THE SLEEPLESS SALT WELL', minutes: '约 25 分钟' },
    { id: 8, key: 'x8', night: '第八章', title: '果香温室', en: 'CHAPTER EIGHT · THE FRAGRANT GREENHOUSE', minutes: '约 25 分钟' },
    { id: 9, key: 'x9', night: '第九章', title: '香料地窖', en: 'CHAPTER NINE · THE ATTAR CELLAR', minutes: '约 25 分钟' },
    { id: 10, key: 'x10', night: '第十章', title: '无底净炉塔', en: 'CHAPTER TEN · THE BOTTOMLESS FURNACE TOWER', minutes: '约 30 分钟' }
  ].forEach(function (c) { D.chapters.push(c); });
  D.chapters.push(fin);
  D.g = {};

  Object.assign(D.reagents, {
    Cl2: { name: '氯气', f: 'Cl₂', color: 'yellow', note: '黄绿色、有刺激性气味的有毒气体' },
    SO2: { name: '二氧化硫', f: 'SO₂', color: 'clear', note: '无色、有刺激性气味的气体，易溶于水' },
    NO2: { name: '二氧化氮', f: 'NO₂', color: 'green', note: '红棕色、有刺激性气味的气体' },
    NH3: { name: '氨气', f: 'NH₃', color: 'clear', note: '无色、有刺激性气味，极易溶于水' },
    H2S: { name: '硫化氢', f: 'H₂S', color: 'clear', note: '无色、有臭鸡蛋气味的有毒气体' },
    Br2: { name: '溴水', f: 'Br₂', color: 'yellow', note: '橙黄色溶液，可氧化烯烃与醛' },
    C2H4: { name: '乙烯', f: 'C₂H₄', color: 'clear', note: '无色气体，能使溴水褪色' },
    CH3COOH: { name: '乙酸', f: 'CH₃COOH', color: 'clear', note: '无色有酸味，弱酸' },
    C2H5Br: { name: '溴乙烷', f: 'C₂H₅Br', color: 'clear', note: '无色油状液体，难溶于水' },
    Na2SO3: { name: '亚硫酸钠', f: 'Na₂SO₃', color: 'white', note: '白色粉末，有还原性' },
    NaHCO3: { name: '小苏打', f: 'NaHCO₃', color: 'white', note: '白色粉末，受热易分解' },
    Na2CO3: { name: '纯碱', f: 'Na₂CO₃', color: 'white', note: '白色粉末，水溶液显碱性' },
    Zn: { name: '锌片', f: 'Zn', color: 'clear', note: '银白色金属，活动性较强' },
    ZnSO4: { name: '硫酸锌溶液', f: 'ZnSO₄', color: 'clear', note: '无色溶液，含 Zn²⁺' },
    CuO: { name: '氧化铜', f: 'CuO', color: 'black', note: '黑色粉末，可被还原为铜' },
    KMnO4: { name: '高锰酸钾', f: 'KMnO₄', color: 'yellow', note: '紫黑色固体，酸性溶液有强氧化性' },
    Na2S: { name: '硫化钠', f: 'Na₂S', color: 'clear', note: '无色溶液，含 S²⁻' },
    BaCl2: { name: '氯化钡溶液', f: 'BaCl₂', color: 'clear', note: '无色溶液，遇 SO₄²⁻ 生成白色沉淀' },
    I2: { name: '碘水', f: 'I₂', color: 'yellow', note: '棕黄色溶液，遇淀粉变蓝' },
    H2: { name: '氢气', f: 'H₂', color: 'clear', note: '无色、密度最小的可燃性气体' },
    CO: { name: '一氧化碳', f: 'CO', color: 'clear', note: '无色无味的有毒气体，有还原性' },
    O2: { name: '氧气', f: 'O₂', color: 'clear', note: '无色气体，支持燃烧' },
    H2SO3: { name: '亚硫酸', f: 'H₂SO₃', color: 'clear', note: '弱酸，易被氧化为硫酸' },
    Hg: { name: '汞', f: 'Hg', color: 'clear', note: '银白色液态金属，有毒' },
    AgCl: { name: '氯化银', f: 'AgCl', color: 'white', note: '白色沉淀，难溶于稀硝酸' },
    NaOH_s: { name: '烧碱固体', f: 'NaOH', color: 'white', note: '白色固体，易潮解、强碱性' },
    CaOH2_s: { name: '熟石灰粉', f: 'Ca(OH)₂', color: 'white', note: '白色粉末，微溶于水' },
    NaHCO3_s: { name: '碳酸氢钠', f: 'NaHCO₃', color: 'white', note: '白色粉末，受热分解' },
    SO3: { name: '三氧化硫', f: 'SO₃', color: 'clear', note: '无色固体，遇水生成硫酸' },
    ClO2: { name: '二氧化氯', f: 'ClO₂', color: 'yellow', note: '黄绿色气体，强氧化性' },
    C6H12O6: { name: '葡萄糖溶液', f: 'C₆H₁₂O₆', color: 'clear', note: '无色溶液，含醛基' },
    CuOH2: { name: '新制氢氧化铜', f: 'Cu(OH)₂', color: 'blue', note: '蓝色悬浊液，遇醛基加热生成砖红沉淀' },
    I2_starch: { name: '淀粉碘化钾试纸', f: 'KI-淀粉', color: 'white', note: '白色试纸，遇氧化性气体变蓝' },
    KI_淀粉: { name: '湿润淀粉-KI试纸', f: 'KI-淀粉', color: 'white', note: '白色试纸，遇氯气变蓝' }
  });
})();
