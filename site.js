// Renders the page in the visitor's language (DE default, FR, IT, EN), runs the hero sample and sends the contact form.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  const icon = (name, cls = "") => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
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
    const nav = (navigator.languages || [navigator.language || "de"]).map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS.includes(l)) || "de";
  }

  let lang = pickLang();
  const fromSera = new URLSearchParams(location.search).get("project") === "sera";
  const localURL = (path, hash = "") => path + "?lang=" + lang + hash;

  // The last words of the headline ("für Ihr KMU.") get the gradient.
  const SPLIT = { de: " für ", fr: " pour ", it: " per ", en: " for " };
  const noGift = (html) => String(html || "").replace(/^🎁\s*/, "");

  const SERVICE_ICONS = ["web", "app", "cart"];
  const APP_ICONS = ["car", "shirt", "box"];
  const INCLUDED_ICONS = ["lang", "pen", "shield", "bolt", "search", "key"];

  function render() {
    const t = TEXT[lang];
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute("content", t.description);
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = get(t, el.dataset.t) ?? ""; });
    document.querySelectorAll("[data-h]").forEach((el) => { el.innerHTML = get(t, el.dataset.h) ?? ""; });
    $("langSelect").value = lang;
    $("langCode").textContent = lang.toUpperCase();

    const title = t.hero.title, cut = title.lastIndexOf(SPLIT[lang]);
    $("heroTitle").innerHTML = cut > 0 ? `${esc(title.slice(0, cut))} <span>${esc(title.slice(cut + 1))}</span>` : esc(title);

    $("heroOffer").innerHTML = noGift(t.hero.offer);
    $("contactOffer").innerHTML = noGift(t.hero.offer);
    $("appsOffer").innerHTML = noGift(t.apps.offer);

    $("servicesGrid").innerHTML = t.services.items.map((s, i) => `
      <a class="path-card reveal" href="${s.href}">
        <span class="path-icon">${icon(SERVICE_ICONS[i])}</span>
        <strong>${esc(s.title)}</strong>
        <p>${esc(s.text)}</p>
        <span class="path-price">${esc(s.price)}</span>
      </a>`).join("");

    const p = t.pricing;
    $("plans").innerHTML = p.plans.map((pl) => `
      <article class="plan reveal${pl.popular ? " popular" : ""}">
        ${pl.popular ? `<span class="badge">${esc(p.popular)}</span>` : ""}
        <h3>${esc(pl.name)}</h3>
        <p class="desc">${esc(pl.desc)}</p>
        <p class="price"><small>${pl.exact ? "&nbsp;" : esc(p.from)}</small><span>CHF</span> ${esc(pl.price)}</p>
        <ul class="checks">${pl.items.map((i) => `<li>${icon("check")}${esc(i)}</li>`).join("")}</ul>
        ${pl.small ? `<p class="small">${esc(pl.small)}</p>` : ""}
        <a class="btn ${pl.popular ? "btn-primary" : "btn-ghost"} block" href="#contact" data-pick="${pl.pick}">${esc(pl.cta)}</a>
      </article>`).join("");

    const appLinks = ["projekte/probefahrt/", "projekte/waescherei/", localURL("projekte/", "#talabiyye")];
    $("appsList").innerHTML = t.apps.items.map((it, i) => `
      <article class="app-card reveal">
        <span class="path-icon">${icon(APP_ICONS[i] || "app")}</span>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.text)}</p>
        <a href="${appLinks[i]}">${esc(i === 2 ? t.work.project : t.work.tryApp)}</a>
      </article>`).join("");

    const c = t.care;
    $("carePlans").innerHTML = c.plans.map((pl, i) => `
      <article class="care-card reveal${i === 1 ? " plus" : ""}">
        <h3>${esc(pl.name)}</h3>
        <p class="price"><span>CHF</span> ${esc(pl.price)} <small>${esc(c.perMonth)}</small></p>
        <ul class="checks">${pl.items.map((x) => `<li>${icon("check")}${esc(x)}</li>`).join("")}</ul>
      </article>`).join("") + `
      <article class="care-card self reveal">
        <h3>${esc(c.self.title)}</h3>
        <p>${esc(c.self.text)}</p>
      </article>`;

    $("steps").innerHTML = t.process.steps.map(([h, d], i) => `<li class="step reveal"><span class="step-n">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("");
    $("included").innerHTML = t.included.items.map((x, i) => `<li class="reveal"><span class="inc-icon">${icon(INCLUDED_ICONS[i] || "check")}</span>${esc(x)}</li>`).join("");
    $("faqList").innerHTML = t.faq.items.map(([q, a]) => `<details class="reveal"><summary>${esc(q)}<span class="plus" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join("");

    document.querySelectorAll("[data-local]").forEach(a => { a.href = localURL(a.dataset.local, a.dataset.hash); });
    document.querySelector(".privacy a").href = localURL("legal.html");
    const need = $("need"), was = need.value || (fromSera ? "business" : "unsure");
    need.innerHTML = Object.entries(t.contact.needs).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");
    need.value = was;
    $("message").placeholder = t.contact.messagePh;

    document.querySelectorAll("[data-pick]").forEach((a) => { a.onclick = () => { need.value = a.dataset.pick; setTimeout(() => { try { document.querySelector("#form [name=name]").focus({ preventScroll: true }); } catch (e) {} }, 600); }; });
    const wa = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent((fromSera ? t.work.seraRequest : t.work.wa) + (SRC ? " (" + SRC + ")" : ""));
    document.querySelectorAll(".wa-link").forEach((a) => { a.href = wa; });
    $("year").textContent = new Date().getFullYear();

    if (fromSera && !$("message").dataset.edited) $("message").value = t.work.seraRequest;
    showCafe(lang);
    renderApp();
    watchReveal();
  }

  $("message").addEventListener("input", () => { $("message").dataset.edited = "1"; });
  $("langSelect").addEventListener("change", (e) => {
    lang = e.target.value;
    try { localStorage.setItem("ch_lang", lang); } catch (err) {}
    const u = new URL(location.href);
    u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
    $("formNote").textContent = "";
    closeMenu();
    render();
  });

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
  const DRIVES = [["VW Golf GTI", "M. Keller", "09:30", true], ["Škoda Octavia", "L. Rossi", "11:00", true], ["Audi Q3", "S. Meier", "14:15", false]];
  let cafeLang = lang, pickedTime = "";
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

  function renderApp() {
    const s = TEXT[lang].show;
    $("appRows").innerHTML = DRIVES.map(([car, who, time, ok]) => `
      <li><i>${icon("car")}</i><span><b>${esc(car)}</b><small>${esc(who)} · ${time}</small></span><em class="${ok ? "ok" : "wait"}">${esc(ok ? s.signed : s.open)}</em></li>`).join("");
  }

  $("viewSwitch").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const app = b.dataset.view === "app";
    $("viewSwitch").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("viewSite").hidden = app;
    $("viewApp").hidden = !app;
    $("mockUrl").textContent = app ? "Garage Muster" : "Café Linde · Baden";
  });

  /* ---------- Cards rise into view (decoration only; content is visible without it) ---------- */
  let revealer = null;
  function watchReveal() {
    if (calm || !("IntersectionObserver" in window)) return;
    revealer = revealer || new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealer.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) { el.classList.add("in"); return; }
      el.style.setProperty("--d", (Array.from(el.parentNode.children).indexOf(el) % 4) * 70 + "ms");
      el.classList.add("pre");
      revealer.observe(el);
    });
  }

  // Contact form → FormSubmit (email to info@…). Honeypot field stops simple bots.
  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, t = TEXT[lang].contact, note = $("formNote"), btn = f.querySelector("button[type=submit]");
    if (f._honey.value || btn.disabled) return;
    if (!f.name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { note.textContent = t.required; note.className = "form-note err"; return; }
    const data = {
      name: f.name.value.trim(), business: f.business.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
      need: TEXT.en.contact.needs[f.need.value] || f.need.value, message: f.message.value.trim(),
      language: lang, source: SRC || "direct", region: "Switzerland",
      _subject: `${t.subject}: ${TEXT.en.contact.needs[f.need.value] || ""} — ${f.business.value.trim() || f.name.value.trim()}`,
      _replyto: f.email.value.trim(), _template: "table", _captcha: "false"
    };
    $("langSelect").disabled = true;
    btn.disabled = true; const label = btn.textContent; btn.textContent = t.sending; note.textContent = "";
    try {
      const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok || String((await r.json()).success) !== "true") throw new Error("Request was not accepted");
      f.reset(); note.textContent = t.ok; note.className = "form-note ok";
    } catch (err) {
      note.innerHTML = `${esc(t.err)} <a href="mailto:${SITE.email}">${SITE.email}</a>`; note.className = "form-note err";
    } finally { $("langSelect").disabled = false; btn.disabled = false; btn.textContent = label; }
  });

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

  render();
  onScroll();
})();
