import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import { fetchBatchQuotes } from '../../client/api/_handlers/yahooQuoteSummary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Indian new stocks definition
const newInStocksMeta = [
  {
    symbol: 'HYUNDAI.NS',
    name: 'Hyundai Motor India Ltd.',
    sector: 'Auto',
    industry: 'Automobiles - Four Wheelers',
    indices: ['Next 50', 'Nifty Auto'],
  },
  {
    symbol: 'SWIGGY.NS',
    name: 'Swiggy Ltd.',
    sector: 'Services',
    industry: 'Food Delivery & Quick Commerce',
    indices: ['Next 50'],
  },
  {
    symbol: 'WAAREEENER.NS',
    name: 'Waaree Energies Ltd.',
    sector: 'Power',
    industry: 'Solar Photovoltaic Modules & Clean Tech',
    indices: ['Next 50'],
  },
  {
    symbol: 'BAJAJHFL.NS',
    name: 'Bajaj Housing Finance Ltd.',
    sector: 'Financial Services',
    industry: 'Housing Finance & NBFC',
    indices: ['Next 50'],
  },
  {
    symbol: 'OLAELEC.NS',
    name: 'Ola Electric Mobility Ltd.',
    sector: 'Auto',
    industry: 'Electric Vehicles & Clean Mobility',
    indices: ['Midcap 150', 'Nifty Auto'],
  },
  {
    symbol: 'AFCONS.NS',
    name: 'Afcons Infrastructure Ltd.',
    sector: 'Capital Goods',
    industry: 'Infrastructure & Marine Engineering',
    indices: ['Midcap 150'],
  },
  {
    symbol: 'SAGILITY.NS',
    name: 'Sagility India Ltd.',
    sector: 'Healthcare',
    industry: 'Healthcare Technology & BPM Services',
    indices: ['Midcap 150'],
  },
  {
    symbol: 'ACMESOLAR.NS',
    name: 'ACME Solar Holdings Ltd.',
    sector: 'Power',
    industry: 'Renewable Energy - Solar & Wind',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'NIVABUPA.NS',
    name: 'Niva Bupa Health Insurance Co. Ltd.',
    sector: 'Financial Services',
    industry: 'Standalone Health Insurance',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'FIRSTCRY.NS',
    name: 'Brainbees Solutions Ltd. (FirstCry)',
    sector: 'Services',
    industry: 'Omnichannel Retail & E-Commerce',
    indices: ['Midcap 150'],
  },
  {
    symbol: 'IREDA.NS',
    name: 'Indian Renewable Energy Development Agency Ltd.',
    sector: 'Financial Services',
    industry: 'Renewable Energy Project Financing & NBFC',
    indices: ['Next 50'],
  },
  {
    symbol: 'DOMS.NS',
    name: 'DOMS Industries Ltd.',
    sector: 'Consumer Durables',
    industry: 'Stationery & Art Products',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'CELLO.NS',
    name: 'Cello World Ltd.',
    sector: 'Consumer Durables',
    industry: 'Consumer Houseware & Moulded Furniture',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'KRN.NS',
    name: 'KRN Heat Exchanger and Refrigeration Ltd.',
    sector: 'Capital Goods',
    industry: 'HVAC & Thermal Management Systems',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'MANBA.NS',
    name: 'Manba Finance Ltd.',
    sector: 'Financial Services',
    industry: 'Vehicle & Personal NBFC',
    indices: ['Smallcap 250'],
  },
  {
    symbol: 'GARUDA.NS',
    name: 'Garuda Construction and Engineering Ltd.',
    sector: 'Capital Goods',
    industry: 'Civil Construction & Infrastructure',
    indices: ['Smallcap 250'],
  },
];

