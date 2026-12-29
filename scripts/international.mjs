// Build a standalone, English-first USD page from the Swiss homepage.
// Shared components and translations come from index.html and content.js.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';

// Both storefronts use the same package sizes and nominal prices.
// Normalise the original German template and its translation keys together.
const prices = text => text.replace(/CHF (490|49|79)\b/g, (_,n) =>
  'CHF ' + ({490:299,49:50,79:90})[n]);
const notifications = `<div class="notification n-req" aria-hidden="true"><i><svg class="icon"><use href="#i-chat"/></svg></i><div><strong>Neue Anfrage</strong><small>über Ihre Website</small></div></div>
        <div class="notification n-paid" aria-hidden="true"><i><svg class="icon"><use href="#i-check"/></svg></i><div><strong>Zahlung erhalten</strong><small>TWINT · soeben</small></div><bdi>CHF 85.–</bdi></div>`;
const mapHint = "Wählen Sie im Café Linde eine Sprache. Die passende Region leuchtet auf der Karte auf. Im Business-Paket sind alle vier Sprachen enthalten.";

function marketTemplate(root) {
  const path = join(root,'index.html');
  const html = prices(readFileSync(path,'utf8'))
    .replace('<span>CHF</span> 49 ','<span>CHF</span> 50 ')
    .replace('<span>CHF</span> 79 ','<span>CHF</span> 90 ')
    .replace('og-image.png?v=17','og-image.png?v=20')
    .replace(/Wechseln Sie die Sprache beim Café Linde[^<]*</,mapHint+'<')
    .replace(/(<span id="cafeHint"[^>]*><\/span>(?:\s*<\/div>){5})/, '$1\n        '+notifications)
    .replace('<html lang="de-CH">','<html lang="de-CH" data-market="ch">')
    .replace(/(studio\.css|site\.js|content\.js|space\.js|studio\.js)\?v=\d+/g,'$1?v=20')
    .replace('<label class="language"><svg class="icon"><use href="#i-globe"/></svg>',
      `<label class="language market"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg><span id="currency">CHF</span><svg class="icon chev" aria-hidden="true"><use href="#i-down"/></svg>
<select id="market" aria-label="Währung"><option value="ch">CHF</option><option value="intl">USD</option></select></label>
<label class="language lang-choice">`)
    .replaceAll('href="legal.html?lang=de"','href="legal.html?lang=de" target="_blank" rel="noopener"');
  if(!html.includes('id="market"') || !html.includes('notification n-paid')) throw Error('Currency or café preview missing');
  writeFileSync(path,html);
  return html;
}

