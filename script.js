/*
  Renders the page from content.js. Shared by both market pages:
    /     Switzerland: content.js     (DE default, FR, IT, EN; CHF)
    /lb/  Lebanon:     lb/content.js  (English default, Arabizi; USD)
  Each page loads only its own content file, so the Swiss page never contains
  any Lebanese text or price, and the other way round.

  Reads BRAND / CONTENT / PAGE from content.js and fills the empty placeholders
  in index.html. A section is only rendered if the page has it: prices, apps and
  FAQ exist on the Swiss page, the Talabiyye product on the Lebanese one.
  renderAll() runs on load and again whenever the language is switched.

  Also wires up the mobile nav, the tabbed enquiry forms (#build / #fix links
  open the right one) and the interactive dashboard (dashboard.js).

  Based on the Ghazal Digital homepage script (ghazaldigital.com, Dec 2026).
*/

const LANG_KEY = BRAND.langKey;

// ?lang=fr links straight to a language; otherwise a visitor's last choice,
// else the first language in content.js.
function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (Object.hasOwn(CONTENT, fromUrl)) return fromUrl;
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (Object.hasOwn(CONTENT, stored)) return stored;
  } catch (e) {}
  // Switzerland: follow the browser's language if we have it (DE otherwise)
  if (BRAND.browserLang) {
    const nav = (navigator.languages || [navigator.language || ""]).map(l => String(l).slice(0, 2).toLowerCase());
    const hit = nav.find(l => Object.hasOwn(CONTENT, l));
    if (hit) return hit;
  }
  return Object.keys(CONTENT)[0];
}

let lang = initialLang();
const t = () => CONTENT[lang];
const $ = id => document.getElementById(id);
const FORM_IDS = Object.keys(Object.values(CONTENT)[0].contact.forms);
let activeForm = FORM_IDS[0];

function setLang(next) {
  if (lang === next) return;
  lang = next;
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  if (location.protocol !== "file:") history.replaceState(null, "", url);
  try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
  renderAll();
}

// The call button opens a WhatsApp chat with a message already typed
function setCallButton(el) {
  const call = t().call;
  el.textContent = call.label;
  el.classList.toggle("btn-whatsapp", call.style === "whatsapp");
  el.href = call.href;
  el.target = "_blank";
  el.rel = "noopener";
}

function renderMeta() {
  const m = t().meta;
  document.title = m.title;
  document.querySelector('meta[name="description"]').content = m.description;
  document.documentElement.lang = t().htmlLang;
  document.documentElement.dir = t().dir || "ltr";
  const select = $("langToggle");
  if (!select.options.length) {
    select.innerHTML = Object.entries(CONTENT)
      .map(([code, c]) => `<option value="${code}" lang="${c.htmlLang}">${c.langName}</option>`).join("");
  }
  select.value = lang;
  $("languageCode").textContent = t().langLabel;
  select.setAttribute("aria-label", t().langSwitch.aria);
}

function setMenu(open) {
  $("navLinks").classList.toggle("open", open);
  $("navToggle").setAttribute("aria-expanded", open);
  if (open) $("navLinks").querySelector("a").focus();
}

// The demos speak DE / FR / IT / EN / Arabic. ?m= tells them which page to lead back to.
function renderDemos() {
  if (!$("demos")) return;
  const demoLang = BRAND.demoLang(lang);
  $("demosHeading").textContent = t().demos;
  for (const [id, copy, route] of [["sera", t().sera, "sera"], ["fresh", t().freshfold, "demo"]]) {
    $(id + "Tag").textContent = copy.tag;
    $(id + "Heading").textContent = copy.heading;
    $(id + "Text").textContent = copy.text;
    $(id + "Action").textContent = copy.action;
    $(id + "Link").href = "/" + route + "/?lang=" + demoLang + "&m=" + BRAND.market;
  }
}

