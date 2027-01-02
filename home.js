/* Tunti home: motion. Scroll drives the progress bar, the rising demo window, the "difference" list, the statement,
   the horizontal gallery and the steps line. Pointer drives tilt and magnetic buttons (critically damped followers).
   No libraries; only transform/opacity; prefers-reduced-motion gets the static page. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var vh = window.innerHeight, vw = window.innerWidth;

  /* a value that follows its target like a critically damped spring (response in seconds) */
  function follower(response, onChange) {
    var f = { v: 0, t: 0, run: false };
    var last = 0;
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var k = 1 - Math.exp(-dt * (6.2 / response));
      f.v += (f.t - f.v) * k;
      if (Math.abs(f.t - f.v) < 0.001) { f.v = f.t; f.run = false; onChange(f.v); return; }
      onChange(f.v);
      requestAnimationFrame(tick);
    }
    f.set = function (t) { f.t = t; if (!f.run) { f.run = true; last = performance.now(); requestAnimationFrame(tick); } };
    return f;
  }
  // a section's progress through the viewport: 0 when its top reaches the bottom of the screen... 1 when its end leaves
  function progressOf(el, startFrac, span) {
    var r = el.getBoundingClientRect();
    return clamp((vh * startFrac - r.top) / (span || r.height), 0, 1);
  }

  /* ---------- header + progress bar ---------- */
  var header = $("#top"), bar = $("#progress"), lastY = window.scrollY;
  function onHeader() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
    header.classList.toggle("hide", y > 500 && y > lastY + 4);
    if (y < lastY - 4 || y < 500) header.classList.remove("hide");
    lastY = y;
    var max = document.documentElement.scrollHeight - vh;
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
  }

  /* ---------- nav: the link of the section on screen ---------- */
  var navLinks = $$(".links a[href^='#']");
  var navIo = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) navIo.observe(s); });

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
  $$(".rv").forEach(function (el) { if (reduce) el.classList.add("in"); else io.observe(el); });

  /* ---------- marquee: seamless loop ---------- */
  var tr = $("#track"); if (tr) tr.innerHTML += tr.innerHTML;

  /* ---------- background parallax ---------- */
  var blobs = $$(".bg i");
  function onBg() { var y = window.scrollY; blobs.forEach(function (b, i) { b.style.transform = "translate3d(0," + (-y * (0.06 + i * 0.04)) + "px,0)"; }); }

  /* ---------- hero demo: rises flat while scrolling, tilts toward the pointer ---------- */
  var demo = $("#demoWin"), tiltX = 0, tiltY = 0, rise = 1;
  function paintDemo() {
    if (!demo) return;
    var rx = 20 * rise + tiltX, s = 0.9 + 0.1 * (1 - rise);
    demo.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + tiltY.toFixed(2) + "deg) scale(" + s.toFixed(4) + ")";
  }
  var riseF = follower(0.35, function (v) { rise = v; paintDemo(); });
  var tX = follower(0.4, function (v) { tiltX = v; paintDemo(); });
  var tY = follower(0.4, function (v) { tiltY = v; paintDemo(); });
  function onDemo() { if (demo) riseF.set(1 - clamp((window.scrollY + vh * 0.35) / (vh * 0.75), 0, 1)); }
  if (demo && !reduce) {
    rise = 1; paintDemo();
    if (finePointer) document.querySelector(".hero").addEventListener("pointermove", function (e) {
      var r = demo.getBoundingClientRect();
      tY.set(clamp((e.clientX - (r.left + r.width / 2)) / r.width, -0.5, 0.5) * 8);
      tX.set(clamp(-(e.clientY - (r.top + r.height / 2)) / r.height, -0.5, 0.5) * 6);
    });
    document.querySelector(".hero").addEventListener("pointerleave", function () { tX.set(0); tY.set(0); });
  }

  /* ---------- the difference: their list goes dim, ours lights up, one line per scroll step ---------- */
  var diff = $("#differenza"), themLi = $$(".col.them li"), usLi = $$(".col.us li");
  function onDiff() {
    if (!diff || reduce || vw <= 820) return;
    var r = diff.getBoundingClientRect(), total = r.height - vh;
    var p = clamp(-r.top / (total || 1), 0, 1);
    var n = themLi.length, steps = p * (n + 1.2);
    themLi.forEach(function (li, i) { li.classList.toggle("off", steps > i + 0.4); });
    usLi.forEach(function (li, i) { li.classList.toggle("on", steps > i + 0.4); });
    diff.classList.toggle("done", steps > n + 0.4);
  }
  if (reduce || vw <= 820) usLi.forEach(function (li) { li.classList.add("on"); });

  /* ---------- statement: words light up as you read ---------- */
  var st = $("#statement"), words = [];
  var STATE = {
    it: st ? st.textContent.trim() : "",
    en: "Type or say what you need, the way you'd tell a person. Tunti understands, works on your PC and tells you when it's ready.",
    es: "Escribe o di lo que necesitas, como se lo dirías a una persona. Tunti lo entiende, trabaja en tu PC y te avisa cuando está listo."
  };
  function buildStatement(lang) {
    if (!st) return;
    st.innerHTML = (STATE[lang] || STATE.it).split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    words = $$(".w", st);
    if (reduce) words.forEach(function (w) { w.classList.add("lit"); }); else onWords();
  }
  function onWords() {
    if (!st || reduce) return;
    var r = st.getBoundingClientRect();
    var p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.3), 0, 1);
    var n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle("lit", i < n); });
  }

  /* ---------- use cases: vertical scroll moves the rail sideways ---------- */
  var pin = $("#usesPin"), rail = $("#rail"), railBar = $("#railBar"), railShift = 0;
  function sizeRail() {
    if (!pin || !rail) return;
    if (reduce || vw <= 900) { pin.style.removeProperty("--h"); rail.style.transform = ""; railShift = 0; return; }
    railShift = Math.max(0, rail.scrollWidth - vw + 40);
    pin.style.setProperty("--h", (railShift + vh * 1.15) + "px");
  }
  function onRail() {
    if (!pin || !railShift) return;
    var r = pin.getBoundingClientRect(), total = r.height - vh;
    var p = clamp((-r.top / (total || 1) - 0.04) / 0.88, 0, 1); // a short rest at both ends
    rail.style.transform = "translate3d(" + (-p * railShift).toFixed(1) + "px,0,0)";
    if (railBar) railBar.style.transform = "scaleX(" + p.toFixed(3) + ")";
  }
  var useIo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("vis", e.isIntersecting); }); }, { threshold: 0.3 });
  $$(".use").forEach(function (u) {
    useIo.observe(u);
    u.addEventListener("pointermove", function (e) { var r = u.getBoundingClientRect(); u.style.setProperty("--mx", (e.clientX - r.left) + "px"); u.style.setProperty("--my", (e.clientY - r.top) + "px"); });
  });

  /* ---------- steps: the line draws itself, each step lights when reached ---------- */
  var stepGroups = $$(".steps").map(function (g) { return { el: g, line: $(".line i", g), steps: $$(".step", g) }; });
  function onSteps() {
    stepGroups.forEach(function (g) {
      if (reduce) { g.steps.forEach(function (s) { s.classList.add("on"); }); if (g.line) g.line.style.transform = "scaleX(1)"; return; }
      var p = progressOf(g.el, 0.85, vh * 0.55);
      if (g.line) g.line.style.transform = "scaleX(" + p.toFixed(3) + ")";
      g.steps.forEach(function (s, i) { s.classList.toggle("on", p >= i / (g.steps.length - 1) - 0.02); });
    });
  }

  /* ---------- counters ---------- */
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      var el = e.target, end = +el.dataset.count, fmt = el.dataset.fmt, t0 = null;
      var show = function (v) { el.textContent = fmt ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, window.TUNTI_LANG === "en" ? "," : ".") : String(v); };
      if (reduce) { show(end); return; }
      (function step(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 1600); show(Math.round(end * (1 - Math.pow(1 - p, 4)))); if (p < 1) requestAnimationFrame(step); })(performance.now());
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach(function (el) { co.observe(el); });

  /* ---------- cards tilt + glow, magnetic buttons (pointer only) ---------- */
  if (finePointer && !reduce) {
    $$(".card.tilt").forEach(function (c) {
      var rx = 0, ry = 0;
      var paint = function () { c.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)"; };
      var fx = follower(0.3, function (v) { rx = v; paint(); }), fy = follower(0.3, function (v) { ry = v; paint(); });
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
        fx.set(-y * 7); fy.set(x * 9);
      });
      c.addEventListener("pointerleave", function () { fx.set(0); fy.set(0); });
    });
    $$(".magnet").forEach(function (b) {
      var mx = 0, my = 0;
      var paint = function () { b.style.transform = "translate(" + mx.toFixed(2) + "px," + my.toFixed(2) + "px)"; };
      var fx = follower(0.25, function (v) { mx = v; paint(); }), fy = follower(0.25, function (v) { my = v; paint(); });
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        fx.set((e.clientX - (r.left + r.width / 2)) * 0.18); fy.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      });
      b.addEventListener("pointerleave", function () { fx.set(0); fy.set(0); });
    });
  }

  /* ---------- one scroll loop for everything ---------- */
  var ticking = false;
  function frame() {
    ticking = false;
    onHeader();
    if (!reduce) { onBg(); onDemo(); onDiff(); onWords(); onRail(); }
    onSteps();
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener("resize", function () { vh = window.innerHeight; vw = window.innerWidth; sizeRail(); frame(); });
  window.addEventListener("load", function () { sizeRail(); frame(); });
  sizeRail(); frame();

  buildStatement(window.TUNTI_LANG || "it");
  document.addEventListener("tunti-lang", function (e) { buildStatement(e.detail); setTimeout(function () { sizeRail(); frame(); }, 50); });

  /* ---------- from a phone: send the link to your computer (share sheet, or an e-mail to yourself) ---------- */
  var SEND = {
    it: ["Installa Tunti sul computer: apri questo link da lì.", "Tunti, da aprire sul computer", "Link copiato: incollalo in una nota o in un messaggio a te stesso."],
    en: ["Install Tunti on your computer: open this link there.", "Tunti, to open on the computer", "Link copied: paste it into a note or a message to yourself."],
    es: ["Instala Tunti en el ordenador: abre este enlace allí.", "Tunti, para abrir en el ordenador", "Enlace copiado: pégalo en una nota o en un mensaje para ti."]
  };
  var send = $("#sendLink");
  if (send) send.addEventListener("click", function () {
    var l = window.TUNTI_LANG || "it", t = SEND[l] || SEND.it, url = "https://tunti.eu/?lang=" + l + "#scarica";
    var mail = function () { location.href = "mailto:?subject=" + encodeURIComponent(t[1]) + "&body=" + encodeURIComponent(t[0] + "\n" + url); };
    if (navigator.share) { navigator.share({ title: t[1], text: t[0], url: url }).catch(function (e) { if (!e || e.name !== "AbortError") mail(); }); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { $("#sendMsg").textContent = t[2]; }, mail); else mail();
  });

  /* ---------- the download has started: show what to do meanwhile ---------- */
  var dlPc = $("#dlPc"), dlNext = $("#dlNext");
  if (dlPc && dlNext) dlPc.addEventListener("click", function () { dlNext.classList.add("now"); });

  /* ---------- live demo in the hero ---------- */
  var SCENES = {
    it: [
      { ask: "Creami un sito per la mia pizzeria", model: "Beam 1.0", steps: ["Preparo il progetto in <code>Tunti Progetti</code>", "Scrivo <code>index.html</code> e lo stile", "Aggiungo menù, orari e contatti", "Provo la pagina nel browser"], reply: "Il sito è pronto e aperto nel browser: home, menù con i prezzi, orari e mappa. La cartella è sul Desktop." },
      { ask: "Metti in ordine la cartella Download", model: "Nemotron 3.5 Lightning", steps: ["Apro <code>Download</code>: 214 file", "Creo le cartelle Documenti, Immagini, Video, Programmi", "Sposto ogni file nella sua cartella", "Controllo che non manchi niente"], reply: "Fatto: 214 file divisi in 4 cartelle. Ti ho lasciato l'elenco di cosa ho spostato." },
      { ask: "Disegnami una casa in Paint", model: "Nemotron 3.5 Lightning", steps: ["Apro <code>Paint</code>", "Trovo la tela sullo schermo", "Disegno muri e tetto", "Aggiungo porta, finestre e sole", "Controllo lo schermo: il disegno c'è"], reply: "Fatto! Ho disegnato la casa in Paint con tetto, porta, finestre e il sole in alto a destra." },
      { ask: "Cosa vedi in questa foto?", model: "Nemotron 3.5 Super VL", steps: ["Ricevo la foto dal telefono", "La guardo con un modello che vede"], reply: "È una moka sul fornello acceso, accanto a due tazzine bianche e un barattolo di zucchero. Il caffè sta per salire." }
    ],
    en: [
      { ask: "Build a website for my pizzeria", model: "Beam 1.0", steps: ["Setting up the project in <code>Tunti Projects</code>", "Writing <code>index.html</code> and the styles", "Adding menu, opening hours and contacts", "Testing the page in the browser"], reply: "The site is ready and open in your browser: home, menu with prices, opening hours and map. The folder is on your Desktop." },
      { ask: "Tidy up my Downloads folder", model: "Nemotron 3.5 Lightning", steps: ["Opening <code>Downloads</code>: 214 files", "Creating Documents, Images, Videos, Programs", "Moving every file into its folder", "Checking nothing is missing"], reply: "Done: 214 files sorted into 4 folders. I left you the list of what I moved." },
      { ask: "Draw me a house in Paint", model: "Nemotron 3.5 Lightning", steps: ["Opening <code>Paint</code>", "Finding the canvas on the screen", "Drawing walls and roof", "Adding door, windows and sun", "Checking the screen: the drawing is there"], reply: "Done! I drew the house in Paint with a roof, door, windows and the sun in the top right corner." },
      { ask: "What do you see in this photo?", model: "Nemotron 3.5 Super VL", steps: ["Receiving the photo from the phone", "Looking at it with a model that can see"], reply: "It's a moka pot on a lit stove, next to two white cups and a sugar jar. The coffee is about to come up." }
    ],
    es: [
      { ask: "Créame una web para mi pizzería", model: "Beam 1.0", steps: ["Preparo el proyecto en <code>Tunti Proyectos</code>", "Escribo <code>index.html</code> y los estilos", "Añado menú, horarios y contactos", "Pruebo la página en el navegador"], reply: "La web está lista y abierta en el navegador: inicio, menú con precios, horarios y mapa. La carpeta está en el Escritorio." },
      { ask: "Ordena la carpeta Descargas", model: "Nemotron 3.5 Lightning", steps: ["Abro <code>Descargas</code>: 214 archivos", "Creo las carpetas Documentos, Imágenes, Vídeos, Programas", "Muevo cada archivo a su carpeta", "Compruebo que no falte nada"], reply: "Hecho: 214 archivos repartidos en 4 carpetas. Te he dejado la lista de lo que he movido." },
      { ask: "Dibújame una casa en Paint", model: "Nemotron 3.5 Lightning", steps: ["Abro <code>Paint</code>", "Encuentro el lienzo en la pantalla", "Dibujo paredes y tejado", "Añado puerta, ventanas y sol", "Compruebo la pantalla: el dibujo está"], reply: "¡Hecho! He dibujado la casa en Paint con tejado, puerta, ventanas y el sol arriba a la derecha." },
      { ask: "¿Qué ves en esta foto?", model: "Nemotron 3.5 Super VL", steps: ["Recibo la foto desde el móvil", "La miro con un modelo que ve"], reply: "Es una cafetera moka en el fuego encendido, junto a dos tazas blancas y un azucarero. El café está a punto de subir." }
    ]
  };
  var run = 0, started = false;
  var tEl = $("#demoText"), sEl = $("#demoSteps"), aEl = $("#demoAi"), mEl = $("#demoModel"), rEl = $("#demoReply");
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  async function play(i, id) {
    if (id !== run || !tEl) return;
    var list = SCENES[window.TUNTI_LANG] || SCENES.it, s = list[i % list.length];
    tEl.textContent = ""; sEl.innerHTML = ""; aEl.classList.remove("on"); tEl.classList.add("typing");
    if (reduce) tEl.textContent = s.ask;
    else for (var c = 0; c < s.ask.length; c++) { if (id !== run) return; tEl.textContent += s.ask[c]; await wait(34 + Math.random() * 38); }
    tEl.classList.remove("typing");
    await wait(420);
    for (var k = 0; k < s.steps.length; k++) {
      if (id !== run) return;
      var li = document.createElement("li"); li.innerHTML = '<span class="dot"></span><span>' + s.steps[k] + "</span>";
      sEl.appendChild(li); await wait(30); li.classList.add("on", "run");
      await wait(reduce ? 50 : 650 + Math.random() * 450);
      li.classList.remove("run"); li.classList.add("done");
    }
    if (id !== run) return;
    mEl.textContent = s.model; rEl.textContent = s.reply;
    await wait(250); aEl.classList.add("on");
    await wait(reduce ? 6000 : 4200);
    play(i + 1, id);
  }
  document.addEventListener("tunti-lang", function () { if (started) { run++; play(0, run); } });
  var demoBox = $("#demo");
  if (demoBox) {
    var dio = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !started) { started = true; setTimeout(function () { play(0, run); }, reduce ? 0 : 1000); }
    }, { threshold: 0.3 });
    dio.observe(demoBox);
  }
})();
