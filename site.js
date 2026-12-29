(function () {

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const international = document.documentElement.dataset.market === "intl";
  const market = international ? "intl" : "ch";
  const region = international ? "International" : "Switzerland";
  const currency = international ? "USD" : "CHF";
  const LANGS = ["de", "fr", "it", "en"];
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ad / link tag (?src=…), remembered 30 days and sent with the form.
  let SRC = "";
  try {
    const q = new URLSearchParams(location.search);
    const fresh = (q.get("src") || q.get("utm_campaign") || q.get("utm_source") || "").trim().toLowerCase();
    if (/^[a-z0-9._-]{1,40}$/.test(fresh)) { localStorage.setItem("ch_src", JSON.stringify({ src: fresh, at: Date.now() })); SRC = fresh; }
    else { const s = JSON.parse(localStorage.getItem("ch_src") || "null"); if (s && Date.now() - s.at < 30 * 864e5) SRC = s.src; }
  } catch (e) {}

  function pickLang() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (LANGS.includes(q)) return q;
      const saved = localStorage.getItem("ch_lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) {}
    if (international) return "en";
    const nav = (navigator.languages || [navigator.language || "de"]).map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS.includes(l)) || "de";
  }

  let lang = pickLang();
  const PB = window.PB = {lang, ...LOCAL[lang]}
  document.documentElement.lang=international || lang==='en' ? lang : lang+'-CH'
  if(lang!==(international?'en':'de')){
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
    while(walker.nextNode()){
      const n=walker.currentNode,k=n.data.trim()
      if(Object.hasOwn(COPY,k))n.data=n.data.replace(k,COPY[k][lang])
    }
    document.title=PB.home
    document.querySelector('meta[name="description"]').content=$("pitch").innerText
  }
  const marketSelect = $("market") || document.createElement("select");
  marketSelect.value = market;
  marketSelect.setAttribute("aria-label", {de:"Firmensitz",fr:"Siège de l’entreprise",it:"Sede dell’azienda",en:"Business location"}[lang]);
  function otherMarket() {
    const url = new URL(location.href);
    url.pathname = international ? "/" : "/international/";
    url.searchParams.set("lang",lang);
    url.searchParams.delete("market");
    return url;
  }
  marketSelect.onchange = () => {
    if (marketSelect.value !== market) {
      marketSelect.value = market;
      location.assign(otherMarket());
    }
  };
  const switchURL = otherMarket();
  switchURL.hash = "prices";
  if ($("switchMarket")) $("switchMarket").href = switchURL;
  $("company").textContent=PB.business
  $("message").placeholder=PB.placeholder
  $("heroTabs").setAttribute('aria-label',PB.choose)
  $("slots").setAttribute('aria-label',PB.slot)
  $("sun").setAttribute('aria-label',PB.time)
  document.querySelector('.viewlake img').alt=PB.lake
  document.querySelector('#viewSite img').alt=PB.cafe
  $("langCode").textContent=lang.toUpperCase()
  $("langSelect").value=lang
  document.querySelectorAll('a[href*="?lang="]').forEach(a=>{
    const link=new URL(a.href)
    link.searchParams.set('lang',lang)
    if(international && a.id!=='switchMarket' && !link.pathname.endsWith('legal.html')) link.searchParams.set('market','intl')
    a.href=link.href
  })
  $("langSelect").onchange=()=>{
    const url=new URL(location.href), next=$("langSelect").value
    try {localStorage.setItem('ch_lang',next)} catch{}
    url.searchParams.set('lang',next)
    location.assign(url)
  }

  const fromSera = new URLSearchParams(location.search).get("project") === "sera";
  // Buttons that preselect what the visitor needs
  const need = $("need");
  if (fromSera) { need.value = "business"; $("message").value = PB.seraRequest; }
  document.querySelectorAll("[data-pick]").forEach((a) => a.addEventListener("click", () => {
    need.value = a.dataset.pick;
    setTimeout(() => $("form").elements.name.focus({ preventScroll: true }), 600);
  }));
  {
    const wa = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent((fromSera ? PB.seraRequest : PB.wa) + " [" + region + " · " + currency + "]" + (SRC ? " (" + SRC + ")" : ""));
    document.querySelectorAll(".wa-link").forEach((a) => { a.href = wa; });
  }
  $("year").textContent = new Date().getFullYear();

  // Phone menu
  const toggle = $("navToggle"), links = $("navLinks");
  const closeMenu = () => { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = !links.classList.contains("open");
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (links.classList.contains("open")) { closeMenu(); toggle.focus(); }
    if (!$("cafeBooking").hidden) closeSample();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".navbar")) closeMenu(); });

  // Self-contained café preview. A guest can try the interaction without leaving the page.
  const CAFE = {
    de: ["Kaffee & Gipfeli", "In Baden · Täglich ab 7 Uhr", "Tisch reservieren", "Tisch für zwei", "Uhrzeit wählen · Nur eine Demo", "Demo · Tisch reserviert um ", "Schliessen"],
    fr: ["Café et croissants", "À Baden · Tous les jours dès 7 h", "Réserver une table", "Table pour deux", "Choisissez une heure · Démo", "Démo · Table réservée à ", "Fermer"],
    it: ["Caffè e cornetti", "A Baden · Ogni giorno dalle 7", "Prenota un tavolo", "Tavolo per due", "Scegli un orario · Solo demo", "Demo · Tavolo prenotato alle ", "Chiudi"],
    en: ["Coffee & croissants", "Baden · Open daily from 7 am", "Book a table", "Table for two", "Choose a time · Demo only", "Demo · Table booked for ", "Close"]
  };
  let cafeLang = PB.lang, pickedTime = "";
  $("mLangs").innerHTML = LANGS.map(l => `<button type="button" lang="${l}" data-cafe="${l}">${l.toUpperCase()}</button>`).join("");
  $("cafeTimes").innerHTML = ["08:00","09:30","11:00"].map(time =>
    `<button type="button" aria-pressed="false">${time}</button>`).join("");
  function showCafe(l) {
    cafeLang = l;
    const [title, sub, action, heading, hint, done, close] = CAFE[l];
    $("viewSite").lang = l;
    $("mTitle").textContent = title;
    $("mSub").textContent = sub;
    $("mCta").textContent = action;
    $("cafeHeading").textContent = heading;
    $("cafeClose").setAttribute("aria-label", close);
    $("cafeTimes").setAttribute("aria-label", heading);
    $("cafeHint").textContent = pickedTime ? done + pickedTime : hint;
    $("mLangs").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cafe === l)));
  }
  $("mLangs").addEventListener("click", e => {
    const b = e.target.closest("[data-cafe]");
    if (b) showCafe(b.dataset.cafe);
  });
  function closeSample() {
    $("cafeBooking").hidden = true;
    $("mCta").removeAttribute("inert");
    $("mCta").setAttribute("aria-expanded","false");
    $("mCta").focus({preventScroll:true});
  }
  $("mCta").onclick = () => {
    $("cafeBooking").hidden = false;
    $("mCta").setAttribute("aria-expanded","true");
    $("mCta").setAttribute("inert","");
    $("cafeTimes").firstElementChild.focus({preventScroll:true});
  };
  $("cafeClose").onclick = closeSample;
  $("cafeTimes").onclick = e => {
    const slot = e.target.closest("button");
    if (!slot) return;
    pickedTime = slot.textContent;
    for (const b of $("cafeTimes").children) b.setAttribute("aria-pressed", String(b === slot));
    $("cafeHint").textContent = CAFE[cafeLang][5] + pickedTime;
  };

  showCafe(PB.lang);

  /* ---------- Cards slide a little as they come into view. They are never hidden, so fast scrolling shows no gaps ---------- */
  if (!calm && "IntersectionObserver" in window) {
    const revealer = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealer.unobserve(en.target); }
    }));
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add("pre");
      revealer.observe(el);
    });
  }

  // Contact form → FormSubmit (email to info@…). Honeypot field stops simple bots.
  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, t = PB.form, note = $("formNote"), btn = f.querySelector("button[type=submit]");
    if (f._honey.value || btn.disabled) return;
    if (!f.elements.name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { note.textContent = t.required; note.className = "form-note err"; return; }
    const data = {
      name: f.elements.name.value.trim(), business: f.business.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
      need: LOCAL.en.needs[f.need.value] || f.need.value, message: f.message.value.trim(),
      language: lang, source: SRC || "direct", region, currency,
      _subject: `${t.subject}: ${LOCAL.en.needs[f.need.value] || ""} — ${f.business.value.trim() || f.elements.name.value.trim()}`,
      _replyto: f.email.value.trim(), _template: "table", _captcha: "false"
    };
    $("langSelect").disabled = marketSelect.disabled = true;
    btn.disabled = true; const label = btn.textContent; btn.textContent = t.sending; note.textContent = "";
    try {
      const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok || String((await r.json()).success) !== "true") throw new Error("Request was not accepted");
      f.reset(); note.textContent = t.ok; note.className = "form-note ok";
    } catch (err) {
      note.innerHTML = `${esc(t.err)} <a href="mailto:${SITE.email}">${SITE.email}</a>`; note.className = "form-note err";
    } finally { $("langSelect").disabled = marketSelect.disabled = false; btn.disabled = false; btn.textContent = label; }
  });

  $("form").querySelector("[type=submit]").disabled = false;
  // Phones: a small bar with the main action appears once the visitor has scrolled past the top, and hides at the form.
  const sticky = $("stickyCta"), hero = document.querySelector(".hero"), contact = $("contact");
  const onScroll = () => {
    const past = window.scrollY > hero.offsetTop + hero.offsetHeight - 80;
    const atForm = contact.getBoundingClientRect().top < window.innerHeight * 0.9;
    const show = past && !atForm;
    sticky.classList.toggle("show", show);
    sticky.setAttribute("aria-hidden", String(!show));
    sticky.querySelectorAll("a").forEach((a) => a.tabIndex = show ? 0 : -1);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  onScroll();
})();
