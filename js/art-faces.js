/* 第一夜 · 生锈的守门人 —— 答错惊跳（突脸）专用美术：全部手写 SVG，无外链素材
   每个函数返回整屏 SVG（viewBox 1600×1000，slice 裁切），重点都放在中间 x 570–1030，竖屏也看得到。 */
(function () {
  const H = window.HORROR = window.HORROR || {};
  const A = H.art = H.art || {};
  let _uid = 0;
  const P = () => 'jf' + (++_uid) + '_';

  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function wrap(inner, label) {
    return '<svg class="js-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-face-art="' + label + '">' + inner + '</svg>';
  }
  function speckles(seed, n, color, x0, y0, x1, y1, rMax) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), rr = 0.8 + r() * (rMax || 3);
      s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rr.toFixed(1) + '" fill="' + color + '" opacity="' + (0.15 + r() * 0.4).toFixed(2) + '"/>';
    }
    return s;
  }
  function cracks(seed, cx, cy, n, len, color, width) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      let a = (i / n) * Math.PI * 2 + (r() - 0.5) * 0.5;
      let x = cx, y = cy, d = 'M' + x.toFixed(0) + ' ' + y.toFixed(0);
      const segs = 3 + Math.floor(r() * 3);
      for (let j = 0; j < segs; j++) {
        const l = len * (0.35 + r() * 0.5) / segs;
        a += (r() - 0.5) * 0.9;
        x += Math.cos(a) * l; y += Math.sin(a) * l;
        d += ' L' + x.toFixed(0) + ' ' + y.toFixed(0);
      }
      s += '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (width * (0.5 + r() * 0.7)).toFixed(1) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (0.35 + r() * 0.45).toFixed(2) + '"/>';
    }
    return s;
  }
  function vignette(p) {
    return '<rect width="1600" height="1000" fill="url(#' + p + 'vig)"/>';
  }
  function commonDefs(p) {
    return '<radialGradient id="' + p + 'vig" cx="50%" cy="47%" r="72%"><stop offset=".42" stop-color="#000" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>' +
      '<filter id="' + p + 'b8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="' + p + 'b20" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22"/></filter>' +
      '<filter id="' + p + 'b4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>';
  }

  A.face = A.face || {};

  /* ───────── 1. 门后的脸：惨白、湿发、瞳孔缩成一点 ───────── */
  A.face.pale = function () {
    const p = P(), r = rng(3301);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#173234"/><stop offset=".5" stop-color="#071012"/><stop offset="1" stop-color="#010202"/></radialGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="#f0ebdf"/><stop offset=".42" stop-color="#d2ccbd"/><stop offset=".78" stop-color="#928f84"/><stop offset="1" stop-color="#4c4c46"/></linearGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="48%" r="55%"><stop offset="0" stop-color="#fffdf5"/><stop offset=".72" stop-color="#e2ddcf"/><stop offset="1" stop-color="#8e8a7d"/></radialGradient>' +
      '<linearGradient id="' + p + 'lip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f3030"/><stop offset="1" stop-color="#1b0e0f"/></linearGradient>' +
      '<radialGradient id="' + p + 'halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5fd0c0" stop-opacity=".22"/><stop offset="1" stop-color="#5fd0c0" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 门框与冷雾 */
    s += '<rect x="0" y="0" width="130" height="1000" fill="#030606"/><rect x="1470" y="0" width="130" height="1000" fill="#030606"/>';
    s += '<rect x="130" y="0" width="14" height="1000" fill="#0c1b1c"/><rect x="1456" y="0" width="14" height="1000" fill="#0c1b1c"/>';
    s += '<ellipse cx="800" cy="470" rx="470" ry="470" fill="url(#' + p + 'halo)"/>';
    /* 黑发底形 */
    s += '<path d="M800 28 C548 28 430 206 418 470 C406 650 448 816 508 1000 L1092 1000 C1152 816 1194 650 1182 470 C1170 206 1052 28 800 28Z" fill="#050707"/>';
    s += '<path d="M560 200 C500 380 492 640 530 900 M1040 200 C1100 380 1108 640 1070 900" fill="none" stroke="#111b1c" stroke-width="10" opacity=".7"/>';
    /* 脖子与衣领 */
    s += '<path d="M676 790 L660 1000 L940 1000 L924 790Z" fill="#77746b"/><path d="M640 900 Q800 940 960 900 L1000 1000 L600 1000Z" fill="#0a1213"/>';
    /* 脸 */
    s += '<path d="M800 118 C636 118 566 268 558 468 C550 648 628 802 800 862 C972 802 1050 648 1042 468 C1034 268 964 118 800 118Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M800 118 C930 130 1018 270 1042 468 C1050 648 972 802 800 862Z" fill="#061011" opacity=".26"/>';
    /* 颧骨阴影、额纹 */
    s += '<path d="M590 560 Q628 610 666 660 Q620 660 594 630Z" fill="#4c4f4b" opacity=".45"/><path d="M1010 560 Q972 610 934 660 Q980 660 1006 630Z" fill="#20292a" opacity=".55"/>';
    s += '<g fill="none" stroke="#8e8b80" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M650 248 Q800 228 950 248"/><path d="M678 276 Q800 260 922 276"/><path d="M724 636 Q800 650 876 636"/></g>';
    /* 湿发丝贴在额前与脸颊 */
    s += '<g fill="none" stroke="#060808" stroke-linecap="round">' +
      '<path d="M620 150 C586 260 580 340 600 430" stroke-width="12"/><path d="M676 122 C656 230 664 310 690 386" stroke-width="8"/>' +
      '<path d="M752 112 C742 190 758 262 746 332" stroke-width="6"/><path d="M880 116 C900 200 884 280 902 352" stroke-width="7"/>' +
      '<path d="M968 144 C1008 250 1014 338 992 436" stroke-width="12"/><path d="M1036 230 C1060 300 1062 380 1048 460" stroke-width="7"/>' +
      '<path d="M580 360 C566 470 580 560 566 650" stroke-width="9"/><path d="M1022 380 C1034 480 1018 580 1030 680" stroke-width="9"/>' +
      '</g>';
    /* 眉弓 */
    s += '<path d="M596 384 Q666 338 750 378" fill="none" stroke="#3a3d3a" stroke-width="12" stroke-linecap="round" opacity=".8"/>';
    s += '<path d="M850 378 Q936 336 1004 386" fill="none" stroke="#2c3030" stroke-width="12" stroke-linecap="round" opacity=".85"/>';
    /* 眼窝 */
    s += '<ellipse cx="674" cy="452" rx="96" ry="68" fill="#3f4543" opacity=".5"/><ellipse cx="926" cy="452" rx="96" ry="68" fill="#2c3333" opacity=".55"/>';
    /* 左眼：瞪大，眼白多，瞳孔缩成一点 */
    s += '<path d="M584 450 Q672 384 766 450 Q676 512 584 450Z" fill="url(#' + p + 'eye)" stroke="#231c18" stroke-width="7"/>';
    s += '<g fill="none" stroke="#a5504a" stroke-width="2.4" opacity=".55" stroke-linecap="round"><path d="M602 452 Q640 432 676 442"/><path d="M612 468 Q648 480 692 470"/><path d="M714 418 Q742 438 752 462"/></g>';
    s += '<circle cx="676" cy="448" r="21" fill="#6f948b"/><circle cx="676" cy="448" r="21" fill="none" stroke="#243b36" stroke-width="4"/><circle cx="676" cy="448" r="8" fill="#020404"/><circle cx="669" cy="440" r="3.4" fill="#ffffff" opacity=".85"/>';
    /* 右眼 */
    s += '<path d="M838 450 Q930 384 1018 450 Q930 512 838 450Z" fill="url(#' + p + 'eye)" stroke="#231c18" stroke-width="7"/>';
    s += '<g fill="none" stroke="#a5504a" stroke-width="2.4" opacity=".5" stroke-linecap="round"><path d="M906 432 Q946 426 990 450"/><path d="M888 468 Q934 480 986 464"/><path d="M860 430 Q874 414 896 408"/></g>';
    s += '<circle cx="924" cy="448" r="20" fill="#6f948b"/><circle cx="924" cy="448" r="20" fill="none" stroke="#243b36" stroke-width="4"/><circle cx="923" cy="446" r="7.6" fill="#020404"/><circle cx="917" cy="440" r="3.2" fill="#ffffff" opacity=".85"/>';
    /* 眼下乌青 */
    s += '<g fill="none" stroke="#454c49" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M612 500 Q676 520 742 494"/><path d="M858 494 Q926 520 990 500"/></g>';
    /* 鼻：两笔瘦骨 */
    s += '<path d="M786 470 Q772 560 756 606 Q788 622 800 618" fill="none" stroke="#5c5f58" stroke-width="6" stroke-linecap="round" opacity=".75"/>';
    s += '<path d="M814 470 Q826 560 844 606 Q818 620 800 618" fill="none" stroke="#3a3e3b" stroke-width="6" stroke-linecap="round" opacity=".75"/>';
    s += '<ellipse cx="772" cy="618" rx="12" ry="7" fill="#1a1414" opacity=".8"/><ellipse cx="830" cy="618" rx="12" ry="7" fill="#1a1414" opacity=".8"/>';
    /* 嘴：微张的一条黑缝 */
    s += '<path d="M708 716 Q800 682 892 716 Q868 780 800 790 Q732 780 708 716Z" fill="url(#' + p + 'lip)" stroke="#1c0f10" stroke-width="5"/>';
    s += '<path d="M742 728 Q800 710 860 728 Q838 766 800 770 Q762 766 742 728Z" fill="#0b0506"/>';
    s += '<path d="M748 728 Q800 714 852 728" fill="none" stroke="#b9b1a0" stroke-width="4" opacity=".55"/>';
    /* 水痕与裂纹 */
    s += '<g fill="none" stroke="#d7e6e0" stroke-linecap="round" opacity=".5"><path d="M652 292 C640 340 646 372 640 404" stroke-width="3"/><path d="M934 300 C946 350 940 388 946 420" stroke-width="3"/><path d="M600 520 C588 580 600 640 588 700" stroke-width="2.4"/></g>';
    s += '<g fill="none" stroke="#6e6b62" stroke-width="2.6" stroke-linecap="round" opacity=".7"><path d="M702 212 L720 252 L704 286 L726 330"/><path d="M908 782 L884 752 L896 722"/><path d="M1002 348 L978 380 L992 408"/></g>';
    /* 贴在两侧的惨白手指 */
    s += '<g fill="#b9b4a6" stroke="#242220" stroke-width="5">' +
      '<path d="M560 1000 C540 900 536 820 552 760 C566 742 584 756 588 792 L590 890 L604 1000Z"/>' +
      '<path d="M612 1000 C604 916 608 850 624 806 C640 792 656 808 654 848 L650 1000Z"/>' +
      '<path d="M1040 1000 C1060 900 1064 820 1048 760 C1034 742 1016 756 1012 792 L1010 890 L996 1000Z"/>' +
      '<path d="M988 1000 C996 916 992 850 976 806 C960 792 944 808 946 848 L950 1000Z"/>' +
      '</g>';
    s += '<g fill="none" stroke="#6e6a60" stroke-width="2.4" opacity=".7"><path d="M566 936 L570 860"/><path d="M628 940 L630 866"/><path d="M1034 936 L1030 860"/><path d="M972 940 L970 866"/></g>';
    /* 冷雾、噪点 */
    s += '<g opacity=".5">' + speckles(3311, 50, '#bfe8e2', 520, 140, 1080, 940, 2.6) + '</g>';
    s += vignette(p);
    return wrap(s, 'pale');
  };

  /* ───────── 2. 铜绿鬼脸：青铜锈面、裂口、不对称的双眼 ───────── */
  A.face.patina = function () {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="44%" r="78%"><stop offset="0" stop-color="#0f2f2b"/><stop offset=".55" stop-color="#04100f"/><stop offset="1" stop-color="#010303"/></radialGradient>' +
      '<linearGradient id="' + p + 'bronze" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#74cdb8"/><stop offset=".28" stop-color="#2f9584"/><stop offset=".58" stop-color="#1a6357"/><stop offset=".82" stop-color="#0d3a34"/><stop offset="1" stop-color="#071d1b"/></linearGradient>' +
      '<linearGradient id="' + p + 'edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8783c"/><stop offset=".5" stop-color="#6b3a1c"/><stop offset="1" stop-color="#2a140b"/></linearGradient>' +
      '<radialGradient id="' + p + 'glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#bff5e6" stop-opacity=".7"/><stop offset="1" stop-color="#3fb7a1" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 神龛壁与铜绿晕 */
    s += '<ellipse cx="800" cy="480" rx="520" ry="500" fill="#1a665b" opacity=".13"/>';
    s += '<path d="M250 0 H1350 V1000 H250Z" fill="none" stroke="#0b2b28" stroke-width="26" opacity=".55"/>';
    /* 铜面轮廓（略带不对称） */
    s += '<path d="M800 104 L1042 230 L1090 520 L984 812 L800 900 L612 812 L510 520 L558 230Z" fill="url(#' + p + 'bronze)"/>';
    s += '<path d="M800 104 L1042 230 L1090 520 L984 812 L800 900Z" fill="#020a09" opacity=".28"/>';
    /* 铜边与锈斑 */
    s += '<path d="M800 104 L558 230 L510 520 L612 812 L660 846 L556 530 L590 262 L800 152Z" fill="url(#' + p + 'edge)" opacity=".75"/>';
    s += '<path d="M800 104 L1042 230 L1090 520 L984 812 L950 842 L1048 540 L1008 262 L800 152Z" fill="url(#' + p + 'edge)" opacity=".6"/>';
    /* 铜绿粉斑 */
    s += '<g opacity=".55"><ellipse cx="656" cy="300" rx="64" ry="34" fill="#9be6d3" opacity=".35" transform="rotate(-22 656 300)"/><ellipse cx="920" cy="620" rx="72" ry="40" fill="#8fe0cf" opacity=".28" transform="rotate(18 920 620)"/><ellipse cx="612" cy="660" rx="48" ry="70" fill="#6fd0bd" opacity=".28"/><ellipse cx="982" cy="330" rx="44" ry="60" fill="#3fb7a1" opacity=".25"/></g>';
    /* 额头饕餮纹 */
    s += '<g fill="none" stroke="#08211f" stroke-width="10" stroke-linecap="round" opacity=".8"><path d="M650 250 Q740 206 800 236 Q860 206 950 250"/><path d="M672 286 Q800 246 928 286"/><path d="M736 212 L800 268 L864 212"/></g>';
    /* 眉骨 */
    s += '<path d="M580 372 L752 414 L740 454 L566 426Z" fill="#0b2b28" opacity=".85"/>';
    s += '<path d="M1020 372 L848 414 L860 454 L1034 426Z" fill="#092422" opacity=".9"/>';
    /* 左眼：深陷的白眼，瞳孔极小 */
    s += '<path d="M592 478 Q676 420 756 452 Q700 524 592 478Z" fill="#e9f1e8" stroke="#061b19" stroke-width="8"/>';
    s += '<circle cx="676" cy="470" r="19" fill="#0a1f1c"/><circle cx="676" cy="470" r="7" fill="#000"/><circle cx="670" cy="463" r="3" fill="#d8f6ee" opacity=".9"/>';
    /* 右眼：空洞，只留一点青光 */
    s += '<path d="M844 452 Q928 418 1012 478 Q932 520 844 452Z" fill="#04100f" stroke="#175249" stroke-width="8"/>';
    s += '<circle cx="926" cy="472" r="30" fill="url(#' + p + 'glow)" opacity=".75"/><circle cx="926" cy="472" r="9" fill="#8fe0cf"/><circle cx="926" cy="472" r="4" fill="#031110"/>';
    /* 鼻梁与鼻孔 */
    s += '<path d="M800 420 L772 618 L800 648 L828 618Z" fill="#1d6f62" stroke="#082a26" stroke-width="6"/>';
    s += '<path d="M760 640 Q780 626 798 648 M840 640 Q820 626 802 648" fill="none" stroke="#041a18" stroke-width="10" stroke-linecap="round"/>';
    /* 嘴：裂开的缝，里面发黑 */
    s += '<path d="M678 718 Q800 690 922 718 Q868 804 800 812 Q732 804 678 718Z" fill="#03100f" stroke="#0a2a26" stroke-width="8"/>';
    s += '<g fill="#3fb7a1" opacity=".65"><rect x="706" y="722" width="20" height="30" rx="3"/><rect x="742" y="716" width="18" height="40" rx="3"/><rect x="778" y="714" width="20" height="46" rx="3"/><rect x="814" y="714" width="20" height="46" rx="3"/><rect x="850" y="716" width="18" height="40" rx="3"/><rect x="884" y="722" width="20" height="30" rx="3"/></g>';
    /* 面甲裂口 */
    s += '<g fill="none" stroke="#03110f" stroke-linecap="round" stroke-linejoin="round"><path d="M900 150 L930 214 L902 278 L944 344 L920 408" stroke-width="10"/><path d="M584 560 L640 594 L616 652 L668 704" stroke-width="9"/><path d="M960 690 L918 722 L944 762 L896 800" stroke-width="8"/></g>';
    s += '<g fill="none" stroke="#9fe7d6" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M912 170 L940 226 L914 282"/><path d="M596 570 L646 602"/><path d="M968 700 L930 728"/></g>';
    /* 铆钉 */
    s += '<g fill="#b98b4c" stroke="#20130a" stroke-width="4"><circle cx="576" cy="300" r="12"/><circle cx="558" cy="470" r="12"/><circle cx="604" cy="758" r="12"/><circle cx="1024" cy="300" r="12"/><circle cx="1042" cy="470" r="12"/><circle cx="996" cy="758" r="12"/><circle cx="800" cy="186" r="12"/></g>';
    /* 流下的绿水 */
    s += '<g fill="none" stroke="#5fd0b8" stroke-linecap="round" opacity=".55"><path d="M612 506 C604 580 618 650 604 730" stroke-width="7"/><path d="M996 510 C1006 560 992 616 1004 668" stroke-width="6"/></g>';
    s += '<g opacity=".6">' + speckles(3322, 60, '#9fe7d6', 520, 140, 1080, 900, 2.8) + '</g>';
    s += vignette(p);
    return wrap(s, 'patina');
  };

  /* ───────── 3. 锈甲面具：扑到眼前的铁面，眼缝里是琥珀色的火 ───────── */
  A.face.mask = function () {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="42%" r="78%"><stop offset="0" stop-color="#2a120a"/><stop offset=".55" stop-color="#0a0503"/><stop offset="1" stop-color="#010101"/></radialGradient>' +
      '<linearGradient id="' + p + 'rust" x1="0.05" y1="0" x2="0.95" y2="1"><stop offset="0" stop-color="#d17a45"/><stop offset=".25" stop-color="#96431f"/><stop offset=".55" stop-color="#5c2711"/><stop offset=".82" stop-color="#32140a"/><stop offset="1" stop-color="#1a0a05"/></linearGradient>' +
      '<linearGradient id="' + p + 'plate" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e89a5c"/><stop offset=".45" stop-color="#8e411f"/><stop offset="1" stop-color="#3a170b"/></linearGradient>' +
      '<radialGradient id="' + p + 'amber" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3cf"/><stop offset=".35" stop-color="#ffb347"/><stop offset=".75" stop-color="#d94a1e" stop-opacity=".65"/><stop offset="1" stop-color="#d94a1e" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'pat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#57b7a2"/><stop offset="1" stop-color="#1c5d52"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 披风/兜帽的黑影 */
    s += '<path d="M800 40 C480 40 330 240 300 560 C280 760 320 900 380 1000 L1220 1000 C1280 900 1320 760 1300 560 C1270 240 1120 40 800 40Z" fill="#070403"/>';
    s += '<path d="M480 180 C380 360 360 640 430 1000 M1120 180 C1220 360 1240 640 1170 1000" fill="none" stroke="#1c0d07" stroke-width="16" opacity=".85"/>';
    /* 面具主体 */
    s += '<path d="M800 132 C584 132 492 280 486 492 L512 720 L628 892 L800 928 L972 892 L1088 720 L1114 492 C1108 280 1016 132 800 132Z" fill="url(#' + p + 'rust)"/>';
    s += '<path d="M800 132 C1016 132 1108 280 1114 492 L1088 720 L972 892 L800 928Z" fill="#120703" opacity=".35"/>';
    /* 甲片分区 */
    s += '<g fill="none" stroke="#1e0b05" stroke-linewidth="0" stroke-width="9" opacity=".9"><path d="M800 148 V920"/><path d="M528 350 Q800 392 1072 350"/><path d="M506 530 Q800 572 1094 530"/><path d="M540 700 Q800 742 1060 700"/><path d="M640 880 Q800 850 960 880"/></g>';
    s += '<g fill="none" stroke="rgba(255,190,130,.3)" stroke-width="3.5"><path d="M530 338 Q800 380 1070 338"/><path d="M508 518 Q800 560 1092 518"/><path d="M542 688 Q800 730 1058 688"/></g>';
    /* 铜绿爬边 */
    s += '<g opacity=".55"><path d="M492 420 C520 380 560 396 574 436 C546 470 514 464 492 420Z" fill="url(#' + p + 'pat)"/><path d="M1108 420 C1080 380 1040 396 1026 436 C1054 470 1086 464 1108 420Z" fill="url(#' + p + 'pat)"/><path d="M524 650 C560 622 610 646 614 692 C578 724 540 700 524 650Z" fill="url(#' + p + 'pat)"/><path d="M1076 650 C1040 622 990 646 986 692 C1022 724 1060 700 1076 650Z" fill="url(#' + p + 'pat)"/></g>';
    /* 铆钉 */
    s += '<g fill="#2a120a" stroke="#d17a45" stroke-width="3">';
    [[560, 300], [1040, 300], [522, 480], [1078, 480], [548, 660], [1052, 660], [666, 856], [934, 856], [800, 250]].forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="13"/>'; });
    s += '</g>';
    /* 眼缝：向外上挑 */
    s += '<ellipse cx="660" cy="470" rx="130" ry="86" fill="url(#' + p + 'amber)" opacity=".85" filter="url(#' + p + 'b20)"/>';
    s += '<ellipse cx="940" cy="470" rx="130" ry="86" fill="url(#' + p + 'amber)" opacity=".85" filter="url(#' + p + 'b20)"/>';
    s += '<path d="M548 474 L760 438 L742 506 L582 506Z" fill="#0a0402" stroke="#2a0f06" stroke-width="8"/>';
    s += '<path d="M1052 474 L840 438 L858 506 L1018 506Z" fill="#0a0402" stroke="#2a0f06" stroke-width="8"/>';
    s += '<path d="M600 486 L728 458 L718 490 L618 490Z" fill="#ffd27a"/><path d="M1000 486 L872 458 L882 490 L982 490Z" fill="#ffd27a"/>';
    s += '<ellipse cx="676" cy="476" rx="17" ry="7" fill="#3a0e06"/><ellipse cx="924" cy="476" rx="17" ry="7" fill="#3a0e06"/><circle cx="640" cy="474" r="4" fill="#fff8dc"/><circle cx="884" cy="474" r="4" fill="#fff8dc"/>';
    /* 鼻梁与呼吸孔 */
    s += '<path d="M800 420 L772 626 L800 660 L828 626Z" fill="url(#' + p + 'plate)" stroke="#1e0b05" stroke-width="7"/>';
    s += '<path d="M752 650 L786 640 L780 672Z M848 650 L814 640 L820 672Z" fill="#090302"/>';
    /* 嘴：横裂的铁齿 */
    s += '<path d="M664 726 Q800 694 936 726 L902 800 Q800 836 698 800Z" fill="#070302" stroke="#1c0904" stroke-width="9"/>';
    s += '<g fill="#3a1a0c" stroke="#150804" stroke-width="4">';
    for (let i = 0; i < 8; i++) { const x = 696 + i * 27; s += '<path d="M' + x + ' 726 L' + (x + 22) + ' 724 L' + (x + 18) + ' ' + (768 + (i % 2) * 16) + ' L' + (x + 2) + ' ' + (760 + (i % 2) * 14) + 'Z"/>'; }
    s += '</g>';
    s += '<g fill="#3a1a0c" stroke="#150804" stroke-width="4">';
    for (let i = 0; i < 7; i++) { const x = 712 + i * 28; s += '<path d="M' + x + ' 806 L' + (x + 22) + ' 806 L' + (x + 15) + ' ' + (776 + (i % 2) * 8) + ' L' + (x + 4) + ' ' + (780 + (i % 2) * 8) + 'Z"/>'; }
    s += '</g>';
    /* 裂纹与剥落 */
    s += '<g fill="none" stroke="#1a0803" stroke-linecap="round" stroke-linejoin="round"><path d="M874 170 L902 236 L878 296 L916 356" stroke-width="10"/><path d="M560 580 L620 612 L598 676 L652 716" stroke-width="9"/><path d="M1028 610 L974 646 L998 704" stroke-width="8"/></g>';
    s += '<g fill="none" stroke="#ffb980" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M886 190 L912 244 L892 300"/><path d="M572 590 L624 620"/></g>';
    /* 面具下渗出的锈水 */
    s += '<g fill="none" stroke="#8a3a1c" stroke-linecap="round" opacity=".7"><path d="M604 512 C594 590 610 662 592 742" stroke-width="10"/><path d="M994 514 C1004 582 986 640 1000 708" stroke-width="9"/></g>';
    s += '<g opacity=".7">' + speckles(3333, 70, '#f0a060', 500, 120, 1100, 920, 3.2) + '</g>';
    s += vignette(p);
    return wrap(s, 'mask');
  };

  /* ───────── 4. 纸扎人转头：纸脸、墨眼、红腮，颈子还留着转过的残影 ───────── */
  A.face.effigy = function () {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="22%" cy="40%" r="85%"><stop offset="0" stop-color="#4a2c10"/><stop offset=".35" stop-color="#1b1009"/><stop offset="1" stop-color="#050302"/></radialGradient>' +
      '<radialGradient id="' + p + 'lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc46a" stop-opacity=".9"/><stop offset=".4" stop-color="#e08a3a" stop-opacity=".45"/><stop offset="1" stop-color="#e08a3a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'paper" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#f1ead8"/><stop offset=".5" stop-color="#d5ccb6"/><stop offset=".85" stop-color="#a79e88"/><stop offset="1" stop-color="#6f6858"/></linearGradient>' +
      '<linearGradient id="' + p + 'robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfc6b1"/><stop offset=".6" stop-color="#8f8672"/><stop offset="1" stop-color="#4e483c"/></linearGradient>' +
      '<linearGradient id="' + p + 'red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3342a"/><stop offset="1" stop-color="#5e1611"/></linearGradient>' +
      '<filter id="' + p + 'rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="21" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 纸灯与棚檐暗影 */
    s += '<ellipse cx="360" cy="430" rx="330" ry="380" fill="url(#' + p + 'lamp)" opacity=".85"/>';
    s += '<path d="M0 0 H1600 V150 Q800 210 0 150Z" fill="#070403" opacity=".85"/>';
    /* 后一个残影：像刚刚转过头 */
    s += '<g transform="translate(138 26) rotate(10 800 500)" opacity=".22"><path d="M800 104 C606 104 520 268 528 476 L540 664 L1060 664 L1072 476 C1080 268 994 104 800 104Z" fill="#0a0807"/><ellipse cx="800" cy="452" rx="244" ry="306" fill="#d8cfb8"/><ellipse cx="716" cy="432" rx="30" ry="44" fill="#16100d"/><ellipse cx="900" cy="432" rx="30" ry="44" fill="#16100d"/></g>';
    /* 纸袍与红领 */
    s += '<path d="M420 1000 C446 840 538 748 654 704 L800 760 L946 704 C1062 748 1154 840 1180 1000Z" fill="url(#' + p + 'robe)" stroke="#6b6454" stroke-width="6"/>';
    s += '<path d="M658 700 L800 800 L942 700 L892 672 L800 738 L708 672Z" fill="url(#' + p + 'red)" stroke="#3a0f0c" stroke-width="6"/>';
    s += '<path d="M800 742 L800 1000" stroke="#857d6a" stroke-width="5" opacity=".6"/><path d="M584 806 C620 890 640 946 646 1000 M1016 806 C980 890 960 946 954 1000" fill="none" stroke="#7d7563" stroke-width="4" opacity=".6"/>';
    /* 纸头（略歪） */
    s += '<g transform="rotate(-9 800 500)">';
    /* 纸扎黑发（齐耳） */
    s += '<path d="M800 92 C598 92 500 260 512 474 C518 580 534 660 566 726 L616 700 C600 610 596 520 604 440 L996 440 C1004 520 1000 610 984 700 L1034 726 C1066 660 1082 580 1088 474 C1100 260 1002 92 800 92Z" fill="#15100e"/>';
    /* 纸脸 */
    s += '<path d="M800 144 C648 144 574 290 572 470 C570 632 666 780 800 816 C934 780 1030 632 1028 470 C1026 290 952 144 800 144Z" fill="url(#' + p + 'paper)" stroke="#5d574b" stroke-width="7"/>';
    s += '<path d="M800 144 C952 144 1026 290 1028 470 C1030 632 934 780 800 816Z" fill="#1a1411" opacity=".18"/>';
    s += '<path d="M800 144 C648 144 574 290 572 470 C570 632 666 780 800 816 C934 780 1030 632 1028 470 C1026 290 952 144 800 144Z" fill="#000" filter="url(#' + p + 'rough)" opacity=".55"/>';
    /* 纸纤维与折痕 */
    s += '<g fill="none" stroke="#a59c86" stroke-width="2.2" opacity=".55" stroke-linecap="round"><path d="M620 300 L660 320 M950 320 L990 296 M620 600 L664 584 M976 596 L1004 620"/><path d="M690 230 Q800 260 910 230"/><path d="M700 760 Q800 796 904 760"/></g>';
    /* 刘海：纸剪的锯齿 */
    s += '<path d="M566 390 L612 228 L660 292 L710 206 L760 284 L800 198 L840 284 L890 206 L940 292 L988 228 L1034 390 C980 330 900 306 800 306 C700 306 620 330 566 390Z" fill="#15100e"/>';
    s += '<g fill="none" stroke="#3a2f28" stroke-width="3" opacity=".7"><path d="M660 292 L676 330"/><path d="M760 284 L756 326"/><path d="M890 206 L900 310"/><path d="M940 292 L924 334"/></g>';
    /* 墨点眼：像被墨汁滴穿的洞 */
    s += '<ellipse cx="708" cy="466" rx="34" ry="48" fill="#070504"/><ellipse cx="894" cy="466" rx="38" ry="52" fill="#070504"/>';
    s += '<ellipse cx="700" cy="452" rx="10" ry="14" fill="#4a4540" opacity=".55"/><ellipse cx="884" cy="450" rx="10" ry="15" fill="#4a4540" opacity=".5"/>';
    s += '<g fill="none" stroke="#0b0806" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M704 516 C700 566 706 610 700 654"/><path d="M898 520 C902 560 896 592 900 624"/></g>';
    s += '<g fill="none" stroke="#5d574b" stroke-width="3" stroke-linecap="round" opacity=".6"><path d="M648 440 Q708 404 768 442"/><path d="M836 442 Q896 404 956 440"/></g>';
    /* 红腮 */
    s += '<circle cx="636" cy="566" r="46" fill="#b5332a" opacity=".72"/><circle cx="964" cy="566" r="46" fill="#b5332a" opacity=".72"/>';
    /* 纸皱的鼻与嘴 */
    s += '<path d="M790 480 Q780 548 768 584 Q790 596 800 592 Q810 596 832 584 Q820 548 810 480" fill="none" stroke="#9d947f" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
    s += '<path d="M756 676 Q800 666 844 676 Q800 696 756 676Z" fill="#8f2620"/>';
    s += '<path d="M768 678 Q800 704 832 678" fill="none" stroke="#5d1612" stroke-width="3.5" opacity=".8"/>';
    /* 裂纸 */
    s += '<g fill="none" stroke="#6c6454" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M948 292 L962 336 L940 372"/><path d="M626 620 L654 650 L638 688"/><path d="M940 720 L906 694"/></g>';
    s += '</g>';
    s += '<g opacity=".55">' + speckles(3344, 42, '#f0c070', 500, 120, 1100, 900, 2.6) + '</g>';
    s += vignette(p);
    return wrap(s, 'effigy');
  };

  /* ───────── 5. 灯影里多一张脸：皮影似的黑影里，浮出一双眼睛 ───────── */
  A.face.shadow = function () {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#3a2712"/><stop offset=".45" stop-color="#1e1309"/><stop offset="1" stop-color="#070403"/></linearGradient>' +
      '<radialGradient id="' + p + 'lamp" cx="34%" cy="74%" r="52%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".35" stop-color="#e8973e" stop-opacity=".45"/><stop offset="1" stop-color="#e8973e" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'fig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0705"/><stop offset="1" stop-color="#020101"/></linearGradient>' +
      '<radialGradient id="' + p + 'pale" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e9e2cf" stop-opacity=".92"/><stop offset=".7" stop-color="#b8ae95" stop-opacity=".45"/><stop offset="1" stop-color="#b8ae95" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'wall)"/>';
    /* 窗格影子 */
    s += '<g fill="none" stroke="#0b0704" stroke-width="18" opacity=".75"><path d="M150 0 V1000 M1450 0 V1000 M0 160 H1600 M0 840 H1600"/><path d="M400 160 V840 M1200 160 V840"/></g>';
    s += '<ellipse cx="520" cy="720" rx="520" ry="420" fill="url(#' + p + 'lamp)"/>';
    /* 长明灯 silhouette */
    s += '<g transform="translate(520 760) scale(1.25)"><rect x="-6" y="-170" width="12" height="120" fill="#2a1a0e"/><path d="M-46 -50 Q0 -76 46 -50 L54 12 Q0 34 -54 12Z" fill="#1b1108" stroke="#5a3d20" stroke-width="4"/><path d="M0 -50 C-18 -78 -12 -116 0 -142 C8 -110 20 -88 12 -62 C8 -52 4 -48 0 -50Z" fill="#ffc66e"/><path d="M0 -58 C-8 -74 -4 -96 0 -112 C6 -94 10 -78 4 -64Z" fill="#fff3c4"/></g>';
    /* 墙上的影子：比人高，头歪着 */
    s += '<path d="M980 1000 C950 820 900 690 850 600 C786 520 740 440 760 330 C780 214 900 180 986 246 C1064 306 1080 430 1034 520 C1010 568 986 592 992 630 C1002 700 1090 830 1140 1000Z" fill="url(#' + p + 'fig)" opacity=".94"/>';
    /* 影子里的脸：浮出的苍白轮廓 */
    s += '<g transform="rotate(8 900 420)">';
    s += '<ellipse cx="900" cy="420" rx="126" ry="168" fill="url(#' + p + 'pale)" opacity=".55"/>';
    s += '<path d="M900 268 C812 268 774 342 776 436 C778 508 830 570 900 590 C970 570 1022 508 1024 436 C1026 342 988 268 900 268Z" fill="#0d0a08" opacity=".82"/>';
    /* 眼睛：两粒发白的亮斑 */
    s += '<ellipse cx="854" cy="410" rx="32" ry="15" fill="#efe7d2" transform="rotate(-12 854 410)"/><ellipse cx="950" cy="414" rx="32" ry="15" fill="#efe7d2" transform="rotate(10 950 414)"/>';
    s += '<circle cx="850" cy="410" r="8" fill="#080605"/><circle cx="954" cy="414" r="8" fill="#080605"/>';
    s += '<path d="M836 452 Q854 462 874 452 M926 456 Q948 466 972 456" fill="none" stroke="#9a8f7a" stroke-width="4" opacity=".45"/>';
    /* 嘴角一点冷光 */
    s += '<path d="M846 514 Q900 536 956 516 Q902 548 846 514Z" fill="#c9bfa8" opacity=".3"/>';
    s += '</g>';
    /* 飘尘 */
    s += '<g opacity=".6">' + speckles(3355, 55, '#ffd28a', 430, 160, 1120, 900, 2.4) + '</g>';
    s += vignette(p);
    return wrap(s, 'shadow');
  };

  /* ───────── 6. 门边窥视：烧杯后面，半张脸从墙沿探出来 ───────── */
  A.face.peek = function () {
    const p = P();
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="46%" cy="46%" r="80%"><stop offset="0" stop-color="#0e2424"/><stop offset=".55" stop-color="#040c0d"/><stop offset="1" stop-color="#010203"/></radialGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d7d7c8"/><stop offset=".5" stop-color="#8d988e"/><stop offset="1" stop-color="#3d4a45"/></linearGradient>' +
      '<linearGradient id="' + p + 'glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(190,230,228,.28)"/><stop offset=".5" stop-color="rgba(80,130,128,.12)"/><stop offset="1" stop-color="rgba(10,30,32,.4)"/></linearGradient>' +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1111"/><stop offset=".2" stop-color="#131b1a"/><stop offset="1" stop-color="#050707"/></linearGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 背后的药柜格 */
    s += '<g fill="#081112" stroke="#132424" stroke-width="8"><rect x="120" y="120" width="360" height="280"/><rect x="120" y="430" width="360" height="280"/><rect x="120" y="740" width="360" height="220"/></g>';
    /* 半张脸从右边墙体后探出来 */
    s += '<g transform="rotate(6 900 470)">';
    s += '<path d="M972 150 C880 176 820 286 816 430 C812 566 868 700 972 760 L1050 760 L1050 150Z" fill="url(#' + p + 'skin)"/>';
    /* 湿发 */
    s += '<path d="M980 140 C868 176 802 300 800 444 C798 498 808 548 822 596 C838 500 856 420 902 340 C930 292 964 250 1000 232Z" fill="#070a0a"/>';
    /* 一只睁得过大的眼 */
    s += '<ellipse cx="906" cy="420" rx="62" ry="47" fill="#111c1b" opacity=".6"/>';
    s += '<path d="M842 420 Q906 372 972 418 Q910 474 842 420Z" fill="#f2eee2" stroke="#1c2220" stroke-width="7"/>';
    s += '<circle cx="916" cy="420" r="19" fill="#7a9a8e"/><circle cx="916" cy="420" r="8" fill="#020404"/><circle cx="909" cy="412" r="3.2" fill="#fff" opacity=".9"/>';
    s += '<path d="M846 382 Q910 348 972 380" fill="none" stroke="#2e3a36" stroke-width="11" stroke-linecap="round"/>';
    /* 鼻、嘴半隐在墙后 */
    s += '<path d="M956 438 Q938 520 958 552 Q978 562 994 548" fill="none" stroke="#46554f" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M930 636 Q964 618 1008 632 Q974 668 930 636Z" fill="#1e1313"/>';
    s += '<path d="M850 494 C842 540 848 580 862 612" fill="none" stroke="#d6dfd6" stroke-width="4" opacity=".4" stroke-linecap="round"/>';
    s += '</g>';
    /* 右边墙体挡住半张脸 */
    s += '<path d="M1044 0 L1600 0 L1600 1000 L1020 1000 C1052 840 1064 650 1058 470 C1054 300 1050 130 1044 0Z" fill="url(#' + p + 'wall)"/>';
    s += '<path d="M1044 0 C1050 130 1054 300 1058 470 C1064 650 1052 840 1020 1000" fill="none" stroke="#2b3a37" stroke-width="8" opacity=".55"/>';
    /* 扒着墙沿的手指 */
    s += '<g fill="#c9c7b6" stroke="#222826" stroke-width="6">' +
      '<path d="M1022 500 C986 496 958 512 954 536 C956 558 988 560 1022 548Z"/>' +
      '<path d="M1022 570 C988 566 960 582 958 606 C962 628 992 628 1022 616Z"/>' +
      '<path d="M1022 640 C990 638 966 652 964 674 C968 694 996 694 1022 684Z"/>' +
      '<path d="M1022 704 C996 704 976 716 976 734 C980 750 1000 750 1022 742Z"/>' +
      '</g>';
    s += '<g fill="none" stroke="#7e8880" stroke-width="3" opacity=".7"><path d="M986 520 L1012 518"/><path d="M990 590 L1012 588"/><path d="M992 660 L1012 658"/></g>';
    /* 前景烧杯（左下） */
    s += '<g transform="translate(560 710)">' +
      '<ellipse cx="0" cy="270" rx="170" ry="34" fill="#000" opacity=".55"/>' +
      '<path d="M-118 -60 L-118 214 Q-118 244 -86 248 L86 248 Q118 244 118 214 L118 -60" fill="url(#' + p + 'glass)" stroke="rgba(190,235,230,.6)" stroke-width="7"/>' +
      '<path d="M-104 108 Q-104 224 -72 232 L72 232 Q104 224 104 108Z" fill="#1c6e60" opacity=".55"/>' +
      '<path d="M-118 -60 Q0 -88 118 -60" fill="none" stroke="rgba(210,245,240,.75)" stroke-width="8"/>' +
      '<path d="M-98 20 L-98 190" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="7" stroke-linecap="round"/>' +
      '<g fill="none" stroke="rgba(180,235,225,.55)" stroke-width="5"><path d="M-34 130 a14 14 0 1 0 28 0 M30 166 a10 10 0 1 1 -20 0 M-6 196 a8 8 0 1 0 16 0"/></g>' +
      '<g fill="none" stroke="rgba(210,245,240,.4)" stroke-width="3"><path d="M-40 -40 L-40 10 M0 -52 L0 0 M40 -40 L40 10"/></g>' +
      '</g>';
    s += '<g opacity=".55">' + speckles(3366, 42, '#bfe8e2', 540, 140, 1030, 900, 2.4) + '</g>';
    s += vignette(p);
    return wrap(s, 'peek');
  };

  /* ───────── 7. 镜中鬼影：雨玻璃后面，一张脸贴上来 ───────── */
  A.face.glass = function () {
    const p = P(), r = rng(3377);
    let s = '<defs>' + commonDefs(p) +
      '<linearGradient id="' + p + 'bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#0a2d33"/><stop offset=".5" stop-color="#05171a"/><stop offset="1" stop-color="#010607"/></linearGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="#cfe4dc"/><stop offset=".38" stop-color="#8fb3ac"/><stop offset=".75" stop-color="#446c69"/><stop offset="1" stop-color="#1c3a3a"/></linearGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#f4f3e8"/><stop offset=".75" stop-color="#c2d0c8"/><stop offset="1" stop-color="#6c8580"/></radialGradient>' +
      '<linearGradient id="' + p + 'sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6f5ef" stop-opacity=".35"/><stop offset=".35" stop-color="#d6f5ef" stop-opacity=".06"/><stop offset="1" stop-color="#d6f5ef" stop-opacity="0"/></linearGradient>' +
      '<filter id="' + p + 'wet"><feGaussianBlur stdDeviation="1.4"/></filter>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 窗框暗边 */
    s += '<rect x="0" y="0" width="86" height="1000" fill="#020606"/><rect x="1514" y="0" width="86" height="1000" fill="#020606"/><rect x="0" y="0" width="1600" height="64" fill="#020606"/>';
    /* 贴玻璃的脸：压扁、泛青 */
    s += '<path d="M800 150 C650 150 574 300 570 478 C566 646 654 794 800 842 C946 794 1034 646 1030 478 C1026 300 950 150 800 150Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M800 150 C950 150 1026 300 1030 478 C1034 646 946 794 800 842Z" fill="#021011" opacity=".32"/>';
    /* 额头与脸颊上的水光 */
    s += '<path d="M640 300 Q700 240 800 236 Q900 240 960 300 Q880 276 800 276 Q720 276 640 300Z" fill="#d9efe8" opacity=".28"/>';
    /* 头发糊在玻璃上 */
    s += '<g fill="none" stroke="#041011" stroke-linecap="round" opacity=".85"><path d="M600 190 C560 300 556 420 566 540" stroke-width="18"/><path d="M1000 190 C1040 300 1044 420 1034 540" stroke-width="18"/><path d="M680 158 C650 240 642 300 650 366" stroke-width="10"/><path d="M920 158 C950 240 958 300 950 366" stroke-width="10"/></g>';
    /* 左眼巨大 */
    s += '<ellipse cx="684" cy="452" rx="102" ry="78" fill="#0d2424" opacity=".55"/>';
    s += '<path d="M584 452 Q686 374 784 448 Q690 524 584 452Z" fill="url(#' + p + 'eye)" stroke="#0c2323" stroke-width="8"/>';
    s += '<circle cx="692" cy="450" r="26" fill="#6d9a91"/><circle cx="692" cy="450" r="26" fill="none" stroke="#163936" stroke-width="5"/><circle cx="692" cy="450" r="10" fill="#010404"/><circle cx="684" cy="442" r="4" fill="#fff" opacity=".8"/>';
    /* 右眼稍窄，像被玻璃挤着 */
    s += '<ellipse cx="930" cy="458" rx="88" ry="64" fill="#0a1f20" opacity=".65"/>';
    s += '<path d="M850 462 Q932 402 1010 456 Q936 512 850 462Z" fill="url(#' + p + 'eye)" stroke="#0c2323" stroke-width="8"/>';
    s += '<circle cx="926" cy="458" r="22" fill="#6d9a91"/><circle cx="926" cy="458" r="22" fill="none" stroke="#163936" stroke-width="5"/><circle cx="922" cy="458" r="9" fill="#010404"/><circle cx="916" cy="450" r="3.4" fill="#fff" opacity=".8"/>';
    /* 鼻头压平 */
    s += '<path d="M768 520 Q744 590 760 630 Q782 650 800 640 Q818 650 840 630 Q856 590 832 520" fill="none" stroke="#224542" stroke-width="7" stroke-linecap="round" opacity=".85"/>';
    s += '<ellipse cx="778" cy="634" rx="12" ry="8" fill="#071616"/><ellipse cx="824" cy="634" rx="12" ry="8" fill="#071616"/>';
    /* 嘴：张开的黑，玻璃上哈出的白雾 */
    s += '<ellipse cx="800" cy="730" rx="84" ry="54" fill="#061414" stroke="#173b39" stroke-width="8"/>';
    s += '<ellipse cx="800" cy="724" rx="50" ry="22" fill="#020909"/>';
    s += '<ellipse cx="800" cy="724" rx="128" ry="94" fill="none" stroke="#cfe9e3" stroke-width="10" opacity=".16" filter="url(#' + p + 'b8)"/>';
    /* 按在玻璃上的两只手掌 */
    s += '<g fill="#a9c6be" opacity=".82" stroke="#173a39" stroke-width="5">' +
      '<path d="M520 1000 C500 880 496 790 512 720 C526 694 552 700 562 738 L574 830 L588 1000Z"/>' +
      '<path d="M592 1000 C584 900 590 826 608 780 C626 758 650 778 646 820 L640 1000Z"/>' +
      '<path d="M1080 1000 C1100 880 1104 790 1088 720 C1074 694 1048 700 1038 738 L1026 830 L1012 1000Z"/>' +
      '<path d="M1008 1000 C1016 900 1010 826 992 780 C974 758 950 778 954 820 L960 1000Z"/>' +
      '</g>';
    /* 雨痕、水珠、玻璃反光 */
    s += '<g opacity=".75">';
    for (let i = 0; i < 28; i++) {
      const x = 100 + r() * 1400, y = 70 + r() * 880, len = 40 + r() * 130;
      s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q' + (r() * 14 - 7).toFixed(0) + ' ' + (len * 0.5).toFixed(0) + ' ' + (r() * 10 - 5).toFixed(0) + ' ' + len.toFixed(0) + '" fill="none" stroke="#bfe8e2" stroke-width="' + (2 + r() * 4).toFixed(1) + '" opacity="' + (0.15 + r() * 0.35).toFixed(2) + '" stroke-linecap="round"/>';
    }
    for (let i = 0; i < 46; i++) {
      const x = 120 + r() * 1360, y = 80 + r() * 860, rr = 2 + r() * 7;
      s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rr.toFixed(1) + '" fill="#cdeee8" opacity="' + (0.12 + r() * 0.3).toFixed(2) + '"/>';
    }
    s += '</g>';
    s += '<path d="M120 0 L520 0 L260 1000 L60 1000Z" fill="url(#' + p + 'sheen)" opacity=".5"/>';
    s += '<g opacity=".45">' + speckles(3378, 40, '#bfe8e2', 560, 140, 1040, 920, 2.4) + '</g>';
    s += vignette(p);
    return wrap(s, 'glass');
  };

  /* ───────── 8. 铜绿手拍屏：一只锈绿的手掌整个按在眼前 ───────── */
  A.face.hand = function () {
    const p = P(), r = rng(3388);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="75%"><stop offset="0" stop-color="#132a25"/><stop offset=".55" stop-color="#06100e"/><stop offset="1" stop-color="#010303"/></radialGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#6cc4ae"/><stop offset=".3" stop-color="#2f8d7d"/><stop offset=".65" stop-color="#1b5b52"/><stop offset="1" stop-color="#0d2f2b"/></linearGradient>' +
      '<linearGradient id="' + p + 'rust" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6532c"/><stop offset=".5" stop-color="#6a2f18"/><stop offset="1" stop-color="#33150b"/></linearGradient>' +
      '<radialGradient id="' + p + 'imp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d6fff4" stop-opacity=".55"/><stop offset=".35" stop-color="#7fe0cc" stop-opacity=".22"/><stop offset="1" stop-color="#7fe0cc" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 撞上玻璃那一瞬：光晕与残影 */
    s += '<circle cx="800" cy="560" r="470" fill="url(#' + p + 'imp)"/>';
    s += '<g transform="translate(84 -30) rotate(4 800 560)" opacity=".16">' +
      '<ellipse cx="800" cy="610" rx="196" ry="226" fill="#6cc4ae"/>' +
      '<path d="M670 470 L610 180 Q606 128 650 122 Q692 120 700 172 L744 420Z" fill="#6cc4ae"/>' +
      '<path d="M770 440 L760 128 Q762 76 804 78 Q846 80 846 134 L842 440Z" fill="#6cc4ae"/>' +
      '<path d="M890 450 L928 168 Q938 118 978 128 Q1018 138 1006 192 L958 482Z" fill="#6cc4ae"/>' +
      '<path d="M974 520 L1062 286 Q1082 240 1120 254 Q1156 270 1136 316 L1036 600Z" fill="#6cc4ae"/>' +
      '</g>';
    /* 手：掌心 + 五指 + 拇指 */
    s += '<g stroke="#061b18" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">';
    /* 拇指（右侧向外） */
    s += '<path d="M948 560 C1012 520 1078 476 1120 438 C1150 412 1192 434 1180 474 C1160 532 1084 616 990 690Z" fill="url(#' + p + 'rust)"/>';
    /* 四指 */
    s += '<path d="M646 504 C640 434 622 336 606 250 C596 198 614 164 654 164 C694 164 710 196 714 250 L742 468Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M738 462 C732 390 724 270 722 190 C720 134 744 102 784 104 C824 106 846 140 842 196 L848 466Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M850 468 C850 392 860 274 870 196 C878 142 908 114 946 122 C986 130 1000 168 992 222 L950 502Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M948 512 C964 446 990 350 1018 286 C1036 244 1070 232 1102 246 C1136 262 1140 300 1124 344 L1038 650Z" fill="url(#' + p + 'skin)"/>';
    /* 掌 */
    s += '<path d="M646 500 C700 448 900 446 984 520 C1028 620 1000 738 918 822 C860 878 740 880 674 822 C604 744 602 612 646 500Z" fill="url(#' + p + 'skin)"/>';
    s += '</g>';
    /* 掌心锈斑与掌纹 */
    s += '<g opacity=".62"><ellipse cx="770" cy="600" rx="86" ry="52" fill="url(#' + p + 'rust)" transform="rotate(-18 770 600)"/><ellipse cx="900" cy="706" rx="64" ry="38" fill="url(#' + p + 'rust)" transform="rotate(24 900 706)"/><ellipse cx="686" cy="720" rx="38" ry="56" fill="#8a4225" opacity=".7"/></g>';
    s += '<g fill="none" stroke="#08302b" stroke-width="8" stroke-linecap="round" opacity=".8"><path d="M700 560 Q800 610 934 566"/><path d="M684 642 Q790 690 962 646"/><path d="M712 736 Q810 706 930 756"/><path d="M800 540 C788 620 792 720 800 820"/></g>';
    /* 指节纹 */
    s += '<g fill="none" stroke="#062622" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M612 300 Q660 284 708 302"/><path d="M724 250 Q784 232 842 252"/><path d="M866 270 Q926 252 990 274"/><path d="M996 352 Q1050 352 1102 380"/></g>';
    /* 指甲：锈黑 */
    s += '<g fill="#3a1a0d" stroke="#160904" stroke-width="5"><path d="M620 172 Q650 152 690 172 Q700 230 686 246 Q654 258 624 244 Q610 214 620 172Z"/><path d="M734 112 Q782 92 828 114 Q838 170 824 186 Q780 198 738 184 Q724 148 734 112Z"/><path d="M882 132 Q930 114 972 138 Q980 194 964 214 Q918 224 880 206 Q870 170 882 132Z"/><path d="M1042 256 Q1080 242 1114 266 Q1116 316 1100 334 Q1060 340 1036 318 Q1028 286 1042 256Z"/><path d="M1118 446 Q1150 428 1176 452 Q1174 494 1156 508 Q1124 508 1108 486 Q1106 462 1118 446Z"/></g>';
    /* 掌纹里的绿光 */
    s += '<g fill="none" stroke="#9fe7d6" stroke-width="3" stroke-linecap="round" opacity=".42"><path d="M710 560 Q800 604 918 566"/><path d="M698 640 Q790 680 946 646"/></g>';
    /* 玻璃裂纹（从掌心向外） */
    s += '<g fill="none" stroke="#d9fff6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".55">';
    const cx = 800, cy = 560, cr = rng(3399);
    for (let i = 0; i < 11; i++) {
      let a = (i / 11) * Math.PI * 2 + cr() * 0.35, x = cx, y = cy, d = 'M' + x + ' ' + y;
      for (let j = 0; j < 4; j++) { const l = 90 + cr() * 150; a += (cr() - 0.5) * 0.55; x += Math.cos(a) * l; y += Math.sin(a) * l; d += ' L' + x.toFixed(0) + ' ' + y.toFixed(0); }
      s += '<path d="' + d + '" opacity="' + (0.25 + cr() * 0.5).toFixed(2) + '"/>';
    }
    s += '</g>';
    s += '<g fill="none" stroke="#041211" stroke-width="2.4" opacity=".7">' + cracks(3400, 800, 560, 8, 320, '#03100e', 3) + '</g>';
    /* 锈水滴落 */
    s += '<g fill="none" stroke="#b5532c" stroke-width="9" stroke-linecap="round" opacity=".65"><path d="M700 840 C688 894 700 936 688 990"/><path d="M900 824 C912 880 898 930 910 986"/></g>';
    s += '<g opacity=".6">' + speckles(3401, 50, '#9fe7d6', 540, 130, 1060, 900, 2.8) + '</g>';
    s += vignette(p);
    return wrap(s, 'hand');
  };

  /* ───────── 9. 白垩墙皮里剥出的脸（第二章） ───────── */
  A.face.chalk = function () {
    const p = P(), r = rng(4401);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="44%" r="74%"><stop offset="0" stop-color="#1c2928"/><stop offset=".55" stop-color="#0b1111"/><stop offset="1" stop-color="#020303"/></radialGradient>' +
      '<linearGradient id="' + p + 'wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0e9"/><stop offset=".45" stop-color="#cfd5cc"/><stop offset=".8" stop-color="#9ba49c"/><stop offset="1" stop-color="#5f6a64"/></linearGradient>' +
      '<radialGradient id="' + p + 'sock" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#050707"/><stop offset=".75" stop-color="#141a1a"/><stop offset="1" stop-color="#2a3230"/></radialGradient>' +
      '<radialGradient id="' + p + 'glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f2a45a" stop-opacity=".55"/><stop offset="1" stop-color="#f2a45a" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 整面白垩墙 */
    s += '<rect x="120" y="30" width="1360" height="970" fill="url(#' + p + 'wall)"/>';
    s += '<rect x="120" y="30" width="1360" height="970" fill="#0b1111" opacity=".14"/>';
    /* 墙缝与钉孔 */
    for (let i = 0; i < 6; i++) s += '<path d="M' + (200 + i * 220) + ' 30 V1000" stroke="#8d968e" stroke-width="4" opacity=".35"/>';
    /* 剥落的破口 */
    s += '<path d="M800 40 C640 30 470 120 440 300 C414 460 420 610 500 760 C580 890 700 978 800 980 C900 978 1020 890 1100 760 C1180 610 1186 460 1160 300 C1130 120 960 30 800 40Z" fill="#070b0b"/>';
    /* 破口边卷起的墙皮 */
    s += '<path d="M800 40 C640 30 470 120 440 300 C414 460 420 610 500 760 C580 890 700 978 800 980 C740 900 660 800 620 680 C580 560 578 420 610 300 C640 180 710 96 800 40Z" fill="#f4f5ef" opacity=".8"/>';
    /* 脸：从墙里长出来 */
    s += '<path d="M800 150 C640 150 560 280 552 460 C544 640 630 820 800 880 C970 820 1056 640 1048 460 C1040 280 960 150 800 150Z" fill="#e9ece4"/>';
    s += '<path d="M800 150 C930 162 1018 290 1040 460 C1048 640 970 820 800 880Z" fill="#0a1010" opacity=".23"/>';
    /* 墙皮裂块 */
    s += '<path d="M800 150 L740 250 L790 330 L720 420 L770 520 L700 610 L760 720 L730 820 M800 150 L860 252 L806 336 L876 426 L820 520 L890 606 L836 716 L860 812" fill="none" stroke="#7f8a82" stroke-width="6" opacity=".8" stroke-linejoin="round"/>';
    s += '<path d="M640 500 l60 34 l-24 60 l64 30 M960 500 l-56 34 l24 56 l-60 34 M690 720 l70 -20 l40 44 M920 720 l-64 -16 l-36 46" fill="none" stroke="#8d968e" stroke-width="5" opacity=".7"/>';
    /* 剥落缺块露出黑 */
    s += '<path d="M620 260 l56 -30 l30 50 l-52 34Z M948 250 l56 24 l-14 56 l-58 -22Z M560 600 l48 12 l-8 54 l-48 -10Z M1010 610 l42 -14 l14 52 l-46 16Z" fill="#101514" opacity=".86"/>';
    /* 眼窝：深洞，洞里两粒窑火 */
    s += '<ellipse cx="712" cy="452" rx="66" ry="52" fill="url(#' + p + 'sock)"/><ellipse cx="888" cy="452" rx="66" ry="52" fill="url(#' + p + 'sock)"/>';
    s += '<circle cx="716" cy="456" r="13" fill="#ffb158"/><circle cx="884" cy="456" r="13" fill="#ffb158"/><circle cx="716" cy="456" r="5" fill="#fff4d8"/><circle cx="884" cy="456" r="5" fill="#fff4d8"/>';
    s += '<circle cx="716" cy="456" r="44" fill="url(#' + p + 'glow)"/><circle cx="884" cy="456" r="44" fill="url(#' + p + 'glow)"/>';
    /* 鼻：只剩两个塌陷的黑孔 */
    s += '<path d="M782 560 q18 -16 36 0 q4 22 -18 30 q-22 -8 -18 -30Z" fill="#262d2c"/>';
    /* 嘴：横向裂开，露出白垩齿 */
    s += '<path d="M696 684 Q800 648 904 684 Q864 760 800 772 Q736 760 696 684Z" fill="#070a0a"/>';
    s += '<path d="M712 692 l22 22 l18 -24 l22 26 l20 -26 l20 26 l20 -24 l18 22 l20 -22" fill="none" stroke="#e6eae2" stroke-width="12" stroke-linejoin="round"/>';
    s += '<path d="M742 742 l18 14 l16 -14 l18 16 l16 -14 l16 12" fill="none" stroke="#cfd5cc" stroke-width="8" opacity=".8"/>';
    /* 口鼻呼出的白粉 */
    s += '<ellipse cx="800" cy="800" rx="120" ry="50" fill="#e6ebe4" opacity=".28" filter="url(#' + p + 'b20)"/>';
    /* 额头裂纹渗出暖光 */
    s += '<path d="M760 250 l20 44 l-12 30 M836 244 l-16 42 l14 34" fill="none" stroke="#e59a52" stroke-width="5" opacity=".7"/>';
    s += '<g opacity=".7">' + speckles(4402, 90, '#f2f4ee', 200, 120, 1400, 960, 4) + '</g>';
    s += '<g fill="none" stroke="#d9dcd3" stroke-width="4" opacity=".6"><path d="M520 220 l40 -20 l14 44 M1090 250 l36 20 l-16 40 M700 860 l40 24 l30 -22"/></g>';
    s += vignette(p);
    return wrap(s, 'chalk');
  };

  /* ───────── 10. 井水里仰起的脸（第二章） ───────── */
  A.face.well = function () {
    const p = P(), r = rng(4501);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="50%" r="72%"><stop offset="0" stop-color="#0e1f1f"/><stop offset=".6" stop-color="#060c0d"/><stop offset="1" stop-color="#010202"/></radialGradient>' +
      '<radialGradient id="' + p + 'water" cx="50%" cy="54%" r="58%"><stop offset="0" stop-color="#173a3a"/><stop offset=".55" stop-color="#0b2021"/><stop offset="1" stop-color="#030a0b"/></radialGradient>' +
      '<radialGradient id="' + p + 'skin" cx="50%" cy="42%" r="64%"><stop offset="0" stop-color="#eef0e8"/><stop offset=".5" stop-color="#c4ccc2"/><stop offset=".85" stop-color="#7e8c86"/><stop offset="1" stop-color="#3f4c49"/></radialGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="48%" r="55%"><stop offset="0" stop-color="#fffef6"/><stop offset=".7" stop-color="#d8ddd2"/><stop offset="1" stop-color="#7c8882"/></radialGradient>' +
      '<radialGradient id="' + p + 'halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#bfe3d8" stop-opacity=".22"/><stop offset="1" stop-color="#bfe3d8" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="520" rx="600" ry="520" fill="url(#' + p + 'halo)"/>';
    /* 井口石圈 */
    s += '<path d="M120 500 C120 200 420 60 800 60 C1180 60 1480 200 1480 500 C1480 800 1180 940 800 940 C420 940 120 800 120 500Z" fill="#1a2322" stroke="#3d4a47" stroke-width="14"/>';
    s += '<path d="M230 500 C230 270 480 150 800 150 C1120 150 1370 270 1370 500 C1370 730 1120 850 800 850 C480 850 230 730 230 500Z" fill="url(#' + p + 'water)" stroke="#e6eae2" stroke-width="10"/>';
    /* 井沿白垢 */
    s += '<path d="M236 480 q40 26 80 0 q40 24 80 0 q40 26 80 0 q40 24 80 0 q40 26 80 0 q40 24 80 0 q40 26 80 0 q40 24 80 0 q40 26 80 0 q40 24 80 0 q40 26 80 0" fill="none" stroke="#f1f4ee" stroke-width="12" opacity=".7" transform="translate(0 -16)"/>';
    /* 水波 */
    for (let i = 0; i < 5; i++) s += '<ellipse cx="800" cy="520" rx="' + (300 + i * 70) + '" ry="' + (210 + i * 50) + '" fill="none" stroke="#9fc4c0" stroke-width="3" opacity="' + (0.2 - i * 0.03).toFixed(2) + '"/>';
    /* 水里的脸：仰面朝上 */
    s += '<ellipse cx="800" cy="520" rx="290" ry="320" fill="#04100f" opacity=".7" filter="url(#' + p + 'b20)"/>';
    /* 湿发铺在水里 */
    s += '<path d="M800 190 C620 190 500 320 480 520 C460 700 560 860 660 900 C600 760 580 600 610 460 C640 330 720 250 800 240 C880 250 960 330 990 460 C1020 600 1000 760 940 900 C1040 860 1140 700 1120 520 C1100 320 980 190 800 190Z" fill="#061211"/>';
    for (let i = 0; i < 12; i++) { const x = 470 + r() * 660, y = 610 + r() * 290; s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q' + (-40 + r() * 80).toFixed(0) + ' 50 ' + (-30 + r() * 60).toFixed(0) + ' 110" fill="none" stroke="#0d2220" stroke-width="' + (6 + r() * 8).toFixed(1) + '" opacity=".8"/>'; }
    /* 脸 */
    s += '<path d="M800 250 C660 250 592 360 588 520 C584 670 680 800 800 840 C920 800 1016 670 1012 520 C1008 360 940 250 800 250Z" fill="url(#' + p + 'skin)"/>';
    s += '<path d="M800 250 C910 260 990 370 1012 520 C1016 670 920 800 800 840Z" fill="#061311" opacity=".28"/>';
    /* 水痕、白垢纹 */
    s += '<path d="M640 420 q60 20 110 0 M850 420 q60 20 110 0 M700 660 q100 30 200 0 M660 720 q140 36 280 0" fill="none" stroke="#6f7f79" stroke-width="5" opacity=".5"/>';
    /* 眼：大睁着向上看 */
    s += '<ellipse cx="716" cy="470" rx="68" ry="46" fill="url(#' + p + 'eye)" stroke="#3f4c48" stroke-width="6"/><ellipse cx="884" cy="470" rx="68" ry="46" fill="url(#' + p + 'eye)" stroke="#3f4c48" stroke-width="6"/>';
    s += '<circle cx="722" cy="462" r="20" fill="#0a1a18"/><circle cx="878" cy="462" r="20" fill="#0a1a18"/><circle cx="728" cy="456" r="6" fill="#f2f6ee"/><circle cx="884" cy="456" r="6" fill="#f2f6ee"/>';
    /* 眼下白垢泪痕 */
    s += '<path d="M688 530 q20 50 10 90 M744 536 q8 46 -2 80 M858 536 q4 44 14 78 M912 530 q-14 50 -4 90" fill="none" stroke="#e9ede5" stroke-width="6" opacity=".6"/>';
    /* 鼻与嘴：微张，水从口里涌出 */
    s += '<path d="M790 556 q10 -12 20 0 q2 16 -10 22 q-12 -6 -10 -22Z" fill="#4a5a55"/>';
    s += '<path d="M730 668 Q800 648 870 668 Q838 738 800 744 Q762 738 730 668Z" fill="#04100f"/>';
    s += '<path d="M744 674 l18 16 l16 -18 l16 18 l16 -18 l16 16 l14 -14" fill="none" stroke="#dfe4db" stroke-width="9" opacity=".85"/>';
    /* 从水里伸上来的手：扒着井壁/伸向屏幕 */
    s += '<path d="M960 760 C1010 700 1070 690 1108 730 C1128 754 1100 782 1066 770 C1034 760 1012 786 990 820 C972 848 936 836 944 800Z" fill="#c9d1c7" stroke="#6a7772" stroke-width="5"/>';
    s += '<path d="M1100 724 q40 -12 62 18 q-18 16 -40 4 M1112 764 q38 4 48 34 q-22 10 -38 -8 M1094 800 q30 12 30 44 q-24 2 -34 -22" fill="none" stroke="#eef0e8" stroke-width="16" stroke-linecap="round"/>';
    s += '<path d="M960 760 C1010 700 1070 690 1108 730" fill="none" stroke="#eef0e8" stroke-width="6" opacity=".4"/>';
    /* 水面碎光 */
    for (let i = 0; i < 18; i++) s += '<ellipse cx="' + (300 + r() * 1000).toFixed(0) + '" cy="' + (260 + r() * 580).toFixed(0) + '" rx="' + (20 + r() * 60).toFixed(0) + '" ry="5" fill="#d9ece4" opacity="' + (0.04 + r() * 0.08).toFixed(2) + '"/>';
    s += '<g opacity=".55">' + speckles(4502, 50, '#dfe8e0', 380, 200, 1220, 900, 3) + '</g>';
    s += vignette(p);
    return wrap(s, 'well');
  };

  /* ───────── 11. 窑口深处的白脸（第二章） ───────── */
  A.face.maw = function () {
    const p = P(), r = rng(4601);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="74%"><stop offset="0" stop-color="#2a1d12"/><stop offset=".4" stop-color="#120c08"/><stop offset="1" stop-color="#020202"/></radialGradient>' +
      '<radialGradient id="' + p + 'fire" cx="50%" cy="58%" r="50%"><stop offset="0" stop-color="#ffb158" stop-opacity=".8"/><stop offset=".45" stop-color="#c8581f" stop-opacity=".4"/><stop offset="1" stop-color="#c8581f" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'lip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f4ee"/><stop offset=".6" stop-color="#c6cdc3"/><stop offset="1" stop-color="#77837d"/></linearGradient>' +
      '<radialGradient id="' + p + 'face" cx="50%" cy="40%" r="62%"><stop offset="0" stop-color="#f3f4ee"/><stop offset=".55" stop-color="#cbd2c8"/><stop offset="1" stop-color="#6f7c76"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="600" rx="560" ry="480" fill="url(#' + p + 'fire)"/>';
    /* 窑口：上下两排白垩“牙”像嘴一样包住 */
    for (let i = 0; i < 9; i++) {
      const x = 140 + i * 160, len = 150 + Math.sin(i * 1.3) * 50 + r() * 50;
      s += '<path d="M' + x + ' 0 q40 ' + (len * .7).toFixed(0) + ' 80 0 q-16 ' + len.toFixed(0) + ' -40 ' + (len + 26).toFixed(0) + ' q-24 -26 -40 -' + (len + 26).toFixed(0) + 'Z" fill="url(#' + p + 'lip)" opacity=".9"/>';
      s += '<path d="M' + (x + 30) + ' 1000 q40 -' + (len * .6).toFixed(0) + ' 80 0 q-16 -' + (len * .8).toFixed(0) + ' -40 -' + (len + 10).toFixed(0) + ' q-24 ' + (len * .8).toFixed(0) + ' -40 ' + (len + 10).toFixed(0) + 'Z" fill="url(#' + p + 'lip)" opacity=".8"/>';
    }
    /* 白雾从窑膛里往外涌 */
    s += '<ellipse cx="800" cy="760" rx="480" ry="170" fill="#e8ede6" opacity=".22" filter="url(#' + p + 'b20)"/>';
    s += '<ellipse cx="560" cy="860" rx="260" ry="90" fill="#e8ede6" opacity=".26" filter="url(#' + p + 'b20)"/>';
    /* 白脸：巨大，从窑膛里探出来 */
    s += '<path d="M800 90 C560 90 440 270 430 520 C420 740 560 920 800 960 C1040 920 1180 740 1170 520 C1160 270 1040 90 800 90Z" fill="url(#' + p + 'face)"/>';
    s += '<path d="M800 90 C960 104 1100 280 1160 520 C1180 740 1040 920 800 960Z" fill="#0a0806" opacity=".3"/>';
    /* 白垩裂纹 */
    s += '<path d="M800 90 L740 220 L800 320 L730 430 L790 540 L720 650 L780 760 L740 870 M800 90 L866 224 L806 326 L876 432 L816 540 L886 648 L826 756 L856 868" fill="none" stroke="#6f7a73" stroke-width="8" opacity=".8" stroke-linejoin="round"/>';
    s += '<path d="M560 400 l70 40 l-30 70 l80 30 M1040 400 l-64 40 l28 66 l-72 36 M640 780 l80 -24 l44 50 M960 780 l-72 -20 l-42 52" fill="none" stroke="#7d8880" stroke-width="6" opacity=".7"/>';
    /* 剥落缺块 */
    s += '<path d="M540 250 l70 -34 l34 60 l-64 40Z M1010 240 l66 30 l-18 64 l-68 -28Z M470 640 l60 16 l-10 68 l-60 -14Z M1090 650 l52 -18 l18 64 l-56 20Z" fill="#120d09" opacity=".85"/>';
    /* 眼窝：两团窑火 */
    s += '<ellipse cx="650" cy="470" rx="88" ry="66" fill="#060404"/><ellipse cx="950" cy="470" rx="88" ry="66" fill="#060404"/>';
    s += '<ellipse cx="654" cy="476" rx="30" ry="24" fill="#ffb158"/><ellipse cx="954" cy="476" rx="30" ry="24" fill="#ffb158"/>';
    s += '<ellipse cx="654" cy="476" rx="12" ry="14" fill="#fff6dc"/><ellipse cx="954" cy="476" rx="12" ry="14" fill="#fff6dc"/>';
    s += '<ellipse cx="654" cy="476" rx="110" ry="80" fill="#ff9a45" opacity=".3" filter="url(#' + p + 'b20)"/><ellipse cx="954" cy="476" rx="110" ry="80" fill="#ff9a45" opacity=".3" filter="url(#' + p + 'b20)"/>';
    /* 鼻：两个黑孔 */
    s += '<path d="M770 600 q30 -24 60 0 q6 34 -30 46 q-36 -12 -30 -46Z" fill="#1c1510"/>';
    /* 嘴：大张的黑洞，白垩齿成排 */
    s += '<path d="M600 720 Q800 660 1000 720 Q950 880 800 900 Q650 880 600 720Z" fill="#060303"/>';
    s += '<path d="M626 728 l30 34 l26 -36 l28 40 l26 -40 l28 42 l26 -42 l28 42 l26 -40 l26 36 l30 -34" fill="none" stroke="#eef0e8" stroke-width="16" stroke-linejoin="round"/>';
    s += '<path d="M672 830 l26 26 l24 -24 l26 28 l24 -28 l26 28 l22 -26 l24 22" fill="none" stroke="#cfd5cc" stroke-width="12" opacity=".85"/>';
    /* 嘴里的白雾 */
    s += '<ellipse cx="800" cy="900" rx="200" ry="70" fill="#eef2eb" opacity=".26" filter="url(#' + p + 'b20)"/>';
    s += '<g opacity=".55">' + speckles(4602, 70, '#eef1ea', 420, 200, 1180, 920, 3.4) + '</g>';
    s += vignette(p);
    return wrap(s, 'maw');
  };

  /* ───────── 终章 1. 另一个林昭：脸是姓名木片拼的，额上钉着自己的名字 ───────── */
  A.face.namesake = function () {
    const p = P(), r = rng(4511);
    const CH = '林昭周陈李王赵孙吴徐郑冯褚卫蒋沈韩杨朱秦许何吕';
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="42%" r="76%"><stop offset="0" stop-color="#3a2410"/><stop offset=".46" stop-color="#160e1e"/><stop offset="1" stop-color="#020104"/></radialGradient>' +
      '<linearGradient id="' + p + 'wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a2a1e"/><stop offset=".5" stop-color="#1c120c"/><stop offset="1" stop-color="#0c0705"/></linearGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#e8d6bc"/><stop offset=".45" stop-color="#c2a888"/><stop offset=".8" stop-color="#7a5e46"/><stop offset="1" stop-color="#3a281e"/></linearGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".36" stop-color="#ffb03a"/><stop offset="1" stop-color="#c8452a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb03a" stop-opacity=".3"/><stop offset=".6" stop-color="#8a3410" stop-opacity=".14"/><stop offset="1" stop-color="#8a3410" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="480" rx="640" ry="520" fill="url(#' + p + 'halo)"/>';
    /* 四周飘着的木片：别人的名字 */
    for (let i = 0; i < 26; i++) {
      const ang = r() * Math.PI * 2, rad = 470 + r() * 260;
      const x = 800 + Math.cos(ang) * rad * 1.5, y = 480 + Math.sin(ang) * rad * 0.86;
      s += '<g opacity="' + (0.35 + r() * 0.45).toFixed(2) + '" transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') rotate(' + (r() * 90 - 45).toFixed(0) + ')"><rect x="-24" y="-54" width="48" height="108" rx="2" fill="' + (r() < 0.3 ? '#3a140a' : '#1a120c') + '" stroke="#3a2a1e" stroke-width="2"/><text x="0" y="14" text-anchor="middle" font-family="KaiTi,STKaiti,STSong,serif" font-size="40" font-weight="700" fill="' + (r() < 0.3 ? '#ff8a4a' : '#8a3d28') + '">' + CH[Math.floor(r() * CH.length)] + '</text></g>';
    }
    /* 头与长发：木片堆叠的边缘 */
    s += '<path d="M800 44 C560 44 444 226 436 486 C428 686 478 856 540 1000 L1060 1000 C1122 856 1172 686 1164 486 C1156 226 1040 44 800 44Z" fill="#0a0608"/>';
    s += '<path d="M470 300 l-70 90 l84 30 l-60 110 l76 20 M1130 300 l70 90 l-84 30 l60 110 l-76 20 M500 760 l-56 84 l70 20 M1100 760 l56 84 l-70 20" fill="none" stroke="#2a1a12" stroke-width="10" stroke-linejoin="round" opacity=".8"/>';
    /* 脖子与肩 */
    s += '<path d="M680 800 L660 1000 L940 1000 L920 800Z" fill="#3a281e"/><path d="M610 910 Q800 950 990 910 L1040 1000 L560 1000Z" fill="#0c0808"/>';
    /* 脸：像林昭，但是木片拼的 */
    s += '<path d="M800 130 C646 130 568 280 562 470 C556 646 632 796 800 856 C968 796 1044 646 1038 470 C1032 280 954 130 800 130Z" fill="url(#' + p + 'skin)"/>';
    /* 木片接缝：横横竖竖把脸切成块 */
    s += '<g fill="none" stroke="#1c100a" stroke-width="7" opacity=".85" stroke-linecap="round">' +
      '<path d="M580 330 Q800 300 1020 330"/><path d="M566 470 Q800 448 1034 470"/><path d="M572 612 Q800 640 1028 612"/><path d="M620 742 Q800 790 980 742"/>' +
      '<path d="M700 140 Q676 480 716 846"/><path d="M900 140 Q924 480 884 846"/><path d="M800 132 V856"/></g>';
    /* 接缝里透出的金光 */
    s += '<g fill="none" stroke="#ffb03a" stroke-width="2.6" opacity=".55" filter="url(#' + p + 'b4)">' +
      '<path d="M580 330 Q800 300 1020 330"/><path d="M566 470 Q800 448 1034 470"/><path d="M572 612 Q800 640 1028 612"/><path d="M800 132 V856"/></g>';
    /* 眼窝：两团炉火，瞳孔是竖的 */
    s += '<ellipse cx="672" cy="456" rx="94" ry="58" fill="#0c0606"/><ellipse cx="928" cy="456" rx="94" ry="58" fill="#0c0606"/>';
    s += '<ellipse cx="672" cy="456" rx="76" ry="44" fill="url(#' + p + 'eye)"/><ellipse cx="928" cy="456" rx="76" ry="44" fill="url(#' + p + 'eye)"/>';
    s += '<ellipse cx="672" cy="456" rx="16" ry="36" fill="#160806"/><ellipse cx="928" cy="456" rx="16" ry="36" fill="#160806"/>';
    s += '<ellipse cx="672" cy="456" rx="7" ry="24" fill="#fff6d8"/><ellipse cx="928" cy="456" rx="7" ry="24" fill="#fff6d8"/>';
    /* 鼻与嘴：嘴是一道横裂，里面挤着木片 */
    s += '<path d="M774 590 q26 -22 52 0 q4 34 -26 44 q-30 -10 -26 -44Z" fill="#2a1a12"/>';
    s += '<path d="M672 706 Q800 668 928 706 Q892 792 800 806 Q708 792 672 706Z" fill="#080404"/>';
    s += '<g fill="#2a1c14" stroke="#120a08" stroke-width="2"><rect x="712" y="704" width="34" height="58" rx="2" transform="rotate(-8 729 733)"/><rect x="754" y="694" width="36" height="64" rx="2" transform="rotate(4 772 726)"/><rect x="798" y="692" width="36" height="66" rx="2" transform="rotate(-3 816 725)"/><rect x="842" y="696" width="34" height="62" rx="2" transform="rotate(7 859 727)"/><rect x="884" y="706" width="32" height="54" rx="2" transform="rotate(12 900 733)"/></g>';
    s += '<text x="772" y="736" text-anchor="middle" font-family="KaiTi,STKaiti,STSong,serif" font-size="30" font-weight="700" fill="#ff8a4a">昭</text><text x="816" y="740" text-anchor="middle" font-family="KaiTi,STKaiti,STSong,serif" font-size="30" font-weight="700" fill="#ff8a4a">林</text>';
    /* 额上钉着的那一片：林昭 */
    s += '<g transform="translate(800 256) rotate(-6)">';
    s += '<rect x="-58" y="-104" width="116" height="208" rx="4" fill="url(#' + p + 'wood)" stroke="#6a4a2a" stroke-width="5"/>';
    s += '<rect x="-48" y="-94" width="96" height="188" rx="2" fill="none" stroke="#ffb03a" stroke-width="2" opacity=".55"/>';
    s += '<text x="0" y="-8" text-anchor="middle" font-family="KaiTi,STKaiti,STSong,serif" font-size="88" font-weight="700" fill="#ffd9a0">林</text>';
    s += '<text x="0" y="84" text-anchor="middle" font-family="KaiTi,STKaiti,STSong,serif" font-size="88" font-weight="700" fill="#ffd9a0">昭</text>';
    s += '<circle cx="0" cy="-104" r="9" fill="#2a1a0a"/><circle cx="0" cy="-104" r="4" fill="#e8d2a0"/>';
    s += '</g>';
    s += '<ellipse cx="800" cy="256" rx="150" ry="160" fill="url(#' + p + 'eye)" opacity=".28"/>';
    s += '<g opacity=".6">' + speckles(4512, 60, '#ffd58a', 380, 80, 1220, 940, 3) + '</g>';
    s += vignette(p);
    return wrap(s, 'namesake');
  };

  /* ───────── 终章 2. 倒悬灶膛：三只铜脚张着三口，一口吞掉整个画面 ───────── */
  A.face.furnace = function () {
    const p = P(), r = rng(4521);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="76%"><stop offset="0" stop-color="#341408"/><stop offset=".5" stop-color="#120a18"/><stop offset="1" stop-color="#020104"/></radialGradient>' +
      '<radialGradient id="' + p + 'maw" cx="50%" cy="50%" r="54%"><stop offset="0" stop-color="#080303"/><stop offset=".46" stop-color="#3a1206"/><stop offset=".8" stop-color="#d8641e"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a25a"/><stop offset=".4" stop-color="#8a6a34"/><stop offset=".75" stop-color="#4a3418"/><stop offset="1" stop-color="#221406"/></linearGradient>' +
      '<linearGradient id="' + p + 'iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a7078"/><stop offset=".45" stop-color="#2f3438"/><stop offset="1" stop-color="#0e1012"/></linearGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6d8"/><stop offset=".36" stop-color="#ffb03a"/><stop offset="1" stop-color="#c8452a" stop-opacity="0"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    s += '<ellipse cx="800" cy="500" rx="760" ry="520" fill="#7a2a10" opacity=".26" filter="url(#' + p + 'b20)"/>';
    /* 吊链与倒悬的灶体，像一张从上压下来的额头 */
    s += '<g fill="none" stroke="#2b2018" stroke-width="14" stroke-dasharray="22 12" opacity=".9"><path d="M330 0 V260"/><path d="M1270 0 V260"/><path d="M560 0 V110"/><path d="M1040 0 V110"/></g>';
    s += '<path d="M360 -40 C 380 150 500 268 660 318 L940 318 C 1100 268 1220 150 1240 -40Z" fill="#180e12" stroke="#3e2814" stroke-width="12"/>';
    s += '<path d="M430 60 Q800 190 1170 60" fill="none" stroke="#6a4a22" stroke-width="18" opacity=".8"/>';
    /* 巨大的倒悬灶口：像一张往下的嘴 */
    s += '<ellipse cx="800" cy="322" rx="360" ry="120" fill="#070303" stroke="#6a4a20" stroke-width="16"/>';
    s += '<ellipse cx="800" cy="326" rx="320" ry="98" fill="url(#' + p + 'maw)"/>';
    /* 灶口一圈倒垂的“牙”：像钟乳的铜齿 */
    for (let i = 0; i < 15; i++) {
      const x = 500 + i * 43, len = 54 + Math.abs(Math.sin(i * 1.1)) * 50 + r() * 20;
      s += '<path d="M' + x + ' 350 l18 ' + len.toFixed(0) + ' l-38 0Z" fill="#b8924e" opacity="' + (0.55 + r() * 0.35).toFixed(2) + '"/>';
    }
    s += '<ellipse cx="800" cy="420" rx="300" ry="140" fill="#ff9a3a" opacity=".2" filter="url(#' + p + 'b20)"/>';
    /* 背景暗脸：一张由砖缝和烟灰凝成的脸 */
    s += '<path d="M800 400 C560 400 430 560 420 760 C412 900 520 1000 800 1000 C1080 1000 1188 900 1180 760 C1170 560 1040 400 800 400Z" fill="#120a0c" opacity=".92"/>';
    s += cracks(4522, 800, 720, 9, 260, '#3a1c10', 8);
    /* 两只眼：两只横着的铜脚，口朝前张开，里面是火 */
    function footEye(cx, cy, sc, rot, fill) {
      let g = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ') scale(' + sc + ')">';
      g += '<path d="M-36 -158 L36 -158 L46 -46 Q86 -4 76 40 Q0 72 -76 40 Q-86 -4 -46 -46Z" fill="' + fill + '" stroke="#0e0804" stroke-width="6"/>';
      g += '<path d="M-26 -130 Q-32 -40 -38 4 Q0 22 38 4 Q32 -40 26 -130Z" fill="#070303"/>';
      g += '<ellipse cx="0" cy="-36" rx="22" ry="52" fill="url(#' + p + 'eye)"/>';
      g += '<ellipse cx="0" cy="-36" rx="7" ry="30" fill="#160806"/><ellipse cx="0" cy="-30" rx="4" ry="18" fill="#fff6d8"/>';
      for (let i = 0; i < 4; i++) { const yy = -108 + i * 26; g += '<path d="M-24 ' + yy + ' l22 10 l-22 10Z" fill="#d8b26a" opacity=".85"/><path d="M24 ' + yy + ' l-22 10 l22 10Z" fill="#b8924e" opacity=".75"/>'; }
      g += '</g>';
      return g;
    }
    s += footEye(628, 660, 1.5, 78, 'url(#' + p + 'bronze)');
    s += footEye(972, 660, 1.5, -78, 'url(#' + p + 'iron)');
    ///* 嘴：第三只铜脚，脚背的裂口张到最大，正对画面 */
    s += '<g transform="translate(800 900)">';
    s += '<ellipse cx="0" cy="30" rx="330" ry="60" fill="#000" opacity=".6"/>';
    s += '<path d="M-250 0 Q-210 -190 0 -236 Q210 -190 250 0 Q120 60 0 64 Q-120 60 -250 0Z" fill="url(#' + p + 'bronze)" stroke="#0e0804" stroke-width="10"/>';
    s += '<path d="M-190 -10 Q-150 -170 0 -208 Q150 -170 190 -10 Q90 40 0 44 Q-90 40 -190 -10Z" fill="#060202"/>';
    s += '<path d="M-176 -16 Q-132 -164 0 -196 Q132 -164 176 -16 Q84 30 0 34 Q-84 30 -176 -16Z" fill="url(#' + p + 'maw)"/>';
    for (let i = 0; i < 9; i++) {
      const x = -160 + i * 40;
      s += '<path d="M' + x + ' -30 l20 46 l20 -46Z" fill="#e8cc90" opacity="' + (0.6 + r() * 0.3).toFixed(2) + '"/>';
    }
    for (let i = 0; i < 8; i++) {
      const x = -140 + i * 40;
      s += '<path d="M' + x + ' 16 l20 -34 l20 34Z" fill="#c9a25a" opacity=".7"/>';
    }
    s += '<ellipse cx="0" cy="-110" rx="180" ry="90" fill="#ffb03a" opacity=".3" filter="url(#' + p + 'b20)"/>';
    s += '</g>';
    /* 火星与灰 */
    s += '<g opacity=".65">' + speckles(4523, 80, '#ffb85a', 200, 240, 1400, 960, 3.6) + '</g>';
    s += vignette(p);
    return wrap(s, 'furnace');
  };

  /* ───────── 终章 3. 炉底的自己：水面倒影里，你看见自己的眼睛在烧 ───────── */
  A.face.self = function () {
    const p = P(), r = rng(4531);
    let s = '<defs>' + commonDefs(p) +
      '<radialGradient id="' + p + 'bg" cx="50%" cy="46%" r="76%"><stop offset="0" stop-color="#3e2610"/><stop offset=".46" stop-color="#16101e"/><stop offset="1" stop-color="#020105"/></radialGradient>' +
      '<radialGradient id="' + p + 'water" cx="50%" cy="46%" r="58%"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".6"/><stop offset=".34" stop-color="#c8782a" stop-opacity=".38"/><stop offset=".72" stop-color="#3a1c14" stop-opacity=".4"/><stop offset="1" stop-color="#0a0610" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + p + 'skin" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#f0dcc2"/><stop offset=".42" stop-color="#ceb494"/><stop offset=".8" stop-color="#86664c"/><stop offset="1" stop-color="#3e2a1e"/></linearGradient>' +
      '<linearGradient id="' + p + 'hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1418"/><stop offset="1" stop-color="#050406"/></linearGradient>' +
      '<radialGradient id="' + p + 'eye" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff8e0"/><stop offset=".34" stop-color="#ffb43a"/><stop offset="1" stop-color="#c8452a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + p + 'bub" cx="40%" cy="35%" r="60%"><stop offset="0" stop-color="#fff3d0" stop-opacity=".7"/><stop offset="1" stop-color="#ffb03a" stop-opacity=".1"/></radialGradient>' +
      '</defs>';
    s += '<rect width="1600" height="1000" fill="url(#' + p + 'bg)"/>';
    /* 水面：一圈圈波纹与倒悬的炉口倒影 */
    s += '<ellipse cx="800" cy="520" rx="820" ry="520" fill="url(#' + p + 'water)"/>';
    s += '<g fill="none" stroke="rgba(255,210,140,.28)" stroke-width="4"><ellipse cx="800" cy="520" rx="640" ry="400"/><ellipse cx="800" cy="520" rx="520" ry="320"/><ellipse cx="800" cy="520" rx="700" ry="450" stroke-opacity=".5"/></g>';
    s += '<ellipse cx="800" cy="140" rx="300" ry="120" fill="#ff9a3a" opacity=".22" filter="url(#' + p + 'b20)"/>';
    /* 漂在水里的头发，像水草散开 */
    s += '<path d="M800 110 C580 110 470 280 460 520 C452 700 520 860 640 1000 L960 1000 C1080 860 1148 700 1140 520 C1130 280 1020 110 800 110Z" fill="url(#' + p + 'hair)"/>';
    s += '<g fill="none" stroke="#221a20" stroke-width="12" opacity=".8"><path d="M470 360 C370 470 340 640 380 820"/><path d="M1130 360 C1230 470 1260 640 1220 820"/><path d="M500 700 C430 800 420 900 450 1000"/><path d="M1100 700 C1170 800 1180 900 1150 1000"/></g>';
    /* 脸：林昭自己 */
    s += '<path d="M800 180 C656 180 584 318 578 500 C572 660 644 796 800 852 C956 796 1028 660 1022 500 C1016 318 944 180 800 180Z" fill="url(#' + p + 'skin)"/>';
    /* 倒影的晃动：几道水纹切过脸 */
    s += '<g fill="none" stroke="rgba(255,220,160,.34)" stroke-width="6" stroke-linecap="round"><path d="M570 420 Q700 396 800 424 T1030 420"/><path d="M566 566 Q700 548 800 572 T1034 566"/><path d="M600 708 Q720 700 800 716 T1000 708"/></g>';
    s += '<path d="M800 180 C930 194 1010 330 1022 500 C1028 660 956 796 800 852Z" fill="#0a0710" opacity=".22"/>';
    /* 鬓发贴脸 */
    s += '<g fill="none" stroke="#08060a" stroke-linecap="round"><path d="M600 250 C566 380 574 540 606 680" stroke-width="22"/><path d="M1000 250 C1034 380 1026 540 994 680" stroke-width="22"/><path d="M650 200 C630 290 634 360 650 420" stroke-width="10"/><path d="M950 200 C970 290 966 360 950 420" stroke-width="10"/></g>';
    /* 眉、鼻 */
    s += '<path d="M640 430 Q706 406 760 424 M840 424 Q894 406 960 430" fill="none" stroke="#2a1c16" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M778 560 q22 -18 44 0 q4 30 -22 40 q-26 -10 -22 -40Z" fill="#5a3c2a" opacity=".8"/>';
    /* 眼：瞳孔里烧着火 */
    s += '<ellipse cx="700" cy="486" rx="74" ry="44" fill="#f4ead8"/><ellipse cx="900" cy="486" rx="74" ry="44" fill="#f4ead8"/>';
    s += '<ellipse cx="700" cy="486" rx="82" ry="54" fill="url(#' + p + 'eye)" opacity=".9"/><ellipse cx="900" cy="486" rx="82" ry="54" fill="url(#' + p + 'eye)" opacity=".9"/>';
    s += '<ellipse cx="700" cy="486" rx="36" ry="36" fill="#2a1208"/><ellipse cx="900" cy="486" rx="36" ry="36" fill="#2a1208"/>';
    s += '<path d="M700 458 Q712 486 700 514 Q688 486 700 458Z M900 458 Q912 486 900 514 Q888 486 900 458Z" fill="url(#' + p + 'eye)"/>';
    s += '<ellipse cx="700" cy="486" rx="6" ry="20" fill="#fff8e0"/><ellipse cx="900" cy="486" rx="6" ry="20" fill="#fff8e0"/>';
    s += '<ellipse cx="700" cy="486" rx="120" ry="80" fill="url(#' + p + 'eye)" opacity=".35"/><ellipse cx="900" cy="486" rx="120" ry="80" fill="url(#' + p + 'eye)" opacity=".35"/>';
    s += '<path d="M626 474 Q700 424 774 474 M826 474 Q900 424 974 474" fill="none" stroke="#1c120e" stroke-width="9" stroke-linecap="round"/>';
    /* 嘴：在水下微微张开，吐出一串气泡 */
    s += '<path d="M730 700 Q800 672 870 700 Q838 756 800 760 Q762 756 730 700Z" fill="#160a08"/>';
    s += '<g fill="url(#' + p + 'bub)" stroke="rgba(255,230,180,.5)" stroke-width="2"><circle cx="792" cy="640" r="16"/><circle cx="826" cy="590" r="11"/><circle cx="780" cy="556" r="8"/><circle cx="812" cy="520" r="6"/></g>';
    /* 按在水面的一只手：你自己的手 */
    s += '<g transform="translate(1210 760) rotate(-24)" opacity=".92"><path d="M0 0 C-40 -110 -30 -200 -10 -250 C0 -262 14 -256 14 -236 L14 -130 L24 -270 C28 -286 48 -284 48 -264 L44 -132 L62 -256 C68 -272 88 -268 86 -248 L74 -120 L96 -212 C102 -226 120 -220 116 -202 L92 -60 C84 -10 60 20 30 26Z" fill="url(#' + p + 'skin)" stroke="#2a1a12" stroke-width="5"/></g>';
    s += '<g opacity=".55">' + speckles(4532, 70, '#ffd58a', 300, 120, 1300, 940, 3.2) + '</g>';
    s += vignette(p);
    return wrap(s, 'self');
  };

  /* 取任意一张脸；未知名字退回守门人（旧 A.scare） */
  A.face.get = function (kind) {
    if (A.face[kind] && typeof A.face[kind] === 'function') return A.face[kind]();
    return A.scare();
  };
})();
