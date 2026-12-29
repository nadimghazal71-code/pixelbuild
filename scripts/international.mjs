// Build a standalone, English-first USD page from the Swiss homepage.
// Shared components and translations come from index.html and content.js.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';

// Add the same market controls to both pages at build time.
function marketTemplate(root) {
  const path = join(root,'index.html');
  const html = readFileSync(path,'utf8')
    .replace('<html lang="de-CH">','<html lang="de-CH" data-market="ch">')
    .replace(/(studio\.css|site\.js|content\.js|space\.js|studio\.js)\?v=\d+/g,'$1?v=19')
    .replace('<label class="language"><svg class="icon"><use href="#i-globe"/></svg>',
      `<label class="language market"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg><span id="currency">CHF</span><svg class="icon chev" aria-hidden="true"><use href="#i-down"/></svg>
<select id="market" aria-label="Firmensitz"><option value="ch">Schweiz · CHF</option><option value="intl">International · USD</option></select></label>
<label class="language lang-choice">`)
    .replace('<h2>Preise für Websites.</h2>', `<h2>Preise für Websites.</h2>
      <div class="region-note"><span>Für Firmen mit Sitz in der Schweiz.</span> <a id="switchMarket" href="/international/#prices">Internationale Preise ansehen</a></div>`)
    .replaceAll('href="legal.html?lang=de"','href="legal.html?lang=de" target="_blank" rel="noopener"');
  if(!html.includes('id="market"') || !html.includes('id="switchMarket"')) throw Error('Market selector missing');
  writeFileSync(path,html);
  return html;
}

