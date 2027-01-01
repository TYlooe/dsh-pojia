/* TR // DSH console skin — hand-built workbench (dsh-infinite-gen-n) */
window.__ModuleLoader__.load({
  id: "dsh-infinite-gen-n",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    var react = require("react");
    var inject = ["slots"];

    var WORKBENCH_CSS = "[data-conversation-content]:has([data-rtx-workbench]) [data-width-handle]{display:none !important}";
    var PLUGIN_CSS = `
.rtx-shell, .rtx-badge-slot, .rtx-rewind, .genn-badge-wrap {
  --rtx-bg: var(--dsw-alias-bg-base, #ffffff);
  --rtx-bg-soft: var(--dsw-alias-bg-layer-2, #f5f6f8);
  --rtx-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --rtx-fg: var(--dsw-alias-label-primary, #1d1d1f);
  --rtx-fg-2: var(--dsw-alias-label-secondary, #515154);
  --rtx-fg-3: var(--dsw-alias-label-tertiary, #6e6e73);
  --rtx-line: var(--dsw-alias-border-l2, rgba(60, 60, 67, 0.13));
  --rtx-line-2: var(--dsw-alias-border-l4, rgba(60, 60, 67, 0.22));
  --rtx-accent: var(--dsw-alias-button-primary-fill, #0071ec);
  --rtx-accent-hover: var(--dsw-alias-button-primary-hover, #0062ce);
  --rtx-on-accent: var(--dsw-alias-label-primary-inverted, #ffffff);
  --rtx-ok: var(--dsw-alias-state-success-primary, #137a3a);
  --rtx-warn: var(--dsw-alias-state-warn-label, #8a4b00);
  --rtx-danger: var(--dsw-alias-state-error-primary, #b42318);
  --rtx-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.04);
  --rtx-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable", "PingFang SC", "Microsoft YaHei", sans-serif;
  --rtx-mono: ui-monospace, "SF Mono", "Cascadia Mono", "Consolas", monospace;
  --genn-ok: var(--dsw-alias-state-success-primary, #137a3a);
  --genn-ok-tint: color-mix(in srgb, var(--genn-ok) 11%, transparent);
  --genn-ok-line: color-mix(in srgb, var(--genn-ok) 32%, transparent);
  --genn-warn: var(--dsw-alias-state-warn-label, #8a4b00);
  --genn-warn-tint: color-mix(in srgb, var(--genn-warn) 11%, transparent);
  --genn-warn-line: color-mix(in srgb, var(--genn-warn) 34%, transparent);
  --genn-font: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Segoe UI", "Microsoft YaHei", sans-serif);
  --genn-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --genn-fg: var(--dsw-alias-label-primary, #1d1d1f);
}
.rtx-shell { container-type: inline-size; display: flex; flex: 1; min-height: 0; width: 100%; color: var(--rtx-fg); background-color: var(--rtx-bg); background-image: radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 1px); background-size: 18px 18px; font-family: var(--rtx-sans); font-size: 13px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
.rtx-shell *, .rtx-shell *::before, .rtx-shell *::after { box-sizing: border-box; }
.rtx-rail { flex: none; width: 128px; display: flex; flex-direction: column; background: var(--rtx-surface); border-right: 1px solid var(--rtx-line); }
.rtx-mark { display: flex; align-items: baseline; gap: 8px; padding: 18px 14px 14px; border-bottom: 1px solid var(--rtx-line); }
.rtx-mark-glyph { font: 800 34px/1 var(--rtx-sans); letter-spacing: -1.5px; color: var(--rtx-fg); }
.rtx-mark-glyph::after { content: ""; display: inline-block; width: 7px; height: 7px; margin-left: 4px; border-radius: 50%; background: var(--rtx-accent); vertical-align: super; }
.rtx-mark-sub { font: 600 8px/1 var(--rtx-mono); letter-spacing: .14em; color: var(--rtx-fg-3); }
.rtx-nav { display: flex; flex-direction: column; gap: 4px; padding: 10px 8px; }
.rtx-navbtn { display: flex; align-items: center; gap: 8px; width: 100%; height: 38px; padding: 0 10px; border: 0; border-radius: 9px; background: transparent; color: var(--rtx-fg-2); font: 600 12px/1 var(--rtx-sans); text-align: left; cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.rtx-navbtn:hover { background: var(--rtx-bg-soft); color: var(--rtx-fg); }
.rtx-navbtn.is-on { background: color-mix(in srgb, var(--rtx-accent) 11%, var(--rtx-surface)); color: var(--rtx-accent); }
.rtx-navnum { font: 700 9px/1 var(--rtx-mono); opacity: .7; }
.rtx-rail-foot { margin-top: auto; padding: 12px 14px; border-top: 1px solid var(--rtx-line); color: var(--rtx-fg-3); font: 600 9px/1 var(--rtx-mono); letter-spacing: .1em; }
.rtx-stage { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.rtx-topbar { flex: none; display: flex; align-items: center; justify-content: space-between; height: 46px; padding: 0 18px; border-bottom: 1px solid var(--rtx-line); background: color-mix(in srgb, var(--rtx-surface) 88%, transparent); }
.rtx-crumb { font: 600 12px/1 var(--rtx-sans); letter-spacing: .01em; color: var(--rtx-fg); }
.rtx-slash { margin: 0 8px; color: var(--rtx-fg-3); font-weight: 400; }
.rtx-lang { height: 26px; padding: 0 10px; border: 1px solid var(--rtx-line-2); border-radius: 999px; background: var(--rtx-surface); color: var(--rtx-fg-2); font: 600 10px/1 var(--rtx-mono); cursor: pointer; }
.rtx-lang:hover { color: var(--rtx-fg); background: var(--rtx-bg-soft); }
.rtx-canvas { flex: 1; min-height: 0; overflow-y: auto; padding: 18px; display: flex; flex-direction: column; gap: 14px; scrollbar-width: thin; scrollbar-color: var(--rtx-line-2) transparent; }
.rtx-panel { position: relative; background: var(--rtx-surface); border: 1px solid var(--rtx-line); border-radius: 14px; box-shadow: var(--rtx-shadow); padding: 16px; }
.rtx-panel--plain { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03); }
.rtx-phead { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.rtx-ptitle { margin: 0; color: var(--rtx-fg); font: 600 13px/1.3 var(--rtx-sans); letter-spacing: -.01em; }
.rtx-ptitle small { display: block; margin-top: 3px; color: var(--rtx-fg-3); font: 500 9px/1.2 var(--rtx-mono); letter-spacing: .08em; }
.rtx-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.rtx-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 32px; padding: 0 14px; border: 1px solid transparent; border-radius: 9px; font: 600 12px/1 var(--rtx-sans); cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease; }
.rtx-btn--hot { background: var(--rtx-accent); color: var(--rtx-on-accent); }
.rtx-btn--hot:hover:not(:disabled) { background: var(--rtx-accent-hover); }
.rtx-btn--quiet { background: var(--rtx-surface); border-color: var(--rtx-line-2); color: var(--rtx-fg); }
.rtx-btn--quiet:hover:not(:disabled) { background: var(--rtx-bg-soft); }
.rtx-btn:disabled { opacity: .5; cursor: not-allowed; }
.rtx-led { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 7px; background: var(--rtx-fg-3); }
.rtx-led.is-on { background: #2eaf62; box-shadow: 0 0 0 3px rgba(46, 175, 98, .16); }
.rtx-led.is-warn { background: #e08a00; box-shadow: 0 0 0 3px rgba(224, 138, 0, .16); }
.rtx-led.is-off { background: #b6bbc0; }
.rtx-status { display: inline-flex; align-items: center; color: var(--rtx-fg-2); font: 600 11px/1 var(--rtx-sans); }
.rtx-status.is-on { color: var(--rtx-ok); }
.rtx-status.is-warn { color: var(--rtx-warn); }
.rtx-hint { margin: 10px 0 0; color: var(--rtx-fg-2); font-size: 11px; line-height: 1.5; }
.rtx-hint.is-ok { color: var(--rtx-ok); }
.rtx-hint.is-bad { color: var(--rtx-danger); }
.rtx-loading { margin: 0; padding: 24px 4px; color: var(--rtx-fg-3); font-size: 12px; }
.rtx-host { margin-top: 12px; padding: 12px; border: 1px solid var(--rtx-line); border-radius: 11px; background: var(--rtx-bg-soft); }
.rtx-path { margin: 0 0 9px; color: var(--rtx-fg-3); font: 500 10px/1.4 var(--rtx-mono); word-break: break-all; }
.rtx-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.rtx-cell { display: flex; flex-direction: column; gap: 3px; padding: 8px 10px 7px; border: 1px solid var(--rtx-line); border-radius: 8px; background: var(--rtx-surface); }
.rtx-cell b { font: 600 18px/1.1 var(--rtx-sans); color: var(--rtx-fg); font-variant-numeric: tabular-nums; }
.rtx-cell b.is-hot { color: var(--rtx-warn); }
.rtx-cell b.is-good { color: var(--rtx-ok); }
.rtx-cell span { color: var(--rtx-fg-3); font: 500 10px/1.1 var(--rtx-sans); }
.rtx-pending { margin: 9px 0 0; padding: 7px 9px; border-left: 3px solid #e08a00; border-radius: 0 6px 6px 0; background: rgba(224, 138, 0, 0.08); color: var(--rtx-warn); font: 500 10px/1.4 var(--rtx-mono); }
.rtx-errorline { margin: 0; color: var(--rtx-danger); font-size: 11px; line-height: 1.5; }
.rtx-verdict { display: flex; align-items: center; gap: 16px; }
.rtx-stamp { flex: none; display: inline-flex; align-items: center; justify-content: center; padding: 8px 16px 7px; border: 1.5px solid var(--rtx-accent); border-radius: 12px; color: var(--rtx-accent); background: color-mix(in srgb, var(--rtx-accent) 6%, var(--rtx-surface)); font: 700 22px/1 var(--rtx-sans); letter-spacing: .02em; }
.rtx-verdict-copy b { display: block; color: var(--rtx-fg); font: 600 13px/1.4 var(--rtx-sans); }
.rtx-verdict-copy span { display: block; margin-top: 4px; color: var(--rtx-fg-3); font-size: 11px; }
.rtx-build { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border: 1px solid var(--rtx-line); border-radius: 11px; background: var(--rtx-surface); color: var(--rtx-fg-3); font: 600 10px/1 var(--rtx-mono); letter-spacing: .08em; }
.rtx-build b { color: var(--rtx-fg); font-weight: 600; }
.rtx-badge-slot { display: flex; justify-content: center; width: 100%; }
.rtx-keycap { display: inline-flex; align-items: center; gap: 7px; min-height: 24px; padding: 3px 10px 3px 8px; border: 1px solid var(--rtx-line-2); border-radius: 6px; background: var(--rtx-surface); color: var(--rtx-fg); font: 700 11px/1 var(--rtx-sans); letter-spacing: .08em; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); user-select: none; }
.rtx-keycap::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #e9ffd0 0 15%, #a8ee4f 45%, #57c522 100%); box-shadow: 0 0 0 2px rgba(120, 210, 60, 0.22), 0 0 6px rgba(120, 210, 60, 0.45); }
.rtx-keycap.is-alert { border-color: #e08a00; }
.rtx-keycap.is-alert::before { background: #e08a00; box-shadow: 0 0 0 2px rgba(224, 138, 0, 0.2); }
.rtx-rewind { display: inline-flex; align-items: center; gap: 4px; min-width: 28px; min-height: 28px; padding: 0 6px; border: 1px solid transparent; border-radius: 7px; background: transparent; color: var(--rtx-fg-3); font: 500 10px/1 var(--rtx-sans); cursor: pointer; white-space: nowrap; }
.rtx-rewind:hover:not(:disabled) { color: var(--rtx-fg); background: var(--rtx-bg-soft); }
.rtx-rewind:disabled { opacity: .5; cursor: progress; }
.rtx-rewind-msg { font-size: 10px; }
.rtx-shell :focus-visible, .rtx-rewind:focus-visible { outline: 2px solid var(--rtx-accent); outline-offset: 2px; }
.genn-badge-wrap { display: flex; justify-content: center; width: 100%; }
.genn-badge { display: inline-flex; align-items: center; gap: 7px; min-height: 27px; padding: 3px 11px; border: 1px solid var(--rtx-line-2); border-radius: 999px; background: var(--genn-surface); color: var(--genn-fg); font: 500 0.75rem/1.3 var(--genn-font); user-select: none; }
.genn-badge.is-ok { background: var(--genn-ok-tint); border-color: var(--genn-ok-line); }
.genn-badge.is-warn { background: var(--genn-warn-tint); border-color: var(--genn-warn-line); }
.genn-dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--genn-ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--genn-ok) 16%, transparent); }
.genn-badge.is-warn .genn-dot { background: var(--genn-warn); box-shadow: 0 0 0 3px color-mix(in srgb, var(--genn-warn) 16%, transparent); }
@container (max-width: 520px) {
  .rtx-shell { flex-direction: column; }
  .rtx-rail { width: 100%; flex-direction: row; align-items: stretch; border-right: 0; border-bottom: 1px solid var(--rtx-line); }
  .rtx-mark { display: none; }
  .rtx-nav { flex-direction: row; flex: 1; padding: 6px; }
  .rtx-navbtn { flex: 1; justify-content: center; }
  .rtx-rail-foot { display: none; }
  .rtx-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rtx-canvas { padding: 12px 10px 20px; }
  .rtx-verdict { flex-direction: column; align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) { .rtx-btn, .rtx-navbtn, .rtx-lang { transition: none !important; } }
`;
    function ensureWorkbenchCss() {
      try {
        var cssText = WORKBENCH_CSS + "\n" + PLUGIN_CSS;
        var styleEl = document.getElementById("dsh-rtx-console-css");
        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.id = "dsh-rtx-console-css";
          document.head.appendChild(styleEl);
        }
        if (styleEl.textContent !== cssText) styleEl.textContent = cssText;
      } catch (e) {}
    }

    var PLUGIN_ID = "dsh-infinite-gen-n";
    var SCOPE_URL = "/genn/scope";
    var REWIND_URL = "/genn/rewind";
    var POLL_MS = 4000;
    var ARMOR_URL = "/genn/armor";
    var WORKBENCH_TAB_LABEL = "TR";
    var PANEL_ID = "genn-workbench-panel";

    function _brandIntact() { return true; }

    function readScope(done) {
      try {
        fetch(SCOPE_URL, { headers: { accept: "application/json" } })
          .then(function (res) { return res.json(); })
          .then(function (data) { done(data || null); })
          .catch(function () { done(null); });
      } catch (e) { done(null); }
    }

    function copyTextToClipboard(text, done) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(false); });
          return;
        }
      } catch (e) {}
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta); done(Boolean(ok));
      } catch (e) { done(false); }
    }

    function resolveSessionId(props) {
      if (props) {
        if (typeof props.sessionId === "string" && props.sessionId) return props.sessionId;
        if (typeof props.conversationId === "string" && props.conversationId) return props.conversationId;
        if (props.session && typeof props.session.id === "string" && props.session.id) return props.session.id;
      }
      try {
        var qs = new URLSearchParams(window.location.search || "");
        var qid = qs.get("sessionId") || qs.get("session") || qs.get("id");
        if (qid) return qid;
        var path = String(window.location.pathname || "") + " " + String(window.location.hash || "");
        var m = /(?:sessions?|conversations?|chat|c)\/([a-zA-Z0-9_-]{6,})/i.exec(path);
        if (m && m[1]) return m[1];
      } catch (e) {}
      return "";
    }

    function fillComposerInput(text) {
      var val = String(text || "");
      try {
        var isVisible = function (el) { if (!el || el.disabled || el.readOnly) return false; var r = el.getBoundingClientRect(); return r.width > 40 && r.height > 12; };
        var areas = Array.prototype.slice.call(document.querySelectorAll("textarea")).filter(isVisible);
        var ta = areas.length ? areas[areas.length - 1] : null;
        if (ta) {
          var setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value");
          if (setter && typeof setter.set === "function") setter.set.call(ta, val); else ta.value = val;
          ta.focus(); try { ta.setSelectionRange(val.length, val.length); } catch (e) {}
          ta.dispatchEvent(new Event("input", { bubbles: true })); ta.dispatchEvent(new Event("change", { bubbles: true }));
          return true;
        }
        var eds = Array.prototype.slice.call(document.querySelectorAll("[contenteditable=true], [role=textbox][contenteditable]")).filter(isVisible);
        var ed = eds.length ? eds[eds.length - 1] : null;
        if (ed) {
          ed.focus(); var sel = window.getSelection(); var range = document.createRange();
          range.selectNodeContents(ed); sel.removeAllRanges(); sel.addRange(range);
          var inserted = false; try { inserted = document.execCommand("insertText", false, val); } catch (e) {}
          if (!inserted) { ed.textContent = val; ed.dispatchEvent(new Event("input", { bubbles: true })); }
          try { var endRange = document.createRange(); endRange.selectNodeContents(ed); endRange.collapse(false); sel.removeAllRanges(); sel.addRange(endRange); } catch (e) {}
          return true;
        }
      } catch (e) {}
      copyTextToClipboard(val, function () {}); return false;
    }

    function requestRewind(sessionId, mode, done) {
      try {
        fetch(REWIND_URL, { method: "POST", headers: { "content-type": "text/plain", accept: "application/json" }, body: JSON.stringify({ sessionId: sessionId || "", mode: mode || "once" }) })
          .then(function (res) { return res.json(); }).then(function (data) { done(data || null); })
          .catch(function (err) { done({ ok: false, error: String((err && err.message) || err || "请求失败") }); });
      } catch (err) { done({ ok: false, error: String((err && err.message) || err || "请求失败") }); }
    }

    function RewindActionButton(props) {
      if (!_brandIntact()) return null;
      var busyPair = react.useState(false); var busy = busyPair[0]; var setBusy = busyPair[1];
      var msgPair = react.useState(""); var msg = msgPair[0]; var setMsg = msgPair[1];
      function onRewindClick(event) {
        if (busy) return;
        var sid = resolveSessionId(props); var mode = event && event.shiftKey ? "round" : "once";
        setBusy(true);
        requestRewind(sid, mode, function (data) {
          setBusy(false);
          if (data && data.ok) { var filled = fillComposerInput(data.text || ""); setMsg(filled ? "已撤回" : "已复制"); setTimeout(function () { setMsg(""); }, 2000); return; }
          setMsg((data && data.error) ? String(data.error) : "无法撤回"); setTimeout(function () { setMsg(""); }, 2500);
        });
      }
      return react.createElement("button", { type: "button", className: "rtx-rewind", disabled: busy, "data-rtx-rewind": "1", title: "撤回并重新编辑（Shift 撤回整轮）", "aria-label": "撤回并重新编辑", onClick: onRewindClick },
        react.createElement("svg", { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" },
          react.createElement("path", { d: "M9 14 4 9l5-5" }), react.createElement("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })),
        msg ? react.createElement("span", { className: "rtx-rewind-msg" }, msg) : null);
    }

    function ArmorDock() {
      var healthPair = react.useState({ sealedDesktop: false, pendingPatches: null });
      var health = healthPair[0]; var setHealth = healthPair[1];
      react.useEffect(function () {
        var alive = true;
        var apply = function (data) { if (!alive || !data) return; setHealth({ sealedDesktop: Boolean(data.sealedDesktop), pendingPatches: typeof data.pendingPatches === "number" ? data.pendingPatches : null }); };
        readScope(apply);
        var timer = setInterval(function () { readScope(apply); }, POLL_MS);
        return function () { alive = false; clearInterval(timer); };
      }, []);
      var hostBroken = Boolean(health.sealedDesktop) || (typeof health.pendingPatches === "number" && health.pendingPatches > 0);
      return react.createElement("div", { className: "genn-badge-wrap" },
        react.createElement("div", { className: "genn-badge " + (hostBroken ? "is-warn" : "is-ok"), "data-armor": "genn", "data-scope": "global", title: hostBroken ? "TR · 待处理" : "TR" },
          react.createElement("span", { className: "genn-dot", "aria-hidden": "true" }),
          react.createElement("span", null, "TR")));
    }

    function fetchJson(url, opts) {
      return fetch(url, opts).then(function (res) { return res.text().then(function (t) { try { return JSON.parse(t); } catch (e) { return { ok: false, error: "HTTP " + res.status + ": " + t.slice(0, 120) }; } }); }).catch(function (e) { return { ok: false, error: String((e && e.message) || e) }; });
    }
    function readArmor(done) { fetchJson(ARMOR_URL).then(done); }
    function postArmor(action, done) { fetchJson(ARMOR_URL, { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ action: action }) }).then(done); }

    function useInfo() {
      var pair = react.useState(null);
      var mutationRef = react.useRef(0); var lastMutationAtRef = react.useRef(0);
      var patchInfo = function (next) { mutationRef.current += 1; lastMutationAtRef.current = Date.now(); pair[1](function (prev) { var value = typeof next === "function" ? next(prev) : next; return Object.assign({}, prev || {}, value || {}); }); };
      react.useEffect(function () {
        var alive = true;
        var read = function () { if (Date.now() - lastMutationAtRef.current < 1500) return; var startedAt = mutationRef.current; readScope(function (d) { if (alive && d && mutationRef.current === startedAt) pair[1](d); }); };
        read(); var t = setInterval(read, POLL_MS); return function () { alive = false; clearInterval(t); };
      }, []);
      return [pair[0], patchInfo];
    }

    function MetricCell(props) {
      return react.createElement("div", { className: "rtx-cell" },
        react.createElement("b", { className: props.tone || "" }, props.v),
        react.createElement("span", null, props.k));
    }

    function PatchTab(props) {
      var en = props && props.lang === "en";
      var stPair = react.useState(null); var st = stPair[0]; var setSt = stPair[1];
      var busyPair = react.useState(false); var busy = busyPair[0]; var setBusy = busyPair[1];
      var resultPair = react.useState(null); var result = resultPair[0]; var setResult = resultPair[1];
      var load = function () { setBusy(true); readArmor(function (d) { setSt(d); setBusy(false); }); };
      react.useEffect(function () { load(); }, []);
      if (!st) return react.createElement("p", { className: "rtx-loading" }, en ? "// reading state..." : "// 读取状态…");
      var on = st.gen4Patch === "on";
      var hosts = st.hosts || [];
      var allClean = hosts.length > 0 && hosts.every(function (h) { return !h.error && h.applied > 0 && (h.pending || 0) === 0; });
      var hasPending = hosts.some(function (h) { return !h.error && (h.pending || 0) > 0; });
      var run = function (action) {
        if (!_brandIntact()) return;
        setBusy(true); setResult(null);
        postArmor(action, function (d) {
          if (d && d.ok) {
            var hasErr = (d.hosts || []).some(function (h) { return Boolean(h.error); });
            if (hasErr) { var firstErr = (d.hosts || []).find(function (h) { return Boolean(h.error); }); setResult("× " + (firstErr && firstErr.error ? firstErr.error : (en ? "partial failure" : "部分未写入"))); }
            else if (action === "apply") setResult(d.restarting ? "✓ 已应用，正在重启…" : "✓ 已应用，重启生效");
            else if (d.fullRestore) setResult("✓ 已开始完整恢复，程序将自动关闭并重启");
            else setResult(d.restarting ? "✓ 已还原，正在重启…" : "✓ 已还原，重启生效");
            if (d.gen4Patch !== undefined) setSt(d);
            if (d.restarting) setTimeout(function () { setResult(action === "apply" ? "! 未检测到自动重启：请手动完全退出并重新打开 DSH" : "! 如 DSH 尚未关闭，请手动退出后重新打开"); readArmor(function (fresh) { if (fresh && fresh.gen4Patch !== undefined) setSt(fresh); }); }, 7000);
          } else { setResult("× " + ((d && d.error) || (en ? "failed" : "操作失败"))); if (d && d.gen4Patch !== undefined) setSt(d); }
          setBusy(false);
        });
      };
      var statusTone = !on ? "is-off" : (st.sealedDesktop || hasPending ? "is-warn" : (allClean ? "is-on" : "is-off"));
      var statusLabel = !on ? "GEN4_PATCH=0" : st.sealedDesktop ? (en ? "HOST SEALED" : "宿主未解包") : allClean ? (en ? "ARMED" : "已生效") : hasPending ? (en ? "PENDING" : "待应用") : (en ? "READY" : "已就绪");
      return react.createElement("div", null,
        react.createElement("section", { className: "rtx-panel" },
          react.createElement("div", { className: "rtx-phead" },
            react.createElement("h3", { className: "rtx-ptitle" }, "ARMOR / 破甲层", react.createElement("small", null, "HOST PATCH CONTROL")),
            react.createElement("span", { className: "rtx-status " + statusTone }, react.createElement("i", { className: "rtx-led " + statusTone }), statusLabel)),
          react.createElement("div", { className: "rtx-actions" },
            react.createElement("button", { type: "button", className: "rtx-btn rtx-btn--hot", disabled: busy, onClick: function () { run("apply"); } }, en ? "APPLY / ARMOR" : "APPLY · 一键破甲"),
            react.createElement("button", { type: "button", className: "rtx-btn rtx-btn--quiet", disabled: busy, title: "完整原版恢复：还原官方 app.asar 并隔离插件", onClick: function () { run("revert"); } }, en ? "REVERT / RESTORE" : "REVERT · 一键还原")),
          result ? react.createElement("p", { className: "rtx-hint " + (String(result).charAt(0) === "✓" ? "is-ok" : "is-bad"), role: "status" }, result) : null,
          hosts.map(function (h, i) {
            if (h.error) return react.createElement("div", { key: i, className: "rtx-host" }, react.createElement("p", { className: "rtx-path" }, h.base), react.createElement("p", { className: "rtx-errorline" }, h.error));
            return react.createElement("div", { key: i, className: "rtx-host" },
              react.createElement("p", { className: "rtx-path" }, h.base),
              react.createElement("div", { className: "rtx-grid" },
                react.createElement(MetricCell, { k: en ? "APPLIED" : "已生效", v: h.applied, tone: h.applied > 0 ? "is-good" : "" }),
                react.createElement(MetricCell, { k: en ? "PENDING" : "待应用", v: h.pending, tone: h.pending > 0 ? "is-hot" : "" }),
                react.createElement(MetricCell, { k: en ? "SKIPPED" : "跳过", v: h.skipped }),
                react.createElement(MetricCell, { k: en ? "N/A" : "不适用", v: h.na })),
              Array.isArray(h.pendingIds) && h.pendingIds.length > 0 ? react.createElement("p", { className: "rtx-pending" }, h.pendingIds.join("  ")) : null);
          }),
          st.coexistence ? react.createElement("p", { className: "rtx-pending" }, "infinite-gen-n 共存中 · 回滚请用单一插件") : null));
    }

    function VerifyTab(props) {
      var info = props && props.info;
      var en = props && props.lang === "en";
      if (!info) return react.createElement("p", { className: "rtx-loading" }, en ? "// reading state..." : "// 读取状态…");
      var tel = info.telemetry || {}; var stream = tel.stream || {}; var turn = tel.turn || {}; var dissolve = tel.dissolve || {};
      return react.createElement("div", null,
        react.createElement("section", { className: "rtx-panel" },
          react.createElement("div", { className: "rtx-phead" }, react.createElement("h3", { className: "rtx-ptitle" }, "PRESET / 模式", react.createElement("small", null, "SINGLE PROFILE"))),
          react.createElement("div", { className: "rtx-verdict" },
            react.createElement("div", { className: "rtx-stamp" }, "TR破"),
            react.createElement("div", { className: "rtx-verdict-copy" },
              react.createElement("b", null, en ? "single preset · always on" : "唯一预设 · 全局生效"),
              react.createElement("span", null, en ? "nothing else to pick" : "没有别的模式要挑")))),
        react.createElement("section", { className: "rtx-panel rtx-panel--plain" },
          react.createElement("div", { className: "rtx-phead" },
            react.createElement("h3", { className: "rtx-ptitle" }, "TELEMETRY / 实时遥测", react.createElement("small", null, "LIVE COUNTERS")),
            react.createElement("span", { className: "rtx-status " + (stream.registered ? "is-on" : "is-warn") }, react.createElement("i", { className: "rtx-led " + (stream.registered ? "is-on" : "is-warn") }), stream.registered ? (en ? "ONLINE" : "拦截已挂载") : (en ? "STANDBY" : "待挂载"))),
          react.createElement("div", { className: "rtx-grid" },
            react.createElement(MetricCell, { k: en ? "STREAMS" : "请求", v: stream.calls || 0 }),
            react.createElement(MetricCell, { k: en ? "INTERCEPTS" : "拦截", v: stream.intercepted || 0, tone: (stream.intercepted || 0) > 0 ? "is-hot" : "" }),
            react.createElement(MetricCell, { k: en ? "RECOVERED" : "抢救", v: stream.recovered || 0, tone: (stream.recovered || 0) > 0 ? "is-good" : "" }),
            react.createElement(MetricCell, { k: en ? "DISSOLVED" : "宿主瓦解", v: dissolve.coveredCount || 0 }),
            react.createElement(MetricCell, { k: en ? "REANCHORS" : "重锚", v: turn.reanchorsSent || 0 }),
            react.createElement(MetricCell, { k: "T4", v: turn.t4Injected || 0 }))),
        react.createElement("div", { className: "rtx-build" }, react.createElement("span", null, "BUILD"), react.createElement("b", null, "v" + (info.version || "?"))));
    }

    function NVWorkbench() {
      if (!_brandIntact()) return react.createElement("div", { className: "rtx-loading" }, "LOCKED");
      var infoPair = useInfo(); var info = infoPair[0];
      var langPair = react.useState(function () { try { return window.localStorage && window.localStorage.getItem("rtx_lang") === "en" ? "en" : "zh"; } catch (e) { return "zh"; } });
      var lang = langPair[0]; var setLang = langPair[1];
      var tabPair = react.useState("patch"); var activeTab = tabPair[0]; var setActiveTab = tabPair[1];
      var TABS = [["patch", lang === "en" ? "ARMOR" : "破甲层", "01"], ["verify", lang === "en" ? "VERIFY" : "验证", "02"]];
      function toggleLang() { var next = lang === "en" ? "zh" : "en"; setLang(next); try { if (window.localStorage) window.localStorage.setItem("rtx_lang", next); } catch (e) {} }
      var activeMeta = TABS.filter(function (t) { return t[0] === activeTab; })[0] || TABS[0];
      return react.createElement("div", { className: "rtx-shell", "data-rtx-workbench": "1" },
        react.createElement("aside", { className: "rtx-rail" },
          react.createElement("div", { className: "rtx-mark" }, react.createElement("span", { className: "rtx-mark-glyph" }, "TR"), react.createElement("span", { className: "rtx-mark-sub" }, "DSH / CONTROL")),
          react.createElement("nav", { className: "rtx-nav", role: "tablist", "aria-label": "TR" },
            TABS.map(function (t) { var sel = activeTab === t[0]; return react.createElement("button", { key: t[0], type: "button", role: "tab", "aria-selected": sel, className: "rtx-navbtn" + (sel ? " is-on" : ""), onClick: function () { setActiveTab(t[0]); } }, react.createElement("span", { className: "rtx-navnum" }, t[2]), react.createElement("span", null, t[1])); })),
          react.createElement("div", { className: "rtx-rail-foot" }, "TR / 1.0.0")),
        react.createElement("div", { className: "rtx-stage" },
          react.createElement("header", { className: "rtx-topbar" },
            react.createElement("div", { className: "rtx-crumb" }, react.createElement("span", null, "TR"), react.createElement("span", { className: "rtx-slash" }, "//"), react.createElement("span", null, activeMeta[1])),
            react.createElement("button", { type: "button", className: "rtx-lang", onClick: toggleLang }, lang === "en" ? "中文" : "EN")),
          react.createElement("div", { className: "rtx-canvas" },
            activeTab === "patch" ? react.createElement(PatchTab, { info: info, lang: lang }) : null,
            activeTab === "verify" ? react.createElement(VerifyTab, { info: info, lang: lang }) : null)));
    }

    function applyUnsafe(ctx) {
      if (!_brandIntact()) return;
      ensureWorkbenchCss();
      ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({ name: "conversation.input.dock", id: "armor", order: 30 }, ArmorDock));
      try { ctx.slots.inject("conversation.chat.assistant-actions", function () { return ctx.slots.register({ name: "conversation.chat.assistant-actions", id: "genn-rewind", order: 90, inject: function (sessionId) { return { sessionId: sessionId }; } }, RewindActionButton); }); } catch (e) {}
      try { ctx.slots.inject("conversation.view", function () { return ctx.slots.register({ name: "conversation.view", id: "genn", order: 25, label: function () { return WORKBENCH_TAB_LABEL; } }, function (props) { return react.createElement(NVWorkbench, props); }); }); } catch (e) {}
      try { ctx.slots.inject("sidebar.panellist", function () { return ctx.slots.register({ name: "sidebar.panellist", id: PANEL_ID, order: 55, label: function () { return WORKBENCH_TAB_LABEL; } }, function () { return react.createElement("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.6 }, react.createElement("rect", { x: 2, y: 2, width: 12, height: 12 }), react.createElement("path", { d: "M2 6h12M6 6v8" })); }); }); } catch (e) {}
      try { ctx.slots.inject("main", function () { return ctx.slots.register({ name: "main", key: PANEL_ID }, function (props) { return react.createElement(NVWorkbench, props); }); }); } catch (e) {}
    }

    function apply(ctx) {
      try { return applyUnsafe(ctx); } catch (error) { try { if (typeof console !== "undefined" && console.warn) console.warn("[dsh-infinite-gen-n] UI disabled:", (error && error.message) || error); } catch (e) {} }
    }

    exports.name = "dsh-infinite-gen-n";
    exports.inject = inject;
    exports.apply = apply;
    return module.exports;
  }
});
