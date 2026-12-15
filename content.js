/*
  All the text on the Swiss page (pixelbuild.ch), in four languages:
    de — German. The default.
    fr — French.
    it — Italian (formal "lei").
    en — English.
  All have the same shape; script.js renders whichever is active, with a
  switch in the navbar. The order of the keys below sets the default.

  Prices are final prices in CHF: we're not VAT-registered (under CHF 100k
  turnover). If a price changes, change it here in all four languages.

  The Lebanese page (/lb/) has its own file, lb/content.js. Nothing on this
  page links to it, and this file contains no Lebanese text or price.

  Things you'll most likely want to change:
    - BRAND.whatsapp     the number every WhatsApp button opens (Swiss number)
    - BRAND.formEndpoint where the forms deliver (info@pixelbuild.ch via FormSubmit)
    - pricing / care     the price cards
    - contact.forms      the two enquiry forms: fields and choices
*/
const BRAND = {
  name: "Pixelbuild",
  market: "ch",
  whatsapp: "https://wa.me/41767948518",
  email: "info@pixelbuild.ch",
  formEndpoint: "https://formsubmit.co/ajax/info@pixelbuild.ch",
  currency: "CHF",
  locale: "de-CH",
  money: n => "CHF " + n.toLocaleString("de-CH"),
  legal: "legal.html",
  langKey: "ch_lang",       // the same key legal.html and /projekte read
  browserLang: true,        // first visit: follow the browser's language if it is DE/FR/IT/EN
  demoLang: l => l          // the demos speak all four languages
};

// Ad / link tag (?src=ig-reel-1, or utm_campaign / utm_source), remembered for 30 days.
// It is sent with every form and added to every WhatsApp message, so we know which ad brought the enquiry.
const SRC = (() => {
  try {
    const q = new URLSearchParams(location.search);
    const fresh = (q.get("src") || q.get("utm_campaign") || q.get("utm_source") || "").trim().toLowerCase();
    if (/^[a-z0-9._-]{1,40}$/.test(fresh)) { localStorage.setItem("ch_src", JSON.stringify({ src: fresh, at: Date.now() })); return fresh; }
    const s = JSON.parse(localStorage.getItem("ch_src") || "null");
    return s && Date.now() - s.at < 30 * 86400000 ? s.src : "";
  } catch (e) { return ""; }
})();

// Sent with every enquiry
const PAGE = { region: "Switzerland", source: SRC };

const waTag = text => (SRC ? text + "\n(" + SRC + ")" : text);
const wa = text => BRAND.whatsapp + "?text=" + encodeURIComponent(waTag(text));
const mailLink = `<a href="mailto:${BRAND.email}">${BRAND.email}</a>`;

// Values of the plan dropdown: the price cards preselect one of these
const NEEDS = ["basic", "business", "shop", "custom", "app", "unsure"];