export function buildInternational(root) {
  const dir=join(root,'international');
  mkdirSync(dir,{recursive:true});
  const source=readFileSync(join(root,'content.js'),'utf8');
  const data=name=>JSON.parse(source.split('const '+name+' = ')[1].split(/;\r?\n/)[0]);
  const SITE=data('SITE'), TEXT=data('TEXT'), LOCAL=data('LOCAL'), copy=data('COPY');
  const byEnglish = new Map(Object.entries(copy).map(([key,v])=>[v.en,key]));
  const override=(en,english,de,fr,it)=>{
    const key=byEnglish.get(en);
    if(!key)throw Error('International translation missing for '+en);
    copy[key]={en:english,de,fr,it};
  };
  override("PixelBuild — Websites for Swiss businesses","PixelBuild — Websites for small businesses","PixelBuild – Websites für kleine Unternehmen","PixelBuild – Sites web pour petites entreprises","PixelBuild – Siti web per piccole imprese");
  override("Swiss businesses.","small businesses.","kleine Betriebe.","les petites entreprises.","le piccole imprese.");
  override("For businesses based in Switzerland.","For businesses based outside Switzerland.","Für Firmen mit Sitz ausserhalb der Schweiz.","Pour les entreprises établies hors de Suisse.","Per le aziende con sede fuori dalla Svizzera.");
  override("See international pricing","See Swiss pricing","Schweizer Preise ansehen","Voir les tarifs suisses","Vedi i prezzi svizzeri");
  override("1 or 2 languages","1 language","1 Sprache","1 langue","1 lingua");
  override("Up to 10 pages","Up to 5 pages","Bis zu 5 Seiten","Jusqu’à 5 pages","Fino a 5 pagine");
  override("German, French, Italian, English","Up to 2 languages","Bis zu 2 Sprachen","Jusqu’à 2 langues","Fino a 2 lingue");
  override("Up to 1 hour of changes a month","Up to 30 minutes of edits a month","Bis zu 30 Minuten Änderungen pro Monat","Jusqu’à 30 minutes de modifications par mois","Fino a 30 minuti di modifiche al mese");
  override("Legal notice & privacy policy (nDSG)","We add your legal and privacy notices","Einbindung Ihrer Rechts- und Datenschutzhinweise","Intégration de vos mentions légales et de votre politique de confidentialité","Inserimento delle vostre note legali e della vostra informativa sulla privacy");
  override("One website. Four languages.","Try a multilingual website.","Eine Website in mehreren Sprachen.","Un site en plusieurs langues.","Un sito in più lingue.");
  override("Switch the language on Café Linde’s website and try a booking. The Business plan includes German, French, Italian and English.",
    "Try booking a table at Café Linde in four languages. The international Business plan includes two languages of your choice.",
    "Reservieren Sie beim Café Linde zur Probe in vier Sprachen. Im internationalen Business-Paket sind zwei Sprachen Ihrer Wahl enthalten.",
    "Testez la réservation du Café Linde en quatre langues. La formule Business internationale inclut deux langues au choix.",
    "Provate a prenotare al Café Linde in quattro lingue. Il piano Business internazionale include due lingue a scelta.");
  override("All prices are final prices in CHF, with no VAT (we're not VAT-registered). You pay the domain directly to the provider. 12-month minimum term, then you can cancel at the end of any month.",
    "Prices in US dollars. You pay your domain provider directly. The minimum term is 12 months from launch. After that, you can cancel at the end of any month.",
    "Preise in US-Dollar. Sie bezahlen die Domain direkt beim Anbieter. Mindestlaufzeit 12 Monate ab Veröffentlichung, danach auf jedes Monatsende kündbar.",
    "Prix en dollars américains. Vous payez le domaine directement au fournisseur. Engagement de 12 mois dès la mise en ligne, puis résiliation possible à la fin de chaque mois.",
    "Prezzi in dollari statunitensi. Pagate il dominio direttamente al fornitore. Durata minima di 12 mesi dalla pubblicazione, poi disdetta possibile alla fine di ogni mese.");
  override("For example prices, opening hours, texts or photos: up to 15 minutes a month with Starter, up to 1 hour with Business. Extra work is CHF 110 an hour, agreed with you first.",
    "We can update prices, opening hours, text and photos. Starter includes 15 minutes per month and Business includes 30. Extra work costs USD 45 per hour with your prior approval.",
    "Wir aktualisieren Preise, Öffnungszeiten, Texte und Fotos. Starter umfasst 15 Minuten pro Monat, Business 30 Minuten. Mehrarbeit kostet nach Absprache USD 45 pro Stunde.",
    "Tarifs, horaires, textes et photos sont modifiables. Starter inclut 15 minutes par mois, Business 30 minutes. Au-delà, nous facturons 45 USD par heure avec votre accord préalable.",
    "Possiamo aggiornare prezzi, orari, testi e foto. Starter include 15 minuti al mese, Business 30 minuti. Il lavoro extra costa 45 USD all’ora previa approvazione.");
  const usd=text=>text.replaceAll('CHF 490','USD 199').replaceAll('CHF 49','USD 29').replaceAll('CHF 79','USD 59').replaceAll('CHF 300','USD 149');
  const COPY={};
  for(const [key,row] of Object.entries(copy)){
    row.de ??= key;
    for(const l of Object.keys(row)) row[l]=usd(row[l]);
    if(Object.hasOwn(COPY,row.en))throw Error('Duplicate translation '+row.en);
    COPY[row.en]={de:row.de,fr:row.fr,it:row.it};
  }
  for(const [lang,local] of Object.entries(LOCAL)){
    local.home=copy[byEnglish.get("PixelBuild — Websites for Swiss businesses")][lang];
    local.form.subject="PixelBuild International (USD)";
    for(const k of ['starter','business'])local.needs[k]=usd(local.needs[k]);
    local.placeholder={en:"e.g. a new salon that needs online bookings",de:"z. B. ein neuer Salon mit Online-Buchung",fr:"p. ex. un salon avec prise de rendez-vous en ligne",it:"es. un salone con prenotazioni online"}[lang];
  }
  const encode=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  let html=marketTemplate(root)
    .replace(/<p class="person">.*?<\/p>/, '<p class="person"><i aria-hidden="true">PB</i><span><b>PixelBuild</b><small>International · USD</small></span></p>')
    .replace(/(PixelBuild · )<span>[^<]+<\/span> · /,'$1')
    .replace('id="company">Firma','id="company">Business')
    .replace(/(id="message" placeholder=")[^"]*"/,'$1'+LOCAL.en.placeholder+'"')
    .replace('lang="de-CH" data-market="ch"','lang="en" data-market="intl"')
    .replaceAll('="https://pixelbuild.ch/"','="https://pixelbuild.ch/international/"')
    .replace('og-image.png?v=17','og-international.png?v=19')
    .replace(/(<meta (?:property="og:description"|name="description") content=")[^"]+"/g,'$1Websites for small businesses outside Switzerland from USD 29 a month. Hosting and support included. See your first draft for free."')
    .replace(/(<meta property="og:title" content=")[^"]+"/,'$1'+LOCAL.en.home+'"')
    .replace(/((?:src|srcset|href)=")(?!(?:#|https?:|\/|content\.js))/g,'$1/')
    .replaceAll('?lang=de','?lang=en&amp;market=intl')
    .replaceAll('/legal.html?lang=en&amp;market=intl','/legal.html?lang=en')
    .replace('href="/international/#prices"','href="/?lang=en#prices"')
    .replace('id="currency">CHF','id="currency">USD')
    .replace('value="intl">','value="intl" selected>')
    .replace('id="langCode">DE','id="langCode">EN')
    .replace('value="en">English','value="en" selected>English')
    .replace('aria-label="Firmensitz"','aria-label="Business location"')
    .replace('<span>CHF</span> 49 ','<span>USD</span> 29 ')
    .replace('<span>CHF</span> 79 ','<span>USD</span> 59 ')
    .replace(/>([^<>]+)</g,(original,text)=>{
      const key=text.trim().replaceAll('&amp;','&');
      if(!Object.hasOwn(copy,key))return original;
      return '>'+text.replace(text.trim(),()=>encode(copy[key].en))+'<';
    });
  if(/CHF\s*\d|Schweizer KMU|Switzerland · CHF.*Switzerland · CHF/.test(html) ||
      !html.includes('USD 29 a month') || !html.includes('USD 199 one-time setup') ||
      !html.includes('Up to 5 pages') || !html.includes('USD 59 / month'))throw Error('Check international copy and prices');
  writeFileSync(join(dir,'index.html'), html);
  const bundle={SITE,TEXT,COPY,LOCAL};
  writeFileSync(join(dir,'content.js'),Object.entries(bundle).map(([key,val])=>'const '+key+' = '+JSON.stringify(val)+';').join('\n'));
}
