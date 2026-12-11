(() => {
 let stored;
 try { stored = localStorage.getItem("tunti-lang"); } catch {}
 const root = document.documentElement;
 const lang = root.lang;
 const params = new URLSearchParams(location.search);
 const allowed = ["it","es","en"];
 if (root.dataset.choose === "yes") {
   const userLang = (navigator.language || "").slice(0, 2).toLowerCase();
   const requested = params.get("lang");
   const next = [requested,stored,userLang].find(x => allowed.includes(x));
   location.replace("guida-" + (next || lang) + ".html" + location.hash); return;
 }
 document.querySelectorAll(".languages a").forEach(a => a.addEventListener("click", () => { try { localStorage.setItem("tunti-lang", a.hreflang); } catch {} }));
 const field = document.getElementById("search");
 const status = document.getElementById("results");
 const groups = [...document.querySelectorAll(".group")];
 const normalize = value => value.toLocaleLowerCase(lang).normalize("NFD").replace(/\p{M}/gu,"").trim();
 const items = [...document.querySelectorAll(".group details")].map(node => ({node,haystack:normalize(node.textContent)}));
 let before;
 const update = () => {
   const query = normalize(field.value).split(/\s+/).filter(Boolean);
   if(query.length && !before) before=new Set(items.filter(({node}) => node.open).map(({node})=>node));
   let count = 0;
   for (const {node,haystack} of items) {
     const hit = query.every(word => haystack.includes(word));
     node.hidden = !hit;
     if (query.length) node.open = hit;
     else if (before) node.open = before.has(node);
     count += Number(hit);
   }
   if(!query.length) before=null;
   for (const group of groups) group.hidden = !group.querySelector("details:not([hidden])");
   status.textContent = query.length ? (count ? count + " " + status.dataset.count : status.dataset.none) : "";
 };
 const showAnchor = () => {
   const match = items.find(({node}) => "#" + node.id === location.hash);
   if(match){if(match.node.hidden){field.value="";update();}match.node.open=true;match.node.scrollIntoView();}
 };
 field.addEventListener("input", update);
 addEventListener("hashchange", showAnchor);
 showAnchor();
})();
