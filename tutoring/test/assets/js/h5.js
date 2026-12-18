/* ============================================================
   专项突破练习 · 在线互动 H5 引擎
   流程：选项点选 / 填空输入 / 解答题最终答案录入 → 底部「一键提交」
        → 自动批改（原卷标注正确与错误）→ 生成整卷分析报告
   依赖：h5-data.js（window.H5_EXAM_DATA）、h5.css
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.H5_EXAM_DATA || {};
  const rootEl = document.documentElement;
  const body = document.body;
  const examId = rootEl.getAttribute('data-exam')
    || decodeURIComponent((location.pathname.split('/').pop() || '').replace(/\.html?$/i, ''));
  const exam = DATA[examId];

  function logIssue(message) {
    if (window.console && console.error) console.error('[H5互动] ' + message);
  }

  if (!exam || !exam.questions) {
    logIssue('未找到试卷数据：' + examId);
    return;
  }

  const $ = (selector, el) => (el || document).querySelector(selector);
  const $$ = (selector, el) => Array.prototype.slice.call((el || document).querySelectorAll(selector));
  const pad2 = (n) => (n < 10 ? '0' : '') + n;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function fmtScore(n) {
    return String(Math.round((Number(n) || 0) * 100) / 100);
  }

  function fmtClock(ms) {
    const total = Math.max(0, Math.floor((ms || 0) / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return h > 0 ? h + ':' + pad2(m) + ':' + pad2(s) : pad2(m) + ':' + pad2(s);
  }

  /* ---------------- 运行状态 ---------------- */

  const state = {
    submitted: false,
    startedAt: 0,
    elapsedMs: null,
    report: null,
    toastTimer: 0,
    confirmCallback: null
  };

  const ordered = [];
  let dock = null;
  let dockInfo = null;
  let dockElapsed = null;
  let dockSubmit = null;
  let submitPanel = null;
  let spSummary = null;
  let spBar = null;
  let submitBtn = null;
  let resetBtn = null;
  let reportMask = null;
  let confirmMask = null;
  let confirmTitle = null;
  let confirmText = null;
  let confirmOk = null;
  let confirmCancel = null;
  let toastEl = null;

  /* ---------------- 答案规范化与比较 ---------------- */

  const SUP_MAP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };

  function canon(value) {
    let s = String(value == null ? '' : value).trim();
    if (!s) return '';
    // 全角字符 → 半角（含全角括号、＞＜＝、＋－、／、数字字母），全角空格 → 普通空格
    s = s.replace(/[\uFF01-\uFF5E]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    }).replace(/\u3000/g, ' ');
    // 各种减号 / 连字符统一
    s = s.replace(/[−–—﹣]/g, '-');
    // 上标数字 → ^n
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (run) {
      return '^' + run.split('').map(function (c) { return SUP_MAP[c]; }).join('');
    });
    // 乘号统一后去掉（把隐式乘法与显式乘法视为等价，如 2*x 与 2x）
    s = s.replace(/[×✕✖·∙⋅]/g, '*').replace(/\*\*/g, '^').replace(/\*/g, '');
    s = s.replace(/÷/g, '/');
    // 去掉所有空白
    s = s.replace(/\s+/g, '');
    // 去掉末尾句号
    s = s.replace(/[。.]+$/g, '');
    return s.toLowerCase();
  }

  function unwrapOuter(s) {
    if (s.length > 2 && s.charAt(0) === '(' && s.charAt(s.length - 1) === ')') {
      let depth = 0;
      for (let i = 0; i < s.length; i += 1) {
        if (s.charAt(i) === '(') depth += 1;
        else if (s.charAt(i) === ')') {
          depth -= 1;
          if (depth === 0 && i < s.length - 1) return s; // 括号未包住整个式子
        }
      }
      return s.slice(1, -1);
    }
    return s;
  }

  function canonicalVariants(value) {
    const base = canon(value);
    const out = {};
    if (!base) return out;
    const add = function (s) { if (s) out[s] = true; };
    const unwrapped = unwrapOuter(base);
    add(base);
    add(unwrapped);
    // 含字母的代数式允许省略 ^（x^2 与 x2 均算对）；纯数字的乘方必须保留 ^
    if (/[a-z]/.test(base)) {
      add(base.replace(/\^/g, ''));
      add(unwrapped.replace(/\^/g, ''));
    }
    return out;
  }

  function accepts(def, raw) {
    const userVars = canonicalVariants(raw);
    if (!Object.keys(userVars).length) return false;
    const list = [def.answer].concat(def.accept || []);
    for (let i = 0; i < list.length; i += 1) {
      const keyVars = canonicalVariants(list[i]);
      for (const key in keyVars) {
        if (Object.prototype.hasOwnProperty.call(keyVars, key)) {
          if (userVars[key]) return true;
        }
      }
    }
    return false;
  }

  function itemFields(item) {
    if (Array.isArray(item.fields)) return item.fields;
    return [{
      answer: item.answer,
      accept: item.accept,
      hint: item.hint,
      placeholder: item.placeholder,
      label: item.fieldLabel || '',
      suffix: item.suffix
    }];
  }

  function readControl(el) {
    if (!el) return '';
    if (el.classList.contains('h5-ci')) return el.dataset.value || '';
    return el.value || '';
  }

  function touch() {
    if (state.submitted) return;
    if (!state.startedAt) state.startedAt = Date.now();
  }

  /* ---------------- 选项 ---------------- */

  function chooseOption(qEl, opt) {
    if (state.submitted) return;
    touch();
    $$('.opt', qEl).forEach(function (o) {
      const on = o === opt;
      o.classList.toggle('is-selected', on);
      o.setAttribute('aria-checked', on ? 'true' : 'false');
      o.tabIndex = on ? 0 : -1;
    });
    updateProgress();
  }

  function initChoice(qEl, no, qdata) {
    const wrap = $('.opts', qEl);
    if (!wrap) return;
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', '第 ' + no + ' 题选项');
    const opts = $$('.opt', wrap);
    opts.forEach(function (opt, idx) {
      const b = $('b', opt);
      let letter = b ? b.textContent.replace(/[^A-Za-z]/g, '').toUpperCase() : '';
      if (!letter) letter = 'ABCD'.charAt(idx);
      opt.dataset.letter = letter;
      opt.classList.add('h5-opt');
      opt.setAttribute('role', 'radio');
      opt.setAttribute('aria-checked', 'false');
      opt.tabIndex = idx === 0 ? 0 : -1;
      opt.addEventListener('click', function () { chooseOption(qEl, opt); });
      opt.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          chooseOption(qEl, opt);
          return;
        }
        const isArrow = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' || ev.key === 'ArrowLeft' || ev.key === 'ArrowUp';
        if (!isArrow) return;
        ev.preventDefault();
        const dir = (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') ? 1 : -1;
        const next = opts[(idx + dir + opts.length) % opts.length];
        chooseOption(qEl, next);
        next.focus();
      });
    });
    if (qdata && qdata.kind !== 'choice') logIssue('第 ' + no + ' 题题型与页面结构不一致');
  }

  /* ---------------- 填空 ---------------- */

  function onAnswerInput() {
    if (state.submitted) return;
    touch();
    updateProgress();
  }

  function initFill(qEl, no, qdata) {
    // 分数中写作“（　）”的分子/分母位置需要变为输入框
    $$('.frac em', qEl).forEach(function (em) {
      if (/^[（(][\s\u3000]*[）)]$/.test((em.textContent || '').trim())) em.classList.add('h5-infrac-em');
    });
    const cells = $$('.blank, .ci:not([data-demo]), .h5-infrac-em', qEl);
    const defs = qdata.blanks || [];
    if (cells.length !== defs.length) {
      logIssue('第 ' + no + ' 题空格数（' + cells.length + '）与答案数（' + defs.length + '）不一致');
    }
    cells.forEach(function (cell, i) {
      const def = defs[i] || { answer: '', accept: [] };
      const isCi = cell.classList.contains('ci');
      const isInfrac = cell.classList.contains('h5-infrac-em');
      let ctl;
      if (isCi) {
        ctl = document.createElement('button');
        ctl.type = 'button';
        ctl.className = 'h5-ci h5-input';
        ctl.dataset.value = '';
        ctl.innerHTML = '<span aria-hidden="true">?</span>';
        ctl.setAttribute('aria-label', '第 ' + no + ' 题第 ' + (i + 1) + ' 空，点击循环选择 ＞、＜、＝');
        ctl.addEventListener('click', function () {
          if (state.submitted) return;
          touch();
          const seq = ['＞', '＜', '＝', ''];
          const next = seq[(seq.indexOf(ctl.dataset.value || '') + 1) % seq.length];
          ctl.dataset.value = next;
          ctl.classList.toggle('has-val', !!next);
          ctl.firstChild.textContent = next || '?';
          updateProgress();
        });
        cell.replaceWith(ctl);
      } else {
        ctl = document.createElement('input');
        ctl.type = 'text';
        ctl.autocomplete = 'off';
        ctl.spellcheck = false;
        ctl.className = isInfrac
          ? 'h5-input h5-infrac-input'
          : 'h5-input h5-blank' + (cell.classList.contains('w') ? ' h5-wide' : (cell.classList.contains('n') ? ' h5-narrow' : ''));
        ctl.setAttribute('aria-label', '第 ' + no + ' 题第 ' + (i + 1) + ' 空');
        ctl.addEventListener('input', onAnswerInput);
        if (isInfrac) {
          cell.textContent = '';
          cell.appendChild(ctl);
        } else {
          cell.replaceWith(ctl);
        }
        if (def.placeholder) ctl.placeholder = def.placeholder;
      }
      ctl.dataset.q = String(no);
      ctl.dataset.blank = String(i);
      if (isCi && def.placeholder) ctl.title = '点击选择：' + def.placeholder;
    });
  }

  /* ---------------- 解答题 ---------------- */

  function initSolve(solveEl, no, qdata) {
    const subs = $$('.sub', solveEl);
    const items = qdata.items || [];
    if (subs.length !== items.length) {
      logIssue('第 ' + no + ' 题小问数（' + subs.length + '）与答案数（' + items.length + '）不一致');
    }
    subs.forEach(function (sub, ii) {
      const lines = sub.nextElementSibling;
      if (!lines || !lines.classList || !lines.classList.contains('lines')) {
        logIssue('第 ' + no + ' 题第 ' + (ii + 1) + ' 小问缺少作答区');
        return;
      }
      const item = items[ii] || { points: 0, fields: [] };
      const fields = itemFields(item);
      lines.classList.add('h5-workbox');
      lines.textContent = '';

      const area = document.createElement('div');
      area.className = 'h5-answer-area';
      const row = document.createElement('div');
      row.className = 'h5-ans-row';
      const tag = document.createElement('span');
      tag.className = 'h5-ans-tag';
      tag.textContent = '最终答案';
      row.appendChild(tag);

      const fieldsWrap = document.createElement('div');
      fieldsWrap.className = 'h5-fields';
      fields.forEach(function (f, fi) {
        const field = document.createElement('label');
        field.className = 'h5-field' + (f.label ? ' has-label' : '');
        if (f.label) {
          const lb = document.createElement('span');
          lb.className = 'h5-field-label';
          lb.textContent = f.label;
          field.appendChild(lb);
        }
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'h5-input h5-field-input';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.dataset.q = String(no);
        input.dataset.item = String(ii);
        input.dataset.field = String(fi);
        input.placeholder = f.placeholder || (fields.length > 1 ? '填写结果' : (f.hint || '填写最终结果'));
        input.setAttribute('aria-label', '第 ' + no + ' 题' + (item.label || '第 ' + (ii + 1) + ' 小问') + (f.label ? ' ' + f.label : '') + ' 最终答案');
        input.addEventListener('input', onAnswerInput);
        field.appendChild(input);
        if (f.suffix) {
          const sf = document.createElement('span');
          sf.className = 'h5-field-suffix';
          sf.textContent = f.suffix;
          field.appendChild(sf);
        }
        fieldsWrap.appendChild(field);
      });
      row.appendChild(fieldsWrap);
      area.appendChild(row);

      const steps = document.createElement('textarea');
      steps.className = 'h5-steps';
      steps.dataset.q = String(no);
      steps.dataset.item = String(ii);
      steps.rows = 2;
      steps.placeholder = '选填：写下关键步骤，方便回顾（不参与自动评分）';
      steps.setAttribute('aria-label', '第 ' + no + ' 题' + (item.label || '第 ' + (ii + 1) + ' 小问') + ' 解题步骤（选填）');
      steps.addEventListener('input', function () { if (!state.submitted) touch(); });
      area.appendChild(steps);

      lines.appendChild(area);
    });
  }

  /* ---------------- 初始化全部题目 ---------------- */

  function initQuestions() {
    $$('.q, .solve').forEach(function (el) {
      const isSolve = el.classList.contains('solve');
      const noEl = isSolve ? $('.stem .no', el) : $('.no', el);
      const no = parseInt((noEl ? noEl.textContent : '').replace(/[^\d]/g, ''), 10);
      if (!no) {
        logIssue('存在无法识别题号的区块');
        return;
      }
      const qdata = exam.questions[String(no)];
      if (!qdata) {
        logIssue('缺少第 ' + no + ' 题的判分数据');
        return;
      }
      if (isSolve) initSolve(el, no, qdata);
      else if ($('.opts', el)) initChoice(el, no, qdata);
      else initFill(el, no, qdata);
      el.dataset.qno = String(no);
      ordered.push({ no: no, el: el, data: qdata });
    });
  }

  /* ---------------- 界面骨架（说明条、姓名栏、提交面板、悬浮条、弹窗） ---------------- */

  function injectChrome() {
    // 1) 姓名 / 正答率 / 得分 改为输入槽（正答率、得分提交后自动生成）
    $$('.meta i').forEach(function (slot) {
      const wrap = slot.parentElement;
      const label = wrap.textContent || '';
      const isScore = /得分/.test(label);
      const isRate = !isScore && /正答率/.test(label);
      const isTime = !isScore && !isRate && /用时/.test(label);
      const idx = $$('i', wrap).indexOf(slot);
      const input = document.createElement('input');
      input.type = 'text';
      input.autocomplete = 'off';
      input.className = 'h5-meta-input' + (isScore ? ' h5-score-slot' : (isRate ? ' h5-rate-slot' : (isTime ? ' h5-time-slot' : '')));
      if (isScore) {
        input.readOnly = true;
        input.placeholder = '待评分';
        input.setAttribute('aria-label', '得分（提交后自动生成）');
      } else if (isRate) {
        input.readOnly = true;
        input.placeholder = '待评分';
        input.setAttribute('aria-label', '正答率（提交后自动生成）');
      } else if (isTime) {
        input.readOnly = true;
        input.placeholder = '自动计时';
        input.setAttribute('aria-label', '本次用时（提交后自动生成）');
      } else {
        input.setAttribute('aria-label', idx === 0 ? '姓名' : '班级');
      }
      slot.replaceWith(input);
    });

    // 2) 互动说明条
    const firstSheet = $('.sheet');
    const notice = firstSheet ? $('.notice', firstSheet) : null;
    const tip = document.createElement('div');
    tip.className = 'h5-tip';
    tip.setAttribute('role', 'note');
    tip.innerHTML = '<span class="h5-tip-badge">互动答题</span><p>选择题直接点选选项；填空题、解答题点击空白处填写最终结果，分数写作 <code>3/4</code>，乘方写作 <code>x^2</code>。完成后到页底点击「一键提交」，系统自动批改并生成整卷分析报告。</p>';
    if (notice) notice.insertAdjacentElement('afterend', tip);
    else if (firstSheet) firstSheet.insertBefore(tip, firstSheet.firstElementChild);
    else body.insertBefore(tip, body.firstChild);

    // 3) 底部悬浮提交条
    dock = document.createElement('div');
    dock.className = 'h5-dock';
    dock.id = 'h5Dock';
    dock.innerHTML = '<span class="h5-dock-info"><span class="h5-dock-dot" aria-hidden="true"></span>' +
      '<span id="h5DockInfo">已答 <b>0</b>/0 题</span><span class="h5-dock-sep" aria-hidden="true"></span>' +
      '<span class="h5-dock-elapsed" id="h5DockElapsed">计时 00:00</span></span>' +
      '<button type="button" class="h5-btn h5-btn-primary h5-dock-btn" id="h5DockSubmit">提交并分析</button>';
    body.appendChild(dock);
    dockInfo = $('#h5DockInfo', dock);
    dockElapsed = $('#h5DockElapsed', dock);
    dockSubmit = $('#h5DockSubmit', dock);

    // 4) 页底提交面板
    submitPanel = document.createElement('section');
    submitPanel.className = 'h5-submit-panel';
    submitPanel.id = 'h5SubmitPanel';
    submitPanel.setAttribute('aria-label', '提交与评分');
    submitPanel.innerHTML = '<div class="h5-sp-left">' +
      '<p class="h5-sp-title">完成作答了吗？</p>' +
      '<p class="h5-sp-sub" id="h5SpSummary"></p>' +
      '<div class="h5-sp-bar" aria-hidden="true"><i id="h5SpBar"></i></div>' +
      '</div>' +
      '<div class="h5-sp-actions">' +
      '<button type="button" class="h5-btn h5-btn-primary h5-btn-lg" id="h5SubmitBtn">一键提交 · 生成分析报告</button>' +
      '<button type="button" class="h5-btn h5-btn-ghost" id="h5ResetBtn">清空重做</button>' +
      '</div>';
    body.appendChild(submitPanel);
    spSummary = $('#h5SpSummary', submitPanel);
    spBar = $('#h5SpBar', submitPanel);
    submitBtn = $('#h5SubmitBtn', submitPanel);
    resetBtn = $('#h5ResetBtn', submitPanel);

    // 5) 报告弹窗容器（内容渲染时再填充）
    reportMask = document.createElement('div');
    reportMask.className = 'h5-report-mask';
    reportMask.id = 'h5ReportMask';
    reportMask.hidden = true;
    body.appendChild(reportMask);

    // 6) 确认弹窗
    confirmMask = document.createElement('div');
    confirmMask.className = 'h5-confirm-mask';
    confirmMask.id = 'h5ConfirmMask';
    confirmMask.hidden = true;
    confirmMask.innerHTML = '<div class="h5-confirm" role="alertdialog" aria-modal="true" aria-labelledby="h5ConfirmTitle" aria-describedby="h5ConfirmText">' +
      '<div class="h5-confirm-icon" aria-hidden="true">!</div>' +
      '<h3 id="h5ConfirmTitle"></h3>' +
      '<p id="h5ConfirmText"></p>' +
      '<div class="h5-confirm-actions">' +
      '<button type="button" class="h5-btn h5-btn-ghost" id="h5ConfirmCancel">再检查一下</button>' +
      '<button type="button" class="h5-btn h5-btn-primary" id="h5ConfirmOk">确定</button>' +
      '</div></div>';
    body.appendChild(confirmMask);
    confirmTitle = $('#h5ConfirmTitle', confirmMask);
    confirmText = $('#h5ConfirmText', confirmMask);
    confirmOk = $('#h5ConfirmOk', confirmMask);
    confirmCancel = $('#h5ConfirmCancel', confirmMask);

    // 7) 轻提示
    toastEl = document.createElement('div');
    toastEl.className = 'h5-toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    body.appendChild(toastEl);
  }

  function bindEvents() {
    dockSubmit.addEventListener('click', requestSubmit);
    submitBtn.addEventListener('click', requestSubmit);
    resetBtn.addEventListener('click', requestReset);

    reportMask.addEventListener('click', function (ev) {
      if (ev.target === reportMask || ev.target.closest('[data-h5-close]')) {
        closeReport();
        return;
      }
      if (ev.target.closest('#h5ReportReset')) requestReset();
    });

    confirmOk.addEventListener('click', function () {
      const cb = state.confirmCallback;
      state.confirmCallback = null;
      confirmMask.hidden = true;
      if (cb) cb();
    });
    confirmCancel.addEventListener('click', closeConfirm);
    confirmMask.addEventListener('click', function (ev) {
      if (ev.target === confirmMask) closeConfirm();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (!confirmMask.hidden) { closeConfirm(); return; }
      if (!reportMask.hidden) closeReport();
    });

    window.setInterval(function () {
      if (state.submitted || !state.startedAt) return;
      dockElapsed.textContent = '计时 ' + fmtClock(Date.now() - state.startedAt);
    }, 500);
  }

  /* ---------------- 进度与提示 ---------------- */

  function qIsTouched(el) {
    if (el.classList.contains('solve')) {
      return $$('.h5-field-input', el).some(function (input) { return input.value.trim() !== ''; });
    }
    if ($('.opt', el)) return $$('.opt.is-selected', el).length > 0;
    return $$('[data-blank]', el).some(function (ctl) { return readControl(ctl).trim() !== ''; });
  }

  function computeProgress() {
    let answered = 0;
    const pending = [];
    ordered.forEach(function (ref) {
      if (qIsTouched(ref.el)) answered += 1;
      else pending.push(ref.no);
    });
    return { total: ordered.length, answered: answered, pending: pending };
  }

  function updateProgress() {
    if (state.submitted) return;
    const p = computeProgress();
    dockInfo.innerHTML = '已答 <b>' + p.answered + '</b>/' + p.total + ' 题';
    spBar.style.width = (p.total ? Math.round(p.answered / p.total * 100) : 0) + '%';
    if (p.answered === 0) {
      spSummary.textContent = '共 ' + p.total + ' 题，完成后提交即可自动批改并生成整卷分析报告。';
    } else if (p.pending.length) {
      spSummary.textContent = '已作答 ' + p.answered + ' / ' + p.total + ' 题，还有 ' + p.pending.length + ' 题未完成。';
    } else {
      spSummary.textContent = '全部 ' + p.total + ' 题已作答，可以一键提交生成分析报告了。';
    }
  }

  function showToast(message, duration) {
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, duration || 2600);
  }

  /* ---------------- 确认弹窗 ---------------- */

  function askConfirm(options, callback) {
    confirmTitle.textContent = options.title || '请确认';
    confirmText.textContent = options.text || '';
    confirmOk.textContent = options.ok || '确定';
    state.confirmCallback = callback || null;
    confirmMask.hidden = false;
    confirmOk.focus();
  }

  function closeConfirm() {
    confirmMask.hidden = true;
    state.confirmCallback = null;
  }

  function closeReport() {
    reportMask.hidden = true;
    body.classList.remove('h5-modal-open');
  }

  /* ---------------- 判分 ---------------- */

  function statusMeta(status, earned, points) {
    if (status === 'correct') return { label: '正确', cls: 's-correct', score: '+' + fmtScore(points) + ' 分' };
    if (status === 'partial') return { label: '部分正确', cls: 's-partial', score: '+' + fmtScore(earned) + '/' + fmtScore(points) + ' 分' };
    if (status === 'wrong') return { label: '错误', cls: 's-wrong', score: '0/' + fmtScore(points) + ' 分' };
    return { label: '未作答', cls: 's-empty', score: '0/' + fmtScore(points) + ' 分' };
  }

  function gradeAll() {
    const details = [];
    const kpMap = {};
    const types = {
      choice: { key: 'choice', label: '选择题', earned: 0, total: 0, correct: 0, count: 0 },
      fill: { key: 'fill', label: '填空题', earned: 0, total: 0, correct: 0, count: 0 },
      solve: { key: 'solve', label: '解答题', earned: 0, total: 0, correct: 0, count: 0 }
    };
    let earnedTotal = 0;
    let pointTotal = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let emptyCount = 0;

    ordered.forEach(function (ref) {
      const no = ref.no;
      const el = ref.el;
      const q = ref.data;
      const points = Number(q.points) || 0;
      let earned = 0;
      let status = 'empty';
      let picked = '';
      let keyText = '';
      let blanks = null;
      let itemsRes = null;

      if (q.kind === 'choice') {
        const sel = $('.opt.is-selected', el);
        picked = sel ? (sel.dataset.letter || '') : '';
        keyText = String(q.answer || '').toUpperCase();
        const ok = !!picked && picked === keyText;
        earned = ok ? points : 0;
        status = !picked ? 'empty' : (ok ? 'correct' : 'wrong');
      } else if (q.kind === 'fill') {
        const defs = q.blanks || [];
        blanks = defs.map(function (def, i) {
          const ctl = el.querySelector('[data-blank="' + i + '"]');
          const raw = (readControl(ctl) || '').trim();
          return { raw: raw, ok: raw !== '' && accepts(def, raw), answer: def.answer || '' };
        });
        const okCount = blanks.filter(function (b) { return b.ok; }).length;
        const any = blanks.some(function (b) { return b.raw !== ''; });
        earned = defs.length ? points * okCount / defs.length : 0;
        if (defs.length > 0 && okCount === defs.length) status = 'correct';
        else if (!any) status = 'empty';
        else status = okCount > 0 ? 'partial' : 'wrong';
      } else {
        const defs = q.items || [];
        itemsRes = defs.map(function (item, ii) {
          const fields = itemFields(item);
          const fieldRes = fields.map(function (f, fi) {
            const ctl = el.querySelector('[data-item="' + ii + '"][data-field="' + fi + '"]');
            const raw = (ctl ? (ctl.value || '') : '').trim();
            return { label: f.label || '', raw: raw, ok: raw !== '' && accepts(f, raw), answer: f.answer || '' };
          });
          const okCount = fieldRes.filter(function (r) { return r.ok; }).length;
          const any = fieldRes.some(function (r) { return r.raw !== ''; });
          const itemPoints = Number(item.points) || 0;
          return {
            label: item.label || '',
            fields: fieldRes,
            earned: fields.length ? itemPoints * okCount / fields.length : 0,
            points: itemPoints,
            any: any,
            allOk: fields.length > 0 && okCount === fields.length,
            solution: item.solution || ''
          };
        });
        earned = itemsRes.reduce(function (sum, it) { return sum + it.earned; }, 0);
        const any = itemsRes.some(function (it) { return it.any; });
        const allOk = itemsRes.length > 0 && itemsRes.every(function (it) { return it.allOk; });
        if (allOk) status = 'correct';
        else if (!any) status = 'empty';
        else status = earned > 0 ? 'partial' : 'wrong';
      }

      earned = Math.round(earned * 100) / 100;
      if (status === 'correct') correctCount += 1;
      else if (status === 'partial') partialCount += 1;
      else if (status === 'wrong') wrongCount += 1;
      else emptyCount += 1;

      earnedTotal += earned;
      pointTotal += points;

      const t = types[q.kind];
      if (t) {
        t.earned += earned;
        t.total += points;
        t.count += 1;
        if (status === 'correct') t.correct += 1;
      }

      const kp = q.kp || '综合';
      if (!kpMap[kp]) kpMap[kp] = { name: kp, earned: 0, total: 0, count: 0, correct: 0, missed: 0 };
      const ks = kpMap[kp];
      ks.earned += earned;
      ks.total += points;
      ks.count += 1;
      if (status === 'correct') ks.correct += 1;
      else ks.missed += 1;

      details.push({
        no: no, el: el, data: q, points: points, earned: earned, status: status,
        picked: picked, keyText: keyText, blanks: blanks, itemsRes: itemsRes
      });
    });

    const kpList = Object.keys(kpMap).map(function (name) {
      const k = kpMap[name];
      k.earned = Math.round(k.earned * 100) / 100;
      k.total = Math.round(k.total * 100) / 100;
      k.rate = k.total ? k.earned / k.total : 0;
      return k;
    });
    const typeList = ['choice', 'fill', 'solve'].map(function (key) {
      const t = types[key];
      t.earned = Math.round(t.earned * 100) / 100;
      t.total = Math.round(t.total * 100) / 100;
      t.rate = t.total ? t.earned / t.total : 0;
      return t;
    });

    earnedTotal = Math.round(earnedTotal * 100) / 100;
    pointTotal = Math.round(pointTotal * 100) / 100;

    return {
      details: details,
      kpList: kpList,
      types: typeList,
      earnedTotal: earnedTotal,
      pointTotal: pointTotal,
      correctCount: correctCount,
      partialCount: partialCount,
      wrongCount: wrongCount,
      emptyCount: emptyCount,
      rate: pointTotal ? earnedTotal / pointTotal : 0
    };
  }

  /* ---------------- 原卷批改标记 ---------------- */

  function paintPaper(result) {
    result.details.forEach(function (d) {
      const el = d.el;
      if (d.data.kind === 'choice') {
        const key = String(d.data.answer || '').toUpperCase();
        $$('.opt', el).forEach(function (opt) {
          const old = $('.h5-opt-flag', opt);
          if (old) old.remove();
          opt.classList.remove('is-correct', 'is-wrong');
          const letter = opt.dataset.letter;
          if (letter === key) {
            opt.classList.add('is-correct');
            opt.insertAdjacentHTML('beforeend', '<span class="h5-opt-flag ok" aria-hidden="true">✓</span>');
          }
          if (letter === d.picked && letter !== key) {
            opt.classList.add('is-wrong');
            opt.insertAdjacentHTML('beforeend', '<span class="h5-opt-flag no" aria-hidden="true">✗</span>');
          }
        });
      } else if (d.data.kind === 'fill') {
        (d.blanks || []).forEach(function (b, i) {
          const ctl = el.querySelector('[data-blank="' + i + '"]');
          if (!ctl) return;
          ctl.classList.remove('is-correct', 'is-wrong', 'is-empty');
          ctl.classList.add(b.ok ? 'is-correct' : (b.raw ? 'is-wrong' : 'is-empty'), 'is-graded');
        });
      } else {
        (d.itemsRes || []).forEach(function (it, ii) {
          it.fields.forEach(function (f, fi) {
            const ctl = el.querySelector('[data-item="' + ii + '"][data-field="' + fi + '"]');
            if (!ctl) return;
            ctl.classList.remove('is-correct', 'is-wrong', 'is-empty');
            ctl.classList.add(f.ok ? 'is-correct' : (f.raw ? 'is-wrong' : 'is-empty'), 'is-graded');
          });
        });
      }
    });
    const slot = $('.h5-score-slot');
    if (slot) slot.value = fmtScore(result.earnedTotal) + ' 分';
    const rateSlot = $('.h5-rate-slot');
    if (rateSlot) rateSlot.value = (ordered.length ? Math.round(result.correctCount / ordered.length * 100) : 0) + '%';
    const timeSlot = $('.h5-time-slot');
    if (timeSlot) timeSlot.value = fmtClock(state.elapsedMs || 0);
  }

  /* ---------------- 锁卷 / 提交后界面 ---------------- */

  function lockControls() {
    ordered.forEach(function (ref) {
      $$('.h5-opt', ref.el).forEach(function (opt) {
        opt.setAttribute('aria-disabled', 'true');
      });
      $$('.h5-input', ref.el).forEach(function (ctl) {
        if (ctl.classList.contains('h5-ci')) ctl.setAttribute('aria-disabled', 'true');
        else ctl.readOnly = true;
      });
      $$('.h5-steps', ref.el).forEach(function (t) { t.readOnly = true; });
    });
  }

  function updateAfterSubmitUI() {
    const r = state.report;
    const scoreText = fmtScore(r.earnedTotal);
    const totalText = fmtScore(r.pointTotal);
    dock.classList.add('is-done');
    dockInfo.innerHTML = '得分 <b>' + esc(scoreText) + '</b>/' + totalText;
    dockElapsed.textContent = '用时 ' + fmtClock(state.elapsedMs);
    dockSubmit.textContent = '查看分析报告';
    submitPanel.classList.add('is-done');
    spSummary.textContent = '已提交 · 得分 ' + scoreText + ' / ' + totalText + ' · 答对 ' + r.correctCount + ' / ' + ordered.length + ' 题 · 用时 ' + fmtClock(state.elapsedMs);
    spBar.style.width = Math.round(r.rate * 100) + '%';
    submitBtn.textContent = '查看整卷分析报告';
    resetBtn.textContent = '重新作答';
  }

  /* ---------------- 整卷分析报告 ---------------- */

  function buildReportHtml(result) {
    const r = result;
    const totalQ = ordered.length;
    const ratePct = Math.round(r.rate * 100);
    const title = exam.name || (function () {
      const h = $('.sheet .doc-head h1');
      return h ? h.textContent.trim() : '专项突破练习';
    })();
    const now = new Date();
    const dateStr = (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());

    let grade;
    if (r.rate >= 0.9) grade = ['优秀', '掌握扎实，继续保持'];
    else if (r.rate >= 0.8) grade = ['良好', '整体不错，补齐少数短板'];
    else if (r.rate >= 0.7) grade = ['中等', '基础尚可，薄弱点要专项练'];
    else if (r.rate >= 0.6) grade = ['及格', '部分考点不牢，先订正错题'];
    else grade = ['待提升', '回归基础，逐题看懂解析'];

    const focusKps = r.kpList.filter(function (k) { return k.rate < 0.85; })
      .sort(function (a, b) { return a.rate - b.rate; });
    const focusNames = focusKps.slice(0, 3).map(function (k) { return k.name; });
    const comment = focusKps.length
      ? '本次失分主要集中在「' + focusNames.join('」「') + '」' + (focusKps.length > 3 ? '等' : '') +
        '，建议先对照下方逐题解析订正错题，再回到左侧知识点针对性巩固后重做一遍。'
      : '各知识点掌握均衡，没有明显薄弱项，可以继续挑战更高难度的综合题，保持做题手感。';

    const R = 46;
    const C = 2 * Math.PI * R;
    const dash = (Math.max(0, Math.min(1, r.rate)) * C).toFixed(2);

    const typeRows = r.types.filter(function (t) { return t.count > 0; }).map(function (t) {
      const pct = Math.round(t.rate * 100);
      const lvl = t.rate >= 0.85 ? 'good' : (t.rate >= 0.6 ? 'mid' : 'low');
      return '<div class="h5-type-row lv-' + lvl + '">' +
        '<span class="h5-type-name">' + esc(t.label) + '</span>' +
        '<span class="h5-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="h5-type-meta"><b>' + fmtScore(t.earned) + '/' + fmtScore(t.total) + ' 分</b><small>全对 ' + t.correct + '/' + t.count + ' 题</small></span>' +
        '</div>';
    }).join('');

    const weakChips = focusKps.length
      ? '<div class="h5-weak"><span class="h5-weak-title">重点巩固</span>' +
        focusKps.map(function (k) { return '<span class="h5-weak-chip">' + esc(k.name) + '</span>'; }).join('') +
        '</div>'
      : '<div class="h5-weak"><span class="h5-weak-none">各知识点掌握均衡，暂无薄弱项</span></div>';

    const kpRows = r.kpList.slice().sort(function (a, b) { return a.rate - b.rate; }).map(function (k) {
      const pct = Math.round(k.rate * 100);
      const lvl = k.rate >= 0.85 ? 'good' : (k.rate >= 0.6 ? 'mid' : 'low');
      const stateText = k.rate >= 0.85 ? '已掌握' : (k.rate >= 0.6 ? '待巩固' : '薄弱');
      return '<div class="h5-kp-row lv-' + lvl + '">' +
        '<span class="h5-kp-name" title="' + esc(k.name) + '">' + esc(k.name) + '</span>' +
        '<span class="h5-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="h5-kp-meta">' + fmtScore(k.earned) + '/' + fmtScore(k.total) + ' 分</span>' +
        '<span class="h5-kp-state">' + stateText + '</span>' +
        '</div>';
    }).join('');

    const questionRows = r.details.map(function (d) {
      const q = d.data;
      const meta = statusMeta(d.status, d.earned, d.points);
      const kindLabel = q.kind === 'choice' ? '选择题' : (q.kind === 'fill' ? '填空题' : '解答题');
      const open = d.status === 'correct' ? '' : ' open';
      let body = '';

      if (q.kind === 'choice') {
        body += '<div class="h5-cmp">' +
          '<span class="h5-tag">你的答案</span>' +
          '<span class="h5-val ' + (d.status === 'correct' ? 'ok' : (d.picked ? 'no' : 'blank')) + '">' + (d.picked ? esc(d.picked) : '未作答') + '</span>' +
          '<span class="h5-tag">正确答案</span>' +
          '<span class="h5-val ok">' + esc(d.keyText) + '</span>' +
          '</div>';
        if (q.explain) body += '<p class="h5-sol"><b>解析</b>' + esc(q.explain) + '</p>';
      } else if (q.kind === 'fill') {
        body += '<div class="h5-blank-list">' + (d.blanks || []).map(function (b, i) {
          const item = b.ok
            ? '<span class="h5-val ok">' + esc(b.raw) + ' ✓</span>'
            : '<span class="h5-val ' + (b.raw ? 'no' : 'blank') + '">' + (b.raw ? esc(b.raw) + ' ✗' : '未填') + '</span>' +
              '<span class="h5-arrow" aria-hidden="true">→</span>' +
              '<span class="h5-val ok">' + esc(b.answer) + '</span>';
          return '<span class="h5-blank-item"><span class="h5-ctx">第' + (i + 1) + '空</span>' + item + '</span>';
        }).join('') + '</div>';
        if (q.explain) body += '<p class="h5-sol"><b>解析</b>' + esc(q.explain) + '</p>';
      } else {
        body += (d.itemsRes || []).map(function (it) {
          const fieldsHtml = it.fields.map(function (f) {
            const prefix = f.label ? '<span class="h5-flabel">' + esc(f.label) + '</span>' : '';
            if (f.ok) {
              return '<span class="h5-cmp">' + prefix + '<span class="h5-val ok">✓ ' + esc(f.answer) + '</span></span>';
            }
            return '<span class="h5-cmp">' + prefix +
              '<span class="h5-tag">你的答案</span>' +
              '<span class="h5-val ' + (f.raw ? 'no' : 'blank') + '">' + (f.raw ? esc(f.raw) : '未作答') + '</span>' +
              '<span class="h5-tag">正确答案</span>' +
              '<span class="h5-val ok">' + esc(f.answer) + '</span>' +
              '</span>';
          }).join('');
          const verdict = it.allOk
            ? '<span class="h5-verdict ok">✓ 正确 +' + fmtScore(it.points) + ' 分</span>'
            : '<span class="h5-verdict ' + (it.any ? 'no' : 'na') + '">' + (it.any ? '✗ 待订正' : '未作答') + '</span>';
          return '<div class="h5-rp-item">' +
            '<div class="h5-rp-item-head">' + (it.label ? '<span class="h5-rp-label">' + esc(it.label) + '</span>' : '') + verdict + '</div>' +
            '<div class="h5-cmp-list">' + fieldsHtml + '</div>' +
            (it.solution ? '<p class="h5-sol"><b>解析</b>' + esc(it.solution) + '</p>' : '') +
            '</div>';
        }).join('');
      }

      return '<details class="h5-qf' + (d.status === 'correct' ? '' : ' is-wrong-row') + '"' + open + '>' +
        '<summary>' +
        '<span class="h5-qf-no">' + d.no + '</span>' +
        '<span class="h5-qf-kind k-' + q.kind + '">' + kindLabel + '</span>' +
        '<span class="h5-qf-kp">' + esc(q.kp || '综合') + '</span>' +
        '<span class="h5-qf-status ' + meta.cls + '">' + meta.label + ' · ' + meta.score + '</span>' +
        '<span class="h5-qf-chev" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="h5-qf-body">' + body + '</div>' +
        '</details>';
    }).join('');

    const scope = exam.scope ? esc(exam.scope) + ' · ' : '';
    const totalPointsText = fmtScore(r.pointTotal);
    const toFix = r.partialCount + r.wrongCount + r.emptyCount;

    return '<div class="h5-report" role="dialog" aria-modal="true" aria-labelledby="h5ReportTitle">' +
      '<header class="h5-rep-head">' +
      '<div>' +
      '<p class="h5-rep-kicker">整 卷 分 析 报 告</p>' +
      '<h2 id="h5ReportTitle">' + esc(title) + '</h2>' +
      '<p class="h5-rep-meta">' + scope + '提交于 ' + dateStr + ' · 用时 ' + fmtClock(state.elapsedMs || 0) + '</p>' +
      '</div>' +
      '<button type="button" class="h5-rep-close" aria-label="关闭报告" data-h5-close="1">' +
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</header>' +
      '<div class="h5-rep-body">' +
      '<section class="h5-rep-hero" aria-label="得分概览">' +
      '<div class="h5-ring">' +
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<defs><linearGradient id="h5RingGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#24b878"/><stop offset="1" stop-color="#0b7c49"/></linearGradient></defs>' +
      '<circle class="h5-ring-track" cx="60" cy="60" r="' + R + '"/>' +
      '<circle class="h5-ring-fill" cx="60" cy="60" r="' + R + '" stroke-dasharray="' + dash + ' ' + C.toFixed(2) + '" transform="rotate(-90 60 60)"/>' +
      '</svg>' +
      '<div class="h5-ring-center"><strong>' + fmtScore(r.earnedTotal) + '</strong><span>/ ' + totalPointsText + ' 分</span></div>' +
      '</div>' +
      '<div class="h5-hero-main">' +
      '<div class="h5-grade-row"><span class="h5-grade-badge">' + grade[0] + '</span><h3>' + grade[1] + '</h3></div>' +
      '<p class="h5-comment">' + comment + '</p>' +
      '<div class="h5-kpis">' +
      '<div class="h5-kpi"><span>得分率</span><strong>' + ratePct + '%</strong></div>' +
      '<div class="h5-kpi"><span>答对题数</span><strong>' + r.correctCount + '<small>/' + totalQ + '</small></strong></div>' +
      '<div class="h5-kpi"><span>待订正</span><strong>' + toFix + '<small> 题</small></strong></div>' +
      '<div class="h5-kpi"><span>用时</span><strong>' + fmtClock(state.elapsedMs || 0) + '</strong></div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="h5-rep-sec">' +
      '<h3 class="h5-rep-h3">题型得分</h3>' +
      '<div class="h5-type-list">' + typeRows + '</div>' +
      '</section>' +
      '<section class="h5-rep-sec">' +
      '<h3 class="h5-rep-h3">知识点掌握 <small>按掌握率从低到高排列</small></h3>' +
      weakChips +
      '<div class="h5-kp-list">' + kpRows + '</div>' +
      '</section>' +
      '<section class="h5-rep-sec">' +
      '<h3 class="h5-rep-h3">逐题分析 <small>错题与未作答已自动展开解析</small></h3>' +
      '<div class="h5-q-list">' + questionRows + '</div>' +
      '</section>' +
      '<p class="h5-rep-note">说明：全卷按标准答案自动判分，选择题、填空题按空计分，解答题按各小问最终结果计分，过程分未计入；请对照解析自查步骤。</p>' +
      '</div>' +
      '<footer class="h5-rep-foot">' +
      '<span class="h5-rep-foot-tip">报告已根据本次作答实时生成</span>' +
      '<div class="h5-rep-foot-actions">' +
      '<button type="button" class="h5-btn h5-btn-ghost" id="h5ReportReset">重新作答</button>' +
      '<button type="button" class="h5-btn h5-btn-primary" data-h5-close="1">继续查看原卷</button>' +
      '</div>' +
      '</footer>' +
      '</div>';
  }

  function openReport() {
    if (!state.report) return;
    reportMask.innerHTML = buildReportHtml(state.report);
    reportMask.hidden = false;
    body.classList.add('h5-modal-open');
    const bodyEl = $('.h5-rep-body', reportMask);
    if (bodyEl) bodyEl.scrollTop = 0;
    const closeBtn = $('.h5-rep-close', reportMask);
    if (closeBtn) closeBtn.focus();
  }

  /* ---------------- 提交 / 重置 ---------------- */

  function requestSubmit() {
    if (state.submitted) {
      openReport();
      return;
    }
    const prog = computeProgress();
    if (prog.answered === 0) {
      showToast('还没有作答，先完成题目再提交吧');
      if (ordered.length) ordered[0].el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (prog.pending.length) {
      const nums = prog.pending.length <= 6
        ? prog.pending.join('、')
        : prog.pending.slice(0, 6).join('、') + ' 等';
      askConfirm({
        title: '还有 ' + prog.pending.length + ' 道题未作答',
        text: '第 ' + nums + ' 题还没有作答。现在提交，未作答的题目将按 0 分计入整卷分析。',
        ok: '仍然提交'
      }, doSubmit);
      return;
    }
    doSubmit();
  }

  function doSubmit() {
    if (state.submitted) return;
    if (!state.startedAt) state.startedAt = Date.now();
    state.elapsedMs = Math.max(0, Date.now() - state.startedAt);
    state.report = gradeAll();
    state.submitted = true;
    body.classList.add('h5-submitted', 'h5-locked');
    lockControls();
    paintPaper(state.report);
    updateAfterSubmitUI();
    openReport();
  }

  function requestReset() {
    if (state.submitted || computeProgress().answered > 0) {
      askConfirm({
        title: '清空当前作答？',
        text: '所有已选选项、填写的答案和步骤都会被清空，此操作不可恢复。',
        ok: '清空重做'
      }, doReset);
    } else {
      showToast('当前还没有作答');
    }
  }

  function doReset() {
    closeReport();
    closeConfirm();
    state.submitted = false;
    state.startedAt = 0;
    state.elapsedMs = null;
    state.report = null;

    body.classList.remove('h5-submitted', 'h5-locked');

    ordered.forEach(function (ref) {
      $$('.opt', ref.el).forEach(function (opt, idx) {
        opt.classList.remove('is-selected', 'is-correct', 'is-wrong');
        opt.setAttribute('aria-checked', 'false');
        opt.removeAttribute('aria-disabled');
        opt.tabIndex = idx === 0 ? 0 : -1;
        const flag = $('.h5-opt-flag', opt);
        if (flag) flag.remove();
      });
      $$('.h5-input', ref.el).forEach(function (ctl) {
        ctl.classList.remove('is-correct', 'is-wrong', 'is-empty', 'is-graded');
        ctl.removeAttribute('aria-disabled');
        if (ctl.classList.contains('h5-ci')) {
          ctl.dataset.value = '';
          ctl.classList.remove('has-val');
          ctl.innerHTML = '<span aria-hidden="true">?</span>';
        } else {
          ctl.value = '';
          ctl.readOnly = false;
        }
      });
      $$('.h5-steps', ref.el).forEach(function (t) {
        t.value = '';
        t.readOnly = false;
      });
      const oldSelect = $('.opt.is-selected', ref.el);
      if (oldSelect) oldSelect.classList.remove('is-selected');
    });

    const slot = $('.h5-score-slot');
    if (slot) slot.value = '';
    const rateSlot = $('.h5-rate-slot');
    if (rateSlot) rateSlot.value = '';
    const timeSlot = $('.h5-time-slot');
    if (timeSlot) timeSlot.value = '';

    dock.classList.remove('is-done');
    dockElapsed.textContent = '计时 00:00';
    dockSubmit.textContent = '提交并分析';
    submitPanel.classList.remove('is-done');
    submitBtn.textContent = '一键提交 · 生成分析报告';
    resetBtn.textContent = '清空重做';

    updateProgress();
    const first = $('.sheet');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('已清空作答，可以重新开始');
  }

  /* ---------------- 启动 ---------------- */

  initQuestions();
  injectChrome();
  bindEvents();
  updateProgress();
  body.classList.add('h5-ready');
})();
