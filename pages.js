/* Tunti - language of the static pages (security, terms, privacy): blocks marked data-l="it|en|es", the choice is remembered. */
(function () {
  var ok = { it: 1, en: 1, es: 1 };
  var l = "it";
  try { var s = localStorage.getItem("tunti-lang"); if (s && ok[s]) l = s; else { var n = (navigator.language || "it").slice(0, 2); l = ok[n] ? n : "en"; } } catch (e) {}
  function set(x) {
    l = x; document.documentElement.lang = x; document.documentElement.setAttribute("data-lang", x);
    try { localStorage.setItem("tunti-lang", x); } catch (e) {}
    var bs = document.querySelectorAll(".langs button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-lang") === x));
    var t = document.querySelector("[data-title-" + x + "]");
    if (t) document.title = t.getAttribute("data-title-" + x);
  }
  var bs = document.querySelectorAll(".langs button");
  for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { set(this.getAttribute("data-lang")); };
  set(l);
})();
