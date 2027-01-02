/* Tunti - online withdrawal: write, check, confirm, receipt. */
(function () {
  function $(id) { return document.getElementById(id); }
  function lang() { return document.documentElement.getAttribute("data-lang") || "it"; }
  function show(id) { ["write", "check", "done"].forEach(function (x) { $(x).hidden = x !== id; }); var h = $(id).querySelector("h2"); if (h) { h.tabIndex = -1; h.focus(); } }
  var data = {}, receipt = "", ref = "";
  var q = new URLSearchParams(location.search);
  if (q.get("piano") === "pro" || q.get("piano") === "base") $("plan").value = q.get("piano");
  $("write").onsubmit = function (e) {
    e.preventDefault(); $("bad").hidden = true;
    data = { name: $("name").value.trim(), email: $("email").value.trim(), plan: $("plan").value, order: $("order").value.trim(), lang: lang() };
    $("cName").textContent = data.name; $("cEmail").textContent = data.email; $("cPlan").textContent = "Tunti " + (data.plan === "pro" ? "Pro" : "Base");
    $("cOrderRow").hidden = !data.order; $("cOrder").textContent = data.order;
    show("check");
  };
  $("back").onclick = function () { $("bad").hidden = true; show("write"); };
  $("confirm").onclick = function () {
    var b = this; b.disabled = true; $("bad").hidden = true; data.lang = lang();
    fetch("recesso.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        b.disabled = false; if (!r.ok) throw new Error(r.error);
        receipt = r.text; ref = r.ref; $("rText").textContent = receipt; $("rMail").hidden = !r.mailed;
        // if the e-mail to us did not leave, the person can send the same words with one tap
        $("rTell").hidden = !!r.told; $("rSend").href = mail("RECESSO " + ref, receipt); show("done");
      })
      .catch(function () {
        b.disabled = false; $("badSend").href = mail("RECESSO", data.name + "\n" + data.email + "\nTunti " + data.plan + "\n" + data.order); $("bad").hidden = false;
      });
  };
  function mail(s, t) { return "mailto:tuntiintelligence@gmail.com?subject=" + encodeURIComponent(s) + "&body=" + encodeURIComponent(t); }
  $("save").onclick = function () {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([receipt], { type: "text/plain;charset=utf-8" })); a.download = "Tunti-" + ref + ".txt";
    document.body.appendChild(a); a.click(); a.remove();
  };
})();
