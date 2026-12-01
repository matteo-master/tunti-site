/* Tunti site: the profile button in the header. Signed in (session kept by the account page in this browser):
   "Profilo" with the person's initial; otherwise "Accedi". Both open the account page. */
(function () {
  var b = document.getElementById("profileBtn");
  if (!b) return;
  var s = null;
  try { s = JSON.parse(localStorage.getItem("tunti-session") || "null"); } catch (e) {}
  if (!s || !s.email) return;
  var word = "Profilo";
  b.dataset.it = word; // i18n.js translates from this Italian text when the language changes
  b.dataset.i18n = "nav.profile";
  var lang = "it"; try { lang = localStorage.getItem("tunti-lang") || "it"; } catch (e) {}
  b.textContent = { en: "Profile", es: "Perfil" }[lang] || word;
  b.title = s.email;
  b.setAttribute("aria-label", word + " · " + s.email);
})();
