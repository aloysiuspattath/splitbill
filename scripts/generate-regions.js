import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const regions = [
  // Existing English Regions
  { code: 'in', country: 'India', currency: 'INR', lang: 'en-IN' },
  { code: 'us', country: 'United States', currency: 'USD', lang: 'en-US' },
  { code: 'uk', country: 'United Kingdom', currency: 'GBP', lang: 'en-GB' },
  { code: 'ae', country: 'UAE', currency: 'AED', lang: 'en-AE' },
  { code: 'eu', country: 'Europe', currency: 'EUR', lang: 'en-IE' },
  { code: 'au', country: 'Australia', currency: 'AUD', lang: 'en-AU' },
  { code: 'ca', country: 'Canada', currency: 'CAD', lang: 'en-CA' },
  { code: 'sg', country: 'Singapore', currency: 'SGD', lang: 'en-SG' },

  // International Markets
  { code: 'es', country: 'Espa\u00f1a', currency: 'EUR', lang: 'es-ES' },
  { code: 'mx', country: 'M\u00e9xico', currency: 'MXN', lang: 'es-MX' },
  { code: 'br', country: 'Brasil', currency: 'BRL', lang: 'pt-BR' },
  { code: 'de', country: 'Deutschland', currency: 'EUR', lang: 'de-DE' },
  { code: 'jp', country: '\u65e5\u672c', currency: 'JPY', lang: 'ja-JP' },
  { code: 'id', country: 'Indonesia', currency: 'IDR', lang: 'id-ID' },
  { code: 'fr', country: 'France', currency: 'EUR', lang: 'fr-FR' },
  { code: 'it', country: 'Italia', currency: 'EUR', lang: 'it-IT' },
];

