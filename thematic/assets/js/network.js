/* ============================================================
   专项突破练习 · 知识网络（小学 + 初中知识点上下关联点状网络动态图）
   - 上方「小学数学」、下方「初中数学」，虚线簇内关联 + 跨学段衔接曲线 + 流动光点
   - 悬停高亮考点并浮出名称卡片，点击动点进入对应训练页
   - 宽屏采用坐标宽 1280 的横向布局，高度随容器比例自适应以铺满画布；窄屏 / 手机自动切为纵向堆叠布局（可上下滚动）
   ============================================================ */
(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  /* 小学 → 初中 跨学段衔接（语义近似的知识点对） */
  const CROSS_PAIRS = [
    ['p-decimal-meaning', 'j-rational-know'],
    ['p-decimal-addsub', 'j-rational-calc'],
    ['p-decimal-mul', 'j-rational-calc'],
    ['p-decimal-div', 'j-rational-calc'],
    ['p-fraction-meaning', 'j-fraction-calc'],
    ['p-fraction-addsub', 'j-fraction-calc'],
    ['p-mixed-operate', 'j-real-calc'],
    ['p-letter', 'j-integral-addsub'],
    ['p-simple-eq', 'j-eq-linear'],
    ['p-proportion', 'j-linear-fn'],
    ['p-proportion', 'j-inverse-fn'],
    ['p-plane-shape', 'j-triangle'],
    ['p-perimeter-area', 'j-quadrilateral'],
    ['p-circle', 'j-circle'],
    ['p-symmetry', 'j-transform'],
    ['p-direction', 'j-coordinate'],
    ['p-data-collect', 'j-data-analysis'],
    ['p-average-chart', 'j-data-analysis'],
    ['p-possibility', 'j-probability'],
    ['p-chicken-rabbit', 'j-eq-system'],
    ['p-tree-planting', 'j-eq-linear']
  ];

  const PALETTE = {
    primary: {
      dot: '#f08a24', halo: '#f5a44b', spoke: '#efc793',
      hubFill: '#fff5e8', hubStroke: '#f2d3ac', hubText: '#9a5208', hubCount: '#bd7b33',
      bandFill: '#fffaf3', bandStroke: '#f3e2cb', bandText: '#a0601a'
    },
    junior: {
      dot: '#12995c', halo: '#3fb77f', spoke: '#a6dcc2',
      hubFill: '#eaf8f1', hubStroke: '#bde8d4', hubText: '#08663f', hubCount: '#3d8b6a',
      bandFill: '#f5fbf8', bandStroke: '#d9efe4', bandText: '#0c6d47'
    }
  };
  const FALLBACK_PAL = PALETTE.junior;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function textWidth(str, fs) {
    let w = 0;
    for (const ch of String(str)) {
      w += /[\u2E80-\u9FFF\uFF00-\uFFEF\u3000-\u303F]/.test(ch) ? fs : fs * 0.56;
    }
    return w;
  }

  function hubWidth(name, count) {
    return Math.round(textWidth(name, 13) + 6 + textWidth(String(count), 10.5) + 32);
  }

  function seedOf(str) {
    let h = 0;
    for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
  }

  /* ---------- 数据模型：按数据顺序归并学段 → 领域 → 考点 ---------- */
  function buildModel(leaves) {
    const stages = [];
    const stageMap = new Map();
    const leafById = new Map();
    const domainById = new Map();
    leaves.forEach((leaf) => {
      leafById.set(leaf.id, leaf);
      let st = stageMap.get(leaf.stageId);
      if (!st) {
        st = { id: leaf.stageId, label: leaf.stageLabel, domains: [], _d: new Map() };
        stageMap.set(leaf.stageId, st);
        stages.push(st);
      }
      const dk = leaf.stageId + ':' + (leaf.domain || '其他');
      let dm = st._d.get(dk);
      if (!dm) {
        dm = { id: dk, name: leaf.domain || '其他', stageId: leaf.stageId, stageLabel: leaf.stageLabel, leaves: [] };
        st._d.set(dk, dm);
        st.domains.push(dm);
        domainById.set(dk, dm);
      }
      dm.leaves.push(leaf);
    });
    return { stages, leafById, domainById };
  }

  /* ---------- 簇内环形排布 ---------- */
  function bestInnerAngles(k, outerAngles) {
    const step = 360 / k;
    let best = null;
    let bestScore = -1;
    for (let phi = 0; phi < step; phi += 2) {
      const cand = Array.from({ length: k }, (_, j) => -90 + phi + j * step);
      let score = 999;
      cand.forEach((a) => {
        outerAngles.forEach((o) => {
          let d = Math.abs(a - o) % 360;
          if (d > 180) d = 360 - d;
          score = Math.min(score, d);
        });
      });
      if (score > bestScore + 1e-6) { bestScore = score; best = cand; }
    }
    return best || Array.from({ length: k }, (_, j) => -90 + j * step);
  }

  function ringSpec(n, capX, capY, mode, ryScale) {
    const wide = mode === 'wide';
    const sy = wide && ryScale ? ryScale : 1;
    const mk = (rx, ry, angles) => ({ rx: Math.min(rx, capX), ry: Math.min(ry * sy, capY), angles });
    const even = (count, start) => Array.from({ length: count }, (_, k) => start + k * 360 / count);
    if (n <= 1) return [mk(0, wide ? 74 : 64, [90])];
    if (n === 2) return [mk(wide ? 90 : 78, wide ? 80 : 48, [150, 30])];
    if (n === 3) return [mk(wide ? 100 : 92, wide ? 88 : 64, [210, 330, 90])];
    if (n <= 6) return [mk(wide ? 106 : 96, wide ? 94 : 80, even(n, -90))];
    const inner = n <= 7 ? 3 : (n <= 9 ? 4 : 5);
    const outer = n - inner;
    const outerAngles = even(outer, -90);
    const innerAngles = bestInnerAngles(inner, outerAngles);
    return [
      mk(wide ? 98 : 84, wide ? 82 : 62, innerAngles),
      mk(wide ? 194 : 146, wide ? 117 : 104, outerAngles)
    ];
  }

  function rowHeight(n) {
    if (n <= 1) return 150;
    if (n === 2) return 156;
    if (n === 3) return 174;
    if (n <= 6) return 206;
    return 256;
  }

  /* ---------- 标签避让：下方 → 上方 → 右侧 → 左侧，仍冲突则暂时隐藏（悬停显示） ---------- */
  function finishLayout(L, model) {
    const taken = [];
    L.hubs.forEach((h) => taken.push({ x: h.x - h.w / 2 - 2, y: h.y - 17, w: h.w + 4, h: 34 }));
    L.stages.forEach((st) => {
      const tagW = 12 + textWidth(`${st.label} · ${st.count} 个考点`, 11.5) + 8;
      taken.push({ x: st.band.x + 13, y: st.band.y + 6, w: tagW, h: 28 });
    });
    if (L.divider) taken.push({ x: L.divider.x - 94, y: L.divider.y - 17, w: 188, h: 34 });
    L.nodes.forEach((n) => {
      taken.push({ x: n.x - 9, y: n.y - 9, w: 18, h: 18, own: n.id });
      n.hitR = L.mode === 'wide' ? 17 : 21;
    });

    const fs = L.mode === 'wide' ? 12.2 : 12;
    const bandOf = new Map(L.stages.map((st) => [st.id, st.band]));
    const sorted = L.nodes.slice().sort((a, b) => (a.y - b.y) || (a.x - b.x));
    sorted.forEach((n) => {
      const w = textWidth(n.name, fs) + 2;
      const h = 15;
      const band = bandOf.get(n.stageId);
      const bounds = { x0: band.x + 6, y0: band.y + 4, x1: band.x + band.w - 6, y1: band.y + band.h - 3 };
      const cands = [
        { lx: 0, ly: 21, anchor: 'middle', rect: { x: n.x - w / 2, y: n.y + 8, w, h } },
        { lx: 0, ly: -11, anchor: 'middle', rect: { x: n.x - w / 2, y: n.y - 26, w, h } },
        { lx: 11, ly: 4.5, anchor: 'start', rect: { x: n.x + 11, y: n.y - 7, w, h } },
        { lx: -11, ly: 4.5, anchor: 'end', rect: { x: n.x - 11 - w, y: n.y - 7, w, h } }
      ];
      let pick = null;
      for (let ci = 0; ci < cands.length; ci += 1) {
        const r = cands[ci].rect;
        if (r.x < bounds.x0 || r.y < bounds.y0 || r.x + r.w > bounds.x1 || r.y + r.h > bounds.y1) continue;
        const hit = taken.some((t) => t.own !== n.id
          && !(r.x + r.w + 4 <= t.x || t.x + t.w + 4 <= r.x || r.y + r.h + 3 <= t.y || t.y + t.h + 3 <= r.y));
        if (hit) continue;
        pick = cands[ci];
        break;
      }
      if (pick) {
        n.label = { lx: pick.lx, ly: pick.ly, anchor: pick.anchor, quiet: false };
        taken.push(pick.rect);
      } else {
        n.label = { lx: 0, ly: 21, anchor: 'middle', quiet: true };
      }
    });

    /* 跨学段衔接：共端点时控制点左右扇出，避免曲线完全重叠 */
    const byId = new Map(L.nodes.map((n) => [n.id, n]));
    const pairs = CROSS_PAIRS.filter(([a, b]) => byId.has(a) && byId.has(b)).map(([a, b]) => ({ a, b }));
    const srcCount = new Map();
    const dstCount = new Map();
    pairs.forEach((pr) => {
      srcCount.set(pr.a, (srcCount.get(pr.a) || 0) + 1);
      dstCount.set(pr.b, (dstCount.get(pr.b) || 0) + 1);
    });
    const srcSeen = new Map();
    const dstSeen = new Map();
    pairs.forEach((pr, i) => {
      const n1 = byId.get(pr.a);
      const n2 = byId.get(pr.b);
      const si = srcSeen.get(pr.a) || 0;
      srcSeen.set(pr.a, si + 1);
      const di = dstSeen.get(pr.b) || 0;
      dstSeen.set(pr.b, di + 1);
      const off1 = (si - ((srcCount.get(pr.a) || 1) - 1) / 2) * 44;
      const off2 = (di - ((dstCount.get(pr.b) || 1) - 1) / 2) * 44;
      const dy = n2.y - n1.y;
      const d = `M ${n1.x.toFixed(1)} ${n1.y.toFixed(1)} C ${(n1.x + off1).toFixed(1)} ${(n1.y + dy * 0.44).toFixed(1)}, ${(n2.x + off2).toFixed(1)} ${(n2.y - dy * 0.44).toFixed(1)}, ${n2.x.toFixed(1)} ${n2.y.toFixed(1)}`;
      L.crosses.push({ a: pr.a, b: pr.b, d, phase: (i * 0.37) % 1, speed: 0.30 + (i % 5) * 0.035 });
    });
  }

  /* ---------- 宽屏布局：坐标 1280 宽，高度随容器比例自适应，铺满整个画布 ---------- */
  function layoutWide(model, cw, ch) {
    const W = 1280;
    const ratio = (cw > 0 && ch > 0) ? ch / cw : 800 / 1280;
    const H = Math.round(Math.max(440, Math.min(1240, W * ratio)));
    const top = 14;
    const bottom = 14;
    const gap = 46;
    const avail = H - top - bottom - gap;
    const h1 = Math.round(avail * 0.49);
    const h2 = avail - h1;
    const bands = [
      { x: 12, y: top, w: W - 24, h: h1, cy: top + h1 / 2 },
      { x: 12, y: top + h1 + gap, w: W - 24, h: h2, cy: top + h1 + gap + h2 / 2 }
    ];
    const L = {
      mode: 'wide', W, H,
      stages: [], nodes: [], spokes: [], hubs: [], crosses: [],
      divider: { x: W / 2, y: top + h1 + gap / 2, x1: 72, x2: W - 72 },
      gradTop: top, gradBottom: H - bottom
    };
    model.stages.forEach((stage, si) => {
      const band = bands[Math.min(si, bands.length - 1)];
      const weights = stage.domains.map((dm) => dm.leaves.length + 3.2);
      const total = weights.reduce((a, b) => a + b, 0);
      const regionX = band.x + 12;
      const regionW = band.w - 24;
      const stOut = { id: stage.id, label: stage.label, band, domains: [], count: 0 };
      let cursor = regionX;
      const capY = Math.max(34, band.h / 2 - 42);
      const ryScale = Math.max(0.62, Math.min(1.6, capY / 117));
      stage.domains.forEach((dm, di) => {
        const w = regionW * weights[di] / total;
        const cx = cursor + w / 2;
        cursor += w;
        const hub = { id: dm.id, name: dm.name, count: dm.leaves.length, x: cx, y: band.cy, w: hubWidth(dm.name, dm.leaves.length), stageId: stage.id };
        L.hubs.push(hub);
        const domOut = Object.assign({}, hub, { nodes: [] });
        const rings = ringSpec(dm.leaves.length, Math.max(40, w / 2 - 22), capY, 'wide', ryScale);
        let idx = 0;
        rings.forEach((ring) => {
          ring.angles.forEach((ang) => {
            if (idx >= dm.leaves.length) return;
            const leaf = dm.leaves[idx];
            idx += 1;
            const rad = ang * Math.PI / 180;
            const node = {
              id: leaf.id, name: leaf.name, leaf,
              x: cx + ring.rx * Math.cos(rad), y: band.cy + ring.ry * Math.sin(rad),
              stageId: stage.id, domainId: dm.id, hubId: dm.id
            };
            L.nodes.push(node);
            domOut.nodes.push(node);
            L.spokes.push({ hubId: dm.id, leafId: leaf.id, stageId: stage.id, x1: cx, y1: band.cy, x2: node.x, y2: node.y });
          });
        });
        stOut.domains.push(domOut);
        stOut.count += dm.leaves.length;
      });
      L.stages.push(stOut);
    });
    finishLayout(L, model);
    return L;
  }

  /* ---------- 窄屏布局：纵向堆叠，可上下滚动 ---------- */
  function layoutStacked(model, W) {
    const padX = 10;
    const L = {
      mode: 'stacked', W, H: 0,
      stages: [], nodes: [], spokes: [], hubs: [], crosses: [],
      divider: null, gradTop: 14, gradBottom: 0
    };
    let y = 14;
    model.stages.forEach((stage, si) => {
      if (si > 0) {
        L.divider = { x: W / 2, y: y + 30, x1: 26, x2: W - 26 };
        y += 62;
      }
      const bandTop = y;
      let cursor = bandTop + 42;
      let bandH = 50;
      const stOut = { id: stage.id, label: stage.label, band: null, domains: [], count: 0 };
      stage.domains.forEach((dm) => {
        const n = dm.leaves.length;
        const rh = rowHeight(n);
        const cy = cursor + rh / 2;
        cursor += rh;
        bandH += rh;
        const hub = { id: dm.id, name: dm.name, count: n, x: W / 2, y: cy, w: hubWidth(dm.name, n), stageId: stage.id };
        L.hubs.push(hub);
        const domOut = Object.assign({}, hub, { nodes: [] });
        const rings = ringSpec(n, W / 2 - padX - 26, rh / 2 - 26, 'stacked');
        let idx = 0;
        rings.forEach((ring) => {
          ring.angles.forEach((ang) => {
            if (idx >= n) return;
            const leaf = dm.leaves[idx];
            idx += 1;
            const rad = ang * Math.PI / 180;
            const node = {
              id: leaf.id, name: leaf.name, leaf,
              x: hub.x + ring.rx * Math.cos(rad), y: cy + ring.ry * Math.sin(rad),
              stageId: stage.id, domainId: dm.id, hubId: dm.id
            };
            L.nodes.push(node);
            domOut.nodes.push(node);
            L.spokes.push({ hubId: dm.id, leafId: leaf.id, stageId: stage.id, x1: hub.x, y1: cy, x2: node.x, y2: node.y });
          });
        });
        stOut.domains.push(domOut);
        stOut.count += n;
      });
      bandH += 8;
      stOut.band = { x: padX, y: bandTop, w: W - padX * 2, h: bandH, cy: 0 };
      L.stages.push(stOut);
      y = bandTop + bandH + 14;
    });
    L.H = Math.round(y + 6);
    L.gradBottom = L.H - 20;
    finishLayout(L, model);
    return L;
  }

  /* ---------- SVG 标记 ---------- */
  function nodeMarkup(n) {
    const c = PALETTE[n.stageId] || FALLBACK_PAL;
    const leaf = n.leaf;
    const aria = `${leaf.name}，${leaf.stageLabel}${leaf.domain ? ' · ' + leaf.domain : ''}，${leaf.meta || ''}${leaf.ready ? '，回车进入训练页' : '，训练页编排中'}`;
    const delay = (-(seedOf(n.id) % 36) / 10).toFixed(1);
    const lab = n.label;
    return `<g class="net-node ${n.stageId}${leaf.ready ? '' : ' pending'}${lab.quiet ? ' is-quiet' : ''}" data-leaf="${esc(n.id)}" data-domain="${esc(n.domainId)}" tabindex="0" role="button" aria-label="${esc(aria)}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})" style="--d:${delay}s">`
      + `<circle class="net-hit" r="${n.hitR}"/>`
      + `<circle class="net-halo" r="12.5" fill="${c.halo}"/>`
      + `<circle class="net-dot" r="6.2" fill="${c.dot}"/>`
      + `<text class="net-label" x="${lab.lx}" y="${lab.ly}" text-anchor="${lab.anchor}">${esc(n.name)}</text>`
      + '</g>';
  }

  function buildMarkup(L) {
    let out = `<defs>
      <linearGradient id="netCrossGrad" gradientUnits="userSpaceOnUse" x1="0" y1="${L.gradTop}" x2="0" y2="${L.gradBottom}">
        <stop offset="0" stop-color="#f0973a"/><stop offset="0.55" stop-color="#3ca774"/><stop offset="1" stop-color="#109457"/>
      </linearGradient>
      <filter id="netSoft" x="-40%" y="-60%" width="180%" height="220%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#17382a" flood-opacity="0.12"/>
      </filter>
    </defs>`;

    /* 学段底图与角标 */
    L.stages.forEach((st) => {
      const c = PALETTE[st.id] || FALLBACK_PAL;
      out += `<rect class="net-band" x="${st.band.x}" y="${st.band.y}" width="${st.band.w}" height="${st.band.h}" rx="${L.mode === 'wide' ? 26 : 20}" fill="${c.bandFill}" stroke="${c.bandStroke}" stroke-width="1.4" stroke-dasharray="6 7"/>`;
      out += `<g class="net-band-tag" transform="translate(${st.band.x + 18} ${st.band.y + 22})">`
        + `<circle r="4.5" fill="${c.dot}"/>`
        + `<text x="11" y="4" font-size="11.5" font-weight="700" fill="${c.bandText}" letter-spacing=".3">${esc(st.label)} · ${st.count} 个考点</text>`
        + '</g>';
    });

    /* 跨学段分隔 */
    if (L.divider) {
      const dv = L.divider;
      out += '<g class="net-divider">'
        + `<line x1="${dv.x1}" y1="${dv.y}" x2="${dv.x2}" y2="${dv.y}" stroke="#cfe1d8" stroke-width="1.4" stroke-dasharray="1 8" stroke-linecap="round"/>`
        + `<g transform="translate(${dv.x} ${dv.y})">`
        + '<rect x="-88" y="-14" width="176" height="28" rx="14" fill="#ffffff" stroke="#d7eae1" stroke-width="1.2"/>'
        + '<text text-anchor="middle" y="4" font-size="11.5" font-weight="650" fill="#5b7a6c" letter-spacing=".4">跨学段知识衔接</text>'
        + '</g></g>';
    }

    /* 连线：簇内点线 + 跨学段曲线 */
    out += '<g class="net-links">';
    L.spokes.forEach((sp) => {
      const c = PALETTE[sp.stageId] || FALLBACK_PAL;
      out += `<line class="net-spoke ${sp.stageId}" data-leaf="${esc(sp.leafId)}" data-domain="${esc(sp.hubId)}" x1="${sp.x1.toFixed(1)}" y1="${sp.y1.toFixed(1)}" x2="${sp.x2.toFixed(1)}" y2="${sp.y2.toFixed(1)}" stroke="${c.spoke}"/>`;
    });
    L.crosses.forEach((cr) => {
      out += `<path class="net-cross" data-a="${esc(cr.a)}" data-b="${esc(cr.b)}" d="${cr.d}"/>`;
    });
    out += '</g>';

    /* 跨学段流动光点 */
    out += '<g class="net-travelers">';
    L.crosses.forEach((cr, i) => {
      out += `<circle class="net-traveler" data-idx="${i}" r="2.7" fill="url(#netCrossGrad)" stroke="#ffffff" stroke-width=".9" opacity="0"/>`;
    });
    out += '</g>';

    /* 领域枢纽 */
    out += '<g class="net-hubs">';
    L.hubs.forEach((h) => {
      const c = PALETTE[h.stageId] || FALLBACK_PAL;
      out += `<g class="net-hub ${h.stageId}" data-domain="${esc(h.id)}" transform="translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})">`
        + `<rect x="${(-h.w / 2).toFixed(1)}" y="-15" width="${h.w}" height="30" rx="15" fill="${c.hubFill}" stroke="${c.hubStroke}" stroke-width="1.3" filter="url(#netSoft)"/>`
        + `<text class="net-hub-text" text-anchor="middle" y="4.5"><tspan font-size="13" font-weight="700" fill="${c.hubText}">${esc(h.name)}</tspan><tspan dx="4" font-size="10.5" font-weight="650" fill="${c.hubCount}">${h.count}</tspan></text>`
        + '</g>';
    });
    out += '</g>';

    /* 考点动点 */
    out += '<g class="net-nodes">';
    L.nodes.forEach((n) => { out += nodeMarkup(n); });
    out += '</g>';
    return out;
  }

  /* ---------- 挂载 ---------- */
  function mount(opts) {
    const container = opts.container;
    const model = buildModel(opts.leaves || []);
    const view = container.closest ? (container.closest('.network-view') || container) : container;
    const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'net-svg');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', '小学数学与初中数学知识点关联网络，点击圆点进入对应训练页');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    container.appendChild(svg);

    const tip = document.createElement('div');
    tip.className = 'net-tip';
    tip.setAttribute('role', 'tooltip');
    tip.hidden = true;
    container.appendChild(tip);

    const refs = { nodes: new Map(), hubs: new Map(), spokes: [], crosses: [], domains: new Map(), partners: new Map() };
    let travelers = [];
    let built = false;
    let running = false;
    let rafId = 0;
    let lastTs = 0;
    let clock = 0;
    let hotLeaf = null;
    let hotDomain = null;
    let tipKey = '';
    let resizeTimer = 0;
    let lastW = 0;
    let lastH = 0;
    let lastStacked = false;

    /* ----- 渲染 ----- */
    function render() {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (!cw || !ch) return;
      const aspect = cw / ch;
      const stacked = cw < 820 || aspect < 1.04;
      const L = stacked ? layoutStacked(model, cw < 560 ? 460 : 620) : layoutWide(model, cw, ch);
      lastW = cw;
      lastH = ch;
      lastStacked = stacked;
      view.classList.toggle('is-stacked', stacked);
      svg.classList.toggle('is-stacked', stacked);
      svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
      svg.innerHTML = buildMarkup(L);
      built = true;
      hotLeaf = null;
      hotDomain = null;
      tipKey = '';
      tip.hidden = true;
      afterRender(L);
    }

    function afterRender(L) {
      refs.nodes = new Map();
      refs.hubs = new Map();
      refs.domains = new Map();
      refs.partners = new Map();
      svg.querySelectorAll('.net-node').forEach((el) => {
        const id = el.dataset.leaf;
        refs.nodes.set(id, el);
        const dk = el.dataset.domain;
        if (!refs.domains.has(dk)) refs.domains.set(dk, []);
        refs.domains.get(dk).push(el);
      });
      svg.querySelectorAll('.net-hub').forEach((el) => refs.hubs.set(el.dataset.domain, el));
      refs.spokes = Array.prototype.slice.call(svg.querySelectorAll('.net-spoke'));
      refs.crosses = Array.prototype.slice.call(svg.querySelectorAll('.net-cross'));
      L.crosses.forEach((cr) => {
        if (!refs.partners.has(cr.a)) refs.partners.set(cr.a, new Set());
        if (!refs.partners.has(cr.b)) refs.partners.set(cr.b, new Set());
        refs.partners.get(cr.a).add(cr.b);
        refs.partners.get(cr.b).add(cr.a);
      });
      travelers = [];
      svg.querySelectorAll('.net-traveler').forEach((dot, i) => {
        const cr = L.crosses[i];
        const path = refs.crosses[i];
        if (!cr || !path || typeof path.getTotalLength !== 'function') return;
        let len = 0;
        try { len = path.getTotalLength(); } catch (err) { len = 0; }
        if (!len) return;
        travelers.push({ dot, path, len, phase: cr.phase, speed: cr.speed });
      });
      positionTravelers();
    }

    function positionTravelers() {
      for (let i = 0; i < travelers.length; i += 1) {
        const tr = travelers[i];
        const p = (((clock * tr.speed + tr.phase) % 1) + 1) % 1;
        if (typeof tr.path.getPointAtLength !== 'function') continue;
        let pt = null;
        try { pt = tr.path.getPointAtLength(p * tr.len); } catch (err) { pt = null; }
        if (!pt) continue;
        tr.dot.setAttribute('cx', pt.x.toFixed(1));
        tr.dot.setAttribute('cy', pt.y.toFixed(1));
        tr.dot.setAttribute('opacity', '0.95');
      }
    }

    function tick(ts) {
      if (!running) return;
      const dt = lastTs ? Math.min(48, ts - lastTs) : 16;
      lastTs = ts;
      clock += dt / 1000;
      positionTravelers();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (running || reduceMotion.matches) return;
      running = true;
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    /* ----- 高亮 ----- */
    function applyHot() {
      const hot = !!(hotLeaf || hotDomain);
      svg.classList.toggle('has-hot', hot);
      refs.nodes.forEach((el) => el.classList.remove('is-hot'));
      refs.hubs.forEach((el) => el.classList.remove('is-hot'));
      refs.spokes.forEach((el) => el.classList.remove('is-hot'));
      refs.crosses.forEach((el) => el.classList.remove('is-hot'));
      if (!hot) return;

      if (hotLeaf) {
        const nodeEl = refs.nodes.get(hotLeaf);
        if (nodeEl) nodeEl.classList.add('is-hot');
        const domId = nodeEl ? nodeEl.dataset.domain : null;
        const hubEl = domId ? refs.hubs.get(domId) : null;
        if (hubEl) hubEl.classList.add('is-hot');
        refs.spokes.forEach((sp) => {
          if (sp.dataset.leaf === hotLeaf || sp.dataset.domain === domId) sp.classList.add('is-hot');
        });
        const partners = refs.partners.get(hotLeaf);
        if (partners) {
          partners.forEach((pid) => {
            const pe = refs.nodes.get(pid);
            if (!pe) return;
            pe.classList.add('is-hot');
            const pd = pe.dataset.domain;
            if (pd && pd !== domId) {
              const ph = refs.hubs.get(pd);
              if (ph) ph.classList.add('is-hot');
            }
          });
        }
        refs.crosses.forEach((cr) => {
          if (cr.dataset.a === hotLeaf || cr.dataset.b === hotLeaf) cr.classList.add('is-hot');
        });
      } else if (hotDomain) {
        const hubEl = refs.hubs.get(hotDomain);
        if (hubEl) hubEl.classList.add('is-hot');
        (refs.domains.get(hotDomain) || []).forEach((el) => el.classList.add('is-hot'));
        refs.spokes.forEach((sp) => {
          if (sp.dataset.domain === hotDomain) sp.classList.add('is-hot');
        });
      }
    }

    function setHotLeaf(id) {
      if (hotLeaf === id && !hotDomain) return;
      hotLeaf = id;
      hotDomain = null;
      applyHot();
    }

    function setHotDomain(dk) {
      if (hotDomain === dk && !hotLeaf) return;
      hotLeaf = null;
      hotDomain = dk;
      applyHot();
    }

    function clearHot() {
      if (hotLeaf === null && hotDomain === null && !svg.classList.contains('has-hot') && tip.hidden) return;
      hotLeaf = null;
      hotDomain = null;
      applyHot();
      hideTip();
    }

    /* ----- 浮出卡片 ----- */
    function hideTip() {
      if (!tip.hidden) tip.hidden = true;
      tipKey = '';
    }

    function positionTip(e) {
      const rect = container.getBoundingClientRect();
      const yInView = e.clientY - rect.top;
      const x = e.clientX - rect.left + container.scrollLeft;
      const y = e.clientY - rect.top + container.scrollTop;
      const half = 112;
      const minX = Math.min(half, container.clientWidth / 2);
      const maxX = Math.max(minX, container.clientWidth - half);
      tip.style.left = Math.min(maxX, Math.max(minX, x)).toFixed(1) + 'px';
      tip.style.top = y.toFixed(1) + 'px';
      tip.classList.toggle('is-below', yInView < 118);
    }

    function showNodeTip(id, e) {
      const leaf = model.leafById.get(id);
      if (!leaf) return;
      if (tipKey !== 'n:' + id) {
        tipKey = 'n:' + id;
        const c = PALETTE[leaf.stageId] || FALLBACK_PAL;
        const crumb = [leaf.stageLabel, leaf.domain].filter(Boolean).join(' · ') + (leaf.topic ? ' / ' + leaf.topic : '');
        tip.innerHTML = `<span class="net-tip-kicker" style="color:${c.hubText}"><i style="background:${c.dot}"></i>${esc(crumb)}</span>`
          + `<strong class="net-tip-name">${esc(leaf.name)}</strong>`
          + `<span class="net-tip-meta">${esc(leaf.meta || '')}${leaf.edition ? ' · ' + esc(leaf.edition) : ''}</span>`
          + `<span class="net-tip-go">${leaf.ready ? '点击进入训练页' : '训练页编排中'}<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
        tip.hidden = false;
      }
      positionTip(e);
    }

    function showHubTip(dk, e) {
      const dm = model.domainById.get(dk);
      if (!dm) return;
      if (tipKey !== 'd:' + dk) {
        tipKey = 'd:' + dk;
        const c = PALETTE[dm.stageId] || FALLBACK_PAL;
        tip.innerHTML = `<span class="net-tip-kicker" style="color:${c.hubText}"><i style="background:${c.dot}"></i>${esc(dm.stageLabel)}</span>`
          + `<strong class="net-tip-name">${esc(dm.name)}</strong>`
          + `<span class="net-tip-meta">共 ${dm.leaves.length} 个考点</span>`
          + '<span class="net-tip-go">把光标移到圆点上查看名称</span>';
        tip.hidden = false;
      }
      positionTip(e);
    }

    /* ----- 事件 ----- */
    function closestIn(target, selector) {
      return target && target.closest ? target.closest(selector) : null;
    }

    function onPointerMove(e) {
      if (e.pointerType === 'touch') return;
      const nodeEl = closestIn(e.target, '.net-node');
      if (nodeEl) {
        const id = nodeEl.dataset.leaf;
        setHotLeaf(id);
        showNodeTip(id, e);
        return;
      }
      const hubEl = closestIn(e.target, '.net-hub');
      if (hubEl) {
        const dk = hubEl.dataset.domain;
        setHotDomain(dk);
        showHubTip(dk, e);
        return;
      }
      clearHot();
    }

    function onPointerLeave() {
      clearHot();
    }

    function onFocusIn(e) {
      const nodeEl = closestIn(e.target, '.net-node');
      if (!nodeEl) return;
      const id = nodeEl.dataset.leaf;
      setHotLeaf(id);
      const r = nodeEl.getBoundingClientRect();
      showNodeTip(id, { clientX: r.left + r.width / 2, clientY: r.top + 4 });
    }

    function onFocusOut() {
      clearHot();
    }

    function onKeyDown(e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
      const nodeEl = closestIn(e.target, '.net-node');
      if (!nodeEl) return;
      e.preventDefault();
      activate(nodeEl.dataset.leaf);
    }

    function onClick(e) {
      const nodeEl = closestIn(e.target, '.net-node');
      if (!nodeEl) return;
      activate(nodeEl.dataset.leaf);
    }

    function activate(id) {
      const leaf = model.leafById.get(id);
      if (!leaf || !leaf.ready) return;
      clearHot();
      if (typeof opts.onSelect === 'function') opts.onSelect(id);
    }

    svg.addEventListener('pointermove', onPointerMove);
    svg.addEventListener('pointerleave', onPointerLeave);
    svg.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') clearHot(); });
    svg.addEventListener('focusin', onFocusIn);
    svg.addEventListener('focusout', onFocusOut);
    svg.addEventListener('keydown', onKeyDown);
    svg.addEventListener('click', onClick);

    /* ----- 尺寸变化 ----- */
    function scheduleCheck() {
      if (!container.clientWidth) return;
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = 0;
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        if (!cw || !ch) return;
        const stacked = cw < 820 || (cw / ch) < 1.04;
        if (!built || stacked !== lastStacked || Math.abs(cw - lastW) > 28 || Math.abs(ch - lastH) > 40) render();
      }, 140);
    }

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(scheduleCheck);
      ro.observe(container);
    }
    window.addEventListener('resize', scheduleCheck);

    return {
      show() {
        render();
        startLoop();
      },
      hide() {
        stopLoop();
        clearHot();
      },
      refresh() {
        lastW = 0;
        render();
      }
    };
  }

  window.TrainingNetwork = { mount };
})();