export function buildInternational(root) {
  const dir=join(root,'international');
  mkdirSync(dir,{recursive:true});
  const source=prices(readFileSync(join(root,'content.js'),'utf8'));
  const data=name=>JSON.parse(source.split('const '+name+' = ')[1].split(/;\r?\n/)[0]);
  const SITE=data('SITE'), TEXT=data('TEXT'), LOCAL=data('LOCAL'), copy=data('COPY');
  for(const key of Object.keys(copy)){
    if(key.startsWith("Wechseln Sie die Sprache beim Café Linde") || ["Schweiz · CHF","International · USD","Für Firmen mit Sitz in der Schweiz.","Internationale Preise ansehen"].includes(key))delete copy[key];
  }
  Object.assign(copy,{
    [mapHint]:{
      en:"Pick a language in the café demo. The website switches and the matching region lights up on the map. Business includes all four languages.",
      fr:"Choisissez une langue sur le site du Café Linde. La région correspondante s’illumine sur la carte. Les quatre langues sont incluses dans la formule Business.",
      it:"Scegliete una lingua sul sito del Café Linde. La regione corrispondente si illumina sulla mappa. Business include tutte e quattro le lingue."
    },
    "Neue Anfrage":{en:"New enquiry",fr:"Nouvelle demande",it:"Nuova richiesta"},
    "über Ihre Website":{en:"via your website",fr:"via votre site",it:"dal vostro sito"},
    "Zahlung erhalten":{en:"Payment received",fr:"Paiement reçu",it:"Pagamento ricevuto"},
    "TWINT · soeben":{en:"TWINT · just now",fr:"TWINT · à l’instant",it:"TWINT · ora"}
  });
  const writeBundle=(folder,bundle)=>writeFileSync(join(folder,'content.js'),
    Object.entries(bundle).map(([key,val])=>'const '+key+' = '+JSON.stringify(val)+';').join('\n'));
  writeBundle(root,{SITE,TEXT,COPY:copy,LOCAL});
  const byEnglish = new Map(Object.entries(copy).map(([key,v])=>[v.en,key]));
  const override=(en,english,de,fr,it)=>{
    const key=byEnglish.get(en);
    if(!key)throw Error('International translation missing for '+en);
    copy[key]={en:english,de,fr,it};
  };
  override("PixelBuild — Websites for Swiss businesses","PixelBuild — Websites for small businesses","PixelBuild – Websites für kleine Unternehmen","PixelBuild – Sites web pour petites entreprises","PixelBuild – Siti web per piccole imprese");
  override("Swiss businesses.","small businesses.","kleine Betriebe.","les petites entreprises.","le piccole imprese.");
  override("Legal notice & privacy policy (nDSG)","We add your legal and privacy notices","Einbindung Ihrer Rechts- und Datenschutzhinweise","Intégration de vos mentions légales et de votre politique de confidentialité","Inserimento delle vostre note legali e della vostra informativa sulla privacy");
  override("TWINT · just now","Card · just now","Karte · soeben","Carte · à l’instant","Carta · ora");
  override("All prices are final prices in CHF, with no VAT (we're not VAT-registered). You pay the domain directly to the provider. 12-month minimum term, then you can cancel at the end of any month.",
    "Prices in US dollars. You pay your domain provider directly. The minimum term is 12 months from launch. After that, you can cancel at the end of any month.",
    "Preise in US-Dollar. Sie bezahlen die Domain direkt beim Anbieter. Mindestlaufzeit 12 Monate ab Veröffentlichung, danach auf jedes Monatsende kündbar.",
    "Prix en dollars américains. Vous payez le domaine directement au fournisseur. Engagement de 12 mois dès la mise en ligne, puis résiliation possible à la fin de chaque mois.",
    "Prezzi in dollari statunitensi. Pagate il dominio direttamente al fornitore. Durata minima di 12 mesi dalla pubblicazione, poi disdetta possibile alla fine di ogni mese.");
  // Optional transfer and extra work retain their existing local rates.
  const usd=text=>text.replaceAll('CHF 300','USD 149').replaceAll('CHF 110','USD 45').replaceAll('CHF ','USD ');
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
    .replace('og-image.png?v=20','og-international.png?v=20')
    .replace(/(<meta (?:property="og:description"|name="description") content=")[^"]+"/g,'$1Websites for small businesses outside Switzerland from USD 50 a month. Hosting and support included. See your first draft for free."')
    .replace(/(<meta property="og:title" content=")[^"]+"/,'$1'+LOCAL.en.home+'"')
    .replace(/((?:src|srcset|href)=")(?!(?:#|https?:|\/|content\.js))/g,'$1/')
    .replaceAll('?lang=de','?lang=en&amp;market=intl')
    .replaceAll('/legal.html?lang=en&amp;market=intl','/legal.html?lang=en')
    .replace('id="currency">CHF','id="currency">USD')
    .replace('value="intl">','value="intl" selected>')
    .replace('id="langCode">DE','id="langCode">EN')
    .replace('value="en">English','value="en" selected>English')
    .replace('aria-label="Währung"','aria-label="Currency"')
    .replaceAll('<span>CHF</span>','<span>USD</span>')
    .replace('CHF 85.–','USD 85')
    .replace(/>([^<>]+)</g,(original,text)=>{
      const key=text.trim().replaceAll('&amp;','&');
      if(!Object.hasOwn(copy,key))return original;
      return '>'+text.replace(text.trim(),()=>encode(copy[key].en))+'<';
    });
  if(/CHF\s*\d|Schweizer KMU|switchMarket/.test(html) ||
      !html.includes('USD 50 a month') || !html.includes('USD 299 one-time setup') ||
      !html.includes('Up to 10 pages') || !html.includes('USD 90 / month'))throw Error('Check international copy and prices');
  writeFileSync(join(dir,'index.html'), html);
  writeBundle(dir,{SITE,TEXT,COPY,LOCAL});
}
