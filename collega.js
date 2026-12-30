/* Tunti - approves a device that asked for an account (see collega-api.php). The sign-in happens on Google's page with the
   device's own challenge: this site only passes on the one-time code, which only that device can use. */
(function () {
  var C = window.TUNTI_ACCOUNT || {}, $ = function (id) { return document.getElementById(id); }, KEY = "tunti-pair";
  var q = new URLSearchParams(location.search), found = null;
  function show(id) { ["askForm", "found", "done", "bad"].forEach(function (x) { $(x).hidden = x !== id && !(id === "bad" && x === "askForm"); }); }
  function api(a, body) { return fetch("collega-api.php?a=" + a, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }); }
  function look(code) {
    api("info", { code: code }).then(function (j) {
      if (!j.ok) return show("bad");
      found = { code: code.toUpperCase(), challenge: j.challenge };
      $("devName").textContent = j.name || "Tunti"; $("devSys").textContent = j.system; $("codeOut").textContent = found.code;
      show("found");
    }).catch(function () { show("bad"); });
  }
  $("askForm").onsubmit = function (e) { e.preventDefault(); var c = $("codeIn").value.replace(/[^A-Za-z0-9]/g, "").toUpperCase(); if (c.length === 8) look(c.slice(0, 4) + "-" + c.slice(4)); else show("bad"); };
  $("goG").onclick = function () {
    if (!found) return;
    try { sessionStorage.removeItem("tunti-pkce"); localStorage.setItem(KEY, JSON.stringify({ code: found.code, at: Date.now() })); } catch (e) { return show("bad"); }
    location.href = String(C.supabaseUrl).replace(/\/$/, "") + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(location.origin + "/account.html") + "&code_challenge=" + encodeURIComponent(found.challenge) + "&code_challenge_method=s256";
  };
  if (q.get("fatto") === "1") { history.replaceState(null, "", location.pathname); show("done"); }
  else if (q.get("fatto") === "0") { history.replaceState(null, "", location.pathname); show("bad"); }
  else if (q.get("c")) look(q.get("c").slice(0, 9));
  else show("askForm");
})();
