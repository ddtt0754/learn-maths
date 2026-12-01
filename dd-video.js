/*!
 * 豆豆智学 · 视频地址统一解析 dd-video.js  v1.0
 * © 两英豆豆教练 · 微信 ddtt0754
 * ---------------------------------------------------------------------------
 * 目的：全站视频页只写「学科内相对路径」，物理位置与域名只在网关配置里出现一次。
 *
 * 用法（页面里）：
 *   <script src="../../dd-video.js" data-subject="english"></script>
 *
 *   var BASE = DDVideo.dir("nce/book1/video/");        // 目录前缀，尾部自动补 /
 *   player.src = BASE + v.f;                            // 页面原有代码不用改
 *   player.src = DDVideo.f("nce/book1/video/V1/a.mp4"); // 单个文件
 *   <video data-ddv="nce/book1/video/V1/a.mp4"></video>  // 静态页：自动绑定
 *
 * 解析优先级（按顺序尝试，前一个 404/503 自动换下一个）：
 *   1. window.DD_VIDEO_BASE 或 localStorage.dd_video_base（外部视频服务器/CDN）
 *   2. /resources/<学科>/          —— 网关（自习室 http://<本机IP>:8787/selfstudy/...）
 *   3. <站点根>/resources/<学科>/ —— 普通静态服务器 / file:// 直接双击
 *   4. <学科根>/resources/     —— 迁移前的旧目录结构
 * 全部失败 → 弹出「未连接视频库，请在【自习室】局域网络打开」
 */