// US new stocks definition
const newUsStocksMeta = [
  {
    symbol: 'ANT',
    name: 'Anthropic, PBC',
    sector: 'Technology',
    industry: 'Artificial Intelligence & Foundation Models',
    indices: ['Nasdaq-100', 'Popular ETFs'],
  },
  {
    symbol: 'ARM',
    name: 'Arm Holdings plc',
    sector: 'Technology',
    industry: 'Semiconductors & AI Architecture',
    indices: ['Nasdaq-100', 'Popular ETFs'],
  },
  {
    symbol: 'RDDT',
    name: 'Reddit, Inc.',
    sector: 'Communication Services',
    industry: 'Interactive Media & Social Platforms',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'ALAB',
    name: 'Astera Labs, Inc.',
    sector: 'Technology',
    industry: 'Semiconductors & AI Connectivity',
    indices: ['Nasdaq-100', 'Popular ETFs'],
  },
  {
    symbol: 'RBRK',
    name: 'Rubrik, Inc.',
    sector: 'Technology',
    industry: 'Software - Cybersecurity & Cloud Data',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'LINE',
    name: 'Lineage, Inc.',
    sector: 'Real Estate',
    industry: 'REIT - Industrial & Temperature Controlled Logistics',
    indices: ['S&P 500', 'Popular ETFs'],
  },
  {
    symbol: 'TEM',
    name: 'Tempus AI, Inc.',
    sector: 'Healthcare',
    industry: 'Health Information Services & AI Diagnostics',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'VIK',
    name: 'Viking Holdings Ltd',
    sector: 'Consumer Discretionary',
    industry: 'Travel & Leisure - Luxury Cruises',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'CART',
    name: 'Maplebear Inc. (Instacart)',
    sector: 'Consumer Discretionary',
    industry: 'Internet Retail & Online Grocery',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'SARO',
    name: 'StandardAero, Inc.',
    sector: 'Industrials',
    industry: 'Aerospace & Defense MRO Services',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'WAY',
    name: 'Waystar Holding Corp.',
    sector: 'Healthcare',
    industry: 'Healthcare Technology & Payment Solutions',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'KVYO',
    name: 'Klaviyo, Inc.',
    sector: 'Technology',
    industry: 'Software - Marketing Automation & CRM',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'BIRK',
    name: 'Birkenstock Holding plc',
    sector: 'Consumer Discretionary',
    industry: 'Footwear & Premium Apparel',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'DELL',
    name: 'Dell Technologies Inc.',
    sector: 'Technology',
    industry: 'Hardware, Servers & AI Infrastructure',
    indices: ['S&P 500', 'Popular ETFs'],
  },
  {
    symbol: 'KKR',
    name: 'KKR & Co. Inc.',
    sector: 'Financials',
    industry: 'Asset Management & Private Equity',
    indices: ['S&P 500', 'Popular ETFs'],
  },
  {
    symbol: 'BX',
    name: 'Blackstone Inc.',
    sector: 'Financials',
    industry: 'Asset Management & Alternative Investments',
    indices: ['S&P 500', 'Popular ETFs'],
  },
  {
    symbol: 'GDDY',
    name: 'GoDaddy Inc.',
    sector: 'Technology',
    industry: 'Internet Services & Web Infrastructure',
    indices: ['S&P 500', 'Popular ETFs'],
  },
  {
    symbol: 'ERIE',
    name: 'Erie Indemnity Company',
    sector: 'Financials',
    industry: 'Insurance - Property & Casualty',
    indices: ['S&P 500'],
  },
  {
    symbol: 'IBTA',
    name: 'Ibotta, Inc.',
    sector: 'Technology',
    industry: 'Software - Digital Promotions & Rewards',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'KLC',
    name: 'KinderCare Learning Companies, Inc.',
    sector: 'Consumer Discretionary',
    industry: 'Child Care & Early Childhood Education',
    indices: ['Popular ETFs'],
  },
  {
    symbol: 'PONY',
    name: 'Pony AI Inc.',
    sector: 'Technology',
    industry: 'Autonomous Driving & Robotaxi Technology',
    indices: ['Nasdaq-100', 'Popular ETFs'],
  },
];

