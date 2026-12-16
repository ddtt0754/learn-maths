/* ============================================================
   专项突破练习 · 主页交互
   功能：知识树展开 / 收起、关键词筛选、顶部计时器、iframe 训练页联动、
        PDF 下载 / 打印 / 新窗口 / 全屏、待上线空状态
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.TRAINING_DATA;
  if (!DATA || !Array.isArray(DATA.stages) || !DATA.pages) {
    console.error('TRAINING_DATA 未正确加载');
    return;
  }

  const PAGES = DATA.pages;
  const $ = (id) => document.getElementById(id);

  // ---------- DOM ----------
  const app = $('app');
  const sidebar = $('sidebar');
  const drawerBackdrop = $('drawerBackdrop');
  const sidebarToggle = $('sidebarToggle');
  const menuBtn = $('menuBtn');
  const searchInput = $('searchInput');
  const searchClear = $('searchClear');
  const treeScroll = $('treeScroll');
  const treeRoot = $('treeRoot');
  const searchSummary = $('searchSummary');
  const searchEmpty = $('searchEmpty');
  const sideTotalBadge = $('sideTotalBadge');
  const crumbs = $('crumbs');
  const docEyebrow = $('docEyebrow');
  const docTitle = $('docTitle');
  const docKind = $('docKind');
  const docMeta = $('docMeta');
  const pdfBtn = $('pdfBtn');
  const openBtn = $('openBtn');
  const fullBtn = $('fullBtn');
  const stage = $('stage');
  const stageFrame = $('stageFrame');
  const trainingFrame = $('trainingFrame');
  const emptyView = $('emptyView');
  const fullscreenExit = $('fullscreenExit');
  const toast = $('toast');
  const helpDialog = $('helpDialog');
  const helpBtnTop = $('helpBtnTop');
  const networkView = $('networkView');
  const netCanvas = $('netCanvas');
  const netHomeBtn = $('netHomeBtn');
  const brandHome = $('brandHome');

  const mobileQuery = window.matchMedia('(max-width: 1024px)');
  const MAX_KEYWORDS = 10;

  // ---------- 图标 ----------
  const ICONS = {
    chevron: '<svg class="stage-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 3.8 3.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const EMPTY_ART = `
    <svg class="empty-art" viewBox="0 0 200 140" fill="none" aria-hidden="true">
      <circle cx="100" cy="72" r="60" fill="#f1fbf6"/>
      <circle cx="100" cy="72" r="44" stroke="#c2ead6" stroke-width="1.6" stroke-dasharray="4 6" stroke-linecap="round"/>
      <ellipse cx="100" cy="122" rx="58" ry="8" fill="#e2efe8"/>
      <g transform="rotate(-5 100 72)">
        <rect x="62" y="22" width="78" height="96" rx="10" fill="#ffffff" stroke="#c3e7d4" stroke-width="2"/>
        <rect x="74" y="38" width="34" height="7" rx="3.5" fill="#16a062"/>
        <rect x="74" y="53" width="52" height="4" rx="2" fill="#d6ecdf"/>
        <rect x="74" y="63" width="45" height="4" rx="2" fill="#d6ecdf"/>
        <rect x="74" y="73" width="50" height="4" rx="2" fill="#d6ecdf"/>
        <rect x="74" y="88" width="56" height="1.8" rx=".9" fill="#e4efe9"/>
        <rect x="74" y="98" width="56" height="1.8" rx=".9" fill="#e4efe9"/>
      </g>
      <g transform="translate(141 72) rotate(9)">
        <rect x="0" y="0" width="40" height="44" rx="9" fill="#16a062"/>
        <rect x="9" y="14" width="22" height="4" rx="2" fill="#ffffff"/>
        <rect x="9" y="24" width="14" height="4" rx="2" fill="#a8e4c6"/>
      </g>
      <g transform="translate(40 35)">
        <circle cx="14" cy="14" r="14" fill="#fff3e2"/>
        <path d="M14 7.5v13M7.5 14h13" stroke="#eb8a23" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g fill="#b3e7cd">
        <circle cx="53" cy="102" r="3"/>
        <circle cx="157" cy="34" r="3"/>
        <circle cx="165" cy="107" r="2.4"/>
      </g>
      <g fill="#f7bd6a">
        <circle cx="47" cy="70" r="2.4"/>
        <circle cx="152" cy="55" r="2.2"/>
      </g>
    </svg>`;

  // ---------- 基础工具 ----------
  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\s\u00a0·•・\-—_/\\、，,。.：:；;（）()【】\[\]「」『』"“”'‘’]/g, '')
      .replace(/的/g, '');
  }

  function highlight(text, tokens) {
    if (!tokens || !tokens.length) return esc(text);
    const pattern = tokens.slice().sort((a, b) => b.length - a.length).map(escapeRegExp).join('|');
    if (!pattern) return esc(text);
    const regex = new RegExp(pattern, 'gi');
    let result = '';
    let last = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (!match[0]) { regex.lastIndex += 1; continue; }
      result += esc(text.slice(last, match.index)) + '<mark>' + esc(match[0]) + '</mark>';
      last = match.index + match[0].length;
    }
    return result + esc(text.slice(last));
  }

  function tokenize(raw) {
    const parts = String(raw || '').split(/[\s,，、;；+]+/).map((item) => item.trim()).filter(Boolean);
    const seen = new Set();
    const tokens = [];
    for (const part of parts) {
      const norm = normalize(part);
      if (!norm || seen.has(norm)) continue;
      seen.add(norm);
      tokens.push({ raw: part, norm });
      if (tokens.length >= MAX_KEYWORDS) break;
    }
    return tokens;
  }

  function shortName(node) {
    return node.chipName || String(node.name).split(' · ')[0];
  }

  // ---------- 建立知识树索引 ----------
  const index = new Map();
  const leafIds = [];
  const stageStats = new Map();
  let totalReady = 0;

  function hasPage(id) {
    const entry = index.get(id);
    return !!(entry && entry.kind === 'leaf' && entry.ready);
  }

  function walk(children, parent, trail, stageObj, stat) {
    (children || []).forEach((node) => {
      const path = trail.concat(node);
      if (Array.isArray(node.children) && node.children.length) {
        index.set(node.id, { kind: 'group', node, parent, stage: stageObj, path });
        walk(node.children, node, path, stageObj, stat);
        return;
      }
      const page = node.pageId && PAGES[node.pageId] ? PAGES[node.pageId] : null;
      const ready = !!page;
      const entry = { kind: 'leaf', node, parent, stage: stageObj, path, ready, page };
      const haystack = path.map((item) => item.name).concat(page ? [page.kind || ''] : []);
      entry.normHay = normalize(haystack.join(' '));
      index.set(node.id, entry);
      leafIds.push(node.id);
      stat.total += 1;
      if (ready) { stat.ready += 1; totalReady += 1; }
    });
  }

  DATA.stages.forEach((stageObj) => {
    const stat = { total: 0, ready: 0 };
    stageStats.set(stageObj.id, stat);
    index.set(stageObj.id, { kind: 'stage', node: stageObj, parent: null, stage: stageObj, path: [stageObj] });
    walk(stageObj.children, stageObj, [stageObj], stageObj, stat);
  });

  const totalLeaves = leafIds.length;

  function ancestorsOf(id) {
    const entry = index.get(id);
    if (!entry) return [];
    return entry.path.slice(0, -1).map((item) => item.id);
  }

  function getEntry(id) {
    const entry = index.get(id);
    return entry && entry.kind === 'leaf' ? entry : null;
  }

  function getActiveEntry() {
    return getEntry(state.activeLeafId);
  }

  function getActivePage() {
    const entry = getActiveEntry();
    return entry && entry.ready ? entry.page : null;
  }

  // ---------- 状态 ----------
  const state = {
    activeLeafId: null,
    query: '',
    tokens: [],
    highlightTokens: [],
    searchActive: false,
    matchedIds: null,
    searchOpen: new Set(),
    expanded: new Set(),
    lastReadyLeafId: null,
    requestedFile: null,
    loadedFile: null
  };

  // ---------- 提示条 ----------
  let toastTimer = null;
  function showToast(message, duration = 2400) {
    toast.textContent = message;
    toast.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-show'), duration);
  }

  // ---------- 知识树渲染 ----------
  function renderLeaf(entry, ctx) {
    const node = entry.node;
    const active = node.id === state.activeLeafId;
    const metaText = entry.ready ? `${entry.page.questions || ''} 题` : '待上线';
    const classes = ['node-btn', 'leaf-btn', entry.ready ? 'ready' : 'pending'];
    if (active) classes.push('active');
    const title = entry.ready
      ? `${node.name} · ${entry.page.kind}（${entry.page.questions || ''} 题）`
      : `${node.name} · 训练页编排中`;
    return `<div class="tree-node leaf-node" data-id="${esc(node.id)}">
      <div class="node-row">
        <button class="${classes.join(' ')}" type="button" data-action="select-leaf" data-id="${esc(node.id)}"${active ? ' aria-current="true"' : ''} title="${esc(title)}">
          <span class="leaf-label">${highlight(node.name, ctx.highlight)}</span>
          <span class="leaf-meta">${esc(metaText)}</span>
        </button>
      </div>
    </div>`;
  }

  function renderNode(node, ctx) {
    const entry = index.get(node.id);
    if (!entry) return { html: '', count: 0 };
    if (entry.kind === 'leaf') {
      if (ctx.search && !ctx.matched.has(node.id)) return { html: '', count: 0 };
      return { html: renderLeaf(entry, ctx), count: 1 };
    }

    let body = '';
    let count = 0;
    node.children.forEach((child) => {
      const part = renderNode(child, ctx);
      if (part.html) {
        body += part.html;
        count += part.count;
      }
    });
    if (!body) return { html: '', count: 0 };

    const open = ctx.openSet.has(node.id);
    const onPath = ctx.activeAncestors.has(node.id);
    const childrenId = `children-${node.id}`;
    const html = `<div class="tree-node group-node${open ? ' is-open' : ''}" data-id="${esc(node.id)}">
      <div class="node-row">
        <button class="node-btn group-btn${onPath ? ' is-on-path' : ''}" type="button" data-action="toggle-group" data-id="${esc(node.id)}" aria-expanded="${open}" aria-controls="${childrenId}" title="${esc(node.name)}">
          <span class="node-icon" aria-hidden="true"></span>
          <span class="node-label">${highlight(node.name, ctx.highlight)}</span>
        </button>
      </div>
      <div class="tree-children" id="${childrenId}"${open ? '' : ' hidden'}>${body}</div>
    </div>`;
    return { html, count };
  }

  function renderTree() {
    const activeEntry = getActiveEntry();
    const activeAncestors = new Set(activeEntry ? ancestorsOf(activeEntry.node.id) : []);
    const ctx = {
      activeAncestors,
      search: state.searchActive,
      matched: state.matchedIds || new Set(),
      openSet: state.searchActive ? state.searchOpen : state.expanded,
      highlight: state.highlightTokens
    };

    let html = '';
    DATA.stages.forEach((stageObj) => {
      const stat = stageStats.get(stageObj.id) || { ready: 0 };
      let body = '';
      (stageObj.children || []).forEach((child) => {
        const part = renderNode(child, ctx);
        if (part.html) body += part.html;
      });
      if (!body) return;

      const open = ctx.openSet.has(stageObj.id);
      const bodyId = `stage-body-${stageObj.id}`;
      html += `<section class="stage-block" data-stage="${esc(stageObj.id)}">
        <button class="stage-head" type="button" data-action="toggle-stage" data-id="${esc(stageObj.id)}" aria-expanded="${open}" aria-controls="${bodyId}">
          <span class="stage-glyph" aria-hidden="true">${esc(stageObj.short || stageObj.label.charAt(0))}</span>
          <span class="stage-name">${esc(stageObj.label)}</span>
          <span class="stage-count">${stat.ready} 份训练页</span>
          ${ICONS.chevron}
        </button>
        <div class="stage-body" id="${bodyId}"${open ? '' : ' hidden'}>${body}</div>
      </section>`;
    });

    treeRoot.innerHTML = html;
    treeRoot.hidden = state.searchActive && state.matchedIds && state.matchedIds.size === 0;
    updateSearchChrome();
  }

  function updateSearchChrome() {
    if (!state.searchActive) {
      searchSummary.hidden = true;
      searchEmpty.hidden = true;
      return;
    }

    const count = state.matchedIds ? state.matchedIds.size : 0;
    if (count > 0) {
      searchSummary.hidden = false;
      searchEmpty.hidden = true;
      const rule = state.tokens.length > 1 ? '需同时包含全部关键词' : '';
      searchSummary.innerHTML = `<span class="summary-main">找到 <b>${count}</b> 个相关考点</span>${rule ? `<span class="summary-rule">${rule}</span>` : ''}`;
      return;
    }

    searchSummary.hidden = true;
    searchEmpty.hidden = false;
    const keywordText = state.tokens.map((item) => item.raw).join(' ');
    searchEmpty.innerHTML = `<div class="empty-ico">${ICONS.search}</div>
      <strong>没有找到相关考点</strong>
      <p>没有同时包含「${esc(keywordText)}」的考点。试试减少关键词，或换一个更短的关键词。</p>
      <button class="link-btn" type="button" data-action="clear-search">清空关键词</button>`;
  }

  function refreshSearch(options) {
    const opts = Object.assign({ resetScroll: true }, options);
    state.query = searchInput.value;
    searchClear.hidden = state.query.length === 0;
    state.tokens = tokenize(state.query);
    state.highlightTokens = state.tokens.map((item) => item.raw);
    state.searchActive = state.tokens.length > 0;
    state.matchedIds = null;

    if (state.searchActive) {
      const matched = new Set();
      leafIds.forEach((id) => {
        const entry = index.get(id);
        const ok = state.tokens.every((token) => entry.normHay.indexOf(token.norm) !== -1);
        if (ok) matched.add(id);
      });
      state.matchedIds = matched;
      state.searchOpen = new Set();
      matched.forEach((id) => {
        ancestorsOf(id).forEach((ancestorId) => state.searchOpen.add(ancestorId));
      });
    } else {
      state.searchOpen = new Set();
    }

    renderTree();
    if (opts.resetScroll) treeScroll.scrollTop = 0;
  }

  function clearSearch(focusInput) {
    searchInput.value = '';
    refreshSearch({ resetScroll: false });
    if (focusInput) searchInput.focus({ preventScroll: true });
    if (!isSidebarHidden()) scrollActiveIntoView('auto');
  }

  // ---------- 知识树交互 ----------
  function findControl(action, id) {
    const buttons = treeRoot.querySelectorAll(`button[data-action="${action}"]`);
    for (let i = 0; i < buttons.length; i += 1) {
      if (buttons[i].dataset.id === id) return buttons[i];
    }
    return null;
  }

  function toggleExpanded(id) {
    const entry = index.get(id);
    if (!entry || entry.kind === 'leaf') return;
    const set = state.searchActive ? state.searchOpen : state.expanded;
    if (set.has(id)) set.delete(id);
    else set.add(id);
    renderTree();
  }

  function scrollActiveIntoView(behavior) {
    window.requestAnimationFrame(() => {
      const activeEl = treeRoot.querySelector('.leaf-btn.active');
      if (!activeEl) return;
      const scrollRect = treeScroll.getBoundingClientRect();
      if (scrollRect.width === 0 || scrollRect.height === 0) return;
      const elRect = activeEl.getBoundingClientRect();
      const topLimit = scrollRect.top + 26;
      const bottomLimit = scrollRect.bottom - 26;
      if (elRect.top < topLimit || elRect.bottom > bottomLimit) {
        const target = treeScroll.scrollTop + (elRect.top - scrollRect.top) - scrollRect.height / 2 + elRect.height / 2;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        treeScroll.scrollTo({ top: Math.max(0, target), behavior: reduce ? 'auto' : behavior });
      }
    });
  }

  function ensureAncestorsExpanded(id) {
    ancestorsOf(id).forEach((ancestorId) => state.expanded.add(ancestorId));
  }

  // ---------- 点击考点 ----------
  function handleLeafClick(id) {
    const entry = getEntry(id);
    if (!entry) return;
    selectLeaf(id, { writeHash: true, focusTree: true });
    // 手机端：点选考点后自动收起抽屉，把训练页完整让出来
    if (isMobile()) closeDrawer(true);
  }

  // ---------- 写入地址栏（支持刷新后保持当前考点；无考点时回到知识网络） ----------
  function writeHash(id) {
    if (id) {
      if (window.location.hash.slice(1) === id) return;
      try {
        window.history.replaceState(null, '', `#${id}`);
      } catch (err) {
        // 某些本地文件环境可能禁止改写地址，忽略即可
      }
      return;
    }
    if (!window.location.hash) return;
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (err) {
      // 忽略
    }
  }

  function leafFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, '');
    if (!raw) return null;
    let id = raw;
    try { id = decodeURIComponent(raw); } catch (err) { /* 使用原始值 */ }
    const entry = getEntry(id);
    return entry ? id : null;
  }

  // ---------- 选择考点与右侧联动 ----------
  function selectLeaf(id, options) {
    const entry = getEntry(id);
    if (!entry) return;
    const opts = Object.assign({ writeHash: true, scrollTree: false, focusTree: false }, options);

    state.activeLeafId = id;
    ensureAncestorsExpanded(id);
    if (entry.ready) state.lastReadyLeafId = id;
    if (opts.writeHash) writeHash(id);

    renderTree();
    updateViewer();
    if (opts.scrollTree) scrollActiveIntoView('smooth');
    if (opts.focusTree) {
      const activeBtn = treeRoot.querySelector('.leaf-btn.active');
      if (activeBtn) activeBtn.focus({ preventScroll: true });
    }
  }

  function buildCrumbs(entry) {
    const lastIndex = entry.path.length - 1;
    const root = '<button class="crumb crumb-link" type="button" data-action="open-network" title="返回知识网络总览">知识网络</button>'
      + '<span class="crumb-sep" aria-hidden="true">/</span>';
    crumbs.innerHTML = root + entry.path.map((item, i) => {
      let cls = 'crumb';
      if (i === 0) cls += ' crumb-stage';
      if (i === lastIndex) cls += ' current';
      const title = i === lastIndex ? ` title="${esc(item.name)}"` : '';
      return `<span class="${cls}"${title}>${esc(item.name)}</span>`;
    }).join('<span class="crumb-sep" aria-hidden="true">/</span>');
  }

  function updateHeader(entry, page) {
    const trail = entry.path.slice(0, -1);
    docEyebrow.innerHTML = trail.map((item, i) => (
      `${i ? '<span class="sep" aria-hidden="true">/</span>' : ''}<span class="${i === 0 ? 'eyebrow-stage' : ''}">${esc(item.name)}</span>`
    )).join('');

    docTitle.textContent = entry.node.name;
    buildCrumbs(entry);
    document.title = `${entry.node.name} · 专项突破练习`;

    if (page) {
      docKind.textContent = page.kind;
      docKind.dataset.kind = page.kind;
      const metaParts = [];
      if (page.questions) metaParts.push(`<span class="meta-item">${esc(page.questions)} 道题</span>`);
      if (page.score) metaParts.push(`<span class="meta-item optional">满分 ${esc(page.score)} 分</span>`);
      if (page.minutes) metaParts.push(`<span class="meta-item optional2">建议 ${esc(page.minutes)} 分钟</span>`);
      if (page.edition) metaParts.push(`<span class="meta-item edition">${esc(page.edition)}</span>`);
      docMeta.innerHTML = metaParts.join('');
      trainingFrame.title = `${entry.node.name} · ${page.kind}`;
      syncPdfButton(pdfPathFor(page));
      openBtn.disabled = false;
      fullBtn.disabled = false;
    } else {
      docKind.textContent = '待上线';
      docKind.dataset.kind = '待上线';
      docMeta.innerHTML = `<span class="meta-item">训练页编排中</span><span class="meta-item edition">可以先练同领域的已上线训练页</span>`;
      trainingFrame.title = '专项训练页';
      syncPdfButton(null);
      openBtn.disabled = true;
      fullBtn.disabled = true;
    }
  }

  function requestPage(page) {
    emptyView.hidden = true;
    stageFrame.hidden = false;

    if (state.loadedFile === page.file) return;
    if (state.requestedFile === page.file) return;

    stageFrame.classList.remove('is-ready');
    state.requestedFile = page.file;
    state.loadedFile = null;
    trainingFrame.src = page.file;
  }

  function findRecommendedLeaf(entry) {
    const stageId = entry.stage.id;
    const domainId = entry.path[1] ? entry.path[1].id : null;
    const topicId = entry.path[2] ? entry.path[2].id : null;
    let best = null;
    let bestScore = -1;

    leafIds.forEach((id) => {
      const candidate = index.get(id);
      if (!candidate || !candidate.ready || id === entry.node.id) return;
      let score = 0;
      if (candidate.stage.id === stageId) score += 4;
      if (domainId && candidate.path[1] && candidate.path[1].id === domainId) score += 8;
      if (topicId && candidate.path[2] && candidate.path[2].id === topicId) score += 4;
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    });
    return best;
  }

  function showPlaceholder(entry) {
    stageFrame.hidden = true;
    emptyView.hidden = false;

    const recommended = findRecommendedLeaf(entry);
    const canGoBack = !!(state.lastReadyLeafId && state.lastReadyLeafId !== entry.node.id);
    const recommendedLabel = recommended ? shortName(recommended.node) : '';

    emptyView.innerHTML = `<div class="empty-card">
      ${EMPTY_ART}
      <div class="empty-kicker">训练页编排中</div>
      <h2 class="empty-title">「${esc(entry.node.name)}」的专项训练页<br>正在编排</h2>
      <p class="empty-text">这个考点的 A4 打印版训练页还在校对排版，上线后会出现在这里。你可以先练同领域的已上线训练页，或继续浏览左侧知识点。</p>
      <div class="empty-actions">
        ${recommended ? `<button class="btn-primary" type="button" id="emptyRecommend" data-leaf="${esc(recommended.node.id)}" title="先练：${esc(recommended.node.name)}">${ICONS.arrow}<span>先练：${esc(recommendedLabel)}</span></button>` : ''}
        ${canGoBack ? '<button class="btn-ghost" type="button" id="emptyBack">返回上一份训练页</button>' : ''}
      </div>
      <p class="empty-note">训练页均为 A4 打印排版，支持手机端单列自适应阅读。</p>
    </div>`;

    const recommendBtn = emptyView.querySelector('#emptyRecommend');
    if (recommendBtn) {
      recommendBtn.addEventListener('click', () => {
        selectLeaf(recommendBtn.dataset.leaf, { writeHash: true, scrollTree: true, focusTree: true });
      });
    }
    const backBtn = emptyView.querySelector('#emptyBack');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (state.lastReadyLeafId) {
          selectLeaf(state.lastReadyLeafId, { writeHash: true, scrollTree: true, focusTree: true });
        }
      });
    }
  }

  // ---------- 知识网络总览（右侧默认视图） ----------
  let netGraph = null;

  function buildNetworkLeaves() {
    return leafIds.map((id) => {
      const entry = index.get(id);
      const page = entry.ready ? entry.page : null;
      return {
        id,
        name: entry.node.name,
        stageId: entry.stage.id,
        stageLabel: entry.stage.label,
        domain: entry.path[1] ? entry.path[1].name : '',
        topic: entry.path.length > 3 ? entry.path[2].name : '',
        ready: entry.ready,
        meta: page ? `${page.questions || ''} 题` : '待上线',
        edition: page && page.edition ? page.edition : ''
      };
    });
  }

  function ensureNetwork() {
    if (netGraph || !window.TrainingNetwork) return netGraph;
    netGraph = window.TrainingNetwork.mount({
      container: netCanvas,
      leaves: buildNetworkLeaves(),
      onSelect: (id) => {
        selectLeaf(id, { writeHash: true, scrollTree: true });
      }
    });
    return netGraph;
  }

  function updateNetworkHeader() {
    const primary = stageStats.get('primary') || { ready: 0 };
    const junior = stageStats.get('junior') || { ready: 0 };
    docEyebrow.innerHTML = '<span class="eyebrow-stage">专项突破练习</span><span class="sep" aria-hidden="true">/</span><span>知识网络</span>';
    docTitle.textContent = '数学知识网络';
    docKind.textContent = '点状网络';
    docKind.dataset.kind = '点状网络';
    docMeta.innerHTML = `<span class="meta-item">共 ${totalLeaves} 个考点</span>`
      + `<span class="meta-item optional">小学数学 ${primary.ready} 个</span>`
      + `<span class="meta-item optional">初中数学 ${junior.ready} 个</span>`
      + '<span class="meta-item edition">点击动点进入训练页</span>';
    crumbs.innerHTML = '<span class="crumb crumb-stage">专项突破练习</span><span class="crumb-sep" aria-hidden="true">/</span><span class="crumb current">知识网络</span>';
    document.title = '数学知识网络 · 专项突破练习';
    trainingFrame.title = '专项训练页';
    syncPdfButton(null);
    openBtn.disabled = true;
    fullBtn.disabled = true;
  }

  function showNetworkView() {
    app.classList.add('is-network');
    stageFrame.hidden = true;
    emptyView.hidden = true;
    networkView.hidden = false;
    const graph = ensureNetwork();
    if (graph) graph.show();
    updateNetworkHeader();
    updateFullscreenButton();
  }

  function hideNetworkView() {
    app.classList.remove('is-network');
    if (!networkView.hidden) networkView.hidden = true;
    if (netGraph) netGraph.hide();
  }

  function openNetwork(options) {
    const opts = Object.assign({ writeHash: true }, options);
    state.activeLeafId = null;
    if (opts.writeHash) writeHash(null);
    renderTree();
    updateViewer();
  }

  function syncNetButton() {
    const current = state.activeLeafId === null;
    netHomeBtn.classList.toggle('is-current', current);
    if (current) netHomeBtn.setAttribute('aria-current', 'page');
    else netHomeBtn.removeAttribute('aria-current');
  }

  function updateFullscreenButton() {
    const active = document.fullscreenElement === stageFrame || stageFrame.classList.contains('is-faux-fullscreen');
    fullBtn.title = active ? '退出全屏' : '全屏查看';
    fullBtn.setAttribute('aria-label', active ? '退出全屏' : '全屏查看训练页');
    fullBtn.setAttribute('aria-pressed', String(active));
    fullBtn.disabled = !getActivePage();
  }

  function updateViewer() {
    syncNetButton();
    const entry = getActiveEntry();
    if (!entry) {
      showNetworkView();
      return;
    }
    hideNetworkView();
    const page = entry.ready ? entry.page : null;
    updateHeader(entry, page);

    if (page) {
      requestPage(page);
    } else {
      showPlaceholder(entry);
    }

    updateFullscreenButton();
  }

  // ---------- PDF 下载打印 / 训练页加载 / 新窗口 / 全屏 ----------
  // PDF 可用状态缓存：相对路径 -> 'ok' | 'missing'（仅在实际下载遇到 404/410 时记为缺失）
  const pdfStatus = new Map();
  const PDF_MISSING_TITLE = 'PDF 文件不存在（PDF 文件夹中未找到对应文件）';
  const PDF_EMPTY_TITLE = '该训练页暂无 PDF 版本';

  // 解析训练页对应的 PDF：优先用 data.js 的 pdf 字段；未填写时按「PDF/<原 HTML 同名>.pdf」自动匹配
  function pdfPathFor(page) {
    if (!page) return null;
    if (Object.prototype.hasOwnProperty.call(page, 'pdf')) return page.pdf || null;
    if (!page.source) return null;
    return `PDF/${String(page.source).replace(/\.html?$/i, '.pdf')}`;
  }

  function pdfHref(path) {
    const relative = String(path).split('/').map(encodeURIComponent).join('/');
    return new URL(relative, window.location.href).href;
  }

  function syncPdfButton(path) {
    const missing = !!path && pdfStatus.get(path) === 'missing';
    const available = !!path && !missing;
    pdfBtn.disabled = !available;
    pdfBtn.title = available ? '下载或打印当前训练页 PDF' : (path ? PDF_MISSING_TITLE : PDF_EMPTY_TITLE);
  }

  function triggerAnchorDownload(href, filename, newTab) {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    link.rel = 'noopener';
    if (newTab) link.target = '_blank';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function downloadActivePdf() {
    const page = getActivePage();
    const path = pdfPathFor(page);
    if (!path) return;
    const filename = path.split('/').pop();
    const href = pdfHref(path);

    // 直接双击打开（file://）时浏览器禁止读取本地文件，带 download 的链接也会被当作导航；
    // 此时在新标签页打开 PDF（浏览器内置阅读器可直接保存），避免把训练主页整页替换掉。
    if (window.location.protocol === 'file:') {
      triggerAnchorDownload(href, filename, true);
      showToast('已在新标签页打开 PDF，可使用浏览器保存按钮下载', 3600);
      return;
    }

    // http(s) / 本地预览：fetch 成 Blob 后触发下载，文件名保持与 PDF 目录内一致。
    window.fetch(href, { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}`);
          error.status = response.status;
          error.isHttpError = true;
          throw error;
        }
        return response.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        triggerAnchorDownload(url, filename, false);
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
        pdfStatus.set(path, 'ok');
        showToast('PDF 已开始下载');
      })
      .catch((error) => {
        if (error && error.isHttpError) {
          if (error.status === 404 || error.status === 410) {
            // PDF 已被移走或改名：先把当前按钮置灰，PDF 目录补齐文件后刷新页面即可恢复
            pdfStatus.set(path, 'missing');
            syncPdfButton(pdfPathFor(getActivePage()));
            showToast('未找到 PDF 文件：请检查 PDF 文件夹；若在内置预览中，请直接用浏览器打开 index.html', 4200);
          } else {
            showToast('PDF 文件暂时无法下载，请稍后再试', 3000);
          }
          return;
        }
        triggerAnchorDownload(href, filename, true);
        showToast('已在新标签页打开 PDF，可使用浏览器保存按钮下载', 3600);
      });
  }

  trainingFrame.addEventListener('load', () => {
    if (!state.requestedFile) return;
    state.loadedFile = state.requestedFile;
    stageFrame.classList.add('is-ready');

    try {
      const doc = trainingFrame.contentDocument;
      if (doc) {
        if (!doc.getElementById('embed-host-style')) {
          const style = doc.createElement('style');
          style.id = 'embed-host-style-fallback';
          style.textContent = '@media screen{body{background:#eef3f1!important}.screen-tip{display:none!important}}';
          (doc.head || doc.documentElement).appendChild(style);
        }
        if (doc.defaultView) doc.defaultView.scrollTo(0, 0);
      }
    } catch (err) {
      // file:// 下若无法访问 iframe 文档，训练页自带的嵌入样式仍然生效
    }
  });


  function openActivePage() {
    const page = getActivePage();
    if (!page) return;
    window.open(new URL(page.file, window.location.href).href, '_blank', 'noopener,noreferrer');
  }

  function toggleFullscreen() {
    if (!getActivePage()) return;

    if (document.fullscreenElement === stageFrame) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (stageFrame.classList.contains('is-faux-fullscreen')) {
      stageFrame.classList.remove('is-faux-fullscreen');
      updateFullscreenButton();
      return;
    }

    const request = stageFrame.requestFullscreen || stageFrame.webkitRequestFullscreen;
    if (!request) {
      stageFrame.classList.add('is-faux-fullscreen');
      updateFullscreenButton();
      return;
    }
    try {
      const result = request.call(stageFrame);
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          stageFrame.classList.add('is-faux-fullscreen');
          updateFullscreenButton();
        });
      }
    } catch (err) {
      stageFrame.classList.add('is-faux-fullscreen');
      updateFullscreenButton();
    }
  }

  function exitFullscreen() {
    if (document.fullscreenElement === stageFrame) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (stageFrame.classList.contains('is-faux-fullscreen')) {
      stageFrame.classList.remove('is-faux-fullscreen');
      updateFullscreenButton();
    }
  }

  document.addEventListener('fullscreenchange', updateFullscreenButton);

  // ---------- 侧栏 / 抽屉 ----------
  function isMobile() {
    return mobileQuery.matches;
  }

  function isSidebarHidden() {
    if (isMobile()) return !app.classList.contains('drawer-open');
    return app.classList.contains('sidebar-collapsed');
  }

  function syncSidebarA11y() {
    const hidden = isSidebarHidden();
    sidebar.toggleAttribute('inert', hidden);
    sidebar.setAttribute('aria-hidden', hidden ? 'true' : 'false');
    const expanded = isMobile() ? app.classList.contains('drawer-open') : !app.classList.contains('sidebar-collapsed');
    menuBtn.setAttribute('aria-expanded', String(expanded));
  }

  function openDrawer() {
    if (!isMobile()) return;
    app.classList.add('drawer-open');
    syncSidebarA11y();
    sidebarToggle.focus({ preventScroll: true });
    window.setTimeout(() => scrollActiveIntoView('auto'), 260);
  }

  function closeDrawer(restoreFocus) {
    if (!isMobile()) return;
    app.classList.remove('drawer-open');
    syncSidebarA11y();
    if (restoreFocus) menuBtn.focus({ preventScroll: true });
  }

  sidebarToggle.addEventListener('click', () => {
    if (isMobile()) {
      closeDrawer(true);
      return;
    }
    const collapsing = !app.classList.contains('sidebar-collapsed');
    app.classList.toggle('sidebar-collapsed', collapsing);
    syncSidebarA11y();
    if (collapsing) {
      window.requestAnimationFrame(() => menuBtn.focus({ preventScroll: true }));
    } else {
      scrollActiveIntoView('auto');
      const activeBtn = treeRoot.querySelector('.leaf-btn.active');
      if (activeBtn) activeBtn.focus({ preventScroll: true });
    }
  });

  menuBtn.addEventListener('click', () => {
    if (isMobile()) {
      openDrawer();
      return;
    }
    app.classList.remove('sidebar-collapsed');
    syncSidebarA11y();
    scrollActiveIntoView('auto');
    const activeBtn = treeRoot.querySelector('.leaf-btn.active');
    if (activeBtn) activeBtn.focus({ preventScroll: true });
    else sidebarToggle.focus({ preventScroll: true });
  });

  drawerBackdrop.addEventListener('click', () => closeDrawer(true));

  function handleBreakpointChange() {
    if (!isMobile()) app.classList.remove('drawer-open');
    syncSidebarA11y();
    if (!isSidebarHidden()) scrollActiveIntoView('auto');
  }

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', handleBreakpointChange);
  } else if (typeof mobileQuery.addListener === 'function') {
    mobileQuery.addListener(handleBreakpointChange);
  }

  // ---------- 弹窗 / 键盘 ----------
  function openHelp() {
    if (typeof helpDialog.showModal === 'function') {
      if (!helpDialog.open) helpDialog.showModal();
    } else {
      helpDialog.setAttribute('open', '');
    }
  }

  helpBtnTop.addEventListener('click', openHelp);

  helpDialog.addEventListener('click', (event) => {
    if (event.target !== helpDialog) return;
    const rect = helpDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) helpDialog.close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (stageFrame.classList.contains('is-faux-fullscreen') && !helpDialog.open) {
      stageFrame.classList.remove('is-faux-fullscreen');
      updateFullscreenButton();
      return;
    }
    if (app.classList.contains('drawer-open') && !helpDialog.open) {
      closeDrawer(true);
    }
  });

  // ---------- 事件绑定 ----------
  treeScroll.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === 'toggle-group' || action === 'toggle-stage') {
      toggleExpanded(id);
      const control = findControl(action, id);
      if (control) control.focus({ preventScroll: true });
    } else if (action === 'select-leaf') {
      handleLeafClick(id);
    } else if (action === 'clear-search') {
      clearSearch(true);
    }
  });

  searchInput.addEventListener('input', () => {
    refreshSearch({ resetScroll: true });
  });

  searchClear.addEventListener('click', () => clearSearch(true));

  pdfBtn.addEventListener('click', downloadActivePdf);
  openBtn.addEventListener('click', openActivePage);
  fullBtn.addEventListener('click', toggleFullscreen);
  fullscreenExit.addEventListener('click', exitFullscreen);

  crumbs.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action="open-network"]');
    if (btn) openNetwork({ writeHash: true });
  });

  netHomeBtn.addEventListener('click', () => {
    if (state.activeLeafId === null) return;
    openNetwork({ writeHash: true });
  });

  // 左上角品牌：返回主页 index.html（知识网络总览）
  brandHome.addEventListener('click', (event) => {
    // 保留浏览器默认的“新标签打开”等行为
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (isMobile()) closeDrawer(false);
    if (state.activeLeafId === null) {
      // 已在主页总览：清掉可能残留的无效锚点并回到顶部
      if (window.location.hash) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (err) {
          // 忽略
        }
      }
      return;
    }
    openNetwork({ writeHash: true });
  });

  window.addEventListener('hashchange', () => {
    const id = leafFromHash();
    if (id) {
      if (id !== state.activeLeafId) {
        selectLeaf(id, { writeHash: false, scrollTree: true });
      }
      return;
    }
    // 无效或已下线的锚点：清掉地址栏锚点
    if (window.location.hash) writeHash(null);
    if (state.activeLeafId !== null) {
      openNetwork({ writeHash: false });
    }
  });


  // ---------- 初始化界面文案 ----------
  function init() {
    sideTotalBadge.textContent = `共 ${totalLeaves} 个考点`;

    // 默认展开两个学段；只展开当前考点所在的路径，其他分支保持收起
    state.expanded.add('primary');
    state.expanded.add('junior');

    // 默认进入「知识网络」总览；仅当地址栏带有有效考点锚点时直接打开该训练页
    const initialId = leafFromHash();
    if (initialId) {
      const initialEntry = getEntry(initialId);
      state.activeLeafId = initialId;
      ensureAncestorsExpanded(initialId);
      if (initialEntry && initialEntry.ready) {
        state.lastReadyLeafId = initialId;
      }
    } else if (window.location.hash) {
      // 清理已下线的旧锚点（如 #j-chapter-review）
      writeHash(null);
    }

    syncSidebarA11y();
    refreshSearch({ resetScroll: false });
    updateViewer();
    if (initialId) scrollActiveIntoView('auto');
  }

  init();
})();