const localizedSeo = {
  es: {
    title: 'SplitBill España - Divisor de Cuentas Gratis y Escáner OCR de Tickets',
    description: 'Divide cuentas de restaurante con amigos al instante. Escanea tickets con OCR local, reparte platos por raciones y calcula impuestos y descuentos sin errores de redondeo. 100% gratis y privado.',
    keywords: 'dividir cuenta, divisor de cuentas, repartir gastos restaurante, escaner de tickets ocr, dividir ticket, app dividir cuentas gratis, dividir cuenta sin registro',
    ogDesc: 'Divisor de cuentas gratis y 100% privado. Escanea tickets con OCR local, reparte por raciones y calcula impuestos y descuentos con exactitud. Sin registro.',
    h1: 'Divisor de Cuentas Gratis y Escáner de Tickets',
    p: 'Divide cuentas de restaurante con amigos al instante. Escanea tickets con OCR local, asigna platos por raciones y calcula cada parte exacta sin errores de redondeo. Sin registro.',
    receiptLink: 'Guía del Escáner de Tickets',
    altLink: 'Alternativa a Splitwise',
  },
  mx: {
    title: 'SplitBill México - Dividir Cuentas Gratis y Escáner OCR de Tickets',
    description: 'Divide cuentas de restaurante con amigos fácilmente. Escanea tickets con OCR local, reparte platillos por porciones y calcula propina, IVA y descuentos sin errores de redondeo. 100% gratis y privado.',
    keywords: 'dividir cuenta, calculadora dividir cuenta, repartir cuenta restaurante, escaner de tickets ocr, dividir gastos amigos, app dividir cuenta gratis, sin registro',
    ogDesc: 'Divisor de cuentas gratis y 100% privado en México. Escanea tickets con OCR local, reparte por porciones y calcula propina e impuestos exactos. Sin registro.',
    h1: 'Divisor de Cuentas Gratis y Escáner de Tickets',
    p: 'Divide cuentas de restaurante con amigos al instante. Escanea tickets con OCR local, asigna platillos por porciones y calcula cada parte exacta sin errores de redondeo. Sin registro.',
    receiptLink: 'Guía del Escáner de Tickets',
    altLink: 'Alternativa a Splitwise',
  },
  br: {
    title: 'SplitBill Brasil - Divisor de Contas Grátis e Leitor OCR de Notas',
    description: 'Divida contas de restaurante com amigos sem complicação. Escaneie recibos com OCR local, divida itens por porções e rateie taxas e descontos sem erro de arredondamento. 100% grátis e privado.',
    keywords: 'dividir conta, divisor de contas, dividir conta restaurante, leitor de recibo ocr, rachar conta, app dividir conta grátis, dividir conta sem cadastro',
    ogDesc: 'Divisor de contas grátis e 100% privado. Escaneie notas com OCR local, divida por porções e calcule taxas e descontos com precisão exata. Sem cadastro.',
    h1: 'Divisor de Contas Grátis e Leitor de Recibos',
    p: 'Divida contas de restaurante com amigos na hora. Escaneie notas com OCR local, atribua itens por porções e calcule o valor exato de cada pessoa sem erro de arredondamento. Sem cadastro.',
    receiptLink: 'Guia do Leitor de Recibos',
    altLink: 'Alternativa ao Splitwise',
  },
  de: {
    title: 'SplitBill Deutschland - Kostenloser Rechnungsaufteiler & OCR-Belegscanner',
    description: 'Restaurantrechnungen mühelos mit Freunden teilen. Scanne Belege per lokalem OCR, teile Gerichte nach Portionen und berechne Steuern, Trinkgeld & Rabatte ohne Rundungsfehler. 100% kostenlos & privat.',
    keywords: 'rechnung teilen, rechnungsaufteiler, restaurantrechnung teilen, belegscanner ocr, kosten teilen app, kostenlos rechnung splitten, ohne registrierung',
    ogDesc: 'Kostenloser, 100% privater Rechnungsaufteiler. Belege lokal per OCR scannen, nach Portionen teilen und Steuern & Rabatte centgenau aufteilen. Keine Anmeldung nötig.',
    h1: 'Kostenloser Rechnungsaufteiler & Belegscanner',
    p: 'Teile Restaurantrechnungen sofort mit Freunden. Scanne Belege per lokalem OCR, weise Gerichte nach Portionen zu und berechne jeden Anteil centgenau ohne Rundungsfehler. Ohne Registrierung.',
    receiptLink: 'Belegscanner-Anleitung',
    altLink: 'Splitwise-Alternative',
  },
  jp: {
    title: 'SplitBill 日本 - 無料の割り勘アプリ＆ローカルOCRレシートスキャン',
    description: 'レストランの会計を友達と簡単に割り勘。ローカルOCRでレシートを読み取り、シェアした料理の割合や税金・割引を誤差ゼロで自動計算。100%無料・登録不要・完全プライベート。',
    keywords: '割り勘, 割り勘アプリ, レシート スキャン, レシート 割り勘, 無料 割り勘, 会計 分割, 登録不要 割り勘',
    ogDesc: '100%無料＆完全プライベートな割り勘アプリ。ローカルOCRでレシートを読み取り、料理ごとのシェアや税金・割引を正確に計算。登録不要。',
    h1: '無料の割り勘ツール＆レシートスキャナー',
    p: 'レストランの会計を友達とすぐに割り勘。ローカルOCRでレシートをスキャンし、料理ごとのシェア割合や税金・割引を誤差ゼロで計算します。登録不要。',
    receiptLink: 'レシートスキャンガイド',
    altLink: 'Splitwiseの代替アプリ',
  },
  id: {
    title: 'SplitBill Indonesia - Aplikasi Bagi Tagihan Gratis & Scan Struk OCR',
    description: 'Bagi tagihan restoran bersama teman dengan mudah. Scan struk dengan OCR lokal, bagi menu berdasarkan porsi, hitung pajak & diskon tanpa selisih pembulatan. 100% gratis & privat.',
    keywords: 'bagi tagihan, split bill, aplikasi bagi tagihan, scan struk ocr, patungan makan, split bill gratis, tanpa daftar',
    ogDesc: 'Aplikasi bagi tagihan gratis & 100% privat. Scan struk dengan OCR lokal, bagi per porsi, dan hitung pajak serta diskon dengan presisi penuh. Tanpa perlu login.',
    h1: 'Pembagi Tagihan Gratis & Pemindai Struk OCR',
    p: 'Bagi tagihan restoran bersama teman secara instan. Scan struk dengan OCR lokal, tentukan porsi setiap menu, dan hitung bagian masing-masing tanpa selisih pembulatan. Tanpa daftar.',
    receiptLink: 'Panduan Scan Struk',
    altLink: 'Alternatif Splitwise',
  },
  fr: {
    title: 'SplitBill France - Partage d’Addition Gratuit & Scanner OCR de Tickets',
    description: 'Partagez vos additions de restaurant entre amis sans effort. Scannez vos tickets avec OCR local, répartissez les plats par portions et calculez taxes et remises sans erreur d’arrondi. 100% gratuit & privé.',
    keywords: 'partager addition, diviser addition, calculateur addition restaurant, scanner ticket ocr, partager frais amis, application gratuit sans inscription',
    ogDesc: 'Outil gratuit et 100% privé pour partager vos additions. Scannez vos tickets en local via OCR, répartissez par portions et calculez chaque part au centime près. Sans inscription.',
    h1: 'Partage d’Addition Gratuit & Scanner de Tickets',
    p: 'Partagez instantanément vos additions de restaurant entre amis. Scannez vos tickets via OCR local, attribuez les plats par portions et calculez chaque part sans erreur d’arrondi. Sans inscription.',
    receiptLink: 'Guide du Scanner de Tickets',
    altLink: 'Alternative à Splitwise',
  },
  it: {
    title: 'SplitBill Italia - Dividi Conto Gratis & Scanner OCR Scontrini',
    description: 'Dividi il conto del ristorante con gli amici senza stress. Scansiona gli scontrini con OCR locale, ripartisci i piatti in porzioni e calcola tasse e sconti senza errori di arrotondamento. 100% gratis e privato.',
    keywords: 'dividere conto, dividere conto ristorante, app dividere conto gratis, scanner scontrini ocr, dividere spese amici, senza registrazione',
    ogDesc: 'Divisore di conti gratis e privato al 100%. Scansiona gli scontrini in locale con OCR, dividi per porzioni e calcola tasse e sconti al centesimo. Nessuna registrazione.',
    h1: 'Dividi Conto Gratis & Scanner Scontrini',
    p: 'Dividi subito il conto del ristorante con gli amici. Scansiona lo scontrino con OCR locale, assegna i piatti per porzioni e calcola la quota esatta senza errori di arrotondamento. Nessuna registrazione.',
    receiptLink: 'Guida allo Scanner Scontrini',
    altLink: 'Alternativa a Splitwise',
  },
};