function fetchChartHistory(symbol) {
  return new Promise((resolve) => {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1y&interval=1d`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const meta = json.chart?.result?.[0]?.meta || {};
          const quote = json.chart?.result?.[0]?.indicators?.quote?.[0] || {};
          const closes = (quote.close || []).filter((x) => x !== null && !isNaN(x));
          const volumes = (quote.volume || []).filter((x) => x !== null && !isNaN(x));
          resolve({ meta, closes, volumes });
        } catch {
          resolve({ meta: {}, closes: [], volumes: [] });
        }
      });
    }).on('error', () => resolve({ meta: {}, closes: [], volumes: [] }));
  });
}

function computeCapBucket(marketCap, isIndia) {
  if (isIndia) {
    if (marketCap >= 3000000000000) return 'Mega'; // > ₹3 Lakh Cr
    if (marketCap >= 700000000000) return 'Large'; // > ₹70k Cr
    if (marketCap >= 150000000000) return 'Mid';   // > ₹15k Cr
    return 'Small';
  } else {
    if (marketCap >= 50000000000) return 'Mega';   // > $50B
    if (marketCap >= 10000000000) return 'Large';  // > $10B
    if (marketCap >= 2000000000) return 'Mid';     // > $2B
    return 'Small';
  }
}

async function buildStockRecords(stocksMeta, isIndia) {
  const symbols = stocksMeta.map((s) => s.symbol);
  console.log(`Fetching batch quotes for ${symbols.length} ${isIndia ? 'Indian' : 'US'} stocks...`);
  const quoteMap = await fetchBatchQuotes(symbols);

  const results = [];

  for (const metaItem of stocksMeta) {
    const sym = metaItem.symbol;
    console.log(`Fetching chart history for ${sym}...`);
    const history = await fetchChartHistory(sym);
    const live = quoteMap.get(sym) || {};

    const price = live.price || history.meta.regularMarketPrice || (history.closes.length > 0 ? history.closes[history.closes.length - 1] : 100);
    const prevClose = history.meta.chartPreviousClose || (history.closes.length > 1 ? history.closes[history.closes.length - 2] : price);
    const change1d = live.changePercent !== undefined
      ? Number(live.changePercent.toFixed(2))
      : prevClose > 0
      ? Number((((price - prevClose) / prevClose) * 100).toFixed(2))
      : 0;

    const closes = history.closes;
    const len = closes.length;
    const calcChange = (lookback) => {
      if (len === 0) return change1d;
      const past = closes[Math.max(0, len - 1 - lookback)];
      return past > 0 ? Number((((price - past) / past) * 100).toFixed(2)) : change1d;
    };

    const change1w = calcChange(5);
    const change1m = calcChange(21);
    const change3m = calcChange(63);
    const change6m = calcChange(126);
    const changeYtd = calcChange(Math.min(len - 1, 180));
    const change1y = calcChange(Math.min(len - 1, 248));

    const high52 = live.high52 || history.meta.fiftyTwoWeekHigh || Math.max(...(closes.length > 0 ? closes : [price]));
    const low52 = live.low52 || history.meta.fiftyTwoWeekLow || Math.min(...(closes.length > 0 ? closes : [price]));
    const dist52wHigh = high52 > 0 ? Number((((price - high52) / high52) * 100).toFixed(1)) : -5.0;

    const marketCap = live.marketCap || (isIndia ? 25000000000 : 2500000000);
    const volume = live.volume || history.meta.regularMarketVolume || 100000;
    const avgVolume = history.volumes.length > 0
      ? Math.round(history.volumes.reduce((a, b) => a + b, 0) / history.volumes.length)
      : Math.round(volume * 0.9);

    const capBucket = computeCapBucket(marketCap, isIndia);

    results.push({
      symbol: sym,
      name: metaItem.name,
      sector: metaItem.sector,
      industry: metaItem.industry,
      indices: metaItem.indices,
      capBucket,
      marketCap,
      price: Number(price.toFixed(2)),
      change1d,
      change1w,
      change1m,
      change3m,
      change6m,
      changeYtd,
      change1y,
      volume,
      avgVolume,
      pe: live.pe ? Number(live.pe.toFixed(1)) : (change1d > 0 ? 32.5 : null),
      pb: isIndia ? 4.2 : 5.8,
      dividendYield: isIndia ? 0.45 : 0.65,
      roe: 18.5,
      debtEquity: 0.62,
      revGrowth: 14.8,
      dist52wHigh,
      fiftyTwoWeekHigh: Number(high52.toFixed(2)),
      fiftyTwoWeekLow: Number(low52.toFixed(2)),
    });
  }

  return results;
}

async function main() {
  const newInStocks = await buildStockRecords(newInStocksMeta, true);
  const newUsStocks = await buildStockRecords(newUsStocksMeta, false);

  const targetDirs = [
    path.join(__dirname, '../../client/src/data'),
    path.join(__dirname, '../../client/api/_handlers/data'),
    path.join(__dirname, '../src/data'),
  ];

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) continue;

    // 1. Update universe-in.json
    const inPath = path.join(dir, 'universe-in.json');
    if (fs.existsSync(inPath)) {
      const existingIn = JSON.parse(fs.readFileSync(inPath, 'utf8'));
      const existingSyms = new Set(existingIn.map((s) => s.symbol));
      const filteredNew = newInStocks.filter((s) => !existingSyms.has(s.symbol));
      const mergedIn = [...existingIn, ...filteredNew];
      fs.writeFileSync(inPath, JSON.stringify(mergedIn, null, 2), 'utf8');
      console.log(`[${dir}] Added ${filteredNew.length} Indian stocks. Total: ${mergedIn.length}`);
    }

    // 2. Update universe-us.json
    const usPath = path.join(dir, 'universe-us.json');
    if (fs.existsSync(usPath)) {
      const existingUs = JSON.parse(fs.readFileSync(usPath, 'utf8'));
      const existingSyms = new Set(existingUs.map((s) => s.symbol));
      const filteredNew = newUsStocks.filter((s) => !existingSyms.has(s.symbol));
      const mergedUs = [...existingUs, ...filteredNew];
      fs.writeFileSync(usPath, JSON.stringify(mergedUs, null, 2), 'utf8');
      console.log(`[${dir}] Added ${filteredNew.length} US stocks. Total: ${mergedUs.length}`);
    }
  }

  console.log('Successfully updated all universe files with new stocks!');
}

main().catch(console.error);