function renderNav() {
  const h = t().hero;
  $("navLinks").innerHTML = t().nav.map(([href, label]) => `<a href="${href}">${label}</a>`).join("");
  $("navToggle").setAttribute("aria-label", h.menu);
  $("talk").innerHTML = h.talk + icon("up");
  // Lebanon: WhatsApp is the main call to action, so "Let's talk" and the
  // floating button open a WhatsApp chat instead of scrolling to the forms.
  if (BRAND.waFirst) {
    for (const el of [$("talk"), $("waFloat")]) {
      if (!el) continue;
      el.href = t().call.href;
      el.target = "_blank";
      el.rel = "noopener";
      el.setAttribute("aria-label", t().call.label);
    }
    $("talk").innerHTML = icon("whatsapp") + h.talk;
    if ($("waFloat")) $("waFloat").innerHTML = icon("whatsapp");
  }
  setMenu(false);
}

function renderHero() {
  const h = t().hero;
  $("locationTag").textContent = h.location;
  $("heroTitle").innerHTML = h.title + " <span>" + h.accent + "</span>";
  $("heroText").textContent = h.text;
  if ($("heroPrices")) $("heroPrices").innerHTML = h.prices || "";
  $("heroOffer").innerHTML = icon("gift") + "<span>" + h.offer + "</span>";
  $("heroWizardBtn").hidden = false;
  $("heroWizardBtn").innerHTML = h.start + icon("arrow");
  setCallButton($("heroCallBtn"));
  $("heroCallBtn").innerHTML = icon("whatsapp") + "WhatsApp";
  $("heroCallBtn").setAttribute("aria-label", t().call.label);
  renderDashboard();
}

function renderServices() {
  const c = t().services;
  $("servicesTag").textContent = c.tag;
  $("servicesHeading").textContent = c.heading;
  $("servicesGrid").innerHTML = c.paths.map(p => `
    <button class="path-card" type="button" data-wizard="${p.id}" aria-haspopup="dialog">
      <span class="path-icon">${icon(p.icon || p.id)}</span>${icon("up")}
      <strong>${p.title}</strong>
      <span class="path-lead">${p.lead}</span>
      ${p.price ? `<span class="path-price">${p.price}</span>` : ""}
    </button>
  `).join("");
}

// Switzerland: website plans, then care after launch
function renderPricing() {
  if (!$("plans")) return;
  const p = t().pricing;
  $("pricingTag").textContent = p.tag;
  $("pricingHeading").textContent = p.heading;
  $("plans").innerHTML = p.plans.map(pl => `
    <article class="plan${pl.popular ? " popular" : ""}">
      ${pl.popular ? `<span class="badge">${p.popular}</span>` : ""}
      <h3>${pl.name}</h3>
      <p class="desc">${pl.desc}</p>
      <p class="price"><small>${pl.exact ? "&nbsp;" : p.from}</small><span>${BRAND.currency}</span> ${pl.price}</p>
      <ul class="checks">${pl.items.map(i => `<li>${icon("check")}<span>${i}</span></li>`).join("")}</ul>
      ${pl.small ? `<p class="small">${pl.small}</p>` : ""}
      <a class="btn ${pl.popular ? "btn-primary" : "btn-ghost"} block" href="#build" data-pick="${pl.pick}">${pl.cta}</a>
    </article>`).join("");
  $("pricingNote").textContent = p.note;

  const c = t().care;
  $("careTag").textContent = c.tag;
  $("careHeading").textContent = c.heading;
  $("careText").textContent = c.text;
  $("carePlans").innerHTML = c.plans.map((pl, i) => `
    <article class="care-card${i === 1 ? " plus" : ""}">
      <h3>${pl.name}</h3>
      <p class="price"><span>${BRAND.currency}</span> ${pl.price} <small>${c.perMonth}</small></p>
      <ul class="checks">${pl.items.map(x => `<li>${icon("check")}<span>${x}</span></li>`).join("")}</ul>
    </article>`).join("") + `
    <article class="care-card self">
      <h3>${c.self.title}</h3>
      <p>${c.self.text}</p>
    </article>`;
}

