/* Tunti - installation page: opens on the tab of the device in use, copies the commands. */
(function () {
  var tabs = [].slice.call(document.querySelectorAll("[data-tab]"));
  function open(k, focus) {
    tabs.forEach(function (b) { var on = b.getAttribute("data-tab") === k; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; document.getElementById("p-" + b.getAttribute("data-tab")).hidden = !on; if (on && focus) b.focus(); });
  }
  tabs.forEach(function (b, i) {
    b.onclick = function () { open(b.getAttribute("data-tab")); history.replaceState(null, "", "#" + b.getAttribute("data-tab")); };
    b.onkeydown = function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); open(tabs[(i + d + tabs.length) % tabs.length].getAttribute("data-tab"), true); } };
  });
  var u = navigator.userAgent, h = location.hash.slice(1);
  var mine = /android/i.test(u) ? "android" : /iphone|ipod/i.test(u) ? "iphone" : /ipad/i.test(u) || (/macintosh/i.test(u) && navigator.maxTouchPoints > 1) ? "altro" : /mac os x/i.test(u) ? "mac" : /linux|cros/i.test(u) ? (/aarch64|armv/i.test(u) ? "raspberry" : "linux") : "windows";
  open(document.getElementById("p-" + h) ? h : mine);
  var DONE = { it: "Copiato", en: "Copied", es: "Copiado" };
  [].forEach.call(document.querySelectorAll("[data-copy]"), function (b) {
    b.onclick = function () {
      var t = b.getAttribute("data-copy"), was = b.innerHTML;
      function ok() { b.textContent = DONE[document.documentElement.getAttribute("data-lang")] || DONE.en; setTimeout(function () { b.innerHTML = was; }, 1600); }
      function sel() { var r = document.createRange(); r.selectNodeContents(b.parentNode.querySelector("code")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, sel); else sel();
    };
  });
})();
