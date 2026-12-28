// website/script/security-guard.js
(function () {
  "use strict";

  // 0. Smart Domain Lock: allow localhost (dev only) and injected Vercel/custom domains;
  // immediately hide & wipe saved local copies (file://) and unauthorized cloned domains.
  const ALLOW_LOCALHOST_DEV = "__ALLOW_LOCALHOST__" !== "false";

  function isLocalDevHost() {
    try {
      const host = (window.location.hostname || "").toLowerCase();
      return (
        ALLOW_LOCALHOST_DEV &&
        (host === "localhost" || host === "127.0.0.1" || host === "[::1]")
      );
    } catch (_) {
      return false;
    }
  }

  function isAuthorizedOrigin() {
    try {
      const proto = (window.location.protocol || "").toLowerCase();
      const host = (window.location.hostname || "").toLowerCase();

      // Block saved HTML files (file://), blob:, data:, or empty hostnames
      if ((proto !== "http:" && proto !== "https:") || !host) {
        return false;
      }

      // Local development only (disabled automatically in Vercel production builds)
      if (isLocalDevHost()) {
        return true;
      }

      // Check custom/Vercel production domain(s) injected at build time
      const injected = "__ALLOWED_DOMAINS__";
      const allowedList =
        injected && !injected.startsWith("__")
          ? injected
              .split(",")
              .map((d) =>
                d
                  .trim()
                  .toLowerCase()
                  .replace(/^https?:\/\//, "")
                  .replace(/\/.*$/, "")
                  .replace(/:\d+$/, "")
              )
              .filter(Boolean)
          : [];

      if (allowedList.length > 0) {
        return allowedList.includes(host);
      }

      return false;
    } catch (_) {
      return false;
    }
  }

  function nukeUnauthorizedPage() {
    // 1. Synchronously inject a hiding stylesheet BEFORE <body> is parsed so nothing flashes on screen
    try {
      const hideStyle = document.createElement("style");
      hideStyle.textContent =
        "html,body{display:none!important;visibility:hidden!important;opacity:0!important;}";
      (document.head || document.documentElement).appendChild(hideStyle);
    } catch (_) {}

    // 2. Continuously wipe any HTML nodes as the browser parses the saved file
    const wipeDom = function () {
      try {
        if (document.body) {
          document.body.innerHTML = "";
          document.body.remove();
        }
        document
          .querySelectorAll("style, link[rel='stylesheet'], script")
          .forEach(function (el) {
            el.remove();
          });
      } catch (_) {}
    };

    wipeDom();
    try {
      const observer = new MutationObserver(wipeDom);
      observer.observe(document.documentElement || document, {
        childList: true,
        subtree: true
      });
    } catch (_) {}

    document.addEventListener("readystatechange", wipeDom, true);
    document.addEventListener("DOMContentLoaded", wipeDom, true);
    window.addEventListener("load", wipeDom, true);
    setInterval(wipeDom, 40);
  }

  if (!isAuthorizedOrigin()) {
    window.__DOMAIN_LOCKED__ = true;
    nukeUnauthorizedPage();
    return;
  }

  function isProtectionDisabled() {
    // Skip DevTools lock on local dev servers (Live Server, localhost); enforced in Vercel prod builds
    return isLocalDevHost();
  }

  function engageDevToolsBlock() {
    if (window.__DEVTOOLS_BLOCKED__ || isProtectionDisabled()) return;
    window.__DEVTOOLS_BLOCKED__ = true;

    const renderLockScreen = function () {
      if (isProtectionDisabled()) return;
      try {
        if (document.body) {
          document.body.innerHTML =
            '<div style="position:fixed;inset:0;z-index:999999;background:#eef6ff;color:#0f2440;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:system-ui,-apple-system,sans-serif;">' +
            '<div style="max-width:420px;background:#fff;padding:30px;border-radius:24px;border:1px solid #bfdbfe;box-shadow:0 20px 50px rgba(15,36,64,0.18);">' +
            '<h1 style="font-size:19px;font-weight:800;margin:0 0 8px;">Developer Tools Blocked</h1>' +
            '<p style="font-size:13.5px;color:#475569;line-height:1.55;margin:0 0 18px;">Please close Developer Tools and reload this page to continue using Hishab.</p>' +
            '<button onclick="location.reload()" style="background:#1d4ed8;color:#fff;border:0;border-radius:9999px;padding:10px 22px;font-size:12.5px;font-weight:700;cursor:pointer;">Reload Page</button>' +
            "</div></div>";
        }
      } catch (_) {}
    };

    try {
      const hideStyle = document.createElement("style");
      hideStyle.id = "__dt_lock_style";
      hideStyle.textContent = "main,header,footer,.site-navbar-wrap{display:none!important;}";
      (document.head || document.documentElement).appendChild(hideStyle);
    } catch (_) {}

    renderLockScreen();
    document.addEventListener("DOMContentLoaded", renderLockScreen, true);
    window.addEventListener("load", renderLockScreen, true);
  }

  let consecutiveSlowDebuggerHits = 0;

  function detectPreOpenedOrActiveDevTools() {
    if (isProtectionDisabled()) return false;
    try {
      // Rely on debugger pause timing (2 consecutive slow hits > 150ms) to avoid false positives
      const t0 = performance.now();
      (function () {
        return false;
      }["constructor"]("debugger")["call"]());
      const elapsed = performance.now() - t0;
      if (elapsed > 150) {
        consecutiveSlowDebuggerHits += 1;
        if (consecutiveSlowDebuggerHits >= 2) {
          return true;
        }
      } else {
        consecutiveSlowDebuggerHits = 0;
      }
    } catch (_) {}
    return false;
  }

  function runDevToolsCheck() {
    if (isProtectionDisabled()) return;
    try {
      console.clear();
    } catch (_) {}
    if (detectPreOpenedOrActiveDevTools()) {
      engageDevToolsBlock();
    }
  }

  // 1. Silently block right-click context menu (allow only inside editable inputs/textareas)
  document.addEventListener(
    "contextmenu",
    function (e) {
      if (isProtectionDisabled()) return;
      var target = e.target;
      if (target && target.closest) {
        var editable = target.closest(
          "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']):not([type='color']):not([type='file']), textarea, [contenteditable='true']"
        );
        if (editable) return;
      }
      e.preventDefault();
      e.stopPropagation();
      return false;
    },
    true
  );

  // 2. Silently block F12, Inspect, Console, View Source, Save, and Context Menu shortcuts
  document.addEventListener(
    "keydown",
    function (e) {
      if (isProtectionDisabled()) return;
      const key = (e.key || "").toUpperCase();
      const ctrlOrCmd = e.ctrlKey || e.metaKey;
      const isBlocked =
        e.key === "F12" ||
        e.keyCode === 123 ||
        e.key === "ContextMenu" ||
        (e.shiftKey && e.key === "F10") ||
        (ctrlOrCmd && e.shiftKey && ["I", "J", "C", "K", "M", "E"].includes(key)) ||
        (e.metaKey && e.altKey && ["I", "J", "C", "U"].includes(key)) ||
        (ctrlOrCmd && ["U", "S"].includes(key));

      if (isBlocked) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
        return false;
      }
    },
    true
  );

  // 3. Immediately check if DevTools is open before page load, then keep guarding
  runDevToolsCheck();
  if (!isProtectionDisabled()) {
    setTimeout(runDevToolsCheck, 120);
  }
  setInterval(runDevToolsCheck, 450);
})();