// Switzerland: apps and internal systems we have built
function renderApps() {
  if (!$("appsList")) return;
  const a = t().apps;
  $("appsTag").textContent = a.tag;
  $("appsHeading").textContent = a.heading;
  $("appsText").textContent = a.text;
  $("appsList").innerHTML = a.items.map(it => `
    <article class="app-card">
      <span class="path-icon">${icon(it.icon)}</span>
      <h3>${it.title}</h3>
      <p>${it.text}</p>
    </article>`).join("");
  $("appsPrice").innerHTML = a.price;
  $("appsOffer").innerHTML = icon("gift") + "<span>" + a.offer + "</span>";
  $("appsBtn").innerHTML = a.cta + icon("arrow");
}

function renderProcess() {
  const c = t().process;
  $("processTag").textContent = c.tag;
  $("processHeading").textContent = c.heading;
  $("processSteps").innerHTML = c.steps.map(s => `
    <li class="step">
      <span class="step-n">${s.n}</span>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
    </li>
  `).join("");
}

function renderWhy() {
  const c = t().why;
  $("whyTag").textContent = c.tag;
  $("whyHeading").textContent = c.heading;
  $("whyGrid").innerHTML = c.items.map((w, i) => `
    <div class="why-card">
      <div class="why-icon">${icon(w.icon || ["fix","whatsapp","money","people"][i])}</div>
      <h3>${w.title}</h3>
      <p>${w.text}</p>
    </div>
  `).join("");
}

// Lebanon: our own product, Talabiyye (still served at ghazaldigital.com/talabiyye)
function renderProduct() {
  if (!$("productBtn")) return;
  const c = t().product;
  $("productTag").textContent = c.tag;
  $("productHeading").textContent = c.heading;
  $("productText").textContent = c.text;
  $("productPoints").innerHTML = c.points.map(p => `<li>${p}</li>`).join("");
  const btn = $("productBtn");
  btn.textContent = c.cta;
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.href = BRAND.talabiyye + "/?" + (lang === "en" ? "lang=en&" : "lang=lb&") + "src=" + encodeURIComponent((SRC ? "pb-" + SRC : "pb-lb").slice(0, 40));
}

function renderAbout() {
  const c = t().about;
  $("aboutTag").textContent = c.tag;
  $("aboutHeading").textContent = c.heading;
  $("aboutText").textContent = c.text;
}

