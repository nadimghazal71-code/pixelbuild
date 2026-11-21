// Renders the page in the visitor's language (DE default, FR, IT, EN) and sends the contact form.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  const LANGS = ["de", "fr", "it", "en"];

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

  function render() {
    const t = TEXT[lang];
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute("content", t.description);
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = get(t, el.dataset.t) ?? ""; });
    document.querySelectorAll("[data-h]").forEach((el) => { el.innerHTML = get(t, el.dataset.h) ?? ""; });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    $("facts").innerHTML = t.hero.facts.map((f) => `<li>${esc(f)}</li>`).join("");

    const p = t.pricing;
    $("plans").innerHTML = p.plans.map((pl) => `
      <article class="plan${pl.popular ? " popular" : ""}">
        ${pl.popular ? `<span class="badge">${esc(p.popular)}</span>` : ""}
        <h3>${esc(pl.name)}</h3>
        <p class="price">${pl.exact ? "" : `<small>${esc(p.from)}</small> `}CHF ${esc(pl.price)}</p>
        <p class="desc">${esc(pl.desc)}</p>
        <ul>${pl.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        ${pl.small ? `<p class="small">${esc(pl.small)}</p>` : ""}
        <a class="btn ${pl.popular ? "btn-primary" : "btn-ghost"} block" href="#contact" data-pick="${pl.pick}">${esc(pl.cta)}</a>
      </article>`).join("");

    const ap = t.apps;
    // Examples as text only on the homepage; screenshots and live demos live on /projekte (not linked yet).
    $("appsList").innerHTML = ap.items.map((it, i) => `
      <article class="app-card">
        <span class="app-icon" aria-hidden="true">${["🚗", "🧺", "📦"][i] || "📱"}</span>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.text)}</p>
      </article>`).join("");

    const c = t.care;
    $("carePlans").innerHTML = c.plans.map((pl) => `
      <article class="care-card">
        <h3>${esc(pl.name)}</h3>
        <p class="price">CHF ${esc(pl.price)} <small>${esc(c.perMonth)}</small></p>
        <ul>${pl.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`).join("") + `
      <article class="care-card self">
        <h3>${esc(c.self.title)}</h3>
        <p>${esc(c.self.text)}</p>
      </article>`;

    $("steps").innerHTML = t.process.steps.map(([h, d], i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(d)}</p></div></li>`).join("");
    $("included").innerHTML = t.included.items.map((i) => `<li>${esc(i)}</li>`).join("");
    $("faqList").innerHTML = t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

    const need = $("need"), was = need.value || "basic";
    need.innerHTML = Object.entries(t.contact.needs).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");
    need.value = was;
    $("message").placeholder = t.contact.messagePh;

    document.querySelectorAll("[data-pick]").forEach((a) => { a.onclick = () => { need.value = a.dataset.pick; setTimeout(() => { try { document.querySelector("#form [name=name]").focus({ preventScroll: true }); } catch (e) {} }, 600); }; });
    $("waBtn").href = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(t.contact.waMsg + (SRC ? " (" + SRC + ")" : ""));
    $("stickyWa").href = $("waBtn").href;
    $("year").textContent = new Date().getFullYear();
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    try { localStorage.setItem("ch_lang", lang); } catch (e) {}
    render();
  }));

  // Contact form → FormSubmit (email to info@…). Honeypot field stops simple bots.
  $("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, t = TEXT[lang].contact, note = $("formNote"), btn = f.querySelector("button[type=submit]");
    if (f._honey.value) return;
    if (!f.name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { note.textContent = t.required; note.className = "form-note err"; return; }
    const data = {
      name: f.name.value.trim(), business: f.business.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
      need: TEXT.en.contact.needs[f.need.value] || f.need.value, message: f.message.value.trim(),
      language: lang, source: SRC || "direct", region: "Switzerland",
      _subject: `${t.subject}: ${TEXT.en.contact.needs[f.need.value] || ""} — ${f.business.value.trim() || f.name.value.trim()}`,
      _replyto: f.email.value.trim(), _template: "table", _captcha: "false"
    };
    btn.disabled = true; const label = btn.textContent; btn.textContent = t.sending; note.textContent = "";
    try {
      const r = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); note.textContent = t.ok; note.className = "form-note ok";
    } catch (err) {
      note.innerHTML = `${esc(t.err)} <a href="mailto:${SITE.email}">${SITE.email}</a>`; note.className = "form-note err";
    } finally { btn.disabled = false; btn.textContent = label; }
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

  render();
  onScroll();
})();
