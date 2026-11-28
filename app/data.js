// Deal data for DealCheck — Black Friday 2026.
// Every price below was read by this entry's maker on 28 November 2026, either
// on the store's own product page or in a deals roundup that names the store
// and the price. Each deal records where its price was read and when, so a
// shopper can check it again. "Usual" is the store's own anchor: the price the
// store says it was, or its listed comparable value. The verdict is this
// finder's own call, with the evidence next to it — list-price maths is
// called out where it overstates the cut.

export const CHECKED_DAY = 'Nov 28, 2026';

export const DEALS = [
  {
    id: 'hisense-qd5-98',
    name: 'Hisense 98" QD5 Hi-QLED 4K Fire TV (2026)',
    blurb: '98-inch 4K TV with Dolby Vision and a built-in subwoofer.',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580',
    price: 799.99,
    usual: 1199.99,
    verdict: 'strong',
    verdictNote:
      'Strong. Best Buy’s own page says the price was $1,199.99 — the $2,499.99 is a “comparable value” anchor, not a price it sold at. Doorbuster, ends Nov 29.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'lg-c6-65',
    name: 'LG 65" C6 OLED evo 4K Smart TV (2026)',
    blurb: 'Flagship OLED with Perfect Black, Brightness Booster and webOS.',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112',
    price: 1399.99,
    usual: 2699.99,
    verdict: 'strong',
    verdictNote:
      'Strong. 48% off the flagship OLED, and Best Buy adds a free $100 e-gift card on top.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'tcl-s4cf-65',
    name: 'TCL 65" S4CF 4K UHD HDR Smart TV with Fire TV (2026)',
    blurb: '65-inch 4K Fire TV with Dolby Vision, HDR10+ and Auto Game Mode.',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112',
    price: 229.99,
    usual: 469.99,
    verdict: 'strong',
    verdictNote:
      'Strong. Half price on a 65-inch 4K set. Doorbuster, ends Nov 29.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
    blurb: 'Flagship over-ear ANC headphones, 30-hour battery, black.',
    category: 'Audio',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727',
    price: 169.99,
    usual: 398.0,
    verdict: 'strong',
    verdictNote:
      'Strong. 57% off the best-known ANC headphones; $169 is the lowest price reported for them this season.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    blurb: 'Apple’s newest Pro earbuds with active noise cancellation.',
    category: 'Audio',
    store: 'Amazon',
    url: 'https://www.amazon.com/dp/B0FQFB8FMG',
    price: 149.0,
    usual: 249.0,
    verdict: 'new-low',
    verdictNote:
      'New low. Amazon’s lowest price ever for the Pro 3, per 9to5Toys — and the same $149 at Best Buy, Walmart and Target, so no store beats it.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut Black Friday roundup (prices checked Nov 27)',
    alsoAt: [
      { store: 'Best Buy', price: '$149' },
      { store: 'Walmart', price: '$149' },
      { store: 'Target', price: '$149.99' },
    ],
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Wireless Headphones (White and Black)',
    blurb: 'ANC over-ears with 40-hour battery, works with iPhone and Android.',
    category: 'Audio',
    store: 'Walmart',
    url: 'https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-White-Black/14280620660',
    price: 99.0,
    usual: 299.0,
    verdict: 'strong',
    verdictNote:
      'Strong. $99 is the best price seen anywhere, per dealnews — but only the White and Black colour; other colours are $149.95. Ends Nov 29.',
    checked: 'Nov 28, 2026',
    source: 'Walmart listing, via dealnews (verified Nov 28)',
  },
  {
    id: 'echo-studio',
    name: 'Amazon Echo Studio (newest model)',
    blurb: 'Immersive spatial-audio smart speaker with Dolby Atmos, Graphite.',
    category: 'Smart Home',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/amazon-echo-studio-newest-model-our-best-echo-studio-yet-immersive-spatial-audio-and-dolby-atmos-designed-for-alexa-graphite/J39TLSY9YV/sku/6642853',
    price: 159.99,
    usual: 219.99,
    verdict: 'new-low',
    verdictNote:
      'New low. $159.99 is the lowest price tracked for it since September 2026; Amazon lists the same $159.99.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy listing; The Shortcut roundup (checked Nov 27)',
    alsoAt: [{ store: 'Amazon', price: '$159.99' }],
  },
  {
    id: 'iphone-air',
    name: 'Apple iPhone Air 256GB (Unlocked)',
    blurb: 'The 5.6 mm ultra-thin iPhone with A19 Pro and a 48MP camera.',
    category: 'Phones',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2',
    price: 799.99,
    usual: 1099.99,
    verdict: 'good',
    verdictNote:
      'Good. $300 off a brand-new model, but the cut is on the list price of a phone that only launched this year.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'galaxy-s26-ultra',
    name: 'Samsung Galaxy S26 Ultra 256GB (Unlocked)',
    blurb: 'Samsung’s 2026 flagship: 200MP camera, Privacy Display, S Pen.',
    category: 'Phones',
    store: 'Amazon',
    url: 'https://www.amazon.com/dp/B0G4SX6C1G',
    price: 949.99,
    usual: 1399.99,
    verdict: 'strong',
    verdictNote:
      'Strong. $450 off, confirmed at $949.99 by four deal sources on Nov 27 — but Amazon’s price has moved before, so check it at checkout.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut roundup; sammyguru, PC Guide (checked Nov 27)',
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13" — M5, 16GB, 512GB (Midnight)',
    blurb: 'The newest MacBook Air: M5 chip, 18-hour battery, 13.6" display.',
    category: 'Laptops',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846',
    price: 999.0,
    usual: 1299.0,
    verdict: 'strong',
    verdictNote:
      'Strong. Best Buy’s own release listed $1,049 — the live page shows $999 today, $300 off list.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14" 2K OLED Touch Laptop',
    blurb: 'Everyday AI laptop: 14" 2K OLED touch, Intel Core 5, 8GB/256GB.',
    category: 'Laptops',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6/sku/6690110',
    price: 449.99,
    usual: 799.99,
    verdict: 'strong',
    verdictNote:
      'Strong. A 2K OLED touchscreen for $449.99 is the cheapest way into an OLED laptop this weekend. Doorbuster, ends Nov 29.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'ipad-a16',
    name: 'Apple iPad (A16) 11" Wi-Fi, 128GB (2025)',
    blurb: 'The base iPad with the A16 chip and Liquid Retina display.',
    category: 'Tablets',
    store: 'Target',
    url: 'https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-2025-11th-generation/-/A-94651515',
    price: 379.99,
    usual: 449.99,
    verdict: 'good',
    verdictNote:
      'Good. $70 off Target’s bestselling tablet; the same $379.99 is the floor across stores this week.',
    checked: 'Nov 28, 2026',
    source: 'Target product page',
  },
  {
    id: 'watch-s12',
    name: 'Apple Watch Series 12 (GPS)',
    blurb: 'The newest Apple Watch with the most accurate heart-rate sensing.',
    category: 'Wearables',
    store: 'Target',
    url: 'https://www.target.com/p/apple-watch-series-12/-/A-1013556561',
    price: 299.99,
    usual: 399.99,
    verdict: 'good',
    verdictNote:
      'Good. $100 off the new Series 12; Amazon and Walmart list the same $299, so shop whichever store suits you.',
    checked: 'Nov 28, 2026',
    source: 'Target product page',
    alsoAt: [
      { store: 'Amazon', price: '$299' },
      { store: 'Walmart', price: '$299' },
    ],
  },
  {
    id: 'switch2-bundle',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    blurb: 'The new Switch 2 console bundled with Mario Kart World.',
    category: 'Gaming',
    store: 'Walmart',
    url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029',
    price: 499.99,
    usual: 549.99,
    verdict: 'modest',
    verdictNote:
      'Modest. Only 9% off — but it is the only Switch 2 discount anywhere, and the bundle is the weekend’s most-wanted gaming deal. Ends Nov 29.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut roundup; Nintendo.com (checked Nov 23)',
  },
  {
    id: 'quest-3s',
    name: 'Meta Quest 3S 128GB',
    blurb: 'Entry-level mixed-reality headset, 128GB.',
    category: 'Gaming',
    store: 'Walmart',
    url: 'https://www.walmart.com/ip/17134772732',
    price: 297.0,
    usual: 349.99,
    verdict: 'modest',
    verdictNote:
      'Modest. 15% off the cheapest way into VR; a real cut, but not a blowout.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut Black Friday roundup (checked Nov 27)',
  },
  {
    id: 'dualsense',
    name: 'PlayStation DualSense Wireless Controller',
    blurb: 'PS5 controller with haptics and adaptive triggers.',
    category: 'Gaming',
    store: 'Walmart',
    url: 'https://www.walmart.com/ip/18248000428',
    price: 54.0,
    usual: 74.99,
    verdict: 'good',
    verdictNote:
      'Good. $54 is the going Black Friday price for a DualSense at every big store this weekend.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut Black Friday roundup (checked Nov 27)',
    alsoAt: [{ store: 'Target', price: '$54.99' }],
  },
  {
    id: 'fire-stick-4k',
    name: 'Amazon Fire TV Stick 4K',
    blurb: '4K streamer with Alexa voice remote.',
    category: 'Smart Home',
    store: 'Amazon',
    url: 'https://www.amazon.com/dp/B0G4XRP464',
    price: 19.99,
    usual: 59.99,
    verdict: 'strong',
    verdictNote:
      'Strong. Two-thirds off Amazon’s own streamer — the cheapest 4K stick on sale this weekend.',
    checked: 'Nov 28, 2026',
    source: 'The Shortcut Black Friday roundup (checked Nov 27)',
  },
  {
    id: 'shark-vacuum',
    name: 'Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)',
    blurb: 'Lightweight cordless stick, HEPA filtration, 60-minute runtime.',
    category: 'Home',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/product/shark-powerdetect-speed-cordless-stick-vacuum-cleaner-hepa-filtration-60-min-runtime-ia1121-ivory/JXJVXL847Y/sku/6689453',
    price: 199.99,
    usual: 499.99,
    verdict: 'strong',
    verdictNote:
      'Strong. 60% off the best-selling cordless stick in the sale; Best Buy’s top home deal.',
    checked: 'Nov 28, 2026',
    source: 'Best Buy product page',
  },
  {
    id: 'samsung-9100-pro',
    name: 'Samsung 9100 PRO 2TB PCIe 5.0 NVMe SSD',
    blurb: 'Gen5 2TB drive, reads up to 14,700 MB/s, no heatsink.',
    category: 'Storage',
    store: 'Amazon',
    url: 'https://www.amazon.com/dp/B0DX2DPJZ5',
    price: 349.99,
    usual: 679.97,
    verdict: 'good',
    verdictNote:
      'Good, not great. The 49% is list-price maths: it sold around $399.99 before the sale, so the real cut is about $50 — still the cheapest fast 2TB Gen5 drive this week.',
    checked: 'Nov 28, 2026',
    source: 'PC Guide; wccftech (checked Nov 27)',
  },
];

export const CATEGORIES = [
  'All',
  'TVs',
  'Audio',
  'Phones',
  'Laptops',
  'Tablets',
  'Wearables',
  'Gaming',
  'Smart Home',
  'Home',
  'Storage',
];

export const STORES = ['All', 'Amazon', 'Best Buy', 'Target', 'Walmart'];

export const VERDICTS = {
  'new-low': { label: 'New low', rank: 0 },
  strong: { label: 'Strong deal', rank: 1 },
  good: { label: 'Good deal', rank: 2 },
  modest: { label: 'Modest', rank: 3 },
};

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.usual) * 100);
}

export function saveOf(deal) {
  return deal.usual - deal.price;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}