const CONTENT = {
  de: {
    langLabel: "DE",
    langName: "Deutsch",
    htmlLang: "de-CH",
    meta: {
      title: "Pixelbuild | Websites, Apps und interne Systeme für KMU",
      description: "Websites, Apps und interne Systeme für kleine Unternehmen in der Schweiz. Websites ab CHF 599, Deutsch, Französisch, Italienisch und Englisch inklusive. Apps für interne Abläufe ab CHF 2'900. Zuerst sehen Sie einen Entwurf gratis."
    },
    nav: [["#demos", "Demos"], ["#services", "Leistungen"], ["#prices", "Preise"], ["#apps", "Apps & Systeme"], ["#process", "Ablauf"], ["#faq", "Fragen"], ["#contact", "Kontakt"]],
    langSwitch: { aria: "Sprache wählen" },
    call: { label: "WhatsApp schreiben", href: wa("Grüezi! Ich habe Ihre Website gesehen und habe eine Frage zu meinem Betrieb."), style: "whatsapp" },

    demos: "Live-Demos",
    sera: {
      tag: "SERA · Interaktive Demo",
      heading: "Dinner über Beirut",
      text: "Ziehen Sie die Sonne, um die Uhrzeit fürs Abendessen zu wählen. Suchen Sie sich einen Tisch mit Blick aufs Meer aus und speichern Sie eine persönliche Einladung.",
      action: "SERA ausprobieren"
    },
    freshfold: {
      tag: "FreshFold · Interaktive Demo",
      heading: "Einen Tag lang eine Wäscherei führen",
      text: "Buchen Sie als Kunde eine Abholung. Wechseln Sie dann in die Betriebsansicht: Fahrer zuteilen, Wäsche verfolgen und eine Zahlung erfassen.",
      action: "FreshFold ausprobieren"
    },
    hero: {
      title: "Websites, Apps und interne Systeme für",
      accent: "Ihr KMU.",
      text: "Moderne Websites in 7 Tagen, in vier Sprachen. Dazu einfache Apps, die Papier, Excel und WhatsApp-Chaos ersetzen – für Coiffeure, Cafés, Handwerker, Praxen, Garagen und Läden.",
      location: "Websites, Apps und interne Systeme für KMU in der Schweiz",
      prices: "<span>Websites ab <b>CHF 599</b></span><span>Apps ab <b>CHF 2'900</b></span>",
      start: "Gratis-Entwurf anfragen",
      talk: "Gratis-Entwurf",
      menu: "Menü",
      demo: {
        title: "Geschäftsübersicht",
        sample: "Demo",
        metric: "Umsatz",
        range: "Zeitraum in Tagen",
        unit: "T",
        sales: "Bestellungen",
        people: "Kunden",
        order: "Neue Bestellung",
        city: "Zürich",
        paid: "Zahlung erhalten",
        now: "Gerade eben",
        days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
      },
      offer: "<b>Sie sehen zuerst einen Entwurf oder Prototyp gratis.</b> Bezahlt wird erst, wenn er Ihnen gefällt."
    },

    // The guided picker: 4 short steps instead of a form.
    // Each category's `details` are the options shown in step 2.
    wizard: {
      open: "Hilfe bei der Auswahl",
      banner: "Nicht sicher, welches Formular passt? Wir helfen Ihnen bei der Auswahl.",
      close: "Schliessen",
      back: "← Zurück",
      next: "Weiter →",
      stepLabel: "Schritt {n} von {total}",
      category: { q: "Was suchen Sie?", hint: "Wählen Sie eine Option." },
      details: { q: "Was soll es können?", hint: "Wählen Sie alles, was zutrifft." },
      timing: { q: "Bis wann brauchen Sie es?", hint: "Noch unklar? Einfach weiter." },
      contact: { q: "Fast geschafft – wie erreichen wir Sie?", summary: "Ihre Anfrage", name: "Ihr Name", email: "E-Mail", phone: "Telefon oder WhatsApp (optional)", note: "Noch etwas? (optional)", send: "Anfrage senden", whatsapp: "Oder per WhatsApp senden" },
      categories: [
        { id: "website", title: "Website", text: "Online gefunden werden und Kunden gewinnen",
          details: ["Eine Seite, die meinen Betrieb vorstellt", "In mehreren Sprachen", "Termine & Reservationen", "Menü oder Produktkatalog"] },
        { id: "shop", title: "Onlineshop", text: "Produkte online verkaufen",
          details: ["Shop auf Shopify", "Bezahlen mit TWINT & Karte", "Versand mit der Post", "Eigene Abläufe oder B2B-Preise"] },
        { id: "app", title: "App", text: "Für Ihr Team oder Ihre Kunden",
          details: ["Für mein Team: Aufträge, Lager oder Lieferungen erfassen", "Für meine Kunden: bestellen oder buchen", "Formulare mit Unterschrift statt Papier", "Funktioniert auch ohne Internet"] },
        { id: "system", title: "Internes System", text: "Aufträge, Lager und Team an einem Ort",
          details: ["Lager & Inventar", "Aufträge & Lieferungen", "Kunden & Nachfassen", "Team, Schichten & Aufgaben", "Dashboard & Auswertungen"] },
        { id: "billing", title: "Rechnungen", text: "Rechnungen, Belege und offene Beträge",
          details: ["QR-Rechnungen", "Offene Rechnungen im Blick", "Monatsabrechnung pro Kunde", "Export für die Treuhand"] },
        { id: "fix", title: "Verbessern oder automatisieren", text: "Etwas funktioniert nicht richtig",
          details: ["Meine Website ist langsam oder veraltet", "Meine App hat Probleme", "Mein Excel ist ausser Kontrolle", "Wiederkehrende Arbeit automatisieren", "Programme verbinden, die nicht zusammenarbeiten"] }
      ],
      timeline: ["So bald wie möglich", "In 1–3 Monaten", "Keine Eile"],
      subject: "Geführte Anfrage — Pixelbuild Schweiz",
      required: "Bitte Name und E-Mail angeben.",
      sending: "Wird gesendet …",
      done: { title: "Danke! 🎉", text: "Wir melden uns innert 1 Arbeitstag.", close: "Fertig" },
      error: "Das hat leider nicht geklappt. Versuchen Sie es nochmals oder senden Sie es per WhatsApp.",
      wa: { intro: "Grüezi! Ich habe den Auswahl-Assistenten auf Ihrer Website benutzt.", category: "Ich suche", details: "Details", timeline: "Bis wann", name: "Name", note: "Notiz" }
    },

    services: {
      tag: "Leistungen",
      heading: "Was wir für Ihr KMU bauen",
      paths: [
        { id: "website", title: "Websites", lead: "Moderne Websites in vier Sprachen – online in 7 Tagen.", price: "ab CHF 599" },
        { id: "app", title: "Apps & interne Systeme", lead: "Einfache Apps, die Papier, Excel und WhatsApp-Chaos ersetzen.", price: "ab CHF 2'900" },
        { id: "shop", title: "Onlineshops", lead: "Ihr Shop auf Shopify, mit TWINT und Karten – fertig eingerichtet.", price: "ab CHF 1'290" }
      ]
    },

    pricing: {
      tag: "Preise",
      heading: "Klare Preise. Keine Überraschungen.",
      note: "Alle Preise sind Endpreise in CHF, ohne Mehrwertsteuer (wir sind nicht MWST-pflichtig). Domain und allfällige Plattform-Abos zahlen Sie direkt.",
      from: "ab",
      popular: "Beliebt",
      plans: [
        { name: "Website Basic", price: "599", desc: "Der professionelle Auftritt für Ihr Geschäft.",
          items: ["Bis 5 Seiten", "Deutsch, Französisch, Italienisch, Englisch", "Texte gemeinsam mit Ihnen erstellt", "Kontaktformular & Google Maps", "Impressum & Datenschutzerklärung", "Für Handys optimiert", "2 Korrekturrunden", "Online in 7 Tagen"],
          cta: "Gratis-Entwurf anfragen", pick: "basic" },
        { name: "Website Business", price: "990", exact: true, popular: true, desc: "Für Firmen mit mehr zu zeigen.",
          items: ["Bis 10 Seiten", "Alles aus Basic", "Individuelleres Design", "News- oder Blogbereich", "Termin- oder Anfrageformular", "Google-Unternehmensprofil eingerichtet"],
          cta: "Gratis-Entwurf anfragen", pick: "business" },
        { name: "Onlineshop", price: "1'290", desc: "Ihr Shop auf Shopify, fertig eingerichtet.",
          items: ["Design an Ihre Marke angepasst", "TWINT & Kreditkarten", "Versand (Post) & MWST-Einstellungen", "Bis 20 Produkte mit Texten in 4 Sprachen", "AGB- & Datenschutzseiten", "30 Minuten Einführung"],
          small: "Shopify-Abo ca. CHF 30–40 pro Monat, direkt an Shopify.",
          cta: "Shop anfragen", pick: "shop" },
        { name: "Individueller Shop", price: "5'900", desc: "Wenn Shopify nicht passt: eigene Abläufe, B2B-Preise, Lieferungen oder Anbindungen.",
          items: ["Massgeschneidert programmiert", "TWINT & Karten über sicheren Zahlungsanbieter", "Eigener Verwaltungsbereich für Produkte & Bestellungen", "4 Sprachen"],
          small: "Betreuung für individuelle Shops ab CHF 99 pro Monat.",
          cta: "Projekt besprechen", pick: "custom" }
      ]
    },

    care: {
      tag: "Nach dem Start",
      heading: "Betreuung – oder Sie übernehmen selbst",
      text: "Der erste Monat Betreuung ist bei jeder Website inklusive. Danach entscheiden Sie.",
      perMonth: "pro Monat",
      plans: [
        { name: "Care Basic", price: "39", items: ["Hosting & SSL-Zertifikat", "Sicherheit & Backups", "Technische Updates"] },
        { name: "Care Plus", price: "79", items: ["Alles aus Care Basic", "Bis 1 Stunde Änderungen pro Monat (Preise, Öffnungszeiten, Bilder …)", "Antwort innert 1 Arbeitstag"] }
      ],
      self: { title: "Ohne Abo", text: "Wir übergeben Ihnen die Website auf Ihr eigenes Konto. Spätere Änderungen verrechnen wir mit CHF 110 pro Stunde." }
    },

    apps: {
      tag: "Apps & Systeme",
      heading: "Apps und interne Systeme für Ihren Betrieb",
      text: "Schluss mit Papier, Excel und WhatsApp-Chaos. Wir bauen einfache Apps für Ihre internen Abläufe – auf jedem Handy, ohne App Store.",
      price: "ab <b>CHF 2'900</b> · Betreuung ab CHF 99 pro Monat",
      offer: "<b>Sie sehen einen klickbaren Prototyp gratis</b>, bevor Sie etwas bezahlen.",
      cta: "Ihre Idee besprechen",
      items: [
        { icon: "car", title: "Probefahrt-App für Garagen", text: "Fahrzeug und Fahrer erfassen, die PLZ füllt den Ort automatisch, Unterschrift mit dem Finger, fertiges Formular zum Drucken – in 2 Minuten statt auf Papier." },
        { icon: "shirt", title: "App für Wäschereien", text: "Tägliche Lieferungen pro Kunde in Kilo und Stück erfassen, Lieferschein drucken, Monatsabrechnung pro Kunde als Excel – auf Deutsch und Englisch, auch offline." },
        { icon: "box", title: "Bestell- & Liefer-App", text: "Bestellungen, Lager, Fahrer und Bargeld an einem Ort. Unser eigenes Produkt Talabiyye, live im Libanon." }
      ]
    },

    process: {
      tag: "Ablauf",
      heading: "So einfach geht's",
      steps: [
        { n: "1", title: "Kurzes Gespräch", text: "15 Minuten per Telefon oder Video: Was machen Sie, wen wollen Sie erreichen?" },
        { n: "2", title: "Gratis-Entwurf", text: "Wir gestalten Ihre Startseite und zeigen sie Ihnen. Gefällt sie Ihnen nicht, zahlen Sie nichts." },
        { n: "3", title: "Anzahlung & Umsetzung", text: "Mit 50 % Anzahlung bauen wir die ganze Website in allen Sprachen. Sie geben Feedback in 2 Runden." },
        { n: "4", title: "Online", text: "Wir schalten die Website auf Ihrer Domain auf. Erst dann ist der Rest fällig." }
      ]
    },

    why: {
      tag: "Warum Pixelbuild",
      heading: "Gebaut für KMU in der Schweiz",
      items: [
        { icon: "lang", title: "Vier Sprachen inklusive", text: "Deutsch, Französisch, Italienisch und Englisch ohne Aufpreis – so erreichen Sie Kunden in der ganzen Schweiz." },
        { icon: "app", title: "Läuft auf jedem Handy", text: "Unsere Apps brauchen keinen App Store: Link öffnen, fertig. Auf Wunsch funktionieren sie auch ohne Internet." },
        { icon: "money", title: "Klare Preise in CHF", text: "Endpreise, schriftlich und von Anfang an. Keine versteckten Kosten, keine MWST." },
        { icon: "people", title: "Eine Ansprechperson", text: "Sie sprechen vom ersten Gespräch bis zur letzten Anpassung mit derselben Person – kein Callcenter. Und wir antworten." }
      ]
    },

    about: {
      tag: "Über uns",
      heading: "Wer wir sind",
      text: "Pixelbuild baut und verbessert praktische Software für Läden und kleine Unternehmen: Websites, Apps und interne Systeme. Unser Hintergrund ist Software für Banken und Fintech, wo jede Zahl stimmen muss. Wir sprechen mit Ihnen in klarer Sprache und begleiten Sie vom ersten Gespräch bis zur letzten Anpassung."
    },

    faq: {
      tag: "Fragen",
      heading: "Häufige Fragen",
      items: [
        ["Was, wenn mir der Entwurf nicht gefällt?", "Dann zahlen Sie nichts. Der Entwurf Ihrer Startseite ist gratis und unverbindlich."],
        ["Wer schreibt die Texte?", "Wir – nach einem kurzen Gespräch mit Ihnen. Sie prüfen alles und geben die Texte frei."],
        ["Sind die Übersetzungen gut?", "Wir übersetzen sorgfältig in alle vier Sprachen. Lassen Sie die Sprachen, die Sie gut kennen, vor dem Start kurz gegenlesen – Sie geben die Texte frei."],
        ["Gehört mir die Website?", "Ja. Die Domain läuft auf Ihren Namen, und Sie können die Website jederzeit selbst übernehmen."],
        ["Wie bezahle ich?", "Per Rechnung und Banküberweisung: 50 % nach Freigabe des Entwurfs, 50 % bei der Aufschaltung."],
        ["Wie schnell geht es?", "Den Entwurf sehen Sie meist innert 2–3 Arbeitstagen, die fertige Website steht nach rund 7 Tagen – sobald Ihre Bilder und Angaben da sind."],
        ["Was kostet es danach?", "Nichts, wenn Sie die Website selbst übernehmen. Mit Betreuung CHF 39 oder 79 pro Monat. Einzelne Änderungen ohne Abo CHF 110 pro Stunde."]
      ]
    },

    contact: {
      tag: "Kontakt",
      heading: "Gratis-Entwurf anfragen",
      text: "Schreiben Sie uns kurz, was Sie machen. Wir melden uns innert 1 Arbeitstag.",
      quick: { title: "Lieber per WhatsApp?", text: "Schreiben Sie uns auf WhatsApp – wir melden uns rasch." },
      tabsLabel: "Formular wählen",
      sending: "Wird gesendet …",
      success: "Danke! Wir melden uns innert 1 Arbeitstag.",
      error: `Das hat leider nicht geklappt. Schreiben Sie uns direkt an ${mailLink}.`,
      privacy: "Mit dem Absenden akzeptieren Sie unsere <a href=\"legal.html?lang=de\">Datenschutzerklärung</a>.",
      forms: {
        build: {
          tab: "Website, Shop oder App",
          intro: "Eine neue Website, ein Onlineshop, eine App – oder eine bessere Version von dem, was Sie schon haben.",
          subject: "Anfrage Schweiz — Website / Shop / App",
          submit: "Anfrage senden",
          fields: [
            { name: "name", label: "Name", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Firma", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-Mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Telefon (optional)", type: "tel", half: true, autocomplete: "tel" },
            { name: "need", label: "Was brauchen Sie?", type: "select", values: NEEDS,
              options: ["Website Basic", "Website Business", "Onlineshop (Shopify)", "Individueller Shop", "Interne App", "Noch unsicher"] },
            { name: "message", label: "Nachricht (optional)", type: "textarea" }
          ]
        },
        fix: {
          tab: "Verbessern / automatisieren",
          intro: "Etwas funktioniert nicht, ist veraltet oder kostet Sie zu viel Zeit?",
          subject: "Anfrage Schweiz — Verbessern / automatisieren",
          submit: "Anfrage senden",
          fields: [
            { name: "name", label: "Name", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Firma", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-Mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Telefon (optional)", type: "tel", half: true, autocomplete: "tel" },
            { name: "topic", label: "Was betrifft es?", type: "select", required: true, half: true,
              options: ["Eine Website", "Eine App oder ein System", "Excel oder Papier", "Programme, die zusammenarbeiten sollten", "Etwas anderes"] },
            { name: "urgency", label: "Wie dringend ist es?", type: "select", half: true,
              options: ["Es funktioniert gerade nicht", "In den nächsten Wochen", "Nur eine Frage"] },
            { name: "message", label: "Was ist das Problem, oder was kostet Sie Zeit?", type: "textarea", required: true }
          ]
        }
      }
    },

    footer: {
      copy: "© {year} Pixelbuild · Wohlenschwil AG",
      legal: "Impressum & Datenschutz"
    }
  },

  fr: {
    langLabel: "FR",
    langName: "Français",
    htmlLang: "fr-CH",
    meta: {
      title: "Pixelbuild | Sites web, applications et systèmes internes pour PME",
      description: "Sites web, applications et systèmes internes pour les petites entreprises en Suisse. Sites web dès CHF 599, en allemand, en français, en italien et en anglais. Applications pour vos processus internes dès CHF 2'900. Découvrez d’abord gratuitement une maquette."
    },
    nav: [["#demos", "Démos"], ["#services", "Prestations"], ["#prices", "Tarifs"], ["#apps", "Applications"], ["#process", "Déroulement"], ["#faq", "Questions"], ["#contact", "Contact"]],
    langSwitch: { aria: "Choisir la langue" },
    call: { label: "Écrire sur WhatsApp", href: wa("Bonjour ! J’ai vu votre site web et j’ai une question concernant mon entreprise."), style: "whatsapp" },

    demos: "Démos interactives",
    sera: {
      tag: "SERA · Démo interactive",
      heading: "Dîner au-dessus de Beyrouth",
      text: "Faites glisser le soleil pour choisir l’heure du dîner. Choisissez une table avec vue sur la mer et enregistrez une invitation personnalisée.",
      action: "Essayer SERA"
    },
    freshfold: {
      tag: "FreshFold · Démo interactive",
      heading: "Gérez une blanchisserie le temps d’une journée",
      text: "Réservez un enlèvement en tant que client. Passez ensuite à l’espace de gestion pour attribuer un chauffeur, suivre le lavage et enregistrer un paiement.",
      action: "Essayer FreshFold"
    },
    hero: {
      title: "Des sites web, des applications et des systèmes internes pour",
      accent: "votre PME.",
      text: "Des sites web modernes en 7 jours, en quatre langues. Et des applications simples qui remplacent le papier, les fichiers Excel et les échanges désordonnés sur WhatsApp – pour les salons de coiffure, les cafés, les artisans, les cabinets, les garages et les commerces.",
      location: "Sites web, applications et systèmes internes pour les PME en Suisse",
      prices: "<span>Sites web dès <b>CHF 599</b></span><span>Applications dès <b>CHF 2'900</b></span>",
      start: "Demander une maquette gratuite",
      talk: "Maquette gratuite",
      menu: "Menu",
      demo: {
        title: "Aperçu de l’activité",
        sample: "Démo",
        metric: "Chiffre d’affaires",
        range: "Période en jours",
        unit: "j",
        sales: "Commandes",
        people: "Clients",
        order: "Nouvelle commande",
        city: "Lausanne",
        paid: "Paiement reçu",
        now: "À l’instant",
        days: ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"]
      },
      offer: "<b>Découvrez d’abord gratuitement une maquette ou un prototype.</b> Vous ne payez que si le résultat vous plaît."
    },

    wizard: {
      open: "M’aider à choisir",
      banner: "Vous ne savez pas quel formulaire choisir ? Nous vous aidons.",
      close: "Fermer",
      back: "← Retour",
      next: "Suivant →",
      stepLabel: "Étape {n} sur {total}",
      category: { q: "Que recherchez-vous ?", hint: "Choisissez une option." },
      details: { q: "Que doit-il permettre de faire ?", hint: "Choisissez tout ce qui s’applique." },
      timing: { q: "Pour quand en avez-vous besoin ?", hint: "Vous ne savez pas encore ? Passez à l’étape suivante." },
      contact: { q: "Presque terminé : comment pouvons-nous vous joindre ?", summary: "Votre demande", name: "Votre nom", email: "E-mail", phone: "Téléphone ou WhatsApp (facultatif)", note: "Autre chose ? (facultatif)", send: "Envoyer la demande", whatsapp: "Ou l’envoyer sur WhatsApp" },
      categories: [
        { id: "website", title: "Site web", text: "Être trouvé en ligne et gagner des clients",
          details: ["Une page qui présente mon entreprise", "En plusieurs langues", "Rendez-vous et réservations", "Carte ou catalogue de produits"] },
        { id: "shop", title: "Boutique en ligne", text: "Vendre vos produits en ligne",
          details: ["Boutique sur Shopify", "Paiement par TWINT et par carte", "Envois avec la Poste", "Processus propres ou tarifs B2B"] },
        { id: "app", title: "Application", text: "Pour votre équipe ou vos clients",
          details: ["Pour mon équipe : saisir commandes, stock ou livraisons", "Pour mes clients : commander ou réserver", "Formulaires avec signature au lieu du papier", "Fonctionne aussi sans internet"] },
        { id: "system", title: "Système interne", text: "Commandes, stock et équipe au même endroit",
          details: ["Stock et inventaire", "Commandes et livraisons", "Clients et suivi", "Équipe, horaires et tâches", "Tableau de bord et rapports"] },
        { id: "billing", title: "Factures", text: "Factures, justificatifs et montants ouverts",
          details: ["Factures QR", "Suivi des factures ouvertes", "Décompte mensuel par client", "Export pour la fiduciaire"] },
        { id: "fix", title: "Améliorer ou automatiser", text: "Quelque chose ne fonctionne pas bien",
          details: ["Mon site web est lent ou dépassé", "Mon application a des problèmes", "Mon fichier Excel est devenu ingérable", "Automatiser un travail répétitif", "Connecter des programmes qui ne communiquent pas"] }
      ],
      timeline: ["Dès que possible", "D’ici 1 à 3 mois", "Pas d’urgence"],
      subject: "Geführte Anfrage — Pixelbuild Schweiz",
      required: "Merci d’indiquer votre nom et votre adresse e-mail.",
      sending: "Envoi en cours…",
      done: { title: "Merci ! 🎉", text: "Nous vous répondons dans un délai d’un jour ouvrable.", close: "Terminé" },
      error: "L’envoi a échoué. Réessayez ou envoyez votre demande sur WhatsApp.",
      wa: { intro: "Bonjour ! J’ai utilisé l’assistant de votre site web.", category: "Je recherche", details: "Détails", timeline: "Délai", name: "Nom", note: "Remarque" }
    },

    services: {
      tag: "Prestations",
      heading: "Ce que nous créons pour votre PME",
      paths: [
        { id: "website", title: "Sites web", lead: "Des sites web modernes en quatre langues, en ligne en 7 jours.", price: "dès CHF 599" },
        { id: "app", title: "Applications et systèmes internes", lead: "Des applications simples qui remplacent le papier, les fichiers Excel et le désordre sur WhatsApp.", price: "dès CHF 2'900" },
        { id: "shop", title: "Boutiques en ligne", lead: "Votre boutique Shopify avec TWINT et cartes, prête à vendre.", price: "dès CHF 1'290" }
      ]
    },

    pricing: {
      tag: "Tarifs",
      heading: "Des prix clairs, sans surprise.",
      note: "Tous les prix indiqués sont des prix finaux en CHF. Nous ne facturons pas de TVA, car nous n’y sommes pas assujettis. Vous payez directement le nom de domaine et les éventuels abonnements aux plateformes.",
      from: "dès",
      popular: "Populaire",
      plans: [
        { name: "Site Basic", price: "599", desc: "Une présence professionnelle pour votre commerce.",
          items: ["Jusqu'à 5 pages", "Allemand, français, italien, anglais", "Textes rédigés avec vous", "Formulaire de contact et carte Google Maps", "Mentions légales et protection des données", "Optimisé pour les smartphones", "2 séries de corrections", "En ligne en 7 jours"],
          cta: "Demander une maquette gratuite", pick: "basic" },
        { name: "Site Business", price: "990", exact: true, popular: true, desc: "Pour les entreprises qui souhaitent présenter leur activité plus en détail.",
          items: ["Jusqu'à 10 pages", "Tout ce qui est inclus dans l’offre Basic", "Design plus personnalisé", "Rubrique actualités ou blog", "Formulaire pour prendre rendez-vous ou envoyer une demande", "Configuration de votre fiche d’établissement Google"],
          cta: "Demander une maquette gratuite", pick: "business" },
        { name: "Boutique en ligne", price: "1'290", desc: "Votre boutique sur Shopify, prête à vendre.",
          items: ["Design adapté à votre marque", "Paiement par TWINT et par carte de crédit", "Configuration des envois avec la Poste et des paramètres de TVA", "Jusqu’à 20 produits avec des textes en 4 langues", "Pages consacrées aux conditions générales et à la protection des données", "30 minutes pour prendre en main votre boutique"],
          small: "L’abonnement Shopify coûte environ CHF 30 à 40 par mois. Vous le payez directement à Shopify.",
          cta: "Demander une boutique", pick: "shop" },
        { name: "Boutique sur mesure", price: "5'900", desc: "Quand Shopify ne suffit plus pour gérer vos propres processus, vos tarifs B2B, vos livraisons ou les connexions à d’autres systèmes.",
          items: ["Développée sur mesure", "Paiement par TWINT et par carte via un prestataire de services de paiement sécurisé", "Espace d’administration pour gérer les produits et les commandes", "4 langues"],
          small: "Maintenance des boutiques sur mesure dès CHF 99 par mois.",
          cta: "Parler du projet", pick: "custom" }
      ]
    },

    care: {
      tag: "Après la mise en ligne",
      heading: "Maintenance ou gestion du site par vos soins",
      text: "Le premier mois de maintenance est compris dans le prix de chaque site. Ensuite, vous décidez.",
      perMonth: "par mois",
      plans: [
        { name: "Care Basic", price: "39", items: ["Hébergement et certificat SSL", "Sécurité et sauvegardes", "Mises à jour techniques"] },
        { name: "Care Plus", price: "79", items: ["Tout ce qui est inclus dans l’offre Care Basic", "Jusqu’à 1 heure de modifications par mois (prix, horaires, photos…)", "Réponse dans un délai d’un jour ouvrable"] }
      ],
      self: { title: "Sans abonnement", text: "Nous transférons le site sur votre propre compte. Les modifications ultérieures sont facturées CHF 110 de l’heure." }
    },

    apps: {
      tag: "Applications",
      heading: "Applications et systèmes internes pour votre entreprise",
      text: "Fini le papier, les fichiers Excel et les échanges désordonnés sur WhatsApp. Nous créons des applications simples pour vos processus internes. Elles s’utilisent sur n’importe quel smartphone, sans passer par une boutique d’applications.",
      price: "dès <b>CHF 2'900</b> · maintenance dès CHF 99 par mois",
      offer: "<b>Testez gratuitement un prototype cliquable</b> avant de payer quoi que ce soit.",
      cta: "Parler de votre idée",
      items: [
        { icon: "car", title: "Application de gestion des essais de véhicules pour les garages", text: "Saisissez les informations sur le véhicule et le conducteur. La localité s’affiche automatiquement à partir du NPA. Le conducteur signe du doigt à l’écran. En 2 minutes, le formulaire est prêt à imprimer, sans avoir à le remplir sur papier." },
        { icon: "shirt", title: "Application pour les blanchisseries", text: "Pour chaque client, enregistrez les livraisons du jour en kilos et en nombre de pièces, imprimez le bon de livraison et établissez le décompte mensuel au format Excel. L’application fonctionne en allemand et en anglais, même hors ligne." },
        { icon: "box", title: "Application de gestion des commandes et des livraisons", text: "Suivez les commandes, le stock, les livreurs et les encaissements en espèces au même endroit. Talabiyye est notre propre application, en ligne au Liban." }
      ]
    },

    process: {
      tag: "Déroulement",
      heading: "Comment ça se passe ?",
      steps: [
        { n: "1", title: "Court entretien", text: "En 15 minutes, par téléphone ou en visioconférence, nous faisons le point sur votre activité et le public que vous souhaitez toucher." },
        { n: "2", title: "Maquette gratuite", text: "Nous concevons votre page d'accueil et vous la montrons. Si elle ne vous plaît pas, vous ne payez rien." },
        { n: "3", title: "Acompte et réalisation du site", text: "Après le versement d’un acompte de 50 %, nous réalisons l’ensemble du site dans les quatre langues. Vous pouvez nous transmettre vos remarques lors de deux séries de corrections." },
        { n: "4", title: "En ligne", text: "Nous mettons le site en ligne sur votre domaine. Le solde n'est dû qu'à ce moment-là." }
      ]
    },

    why: {
      tag: "Pourquoi Pixelbuild",
      heading: "Conçu pour les PME en Suisse",
      items: [
        { icon: "lang", title: "Quatre langues incluses", text: "Allemand, français, italien et anglais sans supplément : vous touchez des clients dans toute la Suisse." },
        { icon: "app", title: "Fonctionne sur tous les smartphones", text: "Nos applications ne passent pas par une boutique d’applications : il suffit d’ouvrir un lien. Sur demande, elles fonctionnent aussi sans internet." },
        { icon: "money", title: "Des prix clairs en CHF", text: "Des prix finaux, par écrit et dès le départ. Pas de frais cachés, pas de TVA." },
        { icon: "people", title: "Un seul interlocuteur", text: "Du premier entretien à la dernière modification, vous parlez à la même personne, pas à un centre d’appels. Et nous vous répondons." }
      ]
    },

    about: {
      tag: "À propos",
      heading: "Qui sommes-nous ?",
      text: "Pixelbuild conçoit et améliore des logiciels pratiques pour les commerces et les petites entreprises : sites web, applications et systèmes internes. Nous venons du monde des logiciels bancaires et fintech, où chaque chiffre doit être juste. Nous vous parlons dans un langage clair et vous accompagnons du premier entretien à la dernière modification."
    },

    faq: {
      tag: "Questions",
      heading: "Questions fréquentes",
      items: [
        ["Et si la maquette ne me plaît pas ?", "Vous ne payez rien. La maquette de votre page d’accueil est gratuite et sans engagement."],
        ["Qui rédige les textes ?", "Nous, après un court entretien avec vous. Vous relisez tout et validez les textes."],
        ["Comment assurez-vous la qualité des traductions ?", "Nous préparons avec soin les textes dans les quatre langues. Avant la mise en ligne, relisez les versions dans les langues que vous maîtrisez. C’est vous qui validez les textes."],
        ["Le site m'appartient-il ?", "Oui. Le nom de domaine est à votre nom, et vous pouvez reprendre le site à tout moment."],
        ["Comment payer ?", "Sur facture, par virement bancaire. Vous payez 50 % après validation de la maquette et 50 % à la mise en ligne."],
        ["Combien de temps faut-il ?", "Dès réception de vos photos et de vos informations, comptez en général 2 à 3 jours ouvrables pour voir la maquette et environ 7 jours pour que le site complet soit prêt."],
        ["Combien cela coûte-t-il ensuite ?", "Rien si vous gérez vous-même le site. La maintenance coûte CHF 39 ou CHF 79 par mois, selon l’offre. Sans abonnement, les modifications ponctuelles sont facturées CHF 110 de l’heure."]
      ]
    },

    contact: {
      tag: "Contact",
      heading: "Demander une maquette gratuite",
      text: "Décrivez-nous brièvement votre activité. Nous vous répondons dans un délai d’un jour ouvrable.",
      quick: { title: "Plutôt par WhatsApp ?", text: "Écrivez-nous sur WhatsApp, nous vous répondons rapidement." },
      tabsLabel: "Choisir un formulaire",
      sending: "Envoi en cours…",
      success: "Merci ! Nous vous répondons dans un délai d’un jour ouvrable.",
      error: `L’envoi a échoué. Écrivez-nous directement à ${mailLink}.`,
      privacy: "En envoyant ce formulaire, vous acceptez notre <a href=\"legal.html?lang=fr\">déclaration de protection des données</a>.",
      forms: {
        build: {
          tab: "Site, boutique ou application",
          intro: "Un nouveau site web, une boutique en ligne, une application ou une meilleure version de ce que vous avez déjà.",
          subject: "Anfrage Schweiz — Website / Shop / App",
          submit: "Envoyer la demande",
          fields: [
            { name: "name", label: "Nom", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Entreprise", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Téléphone (facultatif)", type: "tel", half: true, autocomplete: "tel" },
            { name: "need", label: "De quoi avez-vous besoin ?", type: "select", values: NEEDS,
              options: ["Site Basic", "Site Business", "Boutique en ligne (Shopify)", "Boutique sur mesure", "Application interne", "Je ne sais pas encore"] },
            { name: "message", label: "Message (facultatif)", type: "textarea" }
          ]
        },
        fix: {
          tab: "Améliorer / automatiser",
          intro: "Quelque chose ne fonctionne pas, est dépassé ou vous fait perdre du temps ?",
          subject: "Anfrage Schweiz — Verbessern / automatisieren",
          submit: "Envoyer la demande",
          fields: [
            { name: "name", label: "Nom", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Entreprise", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Téléphone (facultatif)", type: "tel", half: true, autocomplete: "tel" },
            { name: "topic", label: "De quoi s’agit-il ?", type: "select", required: true, half: true,
              options: ["Un site web", "Une application ou un système", "Excel ou du papier", "Des programmes qui devraient fonctionner ensemble", "Autre chose"] },
            { name: "urgency", label: "Est-ce urgent ?", type: "select", half: true,
              options: ["Cela ne fonctionne plus", "Dans les prochaines semaines", "Simple question"] },
            { name: "message", label: "Quel est le problème ou qu’est-ce qui vous fait perdre du temps ?", type: "textarea", required: true }
          ]
        }
      }
    },

    footer: {
      copy: "© {year} Pixelbuild · Wohlenschwil (AG)",
      legal: "Mentions légales et protection des données"
    }
  },

  it: {
    langLabel: "IT",
    langName: "Italiano",
    htmlLang: "it-CH",
    meta: {
      title: "Pixelbuild | Siti web, app e sistemi interni per PMI",
      description: "Siti web, app e sistemi interni per le piccole imprese in Svizzera. Siti web da CHF 599 in tedesco, francese, italiano e inglese. App per i processi interni da CHF 2'900. Prima può vedere gratuitamente una bozza."
    },
    nav: [["#demos", "Demo"], ["#services", "Servizi"], ["#prices", "Prezzi"], ["#apps", "App"], ["#process", "Come funziona"], ["#faq", "Domande"], ["#contact", "Contatti"]],
    langSwitch: { aria: "Scegliere la lingua" },
    call: { label: "Ci scriva su WhatsApp", href: wa("Buongiorno! Ho visto il vostro sito web e ho una domanda per la mia attività."), style: "whatsapp" },

    demos: "Demo interattive",
    sera: {
      tag: "SERA · Demo interattiva",
      heading: "Cena sopra Beirut",
      text: "Trascini il sole per scegliere l’ora della cena. Scelga un tavolo con vista sul mare e salvi un invito personalizzato.",
      action: "Provi SERA"
    },
    freshfold: {
      tag: "FreshFold · Demo interattiva",
      heading: "Gestisca una lavanderia per un giorno",
      text: "Prenoti un ritiro come cliente. Poi passi all’area gestione per assegnare un autista, seguire il lavaggio e registrare un pagamento.",
      action: "Provi FreshFold"
    },
    hero: {
      title: "Siti web, app e sistemi interni per",
      accent: "la sua PMI.",
      text: "Siti web moderni in 7 giorni, in quattro lingue. E app semplici che sostituiscono i moduli cartacei, i fogli Excel e la confusione su WhatsApp – per parrucchieri, bar, artigiani, studi professionali, autorimesse e negozi.",
      location: "Siti web, app e sistemi interni per PMI in Svizzera",
      prices: "<span>Siti web da <b>CHF 599</b></span><span>App da <b>CHF 2'900</b></span>",
      start: "Richieda una bozza gratuita",
      talk: "Bozza gratuita",
      menu: "Menu",
      demo: {
        title: "Panoramica dell’attività",
        sample: "Demo",
        metric: "Fatturato",
        range: "Periodo in giorni",
        unit: "g",
        sales: "Ordini",
        people: "Clienti",
        order: "Nuovo ordine",
        city: "Lugano",
        paid: "Pagamento ricevuto",
        now: "Proprio ora",
        days: ["Lu", "Ma", "Me", "Gi", "Ve", "Sa", "Do"]
      },
      offer: "<b>Prima può vedere gratuitamente una bozza o un prototipo.</b> Paga solo se il risultato le piace."
    },

    wizard: {
      open: "Mi aiuti a scegliere",
      banner: "Non sa quale modulo scegliere? La aiutiamo noi.",
      close: "Chiudi",
      back: "← Indietro",
      next: "Avanti →",
      stepLabel: "Passo {n} di {total}",
      category: { q: "Che cosa cerca?", hint: "Scelga un’opzione." },
      details: { q: "Che cosa deve fare?", hint: "Scelga tutto ciò che fa al caso suo." },
      timing: { q: "Entro quando le serve?", hint: "Non lo sa ancora? Prosegua pure." },
      contact: { q: "Quasi fatto: come possiamo contattarla?", summary: "La sua richiesta", name: "Il suo nome", email: "E-mail", phone: "Telefono o WhatsApp (facoltativo)", note: "Altro? (facoltativo)", send: "Invii la richiesta", whatsapp: "Oppure la invii su WhatsApp" },
      categories: [
        { id: "website", title: "Sito web", text: "Farsi trovare online e acquisire clienti",
          details: ["Una pagina che presenta la mia attività", "In più lingue", "Appuntamenti e prenotazioni", "Menù o catalogo prodotti"] },
        { id: "shop", title: "Negozio online", text: "Vendere i suoi prodotti online",
          details: ["Negozio su Shopify", "Pagamenti con TWINT e carta", "Spedizioni con la Posta", "Processi propri o prezzi B2B"] },
        { id: "app", title: "App", text: "Per il suo team o i suoi clienti",
          details: ["Per il mio team: registrare ordini, scorte o consegne", "Per i miei clienti: ordinare o prenotare", "Moduli con firma invece della carta", "Funziona anche senza internet"] },
        { id: "system", title: "Sistema interno", text: "Ordini, scorte e team in un unico posto",
          details: ["Scorte e inventario", "Ordini e consegne", "Clienti e follow-up", "Team, turni e compiti", "Dashboard e report"] },
        { id: "billing", title: "Fatture", text: "Fatture, ricevute e importi aperti",
          details: ["Fatture QR", "Controllo delle fatture aperte", "Conteggio mensile per cliente", "Esportazione per il fiduciario"] },
        { id: "fix", title: "Migliorare o automatizzare", text: "Qualcosa non funziona bene",
          details: ["Il mio sito è lento o superato", "La mia app ha problemi", "Il mio Excel è fuori controllo", "Automatizzare un lavoro ripetitivo", "Collegare programmi che non comunicano"] }
      ],
      timeline: ["Il prima possibile", "Entro 1–3 mesi", "Nessuna fretta"],
      subject: "Geführte Anfrage — Pixelbuild Schweiz",
      required: "Inserisca il suo nome e il suo indirizzo e-mail.",
      sending: "Invio in corso…",
      done: { title: "Grazie! 🎉", text: "Le rispondiamo entro 1 giorno lavorativo.", close: "Fatto" },
      error: "L’invio non è riuscito. Riprovi o invii la richiesta su WhatsApp.",
      wa: { intro: "Buongiorno! Ho usato l’assistente sul vostro sito web.", category: "Cerco", details: "Dettagli", timeline: "Tempi", name: "Nome", note: "Nota" }
    },

    services: {
      tag: "Servizi",
      heading: "Cosa realizziamo per la sua PMI",
      paths: [
        { id: "website", title: "Siti web", lead: "Siti web moderni in quattro lingue, online in 7 giorni.", price: "da CHF 599" },
        { id: "app", title: "App e sistemi interni", lead: "App semplici che sostituiscono carta, Excel e il caos su WhatsApp.", price: "da CHF 2'900" },
        { id: "shop", title: "Negozi online", lead: "Il suo negozio Shopify con TWINT e carte, pronto per la vendita.", price: "da CHF 1'290" }
      ]
    },

    pricing: {
      tag: "Prezzi",
      heading: "Prezzi chiari. Nessuna sorpresa.",
      note: "I prezzi indicati sono finali ed espressi in CHF. Non addebitiamo l’IVA perché non vi siamo assoggettati. Il nome di dominio e gli eventuali abbonamenti alla piattaforma sono a suo carico e li paga direttamente ai fornitori.",
      from: "da",
      popular: "Popolare",
      plans: [
        { name: "Sito Basic", price: "599", desc: "Una presenza professionale per la sua attività.",
          items: ["Fino a 5 pagine", "Tedesco, francese, italiano, inglese", "Testi scritti in collaborazione con lei", "Modulo di contatto e mappa di Google Maps", "Note legali e protezione dei dati", "Ottimizzato per smartphone", "2 cicli di revisione", "Online in 7 giorni"],
          cta: "Richieda una bozza gratuita", pick: "basic" },
        { name: "Sito Business", price: "990", exact: true, popular: true, desc: "Per le aziende che desiderano presentare la propria attività più in dettaglio.",
          items: ["Fino a 10 pagine", "Tutto il pacchetto Basic", "Design più personalizzato", "Sezione novità o blog", "Modulo per appuntamenti o richieste", "Configurazione del profilo dell’attività su Google"],
          cta: "Richieda una bozza gratuita", pick: "business" },
        { name: "Negozio online", price: "1'290", desc: "Il suo negozio Shopify, pronto per la vendita.",
          items: ["Design adattato al suo marchio", "Pagamenti con TWINT e carte di credito", "Configurazione delle spedizioni con la Posta e delle impostazioni IVA", "Fino a 20 prodotti con testi in 4 lingue", "Pagine dedicate alle condizioni generali e alla protezione dei dati", "30 minuti per imparare a gestire il negozio"],
          small: "L’abbonamento a Shopify costa circa CHF 30–40 al mese. Lo paga direttamente a Shopify.",
          cta: "Richieda un negozio online", pick: "shop" },
        { name: "Negozio su misura", price: "5'900", desc: "Quando Shopify non basta per gestire i suoi processi aziendali, i prezzi B2B, le consegne o i collegamenti con altri sistemi.",
          items: ["Sviluppato su misura", "Pagamenti con TWINT e carte tramite un fornitore di servizi di pagamento sicuro", "Area di gestione dei prodotti e degli ordini", "4 lingue"],
          small: "Assistenza per i negozi su misura a partire da CHF 99 al mese.",
          cta: "Ci parli del suo progetto", pick: "custom" }
      ]
    },

    care: {
      tag: "Dopo il lancio",
      heading: "Assistenza o gestione autonoma del sito",
      text: "Il primo mese di assistenza è compreso nel prezzo di ogni sito. Poi decide lei.",
      perMonth: "al mese",
      plans: [
        { name: "Care Basic", price: "39", items: ["Hosting e certificato SSL", "Sicurezza e backup", "Aggiornamenti tecnici"] },
        { name: "Care Plus", price: "79", items: ["Tutto il pacchetto Care Basic", "Fino a un’ora di modifiche al mese (prezzi, orari, foto…)", "Risposta entro 1 giorno lavorativo"] }
      ],
      self: { title: "Senza abbonamento", text: "Trasferiamo il sito sul suo account. Le modifiche successive costano CHF 110 all’ora." }
    },

    apps: {
      tag: "App",
      heading: "App e sistemi interni per la sua azienda",
      text: "Basta con i moduli cartacei, i fogli Excel e la confusione su WhatsApp. Realizziamo app semplici per i suoi processi interni. Può usarle su qualsiasi smartphone senza passare da uno store.",
      price: "da <b>CHF 2'900</b> · assistenza da CHF 99 al mese",
      offer: "<b>Può provare gratuitamente un prototipo cliccabile</b> prima di pagare.",
      cta: "Ci parli della sua idea",
      items: [
        { icon: "car", title: "App per la gestione delle prove su strada nelle autorimesse", text: "Inserisca i dati del veicolo e del conducente. La località compare automaticamente in base al NPA. Il conducente firma con il dito sullo schermo. In 2 minuti il modulo è pronto da stampare, senza doverlo compilare su carta." },
        { icon: "shirt", title: "App per lavanderie", text: "Per ogni cliente può registrare le consegne giornaliere in chili e in numero di pezzi, stampare il bollettino di consegna e preparare il conteggio mensile in formato Excel. L’app è disponibile in tedesco e in inglese e funziona anche offline." },
        { icon: "box", title: "App per la gestione degli ordini e delle consegne", text: "Ordini, scorte, addetti alle consegne e incassi in contanti in un’unica app. Talabiyye è una nostra applicazione, online in Libano." }
      ]
    },

    process: {
      tag: "Come funziona",
      heading: "Come funziona",
      steps: [
        { n: "1", title: "Breve colloquio", text: "In 15 minuti, al telefono o in videochiamata, parliamo della sua attività e del pubblico che desidera raggiungere." },
        { n: "2", title: "Bozza gratuita", text: "Creiamo la sua pagina iniziale e gliela mostriamo. Se non le piace, non paga nulla." },
        { n: "3", title: "Acconto e realizzazione del sito", text: "Dopo il versamento di un acconto del 50 %, realizziamo l’intero sito nelle quattro lingue. Può comunicarci le sue osservazioni in due cicli di revisione." },
        { n: "4", title: "Online", text: "Pubblichiamo il sito sul suo dominio. Il saldo è dovuto solo a quel punto." }
      ]
    },

    why: {
      tag: "Perché Pixelbuild",
      heading: "Pensato per le PMI in Svizzera",
      items: [
        { icon: "lang", title: "Quattro lingue incluse", text: "Tedesco, francese, italiano e inglese senza costi aggiuntivi: raggiunge clienti in tutta la Svizzera." },
        { icon: "app", title: "Funziona su ogni smartphone", text: "Le nostre app non passano da uno store: basta aprire un link. Su richiesta funzionano anche senza internet." },
        { icon: "money", title: "Prezzi chiari in CHF", text: "Prezzi finali, per iscritto e fin dall’inizio. Nessun costo nascosto, niente IVA." },
        { icon: "people", title: "Un solo interlocutore", text: "Dal primo colloquio all’ultima modifica parla sempre con la stessa persona, non con un call center. E le rispondiamo." }
      ]
    },

    about: {
      tag: "Su di noi",
      heading: "Chi siamo",
      text: "Pixelbuild realizza e migliora software pratici per negozi e piccole imprese: siti web, app e sistemi interni. Veniamo dal mondo del software per banche e fintech, dove ogni cifra deve essere corretta. Le parliamo in modo chiaro e la accompagniamo dal primo colloquio all’ultima modifica."
    },

    faq: {
      tag: "Domande",
      heading: "Domande frequenti",
      items: [
        ["E se la bozza non mi piace?", "Non paga nulla. La bozza della sua pagina iniziale è gratuita e senza impegno."],
        ["Chi scrive i testi?", "Li scriviamo noi dopo un breve colloquio con lei. Può poi rileggere e approvare tutti i testi."],
        ["Come garantite la qualità delle traduzioni?", "Prepariamo con cura i testi in tutte e quattro le lingue. Prima della pubblicazione, rilegga le versioni nelle lingue che conosce bene. L’approvazione finale dei testi spetta a lei."],
        ["Il sito è mio?", "Sì. Il dominio è intestato a lei e può assumere la gestione del sito in qualsiasi momento."],
        ["Come pago?", "Il pagamento avviene su fattura, tramite bonifico bancario. Versa il 50 % dopo aver approvato la bozza e il restante 50 % alla pubblicazione del sito."],
        ["Quanto tempo ci vuole?", "Una volta ricevute le sue foto e le informazioni necessarie, di solito le mostriamo la bozza entro 2–3 giorni lavorativi. Il sito completo è pronto in circa 7 giorni dalla ricezione del materiale."],
        ["Quali sono i costi dopo la pubblicazione?", "Nulla, se gestisce il sito in autonomia. L’assistenza costa CHF 39 o CHF 79 al mese, a seconda del pacchetto. Senza abbonamento, le singole modifiche costano CHF 110 all’ora."]
      ]
    },

    contact: {
      tag: "Contatti",
      heading: "Richieda una bozza gratuita",
      text: "Ci scriva brevemente di cosa si occupa. Le rispondiamo entro 1 giorno lavorativo.",
      quick: { title: "Preferisce WhatsApp?", text: "Ci scriva su WhatsApp, le rispondiamo rapidamente." },
      tabsLabel: "Scelga un modulo",
      sending: "Invio in corso…",
      success: "Grazie! Le rispondiamo entro 1 giorno lavorativo.",
      error: `L’invio non è riuscito. Ci scriva direttamente a ${mailLink}.`,
      privacy: "Inviando il modulo, accetta la nostra <a href=\"legal.html?lang=it\">dichiarazione sulla protezione dei dati</a>.",
      forms: {
        build: {
          tab: "Sito, negozio o app",
          intro: "Un nuovo sito web, un negozio online, un’app oppure una versione migliore di ciò che ha già.",
          subject: "Anfrage Schweiz — Website / Shop / App",
          submit: "Invii la richiesta",
          fields: [
            { name: "name", label: "Nome", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Azienda", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Telefono (facoltativo)", type: "tel", half: true, autocomplete: "tel" },
            { name: "need", label: "Di cosa ha bisogno?", type: "select", values: NEEDS,
              options: ["Sito Basic", "Sito Business", "Negozio online (Shopify)", "Negozio su misura", "App interna", "Non so ancora"] },
            { name: "message", label: "Messaggio (facoltativo)", type: "textarea" }
          ]
        },
        fix: {
          tab: "Migliorare / automatizzare",
          intro: "Qualcosa non funziona, è superato o le fa perdere tempo?",
          subject: "Anfrage Schweiz — Verbessern / automatisieren",
          submit: "Invii la richiesta",
          fields: [
            { name: "name", label: "Nome", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Azienda", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "E-mail", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Telefono (facoltativo)", type: "tel", half: true, autocomplete: "tel" },
            { name: "topic", label: "Di che cosa si tratta?", type: "select", required: true, half: true,
              options: ["Un sito web", "Un’app o un sistema", "Excel o carta", "Programmi che dovrebbero funzionare insieme", "Altro"] },
            { name: "urgency", label: "Quanto è urgente?", type: "select", half: true,
              options: ["Non funziona in questo momento", "Nelle prossime settimane", "Solo una domanda"] },
            { name: "message", label: "Qual è il problema o che cosa le fa perdere tempo?", type: "textarea", required: true }
          ]
        }
      }
    },

    footer: {
      copy: "© {year} Pixelbuild · Wohlenschwil (AG)",
      legal: "Note legali e protezione dei dati"
    }
  },

  en: {
    langLabel: "EN",
    langName: "English",
    htmlLang: "en",
    meta: {
      title: "Pixelbuild | Websites, apps and internal systems for small businesses",
      description: "Websites, apps and internal systems for small businesses in Switzerland. Websites from CHF 599 with German, French, Italian and English included. Apps for internal processes from CHF 2'900. See a draft for free first."
    },
    nav: [["#demos", "Demos"], ["#services", "Services"], ["#prices", "Prices"], ["#apps", "Apps"], ["#process", "How it works"], ["#faq", "FAQ"], ["#contact", "Contact"]],
    langSwitch: { aria: "Change language" },
    call: { label: "Message us on WhatsApp", href: wa("Hi! I saw your website and I have a question about my business."), style: "whatsapp" },

    demos: "Live demos",
    sera: {
      tag: "SERA · Interactive demo",
      heading: "Dinner above Beirut",
      text: "Drag the sun to choose your dinner time. Pick a rooftop table overlooking the sea and save a personalised invitation.",
      action: "Try SERA"
    },
    freshfold: {
      tag: "FreshFold · Interactive demo",
      heading: "Run a laundry for a day",
      text: "Book a pickup as a customer. Then switch to the owner’s dashboard to assign a driver, track the wash and record a payment.",
      action: "Try FreshFold"
    },
    hero: {
      title: "Websites, apps and internal systems for",
      accent: "your business.",
      text: "Modern websites in 7 days, in four languages. And simple apps that replace paper, Excel and WhatsApp chaos – for hairdressers, cafés, tradespeople, practices, garages and shops.",
      location: "Websites, apps and internal systems for small businesses in Switzerland",
      prices: "<span>Websites from <b>CHF 599</b></span><span>Apps from <b>CHF 2,900</b></span>",
      start: "Ask for a free draft",
      talk: "Free draft",
      menu: "Menu",
      demo: {
        title: "Business overview",
        sample: "Demo",
        metric: "Total sales",
        range: "Sales period in days",
        unit: "D",
        sales: "Orders",
        people: "Customers",
        order: "New order",
        city: "Zurich",
        paid: "Payment received",
        now: "Just now",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      },
      offer: "<b>See a draft or prototype for free first.</b> You only pay if you like it."
    },

    wizard: {
      open: "Help me choose",
      banner: "Not sure which form? Let us help you choose.",
      close: "Close",
      back: "← Back",
      next: "Next →",
      stepLabel: "Step {n} of {total}",
      category: { q: "What are you looking for?", hint: "Pick one." },
      details: { q: "What should it do?", hint: "Pick everything that applies." },
      timing: { q: "When do you need it?", hint: "Not sure? Skip ahead." },
      contact: { q: "Almost done — where can we reach you?", summary: "Your request", name: "Your name", email: "Email", phone: "Phone or WhatsApp (optional)", note: "Anything else? (optional)", send: "Send request", whatsapp: "Or send it on WhatsApp" },
      categories: [
        { id: "website", title: "Website", text: "Be found online and get customers",
          details: ["A page that presents my business", "In several languages", "Bookings & appointments", "Menu or product catalogue"] },
        { id: "shop", title: "Online shop", text: "Sell your products online",
          details: ["Shop on Shopify", "TWINT & card payments", "Shipping with Swiss Post", "Own workflows or B2B prices"] },
        { id: "app", title: "App", text: "For your staff or your customers",
          details: ["For my team: log orders, stock or deliveries", "For my customers: order or book", "Forms with a signature instead of paper", "Works without internet"] },
        { id: "system", title: "Internal system", text: "Stock, orders and staff in one place",
          details: ["Stock & inventory", "Orders & deliveries", "Customers & follow-ups", "Staff, shifts & tasks", "Dashboard & reports"] },
        { id: "billing", title: "Invoices", text: "Invoices, receipts and who owes what",
          details: ["QR-bills", "Track unpaid invoices", "Monthly statement per client", "Export for the accountant"] },
        { id: "fix", title: "Improve or automate", text: "Something you have isn't working well",
          details: ["My website is slow or outdated", "My app has problems", "My Excel is out of control", "Automate work we repeat every day", "Connect programs that don't talk"] }
      ],
      timeline: ["As soon as possible", "Within 1–3 months", "No rush"],
      subject: "Geführte Anfrage — Pixelbuild Schweiz",
      required: "Please fill in your name and email.",
      sending: "Sending…",
      done: { title: "Got it! 🎉", text: "We'll reply within 1 working day.", close: "Done" },
      error: "Something went wrong. Try again, or send it on WhatsApp.",
      wa: { intro: "Hi! I used the guide on your website.", category: "I'm looking for", details: "Details", timeline: "When", name: "Name", note: "Note" }
    },

    services: {
      tag: "Services",
      heading: "What we build for your business",
      paths: [
        { id: "website", title: "Websites", lead: "Modern websites in four languages, online in 7 days.", price: "from CHF 599" },
        { id: "app", title: "Apps & internal systems", lead: "Simple apps that replace paper, Excel and WhatsApp chaos.", price: "from CHF 2,900" },
        { id: "shop", title: "Online shops", lead: "Your Shopify shop with TWINT and cards, ready to sell.", price: "from CHF 1,290" }
      ]
    },

    pricing: {
      tag: "Prices",
      heading: "Clear prices. No surprises.",
      note: "All prices are final prices in CHF, with no VAT (we're not VAT-registered). You pay the domain and any platform subscription directly.",
      from: "from",
      popular: "Popular",
      plans: [
        { name: "Website Basic", price: "599", desc: "A professional presence for your business.",
          items: ["Up to 5 pages", "German, French, Italian, English", "Texts written together with you", "Contact form & Google Maps", "Legal notice & privacy policy", "Built for phones", "2 rounds of changes", "Online in 7 days"],
          cta: "Ask for a free draft", pick: "basic" },
        { name: "Website Business", price: "990", exact: true, popular: true, desc: "For businesses with more to show.",
          items: ["Up to 10 pages", "Everything in Basic", "More custom design", "News or blog section", "Booking or enquiry form", "Google Business profile set up"],
          cta: "Ask for a free draft", pick: "business" },
        { name: "Online shop", price: "1,290", desc: "Your shop on Shopify, ready to sell.",
          items: ["Design matched to your brand", "TWINT & credit cards", "Shipping (Swiss Post) & VAT settings", "Up to 20 products with texts in 4 languages", "Terms & privacy pages", "30-minute walkthrough"],
          small: "Shopify subscription about CHF 30–40 a month, paid directly to Shopify.",
          cta: "Ask about a shop", pick: "shop" },
        { name: "Custom shop", price: "5,900", desc: "When Shopify doesn't fit: your own workflows, B2B prices, deliveries or integrations.",
          items: ["Custom-built", "TWINT & cards through a secure payment provider", "Your own admin area for products & orders", "4 languages"],
          small: "Care for custom shops from CHF 99 a month.",
          cta: "Discuss your project", pick: "custom" }
      ]
    },

    care: {
      tag: "After launch",
      heading: "Care – or take it over yourself",
      text: "The first month of care is included with every website. After that, it's your choice.",
      perMonth: "a month",
      plans: [
        { name: "Care Basic", price: "39", items: ["Hosting & SSL certificate", "Security & backups", "Technical updates"] },
        { name: "Care Plus", price: "79", items: ["Everything in Care Basic", "Up to 1 hour of changes a month (prices, opening hours, photos …)", "Reply within 1 working day"] }
      ],
      self: { title: "No subscription", text: "We hand the website over to your own account. Later changes are CHF 110 an hour." }
    },

    apps: {
      tag: "Apps",
      heading: "Apps for your business",
      text: "No more paper, Excel or WhatsApp chaos. We build simple apps for your internal workflows – on any phone, no app store.",
      price: "from <b>CHF 2,900</b> · care from CHF 99 a month",
      offer: "<b>You see a clickable prototype for free</b> before you pay anything.",
      cta: "Discuss your idea",
      items: [
        { icon: "car", title: "Test-drive app for garages", text: "Record the car and driver, the postcode fills in the town automatically, sign with a finger, form ready to print – in 2 minutes instead of on paper." },
        { icon: "shirt", title: "App for laundries", text: "Record daily deliveries per client in kilos and pieces, print the delivery note, monthly statement per client as Excel – in German and English, works offline too." },
        { icon: "box", title: "Order & delivery app", text: "Orders, stock, drivers and cash in one place. Our own product Talabiyye, live in Lebanon." }
      ]
    },

    process: {
      tag: "How it works",
      heading: "This simple",
      steps: [
        { n: "1", title: "Short call", text: "15 minutes by phone or video: what do you do, who do you want to reach?" },
        { n: "2", title: "Free draft", text: "We design your homepage and show it to you. If you don't like it, you pay nothing." },
        { n: "3", title: "Deposit & build", text: "With a 50% deposit we build the whole website in every language. You give feedback in 2 rounds." },
        { n: "4", title: "Online", text: "We put the website live on your domain. Only then is the rest due." }
      ]
    },

    why: {
      tag: "Why Pixelbuild",
      heading: "Built for small businesses in Switzerland",
      items: [
        { icon: "lang", title: "Four languages included", text: "German, French, Italian and English at no extra cost, so you reach customers all over Switzerland." },
        { icon: "app", title: "Runs on any phone", text: "Our apps don't need an app store: open a link and you're in. On request, they work without internet too." },
        { icon: "money", title: "Clear prices in CHF", text: "Final prices, in writing, from the start. No hidden costs, no VAT." },
        { icon: "people", title: "One contact, start to finish", text: "You talk to the same person from the first chat to the last fix — not a call centre. And we answer." }
      ]
    },

    about: {
      tag: "About us",
      heading: "Who we are",
      text: "Pixelbuild builds and fixes practical software for shops and small businesses: websites, apps and internal systems. Our background is banking and fintech software, where every number has to be right. We talk to you in plain language and stay with you from the first chat to the last fix."
    },

    faq: {
      tag: "FAQ",
      heading: "Common questions",
      items: [
        ["What if I don't like the draft?", "Then you pay nothing. The draft of your homepage is free and without obligation."],
        ["Who writes the texts?", "We do, after a short call with you. You check everything and approve the texts."],
        ["Are the translations good?", "We translate carefully into all four languages. Have the languages you know well read through before launch – you approve the texts."],
        ["Do I own the website?", "Yes. The domain is in your name, and you can take the website over at any time."],
        ["How do I pay?", "By invoice and bank transfer: 50% once you approve the draft, 50% when it goes live."],
        ["How fast is it?", "You usually see the draft within 2–3 working days, and the finished website after about 7 days – as soon as we have your photos and details."],
        ["What does it cost afterwards?", "Nothing if you take the website over yourself. With care, CHF 39 or 79 a month. One-off changes without a subscription are CHF 110 an hour."]
      ]
    },

    contact: {
      tag: "Contact",
      heading: "Ask for a free draft",
      text: "Tell us briefly what you do. We'll reply within 1 working day.",
      quick: { title: "Prefer WhatsApp?", text: "Message us on WhatsApp and we will get back to you shortly." },
      tabsLabel: "Choose a form",
      sending: "Sending…",
      success: "Thank you! We'll reply within 1 working day.",
      error: `That didn't work. Please write to us directly at ${mailLink}.`,
      privacy: "By sending, you accept our <a href=\"legal.html?lang=en\">privacy policy</a>.",
      forms: {
        build: {
          tab: "Website, shop or app",
          intro: "A new website, an online shop, an app, or a better version of what you have.",
          subject: "Anfrage Schweiz — Website / Shop / App",
          submit: "Send request",
          fields: [
            { name: "name", label: "Name", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Business", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "Email", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Phone (optional)", type: "tel", half: true, autocomplete: "tel" },
            { name: "need", label: "What do you need?", type: "select", values: NEEDS,
              options: ["Website Basic", "Website Business", "Online shop (Shopify)", "Custom shop", "Internal app", "Not sure yet"] },
            { name: "message", label: "Message (optional)", type: "textarea" }
          ]
        },
        fix: {
          tab: "Fix / automate",
          intro: "Something not working, outdated, or eating your time?",
          subject: "Anfrage Schweiz — Verbessern / automatisieren",
          submit: "Send request",
          fields: [
            { name: "name", label: "Name", type: "text", required: true, half: true, autocomplete: "name" },
            { name: "business", label: "Business", type: "text", half: true, autocomplete: "organization" },
            { name: "email", label: "Email", type: "email", required: true, half: true, autocomplete: "email" },
            { name: "phone", label: "Phone (optional)", type: "tel", half: true, autocomplete: "tel" },
            { name: "topic", label: "What needs fixing?", type: "select", required: true, half: true,
              options: ["A website", "An app or system", "Excel or paper", "Programs that should work together", "Something else"] },
            { name: "urgency", label: "How urgent is it?", type: "select", half: true,
              options: ["It's broken right now", "In the coming weeks", "Just asking"] },
            { name: "message", label: "What's the problem, or what's eating your time?", type: "textarea", required: true }
          ]
        }
      }
    },

    footer: {
      copy: "© {year} Pixelbuild · Wohlenschwil AG",
      legal: "Legal notice & privacy"
    }
  }
};