const distPath = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distPath, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run build first.');
  process.exit(1);
}

const originalHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Build single Hreflang Cluster (avoids duplicates)
let hreflangTags = `    <link rel="alternate" hreflang="x-default" href="https://splitbill.techfliq.com/" />\n`;
hreflangTags += `    <link rel="alternate" hreflang="en" href="https://splitbill.techfliq.com/" />\n`;
for (const region of regions) {
  hreflangTags += `    <link rel="alternate" hreflang="${region.lang}" href="https://splitbill.techfliq.com/${region.code}/" />\n`;
}

// 1. Update Root index.html
const rootHtml = originalHtml.replace(
  '<!-- Primary SEO & SERP Directives -->',
  `<!-- Primary SEO & SERP Directives -->\n${hreflangTags}`
);
fs.writeFileSync(indexHtmlPath, rootHtml, 'utf-8');

// 2. Generate Regional Folders
for (const region of regions) {
  const regionDir = path.join(distPath, region.code);
  if (!fs.existsSync(regionDir)) {
    fs.mkdirSync(regionDir, { recursive: true });
  }

  let html = originalHtml;

  // Hreflang Tags
  html = html.replace(
    '<!-- Primary SEO & SERP Directives -->',
    `<!-- Primary SEO & SERP Directives -->\n${hreflangTags}`
  );

  // Replace SEO tags
  html = html.replace('<html lang="en">', `<html lang="${region.lang}">`);

  // Self-referential canonical
  const canonicalUrl = `https://splitbill.techfliq.com/${region.code}/`;
  html = html.replace(
    /<link rel="canonical" href="[^"]+" \/>/g,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // OpenGraph URL and Locale
  html = html.replace(/<meta property="og:url" content="[^"]+" \/>/g, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta name="twitter:url" content="[^"]+" \/>/g, `<meta name="twitter:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:locale" content="[^"]+" \/>/g, `<meta property="og:locale" content="${region.lang.replace('-', '_')}" />`);

  const seo = localizedSeo[region.code];
  if (seo) {
    html = html.replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`);
    html = html.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${seo.description}" />`);
    html = html.replace(/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${seo.keywords}" />`);
    html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${seo.title}" />`);
    html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${seo.ogDesc}" />`);
    html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${seo.title}" />`);
    html = html.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${seo.ogDesc}" />`);
    html = html.replace(/"priceCurrency": "USD"/, `"priceCurrency": "${region.currency}"`);
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      `<noscript>\n        <h1>${seo.h1}</h1>\n        <p>${seo.p}</p>\n        <a href="/receipt-scanner">${seo.receiptLink}</a>\n        <a href="/splitwise-alternative">${seo.altLink}</a>\n      </noscript>`
    );
  } else {
    html = html.replace(/<title>(.*?)<\/title>/, `<title>SplitBill ${region.country} - $1</title>`);
    html = html.replace(/"priceCurrency": "USD"/, `"priceCurrency": "${region.currency}"`);
  }

  // Inject window.__REGION__ config for the client app to pick up default currency
  html = html.replace(
    '</head>',
    `  <script>window.__REGION__ = ${JSON.stringify(region)};</script>\n  </head>`
  );

  fs.writeFileSync(path.join(regionDir, 'index.html'), html, 'utf-8');
  console.log(`Generated region: /${region.code}/`);
}

