// Swiss homepage. The German copy in index.html serves as the translation key.
const SITE = {
  "email": "info@pixelbuild.ch",
  "whatsapp": "41767948518",
  "formEndpoint": "https://formsubmit.co/ajax/info@pixelbuild.ch"
};
const TEXT = {
  "de": {
    "work": {
      "nav": "Live-Demos",
      "heading": "Probieren Sie es selbst aus.",
      "more": "Alle Projekte ansehen",
      "seraTag": "Restaurant · Reservierung",
      "seraText": "Ziehen Sie die Sonne über den Vierwaldstättersee, wählen Sie Ihren Tisch und speichern Sie eine persönliche Einladung.",
      "seraAction": "Tisch auswählen",
      "freshTag": "Wäscherei · Auftragsverwaltung",
      "freshText": "Buchen Sie eine Abholung in Zürich. Wechseln Sie dann ins Team und planen Sie die Tour bis zur Auslieferung.",
      "freshAction": "Abholung planen",
      "tryApp": "App testen",
      "project": "Projekt ansehen",
      "seraRequest": "Ich interessiere mich für eine Website mit Tischreservierung wie bei SERA.",
      "wa": "Grüezi! Ich möchte mein Projekt mit PixelBuild besprechen."
    }
  },
  "fr": {
    "work": {
      "nav": "Démos",
      "heading": "À vous de jouer.",
      "more": "Voir tous les projets",
      "seraTag": "Restaurant · Réservations",
      "seraText": "Faites glisser le soleil au-dessus du lac des Quatre-Cantons, choisissez une table et enregistrez votre invitation personnalisée.",
      "seraAction": "Choisir une table",
      "freshTag": "Blanchisserie · Commandes",
      "freshText": "Planifiez une collecte à Zurich. Passez ensuite côté équipe pour organiser la tournée et suivre la livraison.",
      "freshAction": "Planifier une collecte",
      "tryApp": "Essayer",
      "project": "Voir le projet",
      "seraRequest": "Je souhaite un site avec réservation de table comme celui de SERA.",
      "wa": "Bonjour, j’aimerais discuter de mon projet avec PixelBuild."
    }
  },
  "it": {
    "work": {
      "nav": "Demo",
      "heading": "Provate le demo.",
      "more": "Tutti i progetti",
      "seraTag": "Ristorante · Prenotazioni",
      "seraText": "Spostate il sole sopra il lago dei Quattro Cantoni, scegliete un tavolo e salvate un invito personalizzato.",
      "seraAction": "Scegliere un tavolo",
      "freshTag": "Lavanderia · Gestione ordini",
      "freshText": "Prenotate un ritiro a Zurigo. Passate poi alla gestione per organizzare il giro e seguire la consegna.",
      "freshAction": "Prenotare un ritiro",
      "tryApp": "Prova l’app",
      "project": "Vedi il progetto",
      "seraRequest": "Vorrei un sito con prenotazione dei tavoli come quello di SERA.",
      "wa": "Buongiorno, vorrei parlare del mio progetto con PixelBuild."
    }
  },
  "en": {
    "work": {
      "nav": "Live demos",
      "heading": "Try it for yourself.",
      "more": "View all projects",
      "seraTag": "Restaurant · Online booking",
      "seraText": "Move the sun over Lake Lucerne to choose your dinner time, pick a table and save a personalised invitation.",
      "seraAction": "Choose a table",
      "freshTag": "Laundry · Order management",
      "freshText": "Book a pickup in Zurich. Then switch to the team dashboard to plan the route and track delivery.",
      "freshAction": "Book a pickup",
      "tryApp": "Try the app",
      "project": "View project",
      "seraRequest": "I’d like a website with table reservations like SERA.",
      "wa": "Hello, I’d like to discuss my project with PixelBuild."
    }
  }
};
const COPY = {
  "Schweiz · CHF": {
    "fr": "Suisse · CHF",
    "it": "Svizzera · CHF",
    "en": "Switzerland · CHF"
  },
  "International · USD": {
    "fr": "International · USD",
    "it": "Internazionale · USD",
    "en": "International · USD"
  },
  "Für Firmen mit Sitz in der Schweiz.": {
    "fr": "Pour les entreprises établies en Suisse.",
    "it": "Per le aziende con sede in Svizzera.",
    "en": "For businesses based in Switzerland."
  },
  "Internationale Preise ansehen": {
    "fr": "Voir les tarifs internationaux",
    "it": "Vedi i prezzi internazionali",
    "en": "See international pricing"
  },
  "PixelBuild – Websites für Schweizer KMU": {
    "fr": "PixelBuild – Sites web pour les PME suisses",
    "it": "PixelBuild – Siti web per le PMI svizzere",
    "en": "PixelBuild — Websites for Swiss businesses"
  },
  "Live-Demos": {
    "fr": "Démos",
    "it": "Demo",
    "en": "Live demos"
  },
  "Preise": {
    "fr": "Tarifs",
    "it": "Prezzi",
    "en": "Pricing"
  },
  "Ablauf": {
    "fr": "Étapes",
    "it": "Come funziona",
    "en": "How it works"
  },
  "Gratis-Entwurf": {
    "fr": "Maquette offerte",
    "it": "Bozza gratuita",
    "en": "Free draft"
  },
  "Webstudio im Aargau, Schweiz": {
    "fr": "Studio web en Argovie, Suisse",
    "it": "Studio web in Argovia, Svizzera",
    "en": "Web studio in Aargau, Switzerland"
  },
  "Websites für": {
    "fr": "Sites web pour",
    "it": "Siti web per",
    "en": "Websites for"
  },
  "Schweizer KMU.": {
    "fr": "les PME suisses.",
    "it": "le PMI svizzere.",
    "en": "Swiss businesses."
  },
  "Design, Hosting und Betreuung ab": {
    "fr": "Création, hébergement et suivi dès",
    "it": "Design, hosting e assistenza da",
    "en": "Design, hosting and ongoing support from"
  },
  "CHF 49 im Monat.": {
    "fr": "CHF 49 par mois.",
    "it": "CHF 49 al mese.",
    "en": "CHF 49 a month."
  },
  "Sehen Sie sich den ersten Entwurf kostenlos an, bevor Sie sich entscheiden.": {
    "fr": "Découvrez votre page d’accueil gratuitement avant de vous décider.",
    "it": "Scoprite gratis la vostra homepage prima di decidere.",
    "en": "See your homepage for free before you decide."
  },
  "Gratis-Entwurf anfragen": {
    "fr": "Demander une maquette",
    "it": "Richiedi la bozza gratuita",
    "en": "Get a free draft"
  },
  "Restaurant": {
    "fr": "Restaurant",
    "it": "Ristorante",
    "en": "Restaurant"
  },
  "Coiffeur": {
    "fr": "Salon",
    "it": "Salone",
    "en": "Salon"
  },
  "Garage": {
    "fr": "Garage",
    "it": "Officina",
    "en": "Garage"
  },
  "Alle Projekte": {
    "fr": "Tous les projets",
    "it": "Tutti i progetti",
    "en": "View all projects"
  },
  "VIERWALDSTÄTTERSEE": {
    "fr": "LAC DES QUATRE-CANTONS",
    "it": "LAGO DEI QUATTRO CANTONI",
    "en": "LAKE LUCERNE"
  },
  "Uhrzeit": {
    "fr": "Heure",
    "it": "Orario",
    "en": "Dinner time"
  },
  "Tischreservierung": {
    "fr": "Réservation de table",
    "it": "Prenota un tavolo",
    "en": "Restaurant booking"
  },
  "Entdecken Sie die Terrasse und wählen Sie Ihren Tisch.": {
    "fr": "Découvrez la terrasse et choisissez votre table.",
    "it": "Scoprite la terrazza e scegliete il vostro tavolo.",
    "en": "Explore the terrace and choose a table."
  },
  "SERA testen": {
    "fr": "Essayer SERA",
    "it": "Prova SERA",
    "en": "Try SERA"
  },
  "Abholung in Zürich": {
    "fr": "Collecte à Zurich",
    "it": "Ritiro a Zurigo",
    "en": "Pickup in Zürich"
  },
  "Abholung buchen": {
    "fr": "Planifier la collecte",
    "it": "Prenota il ritiro",
    "en": "Schedule pickup"
  },
  "Wäscherei": {
    "fr": "Blanchisserie",
    "it": "Lavanderia",
    "en": "Laundry service"
  },
  "Buchen Sie eine Abholung oder testen Sie die Teamansicht.": {
    "fr": "Planifiez une collecte ou explorez le tableau de bord.",
    "it": "Prenotate un ritiro o provate il pannello di gestione.",
    "en": "Book a pickup or try the team dashboard."
  },
  "FreshFold testen": {
    "fr": "Essayer FreshFold",
    "it": "Prova FreshFold",
    "en": "Try FreshFold"
  },
  "Eine Website. Vier Sprachen.": {
    "fr": "Un site. Quatre langues.",
    "it": "Un sito. Quattro lingue.",
    "en": "One website. Four languages."
  },
  "Wechseln Sie die Sprache beim Café Linde und reservieren Sie zur Probe einen Tisch. Business umfasst Deutsch, Französisch, Italienisch und Englisch.": {
    "fr": "Changez la langue du Café Linde et testez la réservation. Business inclut l’allemand, le français, l’italien et l’anglais.",
    "it": "Cambiate lingua sul sito del Café Linde e provate a prenotare. Business include tedesco, francese, italiano e inglese.",
    "en": "Switch the language on Café Linde’s website and try a booking. The Business plan includes German, French, Italian and English."
  },
  "Sprachregionen vereinfacht dargestellt.": {
    "fr": "Régions linguistiques simplifiées.",
    "it": "Regioni linguistiche semplificate.",
    "en": "Language regions are simplified."
  },
  "Beispiel Café Linde": {
    "fr": "Exemple Café Linde",
    "it": "Esempio Café Linde",
    "en": "Example: Café Linde"
  },
  "Preise für Websites.": {
    "fr": "Tarifs des sites web.",
    "it": "Prezzi dei siti web.",
    "en": "Website pricing."
  },
  "Für Restaurants, Salons, Garagen und andere lokale Betriebe.": {
    "fr": "Pour les restaurants, salons, garages et commerces de proximité.",
    "it": "Per ristoranti, saloni, officine e altre attività locali.",
    "en": "For restaurants, salons, garages and other local businesses."
  },
  "im Monat": {
    "fr": "par mois",
    "it": "al mese",
    "en": "a month"
  },
  "Keine Einrichtungsgebühr": {
    "fr": "Sans frais de mise en place",
    "it": "Nessun costo di attivazione",
    "en": "No setup fee"
  },
  "Eine Seite mit allem Wichtigen": {
    "fr": "Une page avec l’essentiel",
    "it": "Una pagina con tutte le informazioni essenziali",
    "en": "One page with everything important"
  },
  "1 oder 2 Sprachen": {
    "fr": "1 ou 2 langues",
    "it": "1 o 2 lingue",
    "en": "1 or 2 languages"
  },
  "Designvorlage in Ihrem Markenstil": {
    "fr": "Modèle adapté à votre identité visuelle",
    "it": "Modello adattato al vostro marchio",
    "en": "Design template adapted to your brand"
  },
  "Kontaktformular und Google Maps": {
    "fr": "Formulaire de contact et Google Maps",
    "it": "Modulo di contatto e Google Maps",
    "en": "Contact form & Google Maps"
  },
  "Hosting, SSL und Backups": {
    "fr": "Hébergement, SSL et sauvegardes",
    "it": "Hosting, SSL e backup",
    "en": "Hosting, SSL & backups"
  },
  "Bis zu 2 Stunden Support pro Monat": {
    "fr": "Jusqu’à 2 heures d’assistance par mois",
    "it": "Fino a 2 ore di assistenza al mese",
    "en": "Up to 2 hours of support per month"
  },
  "Kostenlose Anpassungen bis zur Freigabe des Entwurfs": {
    "fr": "Modifications gratuites jusqu’à votre validation de la maquette",
    "it": "Modifiche gratuite fino alla vostra approvazione della bozza",
    "en": "Free revisions until you approve the draft"
  },
  "Empfohlen": {
    "fr": "Recommandé",
    "it": "Consigliato",
    "en": "Recommended"
  },
  "Für Unternehmen, die mehr zeigen möchten.": {
    "fr": "Pour les entreprises qui ont davantage à présenter.",
    "it": "Per le aziende con più contenuti da presentare.",
    "en": "For businesses with more to show."
  },
  "+ einmalig CHF 490 für die Einrichtung": {
    "fr": "+ CHF 490 de mise en place, une seule fois",
    "it": "+ CHF 490 di attivazione una tantum",
    "en": "+ CHF 490 one-time setup"
  },
  "Bis zu 10 Seiten": {
    "fr": "Jusqu’à 10 pages",
    "it": "Fino a 10 pagine",
    "en": "Up to 10 pages"
  },
  "Deutsch, Französisch, Italienisch, Englisch": {
    "fr": "Allemand, français, italien, anglais",
    "it": "Tedesco, francese, italiano, inglese",
    "en": "German, French, Italian, English"
  },
  "Individuelles Design": {
    "fr": "Design sur mesure",
    "it": "Design personalizzato",
    "en": "Custom design"
  },
  "News oder Blog": {
    "fr": "Actualités ou blog",
    "it": "Notizie o blog",
    "en": "News or blog section"
  },
  "Buchungs- oder Anfrageformular": {
    "fr": "Formulaire de réservation ou de demande",
    "it": "Modulo di prenotazione o richiesta",
    "en": "Booking or enquiry form"
  },
  "Google-Unternehmensprofil einrichten": {
    "fr": "Création de la fiche d’établissement Google",
    "it": "Configurazione del profilo dell’attività su Google",
    "en": "Google Business profile set up"
  },
  "Keine Mindestlaufzeit. Sie können jederzeit kündigen. Die Domain bezahlen Sie direkt beim Anbieter. Alle Preise sind Endpreise in CHF. Wir sind nicht mehrwertsteuerpflichtig.": {
    "fr": "Aucune durée minimale. Vous pouvez résilier à tout moment. Vous payez le nom de domaine directement au fournisseur. Les prix sont définitifs et indiqués en CHF. Nous ne sommes pas assujettis à la TVA.",
    "it": "Nessuna durata minima. Potete disdire in qualsiasi momento. Pagate il dominio direttamente al fornitore. I prezzi sono finali e in CHF. Non siamo soggetti all’IVA.",
    "en": "No minimum term. Cancel anytime. You pay your domain provider directly. Prices are final and in CHF. We’re not VAT-registered."
  },
  "Sie brauchen mehr als eine Website?": {
    "fr": "Vous avez besoin de plus qu’un site ?",
    "it": "Vi serve più di un sito?",
    "en": "Need your website to do more?"
  },
  "Für Web-Apps erstellen wir eine separate Offerte, vom Onlineshop bis zur Buchungslösung oder Teamübersicht.": {
    "fr": "Nous établissons un devis séparé pour les boutiques en ligne, les outils de réservation et les tableaux de bord.",
    "it": "Prepariamo preventivi separati per negozi online, sistemi di prenotazione e strumenti di gestione.",
    "en": "We quote custom web apps separately, from online shops to booking tools and team dashboards."
  },
  "Idee besprechen": {
    "fr": "Parler du projet",
    "it": "Parliamone",
    "en": "Discuss your idea"
  },
  "Vom Gespräch bis zum Start.": {
    "fr": "Du premier appel à la mise en ligne.",
    "it": "Dalla prima chiamata al lancio.",
    "en": "From first call to launch."
  },
  "1. Kurzes Gespräch": {
    "fr": "1. Premier appel",
    "it": "1. Breve chiamata",
    "en": "1. Short call"
  },
  "In 15 Minuten sprechen wir über Ihren Betrieb und Ihre Kundschaft.": {
    "fr": "En 15 minutes, parlons de votre activité et de votre clientèle.",
    "it": "In 15 minuti parliamo della vostra attività e dei vostri clienti.",
    "en": "In 15 minutes, we’ll cover your business and the customers you want to reach."
  },
  "2. Kostenloser Entwurf": {
    "fr": "2. Maquette gratuite",
    "it": "2. Bozza gratuita",
    "en": "2. Free draft"
  },
  "Wir zeigen Ihnen einen Entwurf der Startseite und passen ihn kostenlos an, bis Sie zufrieden sind.": {
    "fr": "Nous vous présentons une maquette de la page d’accueil et la retravaillons gratuitement jusqu’à ce qu’elle vous convienne.",
    "it": "Vi mostriamo una bozza della pagina iniziale e la modifichiamo gratuitamente finché non siete soddisfatti.",
    "en": "We show you a homepage draft and revise it for free until you’re happy with it."
  },
  "3. Umsetzung": {
    "fr": "3. Création",
    "it": "3. Realizzazione",
    "en": "3. Build"
  },
  "Sobald Sie den Entwurf freigeben, erstellen wir Ihre Website. Beim Business-Paket wird dann die einmalige Einrichtungsgebühr fällig.": {
    "fr": "Nous créons le site dès que vous validez la maquette. Pour la formule Business, les frais de mise en place sont alors dus.",
    "it": "Dopo la vostra approvazione della bozza realizziamo il sito. Per il piano Business, a quel punto si paga il costo iniziale una tantum.",
    "en": "Once you approve the draft, we build your site. That’s when the one-time Business setup fee is due."
  },
  "4. Veröffentlichung und Betreuung": {
    "fr": "4. Mise en ligne et suivi",
    "it": "4. Pubblicazione e assistenza",
    "en": "4. Online & looked after"
  },
  "Erst wenn die Website auf Ihrer Domain online ist, beginnt die monatliche Abrechnung. Wir betreuen sie weiterhin.": {
    "fr": "L’abonnement démarre à la mise en ligne sur votre domaine. Nous continuons à assurer le suivi.",
    "it": "Il canone mensile parte solo quando il sito è online sul vostro dominio. Continuiamo a occuparcene.",
    "en": "Your website goes live on your domain. Only then does the monthly price start, and we keep looking after it."
  },
  "In beiden Paketen enthalten": {
    "fr": "Inclus dans les deux offres",
    "it": "Incluso in entrambi i piani",
    "en": "Included in both plans"
  },
  "Hosting, SSL-Zertifikat und Backups": {
    "fr": "Hébergement, certificat SSL et sauvegardes",
    "it": "Hosting, certificato SSL e backup",
    "en": "Hosting, SSL certificate & backups"
  },
  "Texte, die wir mit Ihnen erarbeiten": {
    "fr": "Textes rédigés avec vous",
    "it": "Testi scritti insieme a voi",
    "en": "Texts we write together with you"
  },
  "Impressum und Datenschutz (nDSG)": {
    "fr": "Mentions légales et confidentialité (nLPD)",
    "it": "Note legali e privacy (nLPD)",
    "en": "Legal notice & privacy policy (nDSG)"
  },
  "Schnell und für Smartphones optimiert": {
    "fr": "Site rapide et adapté aux mobiles",
    "it": "Sito veloce e ottimizzato per smartphone",
    "en": "Fast and built for phones"
  },
  "Grundoptimierung für Google (SEO)": {
    "fr": "Référencement de base sur Google (SEO)",
    "it": "Ottimizzazione di base per Google (SEO)",
    "en": "Basic Google optimisation (SEO)"
  },
  "Die Domain gehört Ihnen": {
    "fr": "Le domaine vous appartient",
    "it": "Il dominio è vostro",
    "en": "The domain belongs to you"
  },
  "Häufige Fragen": {
    "fr": "Questions fréquentes",
    "it": "Domande frequenti",
    "en": "Common questions"
  },
  "Was, wenn mir der Entwurf nicht gefällt?": {
    "fr": "Et si la maquette ne me plaît pas ?",
    "it": "E se la bozza non mi piace?",
    "en": "What if I don't like the draft?"
  },
  "Sagen Sie uns, was Ihnen noch nicht gefällt. Wir passen den Entwurf an oder probieren eine andere Richtung aus, bis er zu Ihnen passt. Sie zahlen erst, wenn Sie einen Entwurf freigeben. Wenn keiner passt, zahlen Sie nichts.": {
    "fr": "Dites-nous ce que vous aimeriez changer. Nous retravaillons la maquette ou proposons une autre piste jusqu’à ce que le résultat vous convienne. Vous ne payez rien avant de valider une maquette. Si vous arrêtez avant, vous ne devez rien.",
    "it": "Diteci cosa vorreste cambiare. Rivediamo la bozza o proviamo un’altra soluzione finché il risultato non vi soddisfa. Pagate solo dopo aver approvato una bozza. Se decidete di fermarvi prima, non dovete nulla.",
    "en": "Tell us what you’d change. We’ll keep refining the draft or try a different design until it feels right. You only pay once you approve a draft. If you decide to stop before then, you owe nothing."
  },
  "Kann ich jederzeit kündigen?": {
    "fr": "Puis-je résilier à tout moment ?",
    "it": "Posso disdire in qualsiasi momento?",
    "en": "Can I cancel anytime?"
  },
  "Ja. Beide Pakete sind jederzeit kündbar, ohne Mindestlaufzeit.": {
    "fr": "Oui. Vous pouvez résilier les deux formules à tout moment, sans durée minimale.",
    "it": "Sì. Potete disdire entrambi i piani in qualsiasi momento, senza una durata minima.",
    "en": "Yes. You can cancel either plan at any time. There’s no minimum term."
  },
  "Gehört mir die Website?": {
    "fr": "Le site m’appartient-il ?",
    "it": "Il sito è mio?",
    "en": "Do I own the website?"
  },
  "Die Domain gehört Ihnen von Anfang an. Wir betreiben die Website für Sie. Wenn Sie die Website auf Ihr eigenes Konto übertragen lassen möchten, kostet das einmalig CHF 300.": {
    "fr": "Le nom de domaine est à vous dès le premier jour. Nous gérons le site pour vous. Si vous souhaitez le transférer sur votre propre compte, cette prestation facultative coûte CHF 300 en une seule fois.",
    "it": "Il dominio è vostro fin dal primo giorno. Gestiamo il sito per voi. Se volete trasferirlo sul vostro account, il servizio facoltativo costa CHF 300 una tantum.",
    "en": "The domain is yours from day one. We run the website for you. If you’d like us to move it to your own account, we charge a one-time transfer fee of CHF 300."
  },
  "Was umfasst der monatliche Support?": {
    "fr": "Que comprend l’assistance mensuelle ?",
    "it": "Cosa include l’assistenza mensile?",
    "en": "What does monthly support cover?"
  },
  "Beide Pakete enthalten bis zu 2 Stunden Support pro Monat, etwa für Änderungen an Preisen, Öffnungszeiten, Texten oder Fotos. Zusätzliche Arbeiten kosten CHF 110 pro Stunde und erfolgen nur nach Ihrer Zustimmung.": {
    "fr": "Les deux formules incluent jusqu’à 2 heures d’assistance par mois pour mettre à jour vos tarifs, horaires, textes ou photos. Tout travail supplémentaire est facturé CHF 110 par heure avec votre accord préalable.",
    "it": "Entrambi i piani includono fino a 2 ore di assistenza al mese per aggiornare prezzi, orari, testi o foto. Il lavoro extra costa CHF 110 all’ora e richiede la vostra approvazione preventiva.",
    "en": "Both plans include up to 2 hours of support per month for updates such as prices, opening hours, text and photos. Extra work costs CHF 110 per hour and requires your approval first."
  },
  "Wie bezahle ich?": {
    "fr": "Comment payer ?",
    "it": "Come si paga?",
    "en": "How do I pay?"
  },
  "Sie bezahlen per Kreditkarte, zum Beispiel mit Visa. Die monatliche Abrechnung beginnt, sobald Ihre Website online ist. Beim Business-Paket zahlen Sie einmalig CHF 299 für die Einrichtung, nachdem Sie den Entwurf freigegeben haben.": {
    "fr": "Vous pouvez payer par carte de crédit, notamment par Visa. La facturation mensuelle commence à la mise en ligne du site. Pour la formule Business, les frais uniques de CHF 299 sont dus après validation de la maquette.",
    "it": "Potete pagare con carta di credito, compresa Visa. La fatturazione mensile inizia quando il sito va online. Per il piano Business, il costo iniziale di CHF 299 è dovuto una sola volta dopo la vostra approvazione della bozza.",
    "en": "You can pay by credit card, including Visa. Monthly billing starts when your website goes live. On Business, the one-time CHF 299 setup fee is due after you approve the draft."
  },
  "Wer schreibt und übersetzt die Texte?": {
    "fr": "Qui rédige et traduit les textes ?",
    "it": "Chi scrive e traduce i testi?",
    "en": "Who writes and translates the texts?"
  },
  "Wir übernehmen das nach einem kurzen Gespräch. Sie lesen die Sprachen durch, die Sie gut kennen, und geben alle Texte vor dem Start frei.": {
    "fr": "Nous nous en chargeons après un court échange. Relisez les langues que vous maîtrisez et validez tous les textes avant la mise en ligne.",
    "it": "Ce ne occupiamo noi dopo una breve chiamata. Rileggete le lingue che conoscete e approvate tutti i testi prima della pubblicazione.",
    "en": "We do, after a short call with you. Before launch, please read through the languages you know well. You approve all texts."
  },
  "Wie lange dauert es bis zur Veröffentlichung?": {
    "fr": "Combien de temps faut-il pour créer mon site ?",
    "it": "Quanto tempo serve per realizzare il sito?",
    "en": "How long will my website take?"
  },
  "Wie lange Entwurf und Umsetzung dauern, hängt von der Anzahl der Seiten, den Sprachen und den gewünschten Funktionen ab. Nach unserem ersten Gespräch geben wir Ihnen eine Einschätzung für Ihr Projekt.": {
    "fr": "Le délai pour la maquette et la mise en ligne dépend du nombre de pages, des langues et des fonctionnalités souhaitées. Après notre premier échange, nous vous donnons une estimation adaptée à votre projet.",
    "it": "I tempi per la bozza e la pubblicazione dipendono dal numero di pagine, dalle lingue e dalle funzioni richieste. Dopo il primo colloquio vi daremo una stima per il vostro progetto.",
    "en": "The timing for both the draft and the finished site depends on the number of pages, languages and features you need. After our first conversation, we’ll give you an estimate for your project."
  },
  "Erzählen Sie uns kurz von Ihrem Betrieb. Wir antworten innert eines Arbeitstags.": {
    "fr": "Présentez-nous votre activité en quelques mots. Réponse sous un jour ouvré.",
    "it": "Raccontateci brevemente della vostra attività. Rispondiamo entro un giorno lavorativo.",
    "en": "Tell us briefly what you do. We'll reply within 1 working day."
  },
  "Erster Entwurf kostenlos.": {
    "fr": "Première maquette gratuite.",
    "it": "Prima bozza gratuita.",
    "en": "See a draft for free first."
  },
  "Sie zahlen nur, wenn er Ihnen gefällt.": {
    "fr": "Vous payez uniquement si elle vous plaît.",
    "it": "Pagate solo se vi piace.",
    "en": "You only pay if you like it."
  },
  "Lieber per WhatsApp?": {
    "fr": "Vous préférez WhatsApp ?",
    "it": "Preferite WhatsApp?",
    "en": "Prefer WhatsApp?"
  },
  "WhatsApp schreiben": {
    "fr": "Écrire sur WhatsApp",
    "it": "Scrivi su WhatsApp",
    "en": "Message us on WhatsApp"
  },
  "Name": {
    "fr": "Nom",
    "it": "Nome",
    "en": "Name"
  },
  "E-Mail": {
    "fr": "E-mail",
    "it": "E-mail",
    "en": "Email"
  },
  "Telefon (optional)": {
    "fr": "Téléphone (facultatif)",
    "it": "Telefono (facoltativo)",
    "en": "Phone (optional)"
  },
  "Was brauchen Sie?": {
    "fr": "De quoi avez-vous besoin ?",
    "it": "Di cosa avete bisogno?",
    "en": "What do you need?"
  },
  "Website Starter (CHF 49/Monat)": {
    "fr": "Site Starter (CHF 49/mois)",
    "it": "Sito Starter (CHF 49/mese)",
    "en": "Website Starter (CHF 49 / month)"
  },
  "Website Business (CHF 79/Monat)": {
    "fr": "Site Business (CHF 79/mois)",
    "it": "Sito Business (CHF 79/mese)",
    "en": "Website Business (CHF 79 / month)"
  },
  "Shop oder Web-App": {
    "fr": "Boutique ou application web",
    "it": "Negozio o app web",
    "en": "Shop or web app"
  },
  "Noch unsicher": {
    "fr": "Je ne sais pas encore",
    "it": "Non lo so ancora",
    "en": "Not sure yet"
  },
  "Nachricht (optional)": {
    "fr": "Message (facultatif)",
    "it": "Messaggio (facoltativo)",
    "en": "Message (optional)"
  },
  "Anfrage senden": {
    "fr": "Envoyer la demande",
    "it": "Invii la richiesta",
    "en": "Send request"
  },
  "Mit dem Absenden akzeptieren Sie unsere": {
    "fr": "En envoyant ce formulaire, vous acceptez notre",
    "it": "Inviando il modulo accettate la nostra",
    "en": "By sending, you accept our"
  },
  "Datenschutzerklärung": {
    "fr": "politique de confidentialité",
    "it": "informativa sulla privacy",
    "en": "privacy policy"
  },
  "Impressum und Datenschutz": {
    "fr": "Mentions légales et confidentialité",
    "it": "Note legali e privacy",
    "en": "Legal notice & privacy"
  }
};
const LOCAL = {
  "de": {
    "form": {
      "sending": "Wird gesendet …",
      "ok": "Danke! Wir melden uns innert 1 Arbeitstag.",
      "err": "Das hat leider nicht geklappt. Schreiben Sie uns direkt an",
      "required": "Bitte Name und E-Mail ausfüllen.",
      "subject": "Anfrage Schweiz"
    },
    "wa": "Grüezi! Ich interessiere mich für eine Website.",
    "seraRequest": "Ich möchte eine Website mit Tischreservation wie bei SERA.",
    "needs": {
      "starter": "Website Starter (CHF 49/Monat)",
      "business": "Website Business (CHF 79/Monat)",
      "other": "Shop oder Web-App",
      "unsure": "Noch unsicher"
    },
    "industry": [
      "Gäste sehen Ihre Speisekarte und reservieren einen Tisch, auch wenn Sie gerade im Service sind.",
      "Zeigen Sie Angebot und Preise. Ihre Kundschaft kann direkt vom Handy aus einen Termin anfragen.",
      "Lassen Sie Ihre Kunden einen Service wählen und einen Termin für den Radwechsel oder die Kontrolle anfragen."
    ],
    "suggestions": [
      "",
      "Ich möchte eine Restaurant-Website mit Speisekarte und Reservationen.",
      "Ich möchte eine Website für meinen Salon mit Terminanfragen.",
      "Ich möchte eine Website für meine Garage mit Serviceanfragen."
    ],
    "pickup": "Abholung von",
    "change": "Zeit ändern",
    "book": "Abholung buchen",
    "placeholder": "z. B. Coiffeur in Zürich, bisher keine Website",
    "business": "Firma",
    "choose": "Branche auswählen",
    "time": "Uhrzeit",
    "slot": "Abholzeit",
    "lake": "Abendessen am Vierwaldstättersee bei Sonnenuntergang",
    "cafe": "Cappuccino und Gipfeli im Café Linde",
    "home": "PixelBuild – Websites für Schweizer KMU"
  },
  "fr": {
    "form": {
      "sending": "Envoi en cours…",
      "ok": "Merci ! Nous vous répondons dans un délai d’un jour ouvrable.",
      "err": "L’envoi a échoué. Écrivez-nous directement à",
      "required": "Merci d’indiquer votre nom et votre adresse e-mail.",
      "subject": "Demande pour la Suisse"
    },
    "wa": "Bonjour ! Votre offre de création de site web m’intéresse.",
    "seraRequest": "J’aimerais un site avec réservation de table comme SERA.",
    "needs": {
      "starter": "Site Starter (CHF 49/mois)",
      "business": "Site Business (CHF 79/mois)",
      "other": "Boutique ou application web",
      "unsure": "Je ne sais pas encore"
    },
    "industry": [
      "Vos clients consultent le menu et réservent une table, même en plein service.",
      "Présentez vos soins et vos tarifs. Vos clients peuvent demander un rendez-vous depuis leur téléphone.",
      "Vos clients choisissent une prestation et demandent un rendez-vous pour un changement de pneus ou un contrôle."
    ],
    "suggestions": [
      "",
      "J’aimerais un site de restaurant avec menu et réservations.",
      "J’aimerais un site pour mon salon avec demandes de rendez-vous.",
      "J’aimerais un site pour mon garage avec demandes de service."
    ],
    "pickup": "Collecte de",
    "change": "Changer l’heure",
    "book": "Planifier la collecte",
    "placeholder": "p. ex. salon de coiffure à Lausanne, pas encore de site",
    "business": "Entreprise",
    "choose": "Choisir une activité",
    "time": "Heure",
    "slot": "Heure de collecte",
    "lake": "Dîner au coucher du soleil au bord du lac des Quatre-Cantons",
    "cafe": "Cappuccino et croissants au Café Linde",
    "home": "PixelBuild – Sites web pour les PME suisses"
  },
  "it": {
    "form": {
      "sending": "Invio in corso…",
      "ok": "Grazie! Le rispondiamo entro 1 giorno lavorativo.",
      "err": "L’invio non è riuscito. Ci scriva direttamente a",
      "required": "Inserisca il suo nome e il suo indirizzo e-mail.",
      "subject": "Richiesta per la Svizzera"
    },
    "wa": "Buongiorno! Mi interessa un sito web.",
    "seraRequest": "Vorrei un sito con prenotazione dei tavoli come SERA.",
    "needs": {
      "starter": "Sito Starter (CHF 49/mese)",
      "business": "Sito Business (CHF 79/mese)",
      "other": "Negozio o app web",
      "unsure": "Non lo so ancora"
    },
    "industry": [
      "Gli ospiti consultano il menu e prenotano un tavolo anche durante il servizio.",
      "Mostrate trattamenti e prezzi. I clienti possono richiedere un appuntamento dal telefono.",
      "I clienti scelgono il servizio e chiedono un appuntamento per il cambio gomme o un controllo."
    ],
    "suggestions": [
      "",
      "Vorrei un sito per il mio ristorante con menu e prenotazioni.",
      "Vorrei un sito per il mio salone con richieste di appuntamento.",
      "Vorrei un sito per la mia officina con richieste di intervento."
    ],
    "pickup": "Ritiro dalle",
    "change": "Cambia orario",
    "book": "Prenota il ritiro",
    "placeholder": "p. es. parrucchiere a Lugano, ancora senza sito",
    "business": "Azienda",
    "choose": "Scegli un’attività",
    "time": "Orario",
    "slot": "Orario di ritiro",
    "lake": "Cena al tramonto sul Lago dei Quattro Cantoni",
    "cafe": "Cappuccino e cornetti al Café Linde",
    "home": "PixelBuild – Siti web per le PMI svizzere"
  },
  "en": {
    "form": {
      "sending": "Sending …",
      "ok": "Thank you! We'll reply within 1 working day.",
      "err": "That didn't work. Please write to us directly at",
      "required": "Please fill in your name and email.",
      "subject": "Enquiry Switzerland"
    },
    "wa": "Hi! I am interested in a website.",
    "seraRequest": "I’d like a website with table reservations like SERA.",
    "needs": {
      "starter": "Website Starter (CHF 49 / month)",
      "business": "Website Business (CHF 79 / month)",
      "other": "Shop or web app",
      "unsure": "Not sure yet"
    },
    "industry": [
      "Let guests check the menu and reserve a table, even when your team is busy serving dinner.",
      "Show treatments and prices, then let clients request an appointment from their phone.",
      "Let drivers pick a service and request a time for a tyre change or inspection."
    ],
    "suggestions": [
      "",
      "I’d like a restaurant website with a menu and reservations.",
      "I’d like a salon website with appointment requests.",
      "I’d like a garage website with service requests."
    ],
    "pickup": "Pickup set for",
    "change": "Change time",
    "book": "Schedule pickup",
    "placeholder": "e.g. hair salon in Zurich, no website yet",
    "business": "Business",
    "choose": "Choose a business to preview",
    "time": "Dinner time",
    "slot": "Pickup time",
    "lake": "A lakeside dinner at sunset on Lake Lucerne",
    "cafe": "Cappuccino and croissants at Café Linde",
    "home": "PixelBuild — Websites for Swiss businesses"
  }
};
