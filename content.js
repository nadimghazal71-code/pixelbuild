/*
  All wording of the Swiss site, in German (default), French, Italian and English.
  Prices are final prices: we're not VAT-registered (under CHF 100k turnover).
  If a price changes, change it here in all four languages.
*/
const SITE = {
  email: "info@pixelbuild.ch",
  whatsapp: "41767948518",
  formEndpoint: "https://formsubmit.co/ajax/info@pixelbuild.ch"
};

const TEXT = {
  de: {
    htmlLang: "de-CH",
    title: "PixelBuild | Websites, Apps und interne Systeme für KMU",
    description: "Websites, Apps und interne Systeme für kleine Unternehmen in der Schweiz. Websites ab CHF 599, Deutsch, Französisch, Italienisch und Englisch inklusive. Apps für interne Abläufe ab CHF 2'900. Zuerst sehen Sie einen Entwurf gratis.",
    nav: { prices: "Websites", apps: "Apps & Systeme", process: "Ablauf", faq: "Fragen", cta: "Gratis-Entwurf" },
    work: {
      nav: "Live-Demos",
      heading: "Probieren Sie es selbst aus.",
      more: "Alle Projekte ansehen",
      seraTag: "Restaurant · Reservierung",
      seraText: "Ziehen Sie die Sonne über den Vierwaldstättersee, wählen Sie Ihren Tisch und speichern Sie eine persönliche Einladung.",
      seraAction: "Tisch auswählen",
      freshTag: "Wäscherei · Auftragsverwaltung",
      freshText: "Buchen Sie eine Abholung in Zürich. Wechseln Sie dann ins Team und planen Sie die Tour bis zur Auslieferung.",
      freshAction: "Abholung planen",
      tryApp: "App testen",
      project: "Projekt ansehen",
      seraRequest: "Ich interessiere mich für eine Website mit Tischreservierung wie bei SERA.",
      wa: "Grüezi! Ich möchte mein Projekt mit PixelBuild besprechen."
    },
    hero: {
      kicker: "Digitalstudio im Aargau",
      title: "Websites & Apps für Ihr KMU.",
      text: "Eine Website in vier Sprachen. Eine App für Ihre Aufträge, Termine oder Lieferungen. Wir zeigen Ihnen, wie das für Ihren Betrieb aussieht.",
      price: "<span>Websites ab <b>CHF 599</b></span><span class=\"p2\">Apps ab <b>CHF 2'900</b></span>",
      offer: "🎁 <b>Sie sehen zuerst einen Entwurf oder Prototyp gratis.</b> Bezahlt wird erst, wenn er Ihnen gefällt.",
      primary: "Gratis-Entwurf anfragen",
      secondary: "Preise ansehen",
      facts: ["Websites online in 7 Tagen", "DE · FR · IT · EN inklusive", "Endpreise, keine MWST"]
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
    apps: {
      tag: "Apps & Systeme",
      heading: "Apps und interne Systeme für Ihren Betrieb",
      text: "Schluss mit Papier, Excel und WhatsApp-Chaos. Wir bauen einfache Apps für Ihre internen Abläufe – auf jedem Handy, ohne App Store.",
      price: "ab <b>CHF 2'900</b> · Betreuung ab CHF 99 pro Monat",
      offer: "🎁 <b>Sie sehen einen klickbaren Prototyp gratis</b>, bevor Sie etwas bezahlen.",
      demo: "Beispiel mit Testdaten",
      cta: "Ihre Idee besprechen",
      items: [
        { img: ["probefahrt-1","probefahrt-2"], title: "Probefahrt-App für Garagen", text: "Fahrzeug und Fahrer erfassen, die PLZ füllt den Ort automatisch, Unterschrift mit dem Finger, fertiges Formular zum Drucken – in 2 Minuten statt auf Papier." },
        { img: ["waescherei-1","waescherei-2"], title: "App für Wäschereien", text: "Tägliche Lieferungen pro Kunde in Kilo und Stück erfassen, Lieferschein drucken, Monatsabrechnung pro Kunde als Excel – auf Deutsch und Englisch, auch offline." },
        { img: ["talabiyye-1","talabiyye-2"], title: "Bestell- & Liefer-App", text: "Bestellungen, Lager, Fahrer und Bargeld an einem Ort. Unser eigenes Produkt Talabiyye, live im Libanon." }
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
    process: {
      tag: "Ablauf",
      heading: "So einfach geht's",
      steps: [
        ["Kurzes Gespräch", "15 Minuten per Telefon oder Video: Was machen Sie, wen wollen Sie erreichen?"],
        ["Gratis-Entwurf", "Wir gestalten Ihre Startseite und zeigen sie Ihnen. Gefällt sie Ihnen nicht, zahlen Sie nichts."],
        ["Anzahlung & Umsetzung", "Mit 50 % Anzahlung bauen wir die ganze Website in allen Sprachen. Sie geben Feedback in 2 Runden."],
        ["Online", "Wir schalten die Website auf Ihrer Domain auf. Erst dann ist der Rest fällig."]
      ]
    },
    included: {
      heading: "Bei jeder Website inklusive",
      items: ["Deutsch, Französisch, Italienisch und Englisch", "Texte, die wir mit Ihnen schreiben", "Impressum & Datenschutzerklärung (nDSG)", "Schnell und für Handys optimiert", "Grundlegende Google-Optimierung (SEO)", "Die Domain gehört Ihnen"]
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
      name: "Name", business: "Firma", email: "E-Mail", phone: "Telefon (optional)",
      need: "Was brauchen Sie?", needs: { basic: "Website Basic", business: "Website Business", shop: "Onlineshop (Shopify)", custom: "Individueller Shop", app: "Interne App", unsure: "Noch unsicher" },
      message: "Nachricht (optional)", messagePh: "z. B. Coiffeur in Zürich, bisher keine Website",
      send: "Anfrage senden", sending: "Wird gesendet …",
      ok: "Danke! Wir melden uns innert 1 Arbeitstag.",
      err: "Das hat leider nicht geklappt. Schreiben Sie uns direkt an",
      required: "Bitte Name und E-Mail ausfüllen.",
      privacy: "Mit dem Absenden akzeptieren Sie unsere <a href=\"legal.html\">Datenschutzerklärung</a>.",
      wa: "Lieber per WhatsApp?", waBtn: "WhatsApp schreiben", waMsg: "Grüezi! Ich interessiere mich für eine Website.",
      subject: "Anfrage Schweiz"
    },
    services: {
      tag: "Leistungen",
      heading: "Was wir für Ihr KMU bauen",
      items: [
        { title: "Websites", text: "Moderne Websites in vier Sprachen – online in 7 Tagen.", price: "ab CHF 599", href: "#prices" },
        { title: "Apps & interne Systeme", text: "Einfache Apps, die Papier, Excel und WhatsApp-Chaos ersetzen.", price: "ab CHF 2'900", href: "#apps" },
        { title: "Onlineshops", text: "Ihr Shop auf Shopify, mit TWINT und Karten – fertig eingerichtet.", price: "ab CHF 1'290", href: "#prices" }
      ]
    },
    show: { label: "Beispiel", website: "Website", app: "App", request: "Neue Anfrage", requestSub: "über Ihre Website", paid: "Zahlung erhalten", paidSub: "TWINT · gerade eben", appTitle: "Probefahrten", today: "Heute", week: "Diese Woche", signed: "Unterschrieben", open: "Offen" },
    footer: { legal: "Impressum & Datenschutz", place: "Wohlenschwil AG" }
  },

  fr: {
    htmlLang: "fr-CH",
    title: "PixelBuild | Sites web, applications et systèmes internes pour PME",
    description: "Sites web, applications et systèmes internes pour les petites entreprises en Suisse. Sites web dès CHF 599, en allemand, en français, en italien et en anglais. Applications pour vos processus internes dès CHF 2'900. Découvrez d’abord gratuitement une maquette.",
    nav: { prices: "Sites web", apps: "Applications", process: "Déroulement", faq: "Questions", cta: "Maquette gratuite" },
    work: {
      nav: "Démos",
      heading: "À vous de jouer.",
      more: "Voir tous les projets",
      seraTag: "Restaurant · Réservations",
      seraText: "Faites glisser le soleil au-dessus du lac des Quatre-Cantons, choisissez une table et enregistrez votre invitation personnalisée.",
      seraAction: "Choisir une table",
      freshTag: "Blanchisserie · Commandes",
      freshText: "Planifiez une collecte à Zurich. Passez ensuite côté équipe pour organiser la tournée et suivre la livraison.",
      freshAction: "Planifier une collecte",
      tryApp: "Essayer",
      project: "Voir le projet",
      seraRequest: "Je souhaite un site avec réservation de table comme celui de SERA.",
      wa: "Bonjour, j’aimerais discuter de mon projet avec PixelBuild."
    },
    hero: {
      kicker: "Studio numérique en Argovie",
      title: "Sites web et applications pour votre PME.",
      text: "Un site en quatre langues. Une application pour vos commandes, rendez-vous ou livraisons. Découvrez ce que nous pouvons créer pour votre entreprise.",
      price: "<span>Sites web dès <b>CHF 599</b></span><span class=\"p2\">Applications dès <b>CHF 2'900</b></span>",
      offer: "🎁 <b>Découvrez d’abord gratuitement une maquette ou un prototype.</b> Vous ne payez que si le résultat vous plaît.",
      primary: "Demander une maquette gratuite",
      secondary: "Voir les tarifs",
      facts: ["Sites web en ligne en 7 jours", "DE · FR · IT · EN inclus", "Prix finaux, sans TVA"]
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
    apps: {
      tag: "Applications",
      heading: "Applications et systèmes internes pour votre entreprise",
      text: "Fini le papier, les fichiers Excel et les échanges désordonnés sur WhatsApp. Nous créons des applications simples pour vos processus internes. Elles s’utilisent sur n’importe quel smartphone, sans passer par une boutique d’applications.",
      price: "dès <b>CHF 2'900</b> · maintenance dès CHF 99 par mois",
      offer: "🎁 <b>Testez gratuitement un prototype cliquable</b> avant de payer quoi que ce soit.",
      demo: "Exemple avec des données fictives",
      cta: "Parler de votre idée",
      items: [
        { img: ["probefahrt-1","probefahrt-2"], title: "Application de gestion des essais de véhicules pour les garages", text: "Saisissez les informations sur le véhicule et le conducteur. La localité s’affiche automatiquement à partir du NPA. Le conducteur signe du doigt à l’écran. En 2 minutes, le formulaire est prêt à imprimer, sans avoir à le remplir sur papier." },
        { img: ["waescherei-1","waescherei-2"], title: "Application pour les blanchisseries", text: "Pour chaque client, enregistrez les livraisons du jour en kilos et en nombre de pièces, imprimez le bon de livraison et établissez le décompte mensuel au format Excel. L’application fonctionne en allemand et en anglais, même hors ligne." },
        { img: ["talabiyye-1","talabiyye-2"], title: "Application de gestion des commandes et des livraisons", text: "Suivez les commandes, le stock, les livreurs et les encaissements en espèces au même endroit. Talabiyye est notre propre application, en ligne au Liban." }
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
    process: {
      tag: "Déroulement",
      heading: "Comment ça se passe ?",
      steps: [
        ["Court entretien", "En 15 minutes, par téléphone ou en visioconférence, nous faisons le point sur votre activité et le public que vous souhaitez toucher."],
        ["Maquette gratuite", "Nous concevons votre page d'accueil et vous la montrons. Si elle ne vous plaît pas, vous ne payez rien."],
        ["Acompte et réalisation du site", "Après le versement d’un acompte de 50 %, nous réalisons l’ensemble du site dans les quatre langues. Vous pouvez nous transmettre vos remarques lors de deux séries de corrections."],
        ["En ligne", "Nous mettons le site en ligne sur votre domaine. Le solde n'est dû qu'à ce moment-là."]
      ]
    },
    included: {
      heading: "Inclus dans chaque site",
      items: ["Allemand, français, italien et anglais", "Des textes rédigés avec vous", "Mentions légales et protection des données (nLPD)", "Site rapide et optimisé pour les smartphones", "Optimisation de base pour le référencement sur Google (SEO)", "Le nom de domaine vous appartient"]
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
      name: "Nom", business: "Entreprise", email: "E-mail", phone: "Téléphone (facultatif)",
      need: "De quoi avez-vous besoin ?", needs: { basic: "Site Basic", business: "Site Business", shop: "Boutique en ligne (Shopify)", custom: "Boutique sur mesure", app: "Application interne", unsure: "Je ne sais pas encore" },
      message: "Message (facultatif)", messagePh: "p. ex. salon de coiffure à Lausanne, pas encore de site",
      send: "Envoyer la demande", sending: "Envoi en cours…",
      ok: "Merci ! Nous vous répondons dans un délai d’un jour ouvrable.",
      err: "L’envoi a échoué. Écrivez-nous directement à",
      required: "Merci d’indiquer votre nom et votre adresse e-mail.",
      privacy: "En envoyant ce formulaire, vous acceptez notre <a href=\"legal.html\">déclaration de protection des données</a>.",
      wa: "Plutôt par WhatsApp ?", waBtn: "Écrire sur WhatsApp", waMsg: "Bonjour ! Votre offre de création de site web m’intéresse.",
      subject: "Demande pour la Suisse"
    },
    services: {
      tag: "Prestations",
      heading: "Ce que nous créons pour votre PME",
      items: [
        { title: "Sites web", text: "Des sites web modernes en quatre langues, en ligne en 7 jours.", price: "dès CHF 599", href: "#prices" },
        { title: "Applications et systèmes internes", text: "Des applications simples qui remplacent le papier, les fichiers Excel et le désordre sur WhatsApp.", price: "dès CHF 2'900", href: "#apps" },
        { title: "Boutiques en ligne", text: "Votre boutique Shopify avec TWINT et cartes, prête à vendre.", price: "dès CHF 1'290", href: "#prices" }
      ]
    },
    show: { label: "Exemple", website: "Site web", app: "Application", request: "Nouvelle demande", requestSub: "via votre site web", paid: "Paiement reçu", paidSub: "TWINT · à l’instant", appTitle: "Essais de véhicules", today: "Aujourd’hui", week: "Cette semaine", signed: "Signé", open: "En attente" },
    footer: { legal: "Mentions légales et protection des données", place: "Wohlenschwil (AG)" }
  },

  it: {
    htmlLang: "it-CH",
    title: "PixelBuild | Siti web, app e sistemi interni per PMI",
    description: "Siti web, app e sistemi interni per le piccole imprese in Svizzera. Siti web da CHF 599 in tedesco, francese, italiano e inglese. App per i processi interni da CHF 2'900. Prima può vedere gratuitamente una bozza.",
    nav: { prices: "Siti web", apps: "App", process: "Come funziona", faq: "Domande", cta: "Bozza gratuita" },
    work: {
      nav: "Demo",
      heading: "Provate le demo.",
      more: "Tutti i progetti",
      seraTag: "Ristorante · Prenotazioni",
      seraText: "Spostate il sole sopra il lago dei Quattro Cantoni, scegliete un tavolo e salvate un invito personalizzato.",
      seraAction: "Scegliere un tavolo",
      freshTag: "Lavanderia · Gestione ordini",
      freshText: "Prenotate un ritiro a Zurigo. Passate poi alla gestione per organizzare il giro e seguire la consegna.",
      freshAction: "Prenotare un ritiro",
      tryApp: "Prova l’app",
      project: "Vedi il progetto",
      seraRequest: "Vorrei un sito con prenotazione dei tavoli come quello di SERA.",
      wa: "Buongiorno, vorrei parlare del mio progetto con PixelBuild."
    },
    hero: {
      kicker: "Studio digitale in Argovia",
      title: "Siti web e app per la vostra PMI.",
      text: "Un sito in quattro lingue. Un’app per ordini, appuntamenti o consegne. Scoprite cosa possiamo creare per la vostra attività.",
      price: "<span>Siti web da <b>CHF 599</b></span><span class=\"p2\">App da <b>CHF 2'900</b></span>",
      offer: "🎁 <b>Prima può vedere gratuitamente una bozza o un prototipo.</b> Paga solo se il risultato le piace.",
      primary: "Richieda una bozza gratuita",
      secondary: "Consulti i prezzi",
      facts: ["Siti web online in 7 giorni", "Lingue incluse · DE · FR · IT · EN", "Prezzi finali, senza IVA"]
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
    apps: {
      tag: "App",
      heading: "App e sistemi interni per la sua azienda",
      text: "Basta con i moduli cartacei, i fogli Excel e la confusione su WhatsApp. Realizziamo app semplici per i suoi processi interni. Può usarle su qualsiasi smartphone senza passare da uno store.",
      price: "da <b>CHF 2'900</b> · assistenza da CHF 99 al mese",
      offer: "🎁 <b>Può provare gratuitamente un prototipo cliccabile</b> prima di pagare.",
      demo: "Esempio con dati fittizi",
      cta: "Ci parli della sua idea",
      items: [
        { img: ["probefahrt-1","probefahrt-2"], title: "App per la gestione delle prove su strada nelle autorimesse", text: "Inserisca i dati del veicolo e del conducente. La località compare automaticamente in base al NPA. Il conducente firma con il dito sullo schermo. In 2 minuti il modulo è pronto da stampare, senza doverlo compilare su carta." },
        { img: ["waescherei-1","waescherei-2"], title: "App per lavanderie", text: "Per ogni cliente può registrare le consegne giornaliere in chili e in numero di pezzi, stampare il bollettino di consegna e preparare il conteggio mensile in formato Excel. L’app è disponibile in tedesco e in inglese e funziona anche offline." },
        { img: ["talabiyye-1","talabiyye-2"], title: "App per la gestione degli ordini e delle consegne", text: "Ordini, scorte, addetti alle consegne e incassi in contanti in un’unica app. Talabiyye è una nostra applicazione, online in Libano." }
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
    process: {
      tag: "Come funziona",
      heading: "Come funziona",
      steps: [
        ["Breve colloquio", "In 15 minuti, al telefono o in videochiamata, parliamo della sua attività e del pubblico che desidera raggiungere."],
        ["Bozza gratuita", "Creiamo la sua pagina iniziale e gliela mostriamo. Se non le piace, non paga nulla."],
        ["Acconto e realizzazione del sito", "Dopo il versamento di un acconto del 50 %, realizziamo l’intero sito nelle quattro lingue. Può comunicarci le sue osservazioni in due cicli di revisione."],
        ["Online", "Pubblichiamo il sito sul suo dominio. Il saldo è dovuto solo a quel punto."]
      ]
    },
    included: {
      heading: "Incluso in ogni sito",
      items: ["Tedesco, francese, italiano e inglese", "Testi scritti in collaborazione con lei", "Note legali e protezione dei dati (nLPD)", "Veloce e ottimizzato per smartphone", "Ottimizzazione di base per il posizionamento su Google (SEO)", "Il dominio è suo"]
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
      name: "Nome", business: "Azienda", email: "E-mail", phone: "Telefono (facoltativo)",
      need: "Di cosa ha bisogno?", needs: { basic: "Sito Basic", business: "Sito Business", shop: "Negozio online (Shopify)", custom: "Negozio su misura", app: "App interna", unsure: "Non so ancora" },
      message: "Messaggio (facoltativo)", messagePh: "p. es. parrucchiere a Lugano, ancora senza sito",
      send: "Invii la richiesta", sending: "Invio in corso…",
      ok: "Grazie! Le rispondiamo entro 1 giorno lavorativo.",
      err: "L’invio non è riuscito. Ci scriva direttamente a",
      required: "Inserisca il suo nome e il suo indirizzo e-mail.",
      privacy: "Inviando il modulo, accetta la nostra <a href=\"legal.html\">dichiarazione sulla protezione dei dati</a>.",
      wa: "Preferisce WhatsApp?", waBtn: "Ci scriva su WhatsApp", waMsg: "Buongiorno! Mi interessa un sito web.",
      subject: "Richiesta per la Svizzera"
    },
    services: {
      tag: "Servizi",
      heading: "Cosa realizziamo per la sua PMI",
      items: [
        { title: "Siti web", text: "Siti web moderni in quattro lingue, online in 7 giorni.", price: "da CHF 599", href: "#prices" },
        { title: "App e sistemi interni", text: "App semplici che sostituiscono carta, Excel e il caos su WhatsApp.", price: "da CHF 2'900", href: "#apps" },
        { title: "Negozi online", text: "Il suo negozio Shopify con TWINT e carte, pronto per la vendita.", price: "da CHF 1'290", href: "#prices" }
      ]
    },
    show: { label: "Esempio", website: "Sito web", app: "App", request: "Nuova richiesta", requestSub: "dal suo sito web", paid: "Pagamento ricevuto", paidSub: "TWINT · proprio ora", appTitle: "Prove su strada", today: "Oggi", week: "Questa settimana", signed: "Firmato", open: "In attesa" },
    footer: { legal: "Note legali e protezione dei dati", place: "Wohlenschwil (AG)" }
  },

  en: {
    htmlLang: "en",
    title: "PixelBuild | Websites, apps and internal systems for small businesses",
    description: "Websites, apps and internal systems for small businesses in Switzerland. Websites from CHF 599 with German, French, Italian and English included. Apps for internal processes from CHF 2'900. See a draft for free first.",
    nav: { prices: "Websites", apps: "Apps", process: "How it works", faq: "FAQ", cta: "Free draft" },
    work: {
      nav: "Live demos",
      heading: "Try it for yourself.",
      more: "View all projects",
      seraTag: "Restaurant · Online booking",
      seraText: "Move the sun over Lake Lucerne to choose your dinner time, pick a table and save a personalised invitation.",
      seraAction: "Choose a table",
      freshTag: "Laundry · Order management",
      freshText: "Book a pickup in Zurich. Then switch to the team dashboard to plan the route and track delivery.",
      freshAction: "Book a pickup",
      tryApp: "Try the app",
      project: "View project",
      seraRequest: "I’d like a website with table reservations like SERA.",
      wa: "Hello, I’d like to discuss my project with PixelBuild."
    },
    hero: {
      kicker: "Digital studio in Aargau, Switzerland",
      title: "Websites & apps for your business.",
      text: "A website in four languages. An app for your orders, bookings or deliveries. See how it could work for your business.",
      price: "<span>Websites from <b>CHF 599</b></span><span class=\"p2\">Apps from <b>CHF 2'900</b></span>",
      offer: "🎁 <b>See a draft or prototype for free first.</b> You only pay if you like it.",
      primary: "Ask for a free draft",
      secondary: "See prices",
      facts: ["Websites online in 7 days", "DE · FR · IT · EN included", "Final prices, no VAT"]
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
    apps: {
      tag: "Apps",
      heading: "Apps for your business",
      text: "No more paper, Excel or WhatsApp chaos. We build simple apps for your internal workflows – on any phone, no app store.",
      price: "from <b>CHF 2,900</b> · care from CHF 99 a month",
      offer: "🎁 <b>You see a clickable prototype for free</b> before you pay anything.",
      demo: "Example with test data",
      cta: "Discuss your idea",
      items: [
        { img: ["probefahrt-1","probefahrt-2"], title: "Test-drive app for garages", text: "Record the car and driver, the postcode fills in the town automatically, sign with a finger, form ready to print – in 2 minutes instead of on paper." },
        { img: ["waescherei-1","waescherei-2"], title: "App for laundries", text: "Record daily deliveries per client in kilos and pieces, print the delivery note, monthly statement per client as Excel – in German and English, works offline too." },
        { img: ["talabiyye-1","talabiyye-2"], title: "Order & delivery app", text: "Orders, stock, drivers and cash in one place. Our own product Talabiyye, live in Lebanon." }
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
    process: {
      tag: "How it works",
      heading: "This simple",
      steps: [
        ["Short call", "15 minutes by phone or video: what do you do, who do you want to reach?"],
        ["Free draft", "We design your homepage and show it to you. If you don't like it, you pay nothing."],
        ["Deposit & build", "With a 50% deposit we build the whole website in every language. You give feedback in 2 rounds."],
        ["Online", "We put the website live on your domain. Only then is the rest due."]
      ]
    },
    included: {
      heading: "Included with every website",
      items: ["German, French, Italian and English", "Texts we write together with you", "Legal notice & privacy policy (nDSG)", "Fast and built for phones", "Basic Google optimisation (SEO)", "The domain belongs to you"]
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
      name: "Name", business: "Business", email: "Email", phone: "Phone (optional)",
      need: "What do you need?", needs: { basic: "Website Basic", business: "Website Business", shop: "Online shop (Shopify)", custom: "Custom shop", app: "Internal app", unsure: "Not sure yet" },
      message: "Message (optional)", messagePh: "e.g. hair salon in Zurich, no website yet",
      send: "Send request", sending: "Sending …",
      ok: "Thank you! We'll reply within 1 working day.",
      err: "That didn't work. Please write to us directly at",
      required: "Please fill in your name and email.",
      privacy: "By sending, you accept our <a href=\"legal.html\">privacy policy</a>.",
      wa: "Prefer WhatsApp?", waBtn: "Message us on WhatsApp", waMsg: "Hi! I am interested in a website.",
      subject: "Enquiry Switzerland"
    },
    services: {
      tag: "Services",
      heading: "What we build for your business",
      items: [
        { title: "Websites", text: "Modern websites in four languages, online in 7 days.", price: "from CHF 599", href: "#prices" },
        { title: "Apps & internal systems", text: "Simple apps that replace paper, Excel and WhatsApp chaos.", price: "from CHF 2,900", href: "#apps" },
        { title: "Online shops", text: "Your Shopify shop with TWINT and cards, ready to sell.", price: "from CHF 1,290", href: "#prices" }
      ]
    },
    show: { label: "Example", website: "Website", app: "App", request: "New enquiry", requestSub: "via your website", paid: "Payment received", paidSub: "TWINT · just now", appTitle: "Test drives", today: "Today", week: "This week", signed: "Signed", open: "Pending" },
    footer: { legal: "Legal notice & privacy", place: "Wohlenschwil AG" }
  }
};