// 3. Generate sitemap.xml with final 200 OK canonical URLs (no .html or /index.html redirects)
const staticPages = [
  { url: '', priority: '1.0' },
  { url: 'receipt-scanner', priority: '0.9' },
  { url: 'splitwise-alternative', priority: '0.9' },
  { url: 'guide/', priority: '0.7' },
  { url: 'faq/', priority: '0.7' },
  { url: 'about/', priority: '0.6' },
  { url: 'terms/', priority: '0.5' },
  { url: 'privacy/', priority: '0.5' },
];

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

for (const page of staticPages) {
  sitemap += `  <url>
    <loc>https://splitbill.techfliq.com/${page.url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>\n`;
}

for (const region of regions) {
  sitemap += `  <url>
    <loc>https://splitbill.techfliq.com/${region.code}/</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
}
sitemap += `</urlset>`;

fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemap, 'utf-8');
console.log('Generated sitemap.xml');

// 4. Delete huge bundled WASM files to satisfy Cloudflare Pages 25MB limit
const assetsDir = path.join(distPath, 'assets');
if (fs.existsSync(assetsDir)) {
  const assetFiles = fs.readdirSync(assetsDir);
  for (const file of assetFiles) {
    if (file.endsWith('.wasm')) {
      fs.unlinkSync(path.join(assetsDir, file));
      console.log('Deleted huge bundled WASM file to satisfy Cloudflare limits:', file);
    }
  }
}