// Switzerland: common questions
function renderFaq() {
  if (!$("faqList")) return;
  const f = t().faq;
  $("faqTag").textContent = f.tag;
  $("faqHeading").textContent = f.heading;
  $("faqList").innerHTML = f.items.map(([q, a]) =>
    `<details><summary>${q}<span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join("");
}

function fieldHtml(formId, f) {
  const id = `${formId}-${f.name}`;
  const req = f.required ? " required" : "";
  const label = `<label class="field-label" for="${id}">${f.label}</label>`;
  let control;
  if (f.type === "select") {
    // Keep required selects invalid until a real choice is made.
    // `values` (optional) gives each option a fixed value, e.g. the plan a price card preselects.
    control = `<select id="${id}" name="${f.name}"${req}>
      <option value=""${f.required ? " disabled" : ""} selected>—</option>
      ${f.options.map((o, i) => `<option${f.values ? ` value="${f.values[i]}"` : ""}>${o}</option>`).join("")}
    </select>`;
  } else if (f.type === "textarea") {
    control = `<textarea id="${id}" name="${f.name}" rows="5"${req}></textarea>`;
  } else {
    control = `<input id="${id}" name="${f.name}" type="${f.type}"${f.autocomplete ? ` autocomplete="${f.autocomplete}"` : ""}${req}>`;
  }
  return `<div class="field${f.half ? " field--half" : ""}">${label}${control}</div>`;
}

// Switching language re-renders the forms, so whatever was typed is carried
// across. Selects are matched by position, since their wording changes.
function snapshotForms() {
  const saved = {};
  document.querySelectorAll(".enquiry-form").forEach(form => {
    [...form.elements].forEach(el => {
      if (!el.name || el.name === "_honey") return;
      saved[`${form.dataset.form}:${el.name}`] = el.tagName === "SELECT" ? { index: el.selectedIndex } : { value: el.value };
    });
  });
  return saved;
}

function restoreForms(saved) {
  document.querySelectorAll(".enquiry-form").forEach(form => {
    [...form.elements].forEach(el => {
      const s = saved[`${form.dataset.form}:${el.name}`];
      if (!s) return;
      if ("index" in s) el.selectedIndex = s.index;
      else el.value = s.value;
    });
  });
}

function renderContact() {
  const c = t().contact;
  $("contactTag").textContent = c.tag;
  $("contactHeading").textContent = c.heading;
  $("contactText").textContent = c.text;
  $("guideBannerText").textContent = t().wizard.banner;
  $("guideBannerBtn").textContent = t().wizard.open;
  $("contactQuickTitle").textContent = c.quick.title;
  $("contactQuickText").textContent = c.quick.text;
  setCallButton($("contactCallBtn"));
  if ($("contactPrivacy")) $("contactPrivacy").innerHTML = c.privacy || "";

  const saved = snapshotForms();
  const tabs = $("formTabs");
  tabs.setAttribute("aria-label", c.tabsLabel);
  tabs.innerHTML = FORM_IDS.map(id => `
    <button type="button" role="tab" class="form-tab" id="tab-${id}" data-form="${id}" aria-controls="form-${id}">${c.forms[id].tab}</button>
  `).join("");

  $("formsWrap").innerHTML = FORM_IDS.map(id => {
    const f = c.forms[id];
    return `
      <form class="enquiry-form" id="form-${id}" data-form="${id}" role="tabpanel" aria-labelledby="tab-${id}">
        <p class="form-intro">${f.intro}</p>
        <div class="form-grid">${f.fields.map(field => fieldHtml(id, field)).join("")}</div>
        <!-- Spam trap: hidden from people, irresistible to bots -->
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="honeypot">
        <button type="submit" class="btn btn-primary">${f.submit}</button>
        <p class="form-note" role="status" aria-live="polite"></p>
      </form>
    `;
  }).join("");
  restoreForms(saved);
  selectForm(activeForm);
}

function selectForm(id, focusTab) {
  if (!FORM_IDS.includes(id)) return;
  activeForm = id;
  FORM_IDS.forEach(fid => {
    const on = fid === id;
    const tab = $("tab-" + fid);
    tab.setAttribute("aria-selected", on);
    tab.tabIndex = on ? 0 : -1;
    tab.classList.toggle("is-active", on);
    $("form-" + fid).hidden = !on;
  });
  if (focusTab) {
    $("tab-" + id).focus();
    history.replaceState(null, "", "#" + id);
  }
}

function renderFooter() {
  const f = t().footer;
  $("footerCopy").textContent = f.copy.replace("{year}", new Date().getFullYear());
  $("footerLegal").textContent = f.legal;
  $("footerLegal").href = BRAND.legal + "?lang=" + lang;
}

function renderAll() {
  renderMeta();
  renderNav();
  renderHero();
  renderDemos();
  renderServices();
  renderPricing();
  renderApps();
  renderProduct();
  renderProcess();
  renderWhy();
  renderAbout();
  renderFaq();
  renderContact();
  renderFooter();
}

$("navToggle").addEventListener("click", () => setMenu(!$("navLinks").classList.contains("open")));
document.addEventListener("click", e => {
  if (!e.target.closest("#navToggle")) setMenu(false);
});
document.addEventListener("focusin", e => {
  if (!e.target.closest("#navLinks, #navToggle")) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("navLinks").classList.contains("open")) {
    setMenu(false);
    $("navToggle").focus();
  }
});
$("langToggle").addEventListener("change", e => setLang(e.target.value));

renderAll();

// Tabs: click to switch, arrow keys to move between them (standard tab pattern)
$("formTabs").addEventListener("click", e => {
  const tab = e.target.closest("[data-form]");
  if (tab) selectForm(tab.dataset.form, true);
});
$("formTabs").addEventListener("keydown", e => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const step = (e.key === "ArrowRight" ? 1 : -1) * (t().dir === "rtl" ? -1 : 1);
  const next = FORM_IDS[(FORM_IDS.indexOf(activeForm) + step + FORM_IDS.length) % FORM_IDS.length];
  selectForm(next, true);
});

// #fix and #build links (hero buttons, price cards, outreach links) open the
// matching form and scroll to it. A price card also preselects its plan.
// Handled on click rather than hashchange so a second click on the same link still works.
function openFormFromHash(hash) {
  const id = hash.replace("#", "");
  if (!FORM_IDS.includes(id)) return false;
  selectForm(id);
  $("contact").focus({preventScroll:true});
  $("contact").scrollIntoView();
  return true;
}
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && openFormFromHash(a.getAttribute("href"))) {
    e.preventDefault();
    history.replaceState(null, "", a.getAttribute("href"));
    const need = a.dataset.pick && document.querySelector(`#form-${activeForm} [name="need"]`);
    if (need) need.value = a.dataset.pick;
  }
});
if (location.hash) openFormFromHash(location.hash);
window.addEventListener("hashchange", () => openFormFromHash(location.hash));