(function (w, d) {
  'use strict';

  if (w.DDVideo && w.DDVideo.__v) return; // 重复引入直接忽略

  var HINT_TEXT = '未连接视频库，请在【自习室】局域网络打开';
  var HINT_SUB = '本页需要在豆豆智学工作台（自习室）里打开才能播放视频；若已在自习室，请确认视频硬盘已插好，或刷新重试。';

  var ALIAS = {
    'learn-english': 'english', 'learn-maths': 'maths', 'learn-chinese': 'chinese',
    'learn': 'ai', 'ai': 'ai',
    'english': 'english', 'maths': 'maths', 'chinese': 'chinese'
  };

  /* ---------- 定位自身脚本，据此推出「学科」与两个根 ---------- */
  var cs = d.currentScript || null;
  if (!cs) {
    var all = d.getElementsByTagName('script');
    for (var i = all.length - 1; i >= 0; i--) {
      if (/dd-video\.js(\?|#|$)/i.test(all[i].src || '')) { cs = all[i]; break; }
    }
  }
  var selfHref = (cs && cs.src) || String(location.href).replace(/[^\/]*$/, 'dd-video.js');

  var anchor = d.createElement('a');
  anchor.href = selfHref;
  var selfUrl = String(anchor.href || selfHref);
  var selfPath = String(anchor.pathname || '');

  var folder = '';
  var parts = selfPath.split('/');
  for (var j = parts.length - 2; j >= 0; j--) {
    if (parts[j]) { folder = decodeURIComponent(parts[j]); break; }
  }

  var subject = '';
  try { subject = (cs && cs.getAttribute('data-subject')) || ''; } catch (e) { subject = ''; }
  subject = ALIAS[String(subject).toLowerCase()] || ALIAS[String(folder).toLowerCase()] || 'english';

  var baseHref = selfUrl.replace(/[^\/]*$/, '');              // <学科根>/
  var subjectRoot = baseHref;
  var siteRoot = baseHref.replace(/[^\/]+\/$/, '');           // <站点根>/

  /* ---------- 工具 ---------- */
  function trimSlash(u) { return String(u).replace(/\/+$/, ''); }
  function join(a, b) { return trimSlash(a) + '/' + String(b == null ? '' : b).replace(/^\/+/, ''); }

  function decSeg(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  /**
   * 归一为「原始字符」路径（连续百分号编码会被解开）。
   * 为什么不在库内做 encodeURI：有些页面自己会 encodeURI / encodeURIComponent
   * （如语文阅读页的 q() = encodeURI），库内再编码就变成 %2525 的二次编码；
   * 而不管不顾的页面，浏览器在赋给 src/href 时会自动编码。统一交出去最稳。
   */
  function rawPath(p) {
    var seg = String(p == null ? '' : p).split('/');
    for (var k = 0; k < seg.length; k++) if (seg[k]) seg[k] = decSeg(seg[k]);
    return seg.join('/');
  }
  function dec(u) { try { return decodeURI(String(u)); } catch (e) { return String(u); } }

  function customRoot() {
    var v = '';
    try { v = w.DD_VIDEO_BASE || (w.localStorage && w.localStorage.getItem('dd_video_base')) || ''; } catch (e) { v = w.DD_VIDEO_BASE || ''; }
    return String(v || '').replace(/^\s+|\s+$/g, '');
  }

  var cachedBases = null;
  function baseList() {
    if (cachedBases) return cachedBases;
    var list = [], c = customRoot();
    if (c) list.push(join(c, subject) + '/');
    if (location.protocol !== 'file:') list.push('/resources/' + subject + '/');
    list.push(join(siteRoot, 'resources/' + subject) + '/');
    list.push(join(subjectRoot, 'resources') + '/');
    var out = [];
    for (var m = 0; m < list.length; m++) if (out.indexOf(list[m]) < 0) out.push(list[m]);
    cachedBases = out;
    return out;
  }

  function primary() { return baseList()[0]; }

  /* ---------- 对外 API ---------- */
  function dir(rel) {
    var p = rawPath(String(rel == null ? '' : rel).replace(/^\/+/, ''));
    if (p && p.charAt(p.length - 1) !== '/') p += '/';
    return primary() + p;
  }
  function f(rel) {
    return primary() + rawPath(String(rel == null ? '' : rel).replace(/^\/+/, ''));
  }

  /** 从失败的绝对地址反推「命中哪个 base + 学科内相对路径」 */
  function locate(srcUrl) {
    var s = dec(srcUrl || '');
    var list = baseList();
    for (var n = 0; n < list.length; n++) {
      var b = dec(list[n]);
      if (b && s.indexOf(b) === 0) return { i: n, rel: s.slice(b.length) };
    }
    return null;
  }

  /* ---------- 不可用提示 ---------- */
  function showHint(sub) {
    if (!d.body || d.getElementById('ddVideoHint')) return;
    var box = d.createElement('div');
    box.id = 'ddVideoHint';
    box.setAttribute('role', 'alert');
    box.style.cssText = [
      'position:fixed', 'left:50%', 'bottom:76px', 'transform:translateX(-50%)',
      'z-index:2147483000', 'max-width:min(92vw,470px)', 'box-sizing:border-box',
      'padding:14px 16px 13px', 'border-radius:14px', 'background:#ffffff',
      'border:1px solid #dbe5ef', 'border-left:4px solid #1fa873',
      'box-shadow:0 12px 34px rgba(30,41,59,.18)',
      'font:14px/1.6 "PingFang SC","Microsoft YaHei",system-ui,sans-serif',
      'color:#1e293b', 'text-align:left'
    ].join(';');
    box.innerHTML = '<div style="display:flex;align-items:flex-start;gap:10px">'
      + '<span style="flex:none;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#35d29a,#2f9df0);color:#fff;font:700 13px/22px sans-serif;text-align:center">!</span>'
      + '<div style="flex:1;min-width:0">'
      + '<div style="font-weight:700;margin-bottom:4px">' + HINT_TEXT + '</div>'
      + '<div style="color:#64748b;font-size:12.5px;line-height:1.55">' + (sub || HINT_SUB) + '</div>'
      + '</div>'
      + '<button type="button" id="ddVideoHintX" aria-label="关闭提示" style="flex:none;border:0;background:transparent;color:#94a3b8;font-size:18px;line-height:1;cursor:pointer;padding:0 2px">&#215;</button>'
      + '</div>';
    d.body.appendChild(box);
    var x = d.getElementById('ddVideoHintX');
    if (x) x.onclick = function () { if (box.parentNode) box.parentNode.removeChild(box); };
  }

  /* ---------- 自动换源 ---------- */
  function onError(ev) {
    var t = ev && ev.target;
    if (!t) return;
    if (t.tagName === 'SOURCE' && t.parentNode) t = t.parentNode;
    if (!t || t.tagName !== 'VIDEO' || t.__ddvDead) return;

    var src = t.currentSrc || t.getAttribute('src') || t.src || '';
    var hit = src ? locate(src) : null;
    var list = baseList();

    if (hit && hit.i + 1 < list.length) {
      t.__ddvTry = (t.__ddvTry || 0) + 1;
      if (t.__ddvTry > list.length) { t.__ddvDead = true; showHint(); return; }
      try {
        t.setAttribute('src', list[hit.i + 1] + rawPath(hit.rel));
        t.load();
        return;
      } catch (e) { /* 落到下面提示 */ }
    }
    t.__ddvDead = true;
    showHint();
  }

  /* ---------- 静态 data-ddv 绑定 ---------- */
  function bindAll(root) {
    var scope = root || d;
    if (!scope.querySelectorAll) return 0;
    var ns = scope.querySelectorAll('video[data-ddv]');
    var n = 0;
    for (var p = 0; p < ns.length; p++) {
      var v = ns[p];
      if (v.getAttribute('data-ddv-bound')) continue;
      var rel = v.getAttribute('data-ddv');
      if (!rel) continue;
      v.setAttribute('data-ddv-bound', '1');
      v.setAttribute('src', f(rel));
      n++;
    }
    return n;
  }

  /* ---------- 挂载 ---------- */
  if (d.addEventListener) d.addEventListener('error', onError, true); // 捕获阶段，video 的 error 不冒泡

  function boot() {
    bindAll(d);
    // 页面若在 DOMContentLoaded 之后才渲染列表，可自行调用 DDVideo.bindAll()
  }
  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  w.DDVideo = {
    __v: '1.0',
    subject: subject,
    dir: dir,
    f: f,
    base: primary,
    bases: baseList,
    bindAll: bindAll,
    hint: showHint,
    /** 调试用：打印当前解析链 */
    debug: function () {
      try { console.log('[dd-video]', subject, baseList().join('  ->  ')); } catch (e) {}
    }
  };
})(window, document);
