// DealCheck — Black Friday 2026. Plain static site, no network: every deal
// lives in data.js, every file it loads lives under app/.

import { DEALS, CATEGORIES, STORES, VERDICTS, discountOf, saveOf, money, CHECKED_DAY } from './data.js';

const root = document.getElementById('app');

const state = {
  q: '',
  category: 'All',
  store: 'All',
  minOff: 0,
  sort: 'best',
};

function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}">${v.label}</span>`;
}

function dealCard(deal) {
  const off = discountOf(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      <span class="cat">${deal.category}</span>
      ${verdictBadge(deal)}
    </div>
    <h3><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="blurb">${deal.blurb}</p>
    <div class="prices">
      <span class="price">${money(deal.price)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="off">−${off}%</span>
    </div>
    <p class="save">Save ${money(saveOf(deal))}</p>
    <p class="checked">Checked ${deal.checked} · ${deal.source}</p>
    <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

function sortDeals(list) {
  const copy = list.slice();
  if (state.sort === 'best') {
    copy.sort(
      (a, b) =>
        VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
        discountOf(b) - discountOf(a),
    );
  } else if (state.sort === 'discount') {
    copy.sort((a, b) => discountOf(b) - discountOf(a));
  } else if (state.sort === 'price-asc') {
    copy.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    copy.sort((a, b) => b.price - a.price);
  }
  return copy;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountOf(d) < state.minOff) return false;
    if (q && !(d.name + ' ' + d.blurb + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
}

function selectOptions(values, current) {
  return values.map((v) => `<option value="${v}"${v === current ? ' selected' : ''}>${v}</option>`).join('');
}

function renderList() {
  const list = sortDeals(filtered());
  const best = DEALS.filter((d) => d.verdict === 'new-low' || d.verdict === 'strong').length;
  root.innerHTML = `
    <section class="hero">
      <h1>Real Black Friday deals, checked by hand.</h1>
      <p>${DEALS.length} deals from Amazon, Best Buy, Target and Walmart — every price read on the store’s own page or in a deals roundup that names the store, on ${CHECKED_DAY}. No inflated “was” prices taken at face value: each deal says whether it is really a deal, and why.</p>
      <p class="hero-stats">${best} strong deals or new lows · ${DEALS.length} deals checked · prices checked ${CHECKED_DAY}</p>
    </section>
    <section class="controls">
      <input id="q" type="search" placeholder="Search deals — try “headphones”" value="${state.q.replace(/"/g, '&quot;')}" aria-label="Search deals">
      <label>Category
        <select id="category">${selectOptions(CATEGORIES, state.category)}</select>
      </label>
      <label>Store
        <select id="store">${selectOptions(STORES, state.store)}</select>
      </label>
      <label>At least
        <select id="minOff">
          ${[0, 20, 40, 60].map((n) => `<option value="${n}"${state.minOff === n ? ' selected' : ''}>${n}% off</option>`).join('')}
        </select>
      </label>
      <label>Sort by
        <select id="sort">
          <option value="best"${state.sort === 'best' ? ' selected' : ''}>Best deals first</option>
          <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
          <option value="price-asc"${state.sort === 'price-asc' ? ' selected' : ''}>Lowest price</option>
          <option value="price-desc"${state.sort === 'price-desc' ? ' selected' : ''}>Highest price</option>
        </select>
      </label>
    </section>
    <p class="count">${list.length} deal${list.length === 1 ? '' : 's'} shown</p>
    <section class="grid">
      ${list.length ? list.map(dealCard).join('') : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>'}
    </section>
    <footer class="foot">
      <p>How a deal earns its verdict: <strong>New low</strong> — the lowest price tracked for it. <strong>Strong deal</strong> — a deep cut on a real usual price. <strong>Good deal</strong> — a solid cut. <strong>Modest</strong> — a real cut, but a small one. Where a “was” price is only a list-price anchor, the verdict says so.</p>
      <p>Prices move during the sale — check the store page before you buy. Sale ends Nov 29–30 depending on the store; Best Buy doorbusters end Nov 29.</p>
    </footer>`;
  document.getElementById('q').addEventListener('input', (e) => {
    state.q = e.target.value;
    rerenderListOnly();
  });
  document.getElementById('category').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderList();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById('minOff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
}

function rerenderListOnly() {
  const list = sortDeals(filtered());
  const grid = root.querySelector('.grid');
  const count = root.querySelector('.count');
  if (grid) {
    grid.innerHTML = list.length
      ? list.map(dealCard).join('')
      : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>';
  }
  if (count) count.textContent = `${list.length} deal${list.length === 1 ? '' : 's'} shown`;
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    root.innerHTML = `<p class="empty">That deal is not on this site. <a href="#/">Back to all deals</a></p>`;
    return;
  }
  const off = discountOf(deal);
  const others = DEALS.filter((d) => d.id !== deal.id && d.category === deal.category)
    .sort((a, b) => discountOf(b) - discountOf(a))
    .slice(0, 3);
  root.innerHTML = `
    <p class="back"><a href="#/">← All deals</a></p>
    <article class="detail">
      <div class="card-top">
        <span class="store">${deal.store}</span>
        <span class="cat">${deal.category}</span>
        ${verdictBadge(deal)}
      </div>
      <h1>${deal.name}</h1>
      <p class="blurb">${deal.blurb}</p>
      <div class="prices big">
        <span class="price">${money(deal.price)}</span>
        <span class="usual">${money(deal.usual)}</span>
        <span class="off">−${off}%</span>
      </div>
      <p class="save">You save ${money(saveOf(deal))} off the usual price of ${money(deal.usual)}.</p>
      <section class="verdict-box">
        <h2>Is it really a deal?</h2>
        <p>${deal.verdictNote}</p>
      </section>
      <section class="check-box">
        <h2>How it was checked</h2>
        <p>Price read ${deal.checked} on the ${deal.source}. The store link below goes to the product at ${deal.store} — check the price there before you buy, because sale prices move.</p>
      </section>
      <a class="buy big" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
      ${
        deal.alsoAt
          ? `<section class="also"><h2>Same product, other stores</h2><ul>${deal.alsoAt
              .map((a) => `<li>${a.store}: <strong>${a.price}</strong></li>`)
              .join('')}</ul></section>`
          : ''
      }
    </article>
    <section class="more">
      <h2>More ${deal.category} deals</h2>
      <div class="grid">${others.map(dealCard).join('')}</div>
    </section>`;
}

function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