/*
  Enquiry forms. The site is static, so a message is handed to a relay service
  (FormSubmit) which forwards it by email. Each form arrives with its own
  subject line, and every message says which homepage and form it came from.
  The button is disabled while sending so a slow connection can't send it twice.
*/
$("formsWrap").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const c = t().contact;
  const f = c.forms[form.dataset.form];
  const note = form.querySelector(".form-note");
  const submitBtn = form.querySelector('button[type="submit"]');

  // Bots fill in every field they find; a real visitor never sees this one.
  if (form.querySelector('[name="_honey"]').value) return;

  if (submitBtn.disabled) return;
  const data = { form: f.tab, region: PAGE.region, source: PAGE.source || "direct", language: lang };
  new FormData(form).forEach((value, key) => { if (key !== "_honey") data[key] = value; });
  // Selects with fixed values (the plan) are sent as the option's text
  form.querySelectorAll("select").forEach(sel => { if (sel.value) data[sel.name] = sel.selectedOptions[0].textContent; });
  if (data.email) data._replyto = data.email;
  Object.assign(data, { _subject: f.subject, _template: "table", _captcha: "false" });

  const label = submitBtn.textContent;
  $("langToggle").disabled = true;
  submitBtn.disabled = true;
  submitBtn.textContent = c.sending;
  note.textContent = "";
  note.className = "form-note";

  try {
    const response = await fetch(BRAND.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== "true") throw new Error("Enquiry not accepted");
    note.textContent = c.success;
    note.classList.add("is-success");
    form.reset();
  } catch (error) {
    note.innerHTML = c.error;
    note.classList.add("is-error");
  } finally {
    submitBtn.disabled = false;
    $("langToggle").disabled = !!document.querySelector(".enquiry-form button:disabled");
    submitBtn.textContent = label;
  }
});

// Only animate cards as they arrive. A blocked observer leaves everything visible.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.boundingClientRect.top > 0) entry.target.classList.add("enter-view");
      arrivals.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".path-card,.step,.why-card,.product-wrap,.about-wrap,.plan,.care-card,.app-card,.demo-card").forEach(el => arrivals.observe(el));
}
