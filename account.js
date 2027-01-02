/* Tunti - account page: Google sign-in (Supabase, PKCE), the plan, buying, managing the subscription, devices.
   No library: the few calls are made directly. The session stays in this browser only (localStorage). */
(function () {
  var C = window.TUNTI_ACCOUNT || {};
  var URL_ = String(C.supabaseUrl || "").replace(/\/$/, "");
  var KEY = "tunti-session";
  var OAUTH_ERROR = "";
  var changingPassword = false;
  var resetView = new URLSearchParams(location.search).get("recupero") === "1";
  var L = { it: 0, en: 1, es: 2 };
  // The plan picked on the home page (?piano=base|pro): kept in this browser, because coming back from Google or from the e-mail loses the address.
  var PICK = (function () {
    var p = new URLSearchParams(location.search).get("piano");
    try {
      if (p === "base" || p === "pro") localStorage.setItem("tunti-piano", JSON.stringify({ p: p, at: Date.now() }));
      else { var k = JSON.parse(localStorage.getItem("tunti-piano") || "null"); p = k && Date.now() - k.at < 172800000 ? k.p : ""; }
    } catch (e) {}
    return p === "base" || p === "pro" ? p : "";
  })();
  function paintTop(signedIn, hasPlan) { var t = PICK && !hasPlan; $("tTitle").textContent = tx(t ? "titleTry" : "title"); $("tSub").textContent = signedIn ? "" : tx(t ? "subTry" : "sub"); }
  var lang = (function () { try { var s = localStorage.getItem("tunti-lang"); if (s && s in L) return s; } catch (e) {} var n = (navigator.language || "it").slice(0, 2); return n in L ? n : "en"; })();
  var T = {
    getB: ["Scarica Tunti", "Download Tunti", "Descargar Tunti"],
    getP: ["Scarica Tunti sul computer e accedi con questo stesso account: si attiva da solo. Sei dal telefono? Da lì puoi mandarti il link.", "Download Tunti on your computer and sign in with this same account: it activates by itself. On your phone? You can send yourself the link from there.", "Descarga Tunti en el ordenador y entra con esta misma cuenta: se activa solo. ¿Estás en el móvil? Desde ahí puedes enviarte el enlace."],
    getT: ["Ora installa Tunti", "Now install Tunti", "Ahora instala Tunti"],
    whatP: ["Fino a 3 dispositivi, controllo del telefono, Unreal Engine, video e 3D.", "Up to 3 devices, phone control, Unreal Engine, video and 3D.", "Hasta 3 dispositivos, control del móvil, Unreal Engine, vídeo y 3D."],
    whatB: ["Tunti completo su 1 computer.", "Complete Tunti on 1 computer.", "Tunti completo en 1 ordenador."],
    chosen: ["Il piano che hai scelto", "The plan you chose", "El plan que has elegido"],
    welcome: ["Ultimo passo: scegli il piano", "Last step: pick your plan", "Último paso: elige tu plan"],
    isNew: ["Sei nuovo? Scrivi la tua e-mail, scegli una password e premi «Crea account».", "New here? Type your e-mail, choose a password and press “Create account”.", "¿Eres nuevo? Escribe tu correo, elige una contraseña y pulsa «Crear cuenta»."],
    subTry: ["Entra con Google o crea un account con la tua e-mail. Poi inserisci la carta: oggi paghi 0 €.", "Sign in with Google or create an account with your e-mail. Then add your card: you pay €0 today.", "Entra con Google o crea una cuenta con tu correo. Después añade la tarjeta: hoy pagas 0 €."],
    titleTry: ["Attiva i 7 giorni gratis", "Start your 7 free days", "Activa tus 7 días gratis"],
    title: ["Il tuo profilo Tunti", "Your Tunti profile", "Tu perfil de Tunti"],
    sub: ["Accedi con Google o con e-mail e password: qui attivi la prova e vedi il piano e i dispositivi.", "Sign in with Google or with e-mail and password: here you start the trial and see your plan and devices.", "Entra con Google o con correo y contraseña: aquí activas la prueba y ves tu plan y tus dispositivos."],
    or: ["oppure con e-mail e password", "or with e-mail and password", "o con correo y contraseña"],
    email: ["E-mail", "E-mail", "Correo"],
    pass: ["Password (almeno 8 caratteri)", "Password (at least 8 characters)", "Contraseña (al menos 8 caracteres)"],
    signin: ["Accedi", "Sign in", "Iniciar sesión"],
    signup: ["Crea account", "Create account", "Crear cuenta"],
    forgot: ["Password dimenticata?", "Forgot password?", "¿Has olvidado la contraseña?"],
    sent: ["Ti abbiamo mandato un'e-mail: apri il link per confermare l'account, poi accedi qui.", "We sent you an e-mail: open the link to confirm your account, then sign in here.", "Te hemos enviado un correo: abre el enlace para confirmar tu cuenta y luego inicia sesión aquí."],
    resetSent: ["Se possiamo inviare un link a questo indirizzo, lo riceverai via e-mail.", "If we can send a link to this address, you’ll receive it by email.", "Si podemos enviar un enlace a esta dirección, lo recibirás por correo."],
    resetUnavailable: ["Il recupero non è disponibile adesso. Riprova tra poco.", "Password recovery is unavailable right now. Try again shortly.", "La recuperación no está disponible ahora. Inténtalo de nuevo en unos minutos."],
    resetSend: ["Invia link di recupero", "Send recovery link", "Enviar enlace de recuperación"],
    resetEmail: ["Inserisci un indirizzo e-mail valido.", "Enter a valid email address.", "Introduce una dirección de correo válida."],
    resetShort: ["Scegli una password di almeno 8 caratteri e richiedi un nuovo link.", "Choose a password with at least 8 characters and request a new link.", "Elige una contraseña de al menos 8 caracteres y solicita un enlace nuevo."],
    resetFailed: ["La password non è stata cambiata. Richiedi un nuovo link e riprova.", "Your password was not changed. Request a new link and try again.", "No se ha cambiado la contraseña. Solicita un enlace nuevo e inténtalo otra vez."],
    newPass: ["Scegli la nuova password", "Choose your new password", "Elige tu nueva contraseña"],
    save: ["Salva", "Save", "Guardar"],
    saved: ["Password cambiata.", "Password changed.", "Contraseña cambiada."],
    bad: ["E-mail o password sbagliati, oppure account non ancora confermato.", "Wrong e-mail or password, or account not confirmed yet.", "Correo o contraseña incorrectos, o cuenta aún no confirmada."],
    short: ["Scrivi un'e-mail valida e una password di almeno 8 caratteri.", "Write a valid e-mail and a password of at least 8 characters.", "Escribe un correo válido y una contraseña de al menos 8 caracteres."],
    lic: ["Stato della licenza", "Licence state", "Estado de la licencia"],
    licOn: ["Attiva", "Active", "Activa"],
    licOff: ["Non attiva", "Not active", "No activa"],
    licEnded: ["Scaduta il", "Ended on", "Caducó el"],
    renewNow: ["Tunti è bloccato finché non rinnovi: scegli un piano qui sotto.", "Tunti is blocked until you renew: choose a plan below.", "Tunti está bloqueado hasta que renueves: elige un plan abajo."],
    auto: ["Tunti si attiva da solo: apri Tunti sul PC e accedi con questo stesso account. Nessun codice da copiare.", "Tunti activates by itself: open Tunti on your PC and sign in with this same account. No code to copy.", "Tunti se activa solo: abre Tunti en tu PC e inicia sesión con esta misma cuenta. Ningún código que copiar."],
    google: ["Continua con Google", "Continue with Google", "Continuar con Google"],
    soon: ["Gli account aprono a breve: il sistema è pronto e in fase di attivazione.", "Accounts open soon: the system is ready and being switched on.", "Las cuentas abren pronto: el sistema está listo y en activación."],
    who: ["Accesso fatto come", "Signed in as", "Sesión iniciada como"],
    out: ["Esci", "Sign out", "Cerrar sesión"],
    noplan: ["Scegli un piano e inserisci la carta su Gumroad: oggi paghi 0 €. Dopo 7 giorni parte il mese, se non disdici prima.", "Pick a plan and add your card on Gumroad: you pay €0 today. After 7 days the month starts, unless you cancel before.", "Elige un plan y añade la tarjeta en Gumroad: hoy pagas 0 €. Después de 7 días empieza el mes, si no cancelas antes."],
    plan: ["Il tuo piano", "Your plan", "Tu plan"],
    renews: ["si rinnova il", "renews on", "se renueva el"],
    trial: ["prova gratuita: il primo addebito è il", "free trial: the first charge is on", "prueba gratuita: el primer cobro es el"],
    ends: ["attivo fino al", "active until", "activo hasta el"],
    pastdue: ["pagamento non riuscito: aggiorna la carta", "payment failed: update your card", "pago fallido: actualiza la tarjeta"],
    manage: ["Gestisci abbonamento (carta, piano, disdetta)", "Manage subscription (card, plan, cancel)", "Gestionar suscripción (tarjeta, plan, cancelar)"],
    buyB: ["Base · 7 giorni gratis, poi 4,99\u00a0€/mese", "Base · 7 days free, then €4.99/month", "Base · 7 días gratis, luego 4,99\u00a0€/mes"],
    buyP: ["Pro · 7 giorni gratis, poi 14,99\u00a0€/mese", "Pro · 7 days free, then €14.99/month", "Pro · 7 días gratis, luego 14,99\u00a0€/mes"],
    devs: ["Dispositivi che usano Tunti", "Devices using Tunti", "Dispositivos que usan Tunti"],
    nodev: ["Nessun dispositivo ancora: apri Tunti sul PC e accedi.", "No device yet: open Tunti on your PC and sign in.", "Ningún dispositivo aún: abre Tunti en tu PC e inicia sesión."],
    remove: ["Rimuovi", "Remove", "Quitar"],
    seen: ["ultimo uso", "last used", "último uso"],
    after: ["Dopo il pagamento torna su questa pagina: il piano compare da solo, di solito in meno di un minuto.", "After paying, come back to this page: your plan appears by itself, usually in less than a minute.", "Después de pagar, vuelve a esta página: el plan aparece solo, normalmente en menos de un minuto."],
    err: ["Qualcosa non è andato:", "Something went wrong:", "Algo ha fallado:"],
    gum: ["Pagamento sicuro con carta tramite Gumroad, IVA inclusa. Lascia la stessa e-mail di questo account: serve ad attivare il piano.", "Secure payment by card through Gumroad, VAT included. Keep the same e-mail as this account: it is what activates the plan.", "Pago seguro con tarjeta a través de Gumroad, IVA incluido. Deja el mismo correo de esta cuenta: sirve para activar el plan."],
    copied: ["Copiato", "Copied", "Copiado"]
  };
  var tx = function (k) { return T[k][L[lang]]; };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var b64url = function (buf) { var s = ""; var b = new Uint8Array(buf); for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  var day = function (iso) { try { return new Date(iso).toLocaleDateString(lang); } catch (e) { return iso; } };

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save(s) { try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) {} }
  function auth(path, body) {
    return fetch(URL_ + "/auth/v1/" + path, { method: "POST", headers: { apikey: C.anonKey, "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.msg || ("HTTP " + r.status)); return j; }); });
  }
  function keep(j) { var s = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + (j.expires_in || 3600) * 1000, email: j.user && j.user.email, id: j.user && j.user.id }; save(s); return s; }
  function access() {
    var s = load();
    if (!s) return Promise.resolve(null);
    if (s.expires_at - Date.now() > 60000) return Promise.resolve(s);
    return auth("token?grant_type=refresh_token", { refresh_token: s.refresh_token }).then(function (j) { var n = keep(j); n.email = n.email || s.email; n.id = n.id || s.id; save(n); return n; }).catch(function () { save(null); return null; });
  }
  function rest(s, path, opt) {
    opt = opt || {};
    return fetch(URL_ + "/rest/v1/" + path, { method: opt.method || "GET", headers: { apikey: C.anonKey, authorization: "Bearer " + s.access_token } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return opt.method === "DELETE" ? null : r.json(); });
  }

  function login() {
    var verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
    sessionStorage.setItem("tunti-pkce", verifier);
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)).then(function (h) {
      var back = location.origin + location.pathname;
      location.href = URL_ + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(back) + "&code_challenge=" + b64url(h) + "&code_challenge_method=s256";
    });
  }
  function finishHash() {
    var hp = new URLSearchParams(location.hash.slice(1));
    var herr = hp.get("error_description") || hp.get("error");
    if (herr) { OAUTH_ERROR = String(herr).slice(0, 400); history.replaceState(null, "", location.pathname); return Promise.resolve(); }
    if (!hp.get("access_token")) return Promise.resolve();
    var type = hp.get("type");
    history.replaceState(null, "", location.pathname);
    var j = { access_token: hp.get("access_token"), refresh_token: hp.get("refresh_token"), expires_in: Number(hp.get("expires_in")) || 3600 };
    var recovery = type === "recovery";
    changingPassword = recovery;
    var headers = { apikey: C.anonKey, authorization: "Bearer " + j.access_token };
    return fetch(URL_ + "/auth/v1/user", { headers: headers }).then(function (r) {
      if (!r.ok) throw new Error("account validation failed");
      return r.json();
    }).then(function (u) {
      if (!u || typeof u.id !== "string" || !u.id) throw new Error("invalid account response");
      j.user = u;
      if (!recovery) { keep(j); return; }
      return chooseNewPassword(headers);
    }).catch(function (err) {
      if (recovery) { alert(tx("resetFailed")); return; }
      throw err;
    });
  }
  function chooseNewPassword(headers) {
    changingPassword = true;
    var box = $("acc");
    box.innerHTML = '<div class="auth"><h2>' + esc(tx("newPass")) + '</h2><form id="new-pass-form"><label class="fld"><span>' + esc(tx("pass")) + '</span><input id="new-pass" class="in" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn" type="submit" id="new-pass-submit">' + esc(tx("save")) + '</button></form><p id="recovery-status" role="status"></p><a id="recovery-cancel" class="auth-link" href="' + esc(location.pathname) + '">' + esc(tx("signin")) + '</a></div>';
    return new Promise(function (done) {
      var pending = false;
      $("recovery-cancel").onclick = function (e) { e.preventDefault(); if (!pending) done(); };
      $("new-pass-form").onsubmit = function(e) {
        e.preventDefault();
        if (pending) return;
        var field = $("new-pass"), status = $("recovery-status"), button = $("new-pass-submit");
        if (field.value.length < 8) { status.textContent = tx("pass"); return; }
        var body = JSON.stringify({password:field.value});
        field.value = "";
        pending = true;
        button.disabled = true;
        // On success, require a normal sign-in rather than retaining the recovery session.
        return fetch(URL_ + "/auth/v1/user", { method:"PUT", headers:Object.assign({"content-type":"application/json"},headers), body:body }).then(function (r) {
          if (!r.ok) throw new Error("password update rejected");
          save(null);
          alert(tx("saved"));
          done();
        }).catch(function () {
          status.textContent = tx("resetFailed");
          pending = false;
        });
      };
    });
  }
  function finishLogin() {
    var q = new URLSearchParams(location.search);
    var err = q.get("error_description") || q.get("error");
    if (err) { OAUTH_ERROR = String(err).slice(0, 400); history.replaceState(null, "", location.pathname); return Promise.resolve(); }
    var code = q.get("code");
    if (!code) return Promise.resolve();
    var v = sessionStorage.getItem("tunti-pkce");
    sessionStorage.removeItem("tunti-pkce");
    history.replaceState(null, "", location.pathname);
    // this sign-in was for a device waiting on tunti.eu/collega: its one-time code goes to that device, this browser stays as it was
    var pair = null; try { pair = JSON.parse(localStorage.getItem("tunti-pair") || "null"); localStorage.removeItem("tunti-pair"); } catch (e) {}
    if (!v && pair && pair.code && Date.now() - pair.at < 600000) {
      return fetch("collega-api.php?a=complete", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: pair.code, auth_code: code }) }).then(function (r) { return r.json(); })
        .catch(function () { return {}; }).then(function (j) { location.replace("collega.html?fatto=" + (j.ok ? 1 : 0)); return new Promise(function () {}); });
    }
    if (!v) { OAUTH_ERROR = "Sessione di accesso scaduta o browser diverso: riprova a entrare con Google. · Sign-in session expired: please try Google again."; return Promise.resolve(); }
    return auth("token?grant_type=pkce", { auth_code: code, code_verifier: v }).then(function (j) { OAUTH_ERROR = ""; return keep(j); });
  }

  // Paddle (merchant of record) checkout: Paddle.js opens its own secure payment window; card data never touches this site.
  var paddleReady = null;
  function paddle() {
    if (paddleReady) return paddleReady;
    paddleReady = new Promise(function (ok, ko) {
      var sc = document.createElement("script");
      sc.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
      sc.onload = function () {
        try { if (C.paddleEnv !== "live") window.Paddle.Environment.set("sandbox"); window.Paddle.Initialize({ token: C.paddleToken, eventCallback: function (ev) { if (ev && ev.name === "checkout.completed") setTimeout(refresh, 4000); } }); ok(window.Paddle); } catch (e) { ko(e); }
      };
      sc.onerror = function () { paddleReady = null; ko(new Error("Paddle")); };
      document.head.appendChild(sc);
    });
    return paddleReady;
  }
  var paddleLive = C.paddleEnv === "live" && !!C.paddleToken;
  function gumLink(base, s) { return base + (base.indexOf("?") >= 0 ? "&" : "?") + "wanted=true&email=" + encodeURIComponent(s.email || ""); }
  function buy(priceId, s) {
    paddle().then(function (P) {
      P.Checkout.open({ items: [{ priceId: priceId, quantity: 1 }], customer: { email: s.email || "" }, customData: { user_id: s.id || "", email: s.email || "" }, settings: { locale: lang, displayMode: "overlay" } });
    }).catch(showErr);
  }
  function recoveryForm(email) {
    $("acc").innerHTML = '<div class="auth"><h2>' + esc(tx("forgot")) + '</h2><form id="reset-form"><label class="fld"><span>' + esc(tx("email")) + '</span><input id="em" class="in" type="email" autocomplete="email" required></label><button class="btn" type="submit" id="reset-submit">' + esc(tx("resetSend")) + '</button></form><p class="auth-msg" id="pmsg" role="status"></p><a class="auth-link" href="' + esc(location.pathname) + '">' + esc(tx("signin")) + '</a></div>';
    if (email) $("em").value = email;
    $("reset-form").onsubmit = requestRecovery;
  }
  function requestRecovery(e) {
        e.preventDefault();
        var email = $("em").value.trim();
        var line = $("pmsg"), button = $("reset-submit");
        var msg = function (k) { line.textContent = tx(k); };
        if (button.disabled) return;
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return msg("resetEmail");
        button.disabled = true;
        // Check service health without sending the address. Account-specific
        // responses, even mail failures, must not reveal account existence.
        return fetch(URL_ + "/auth/v1/health", { headers: { apikey: C.anonKey }, cache: "no-store" }).then(function (health) {
          if (!health.ok) return msg("resetUnavailable");
          return fetch(URL_ + "/auth/v1/recover?redirect_to=" + encodeURIComponent(location.origin + location.pathname), { method: "POST", headers: { apikey: C.anonKey, "content-type": "application/json" }, body: JSON.stringify({ email: email }) })
            .then(function () { msg("resetSent"); }, function () { msg("resetSent"); });
        }).catch(function () { msg("resetUnavailable"); }).finally(function () { button.disabled = false; });
      };

  function render(s, subs, devs, codes) {
    var box = $("acc");
    if (!URL_ || !C.anonKey) { box.innerHTML = '<p class="sub">' + esc(tx("soon")) + "</p>"; paintError(); return; }
    if (resetView) return recoveryForm();
    if (!s) {
      paintTop(false, false);
      box.innerHTML = '<div class="auth"><button class="btn" id="gbtn">' + esc(tx("google")) + '</button><p class="auth-or"><span>' + esc(tx("or")) + '</span></p>' +
        '<label class="fld"><span>' + esc(tx("email")) + '</span><input id="em" class="in" type="email" autocomplete="email" placeholder="nome@esempio.com"></label>' +
        '<label class="fld"><span>' + esc(tx("pass")) + '</span><input id="pw" class="in" type="password" autocomplete="current-password" placeholder="••••••••"></label>' +
        '<div class="auth-row"><button class="btn" id="pin">' + esc(tx("signin")) + '</button><button class="btn btn-line" id="pup">' + esc(tx("signup")) + '</button></div><p class="small">' + esc(tx("isNew")) + '</p><a href="#" id="pfg" class="auth-link">' + esc(tx("forgot")) + '</a><p class="auth-msg" id="pmsg" aria-live="polite"></p></div>';
      $("gbtn").onclick = login;
      var em = function () { return $("em").value.trim(); }, pw = function () { return $("pw").value; };
      var okIn = function () { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em()) && pw().length >= 8; };
      var msg = function (k) { $("pmsg").textContent = tx(k); };
      $("pin").onclick = function () { if (!okIn()) return msg("short"); auth("token?grant_type=password", { email: em(), password: pw() }).then(keep).then(refresh).catch(function () { msg("bad"); }); };
      $("pw").onkeydown = function (e) { if (e.key === "Enter") $("pin").onclick(); };
      $("pup").onclick = function () { if (!okIn()) return msg("short"); fetch(URL_ + "/auth/v1/signup?redirect_to=" + encodeURIComponent(location.origin + location.pathname), { method: "POST", headers: { apikey: C.anonKey, "content-type": "application/json" }, body: JSON.stringify({ email: em(), password: pw() }) }).then(function (r) { return r.json(); }).then(function (j) { if (j.access_token) { keep(j); refresh(); } else if (j.msg || j.error_description) { $("pmsg").textContent = j.msg || j.error_description; } else msg("sent"); }).catch(showErr); };
      $("pfg").onclick = function(e) {
        e.preventDefault();
        var email = em();
        resetView = true;
        history.replaceState(null, "", location.pathname + "?recupero=1");
        recoveryForm(email);
      };
      paintError();
      return;
    }
    var act = (subs || []).filter(function (x) { return ["active", "on_trial", "past_due"].indexOf(x.status) >= 0 || (x.status === "cancelled" && x.ends_at && Date.parse(x.ends_at) > Date.now()); });
    var h = '<p class="who">' + esc(tx("who")) + " <b>" + esc(s.email) + '</b> · <a href="#" id="out">' + esc(tx("out")) + "</a></p>";
    var last = (subs || [])[0];
    var endedAt = !act.length && last ? (last.ends_at || last.renews_at || null) : null;
    paintTop(true, act.length > 0);
    // someone who never had a plan sees the next step, not a red "blocked"
    if (act.length || last) h += '<div class="card"><h3>' + esc(tx("lic")) + ': <span style="color:' + (act.length ? "#7dff00" : "#ff6b6b") + '">' + esc(act.length ? tx("licOn") : tx("licOff")) + "</span></h3>" +
      (act.length ? "" : '<p>' + (endedAt ? esc(tx("licEnded")) + " " + esc(day(endedAt)) + ". " : "") + esc(tx("renewNow")) + "</p>") +
      (act.length ? '<p class="small">' + esc(tx("auto")) + "</p>" : "") + "</div>";
    if (act.length) {
      var x = act[0];
      h += '<div class="card"><h3>' + esc(tx("plan")) + ": Tunti " + (x.plan === "pro" ? "Pro" : "Base") + "</h3><p>" +
        (x.status === "past_due" ? esc(tx("pastdue")) : x.status === "cancelled" ? esc(tx("ends")) + " " + esc(day(x.ends_at)) : x.status === "on_trial" && x.renews_at ? esc(tx("trial")) + " " + esc(day(x.renews_at)) : x.renews_at ? esc(tx("renews")) + " " + esc(day(x.renews_at)) : "") + "</p>" +
        (x.portal_url ? '<a class="btn" href="' + esc(x.portal_url) + '" rel="noopener">' + esc(tx("manage")) + "</a>" : "") + "</div>";
    } else {
      // Paddle only once its live account is approved; Gumroad works now (card)
      var offer = function (id, first) {
        var pro = id === "pro", cls = first ? "btn" : "btn btn-line", label = esc(tx(pro ? "buyP" : "buyB")), gum = pro ? C.gumroadPro : C.gumroadBase;
        var b = paddleLive && (pro ? C.pricePro : C.priceBase) ? '<button class="' + cls + '" id="' + (pro ? "buyP" : "buyB") + '">' + label + "</button>" : gum ? '<a class="' + cls + '" href="' + esc(gumLink(gum, s)) + '" rel="noopener">' + label + "</a>" : "";
        return b && '<div class="offer' + (PICK === id ? " picked" : "") + '">' + (PICK === id ? '<span class="offer-tag">' + esc(tx("chosen")) + "</span>" : "") + b + '<p class="small">' + esc(tx(pro ? "whatP" : "whatB")) + "</p></div>";
      };
      h += '<div class="card">' + (last ? "" : "<h3>" + esc(tx("welcome")) + "</h3>") + "<p>" + esc(tx("noplan")) + "</p>" +
        (PICK === "base" ? offer("base", true) + offer("pro") : PICK === "pro" ? offer("pro", true) + offer("base") : offer("base", true) + offer("pro", true)) +
        (!paddleLive && (C.gumroadBase || C.gumroadPro) ? '<p class="small">' + esc(tx("gum")) + "</p>" : "") +
        '<p class="small">' + esc(tx("after")) + "</p></div>";
    }
    if (act.length && !(devs || []).length) h += '<div class="card"><h3>' + esc(tx("getT")) + "</h3><p>" + esc(tx("getP")) + '</p><a class="btn" href="index.html#scarica">' + esc(tx("getB")) + "</a></div>";
    if (act.length || (devs || []).length) h += '<div class="card"><h3>' + esc(tx("devs")) + "</h3>" + ((devs || []).length ? "<ul class=\"devs\">" + devs.map(function (d) {
      return "<li><span>" + esc(d.name || "PC") + " · " + esc(d.kind) + " · " + esc(tx("seen")) + " " + esc(day(d.last_seen)) + '</span><button class="mini" data-m="' + esc(d.machine_id) + '">' + esc(tx("remove")) + "</button></li>";
    }).join("") + "</ul>" : "<p>" + esc(tx("nodev")) + "</p>") + "</div>";
    box.innerHTML = h;
    if ($("buyB")) $("buyB").onclick = function () { buy(C.priceBase, s); };
    if ($("buyP")) $("buyP").onclick = function () { buy(C.pricePro, s); };
    $("out").onclick = function (e) { e.preventDefault(); fetch(URL_ + "/auth/v1/logout", { method: "POST", headers: { apikey: C.anonKey, authorization: "Bearer " + s.access_token } }).catch(function () {}); save(null); render(null); };
    Array.prototype.forEach.call(box.querySelectorAll("button[data-m]"), function (b) {
      b.onclick = function () { rest(s, "devices?machine_id=eq." + encodeURIComponent(b.getAttribute("data-m")), { method: "DELETE" }).then(refresh).catch(showErr); };
    });
    paintError();
  }
  function paintError() {
    if (!OAUTH_ERROR) return;
    var box = $("acc");
    if (!box) return;
    var old = box.querySelector(".oauth-err");
    if (old) old.parentNode.removeChild(old);
    var p = document.createElement("p");
    p.className = "small oauth-err";
    p.setAttribute("role", "alert");
    p.textContent = tx("err") + " " + OAUTH_ERROR;
    box.appendChild(p);
  }
  function showErr(e) { OAUTH_ERROR = String((e && e.message) || e || "").slice(0, 400); paintError(); }
  function refresh() {
    if (changingPassword) return Promise.resolve();
    if (resetView) return Promise.resolve(render(null));
    return access().then(function (s) {
      if (!s) return render(null);
      return Promise.all([rest(s, "subscriptions?select=plan,status,renews_at,ends_at,portal_url&order=updated_at.desc"), rest(s, "devices?select=machine_id,name,kind,last_seen&order=last_seen.desc"), rest(s, "licences?select=code_id,kind,revoked&revoked=eq.false").catch(function () { return []; })])
        .then(function (r) { render(s, r[0], r[1], r[2]); });
    }).catch(showErr);
  }
  // Keep the signed-in account view current after an administrator changes a subscription.
  // Do not redraw the sign-in form while the visitor is typing credentials.
  var accountRefreshPending = false;
  function refreshVisibleAccount() {
    if (changingPassword || resetView || document.hidden || !load() || accountRefreshPending) return;
    accountRefreshPending = true;
    Promise.resolve(refresh()).finally(function () { accountRefreshPending = false; });
  }
  setInterval(refreshVisibleAccount, 30000);
  document.addEventListener("visibilitychange", refreshVisibleAccount);
  function setLang(l) {
    lang = l; try { localStorage.setItem("tunti-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    paintTop(!!load(), false);
    Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l)); });
    refresh();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function (b) { b.onclick = function () { setLang(b.getAttribute("data-lang")); }; });
  (function () {
    var q = new URLSearchParams(location.search);
    var e = q.get("error_description") || q.get("error");
    if (e) { OAUTH_ERROR = String(e).slice(0, 400); history.replaceState(null, "", location.pathname); }
  })();
  (URL_ ? finishHash().then(finishLogin) : Promise.resolve()).catch(showErr).then(function () { changingPassword = false; setLang(lang); paintError(); });
})();
