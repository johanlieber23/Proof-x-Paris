const releases = [
  {
    id: 'briefroom', title: 'Briefroom', maker: 'Maya Laurent · Paris', category: 'B2B SaaS',
    image: 'assets/briefroom-cutout.png', alt: 'A tablet showing an audio waveform in front of a vermilion Briefroom sleeve', deposit: 5, price: 29, sample: 38, board: true,
    tagline: 'From a client voice note to a brief you can share.',
    description: 'Built for freelance designers and small creative studios. Drop in a client voice note and get an editable brief with deliverables, open questions and a timeline.',
    offer: 'Founding access for one studio, including up to 30 briefs in the first month.',
    launch: 'January 2027',
  },
  {
    id: 'seatwork', title: 'Seatwork', maker: 'Nora Klein · Brussels', category: 'Creator tools',
    image: 'assets/seatwork-cutout.png', alt: 'A cobalt-blue Seatwork ticket holder with yellow workshop tickets', deposit: 3, price: 19, sample: 21, board: true,
    tagline: 'Fill your first workshop before you book the room.',
    description: 'For independent teachers and workshop hosts. Put up a booking page, set a minimum group size and see whether enough people want to join before you commit to a venue.',
    offer: 'Access for one host, including one workshop and up to 30 bookings in the first month.',
    launch: 'February 2027',
  },
  {
    id: 'last-table', title: 'Last Table', maker: 'Alex Martin · Paris', category: 'Local commerce',
    image: 'assets/last-table-cutout.png', alt: 'A green restaurant table sign with a red-checked booking ticket', deposit: 10, price: 49, sample: 14, board: true,
    tagline: 'Fill cancelled tables before service starts.',
    description: 'For independent restaurants that lose covers to last-minute cancellations. Release an open table to nearby diners and offer the time slot to the first person who claims it.',
    offer: 'A one-month pilot for one restaurant, including last-minute table alerts.',
    launch: 'January 2027',
  },
];

const main = document.querySelector('#main');
const modal = document.querySelector('#modal');
const toast = document.querySelector('#toast');
const currency = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 });
const categories = ['All campaigns', 'B2B SaaS', 'Creator tools', 'Local commerce', 'Other'];
const accounts = ['A', 'B', 'C'];
const storageKey = 'proof-storefront-v1';
let storageAvailable = true;
let state = readState();
let filter = categories[0];
let featuredCampaign = releases[0];
let toastTimeout;

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.campaigns) && Array.isArray(saved?.reservations)) return saved;
  } catch {
    storageAvailable = false;
  }
  return { campaigns: [], reservations: [] };
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageAvailable = false;
  }
}

function getAccount() {
  try {
    const account = sessionStorage.getItem('proof-demo-account');
    return accounts.includes(account) ? account : 'A';
  } catch {
    return 'A';
  }
}

let account = getAccount();

function setAccount(nextAccount) {
  if (!accounts.includes(nextAccount)) return;
  account = nextAccount;
  try { sessionStorage.setItem('proof-demo-account', account); } catch { /* In-memory account remains available. */ }
  document.querySelector('#account-initial').textContent = account;
  document.querySelector('.account-label').textContent = `Account ${account}`;
  document.querySelector('.account-button').setAttribute('aria-label', `Switch demo account. Current account ${account}`);
}

function escaped(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function campaigns() {
  return [...releases, ...state.campaigns];
}

function findCampaign(id) {
  return campaigns().find((campaign) => campaign.id === id);
}

function confirmed(campaign) {
  return new Set(state.reservations.filter((reservation) => reservation.campaign === campaign.id).map((reservation) => reservation.account)).size;
}

function reserved(campaign) {
  return state.reservations.some((reservation) => reservation.campaign === campaign.id && reservation.account === account);
}

function displayTotal(campaign) {
  return (campaign.sample ?? 0) + confirmed(campaign);
}

function imageFor(campaign, lazy = false) {
  if (!campaign.image) return `<div class="art-placeholder" aria-hidden="true"><span>${escaped(campaign.title)}</span></div>`;
  return `<img src="${campaign.image}" width="1536" height="1024" alt="${escaped(campaign.alt)}"${lazy ? ' loading="lazy"' : ''}>`;
}

function card(campaign) {
  return `<a class="card" href="#campaign/${campaign.id}">
    <div class="card-media">${imageFor(campaign, true)}</div>
    <span class="tag">${escaped(campaign.category)}</span>
    <div class="card-line"><h3>${escaped(campaign.title)}</h3><span class="card-price">${currency.format(campaign.deposit)} deposit</span></div>
    <p class="card-subtitle">${escaped(campaign.tagline || campaign.maker)}</p>
  </a>`;
}

function catalog() {
  const allCampaigns = campaigns();
  const availableCategories = categories.filter((category) => category === categories[0] || allCampaigns.some((campaign) => campaign.category === category));
  if (!availableCategories.includes(filter)) filter = categories[0];
  const visible = filter === categories[0] ? allCampaigns : allCampaigns.filter((campaign) => campaign.category === filter);
  return { availableCategories, visible };
}

function featuredPanel(featured) {
  return `
    <a class="hero-art" href="#campaign/${featured.id}" aria-label="View the ${escaped(featured.title)} campaign">
      ${imageFor(featured)}
    </a>
    <div class="hero-copy">
      <p class="hero-label">Featured pre-order</p>
      <h1 id="hero-title">${escaped(featured.title)}</h1>
      <p class="hero-description">${escaped(featured.tagline)}</p>
      <a class="text-link" href="#campaign/${featured.id}">View campaign</a>
    </div>`;
}

function homePage() {
  const { availableCategories, visible } = catalog();
  const example = releases[0];
  return `<section class="frame hero" aria-label="Featured pre-orders">
    <div class="hero-stage">${featuredPanel(featuredCampaign)}</div>
    <div class="featured-index" role="group" aria-label="Choose a featured campaign">
      ${releases.map((campaign) => `<button type="button" data-action="feature" data-id="${campaign.id}" aria-pressed="${campaign.id === featuredCampaign.id}">${escaped(campaign.title)}</button>`).join('')}
    </div>
  </section>
  <section class="frame release-section" id="releases" aria-labelledby="releases-title">
    <div class="section-head">
      <div class="catalog-title"><h2 id="releases-title">Open pre-orders</h2><span class="catalog-count" aria-live="polite">${visible.length} ${visible.length === 1 ? 'campaign' : 'campaigns'}</span></div>
      <div class="filters" role="group" aria-label="Filter campaigns">${availableCategories.map((category) => `<button class="filter" type="button" data-filter="${category}" aria-pressed="${filter === category}">${category}</button>`).join('')}</div>
    </div>
    <div class="release-grid">${visible.map(card).join('')}</div>
  </section>
  <section class="frame proof-intro" aria-labelledby="proof-intro-title">
    <div class="proof-intro-copy">
      <h2 id="proof-intro-title">Who’s ready to buy?</h2>
      <p>Give early customers a way to reserve with a deposit. Proof counts one confirmed reservation per account, per campaign.</p>
      <a class="text-link" href="#proof/${example.id}">Open the example report <span aria-hidden="true">↗</span></a>
    </div>
    <div class="proof-preview">
      <p class="kicker">${escaped(example.title)} · Test mode</p>
      <p class="proof-preview-count">${example.sample}</p>
      <p class="proof-preview-label">Sample reservations</p>
    </div>
  </section>`;
}

function campaignPage(campaign) {
  const items = campaigns();
  const index = items.findIndex((item) => item.id === campaign.id);
  const neighbours = [[items[index - 1], 'Previous campaign'], [items[index + 1], 'Next campaign']];
  return `<div class="frame subpage">
    <a class="text-link back-link" href="#releases">Back to campaigns</a>
    <article class="product-grid">
      <figure class="product-art">${imageFor(campaign)}</figure>
      <div class="product-copy">
        <p class="kicker">${escaped(campaign.category)} / ${escaped(campaign.maker)}</p>
        <h1>${escaped(campaign.title)}</h1>
        <p>${escaped(campaign.description)}</p>
        ${campaign.offer ? `<div class="campaign-offer"><strong>What you reserve</strong><span>${escaped(campaign.offer)}</span></div>` : ''}
        ${campaign.launch ? `<div class="price-row"><span>Planned pilot</span><strong>${escaped(campaign.launch)}</strong></div>` : ''}
        <div class="price-row"><span>Planned offer price</span><strong>${currency.format(campaign.price)}</strong></div>
        <div class="price-row"><span>Deposit to reserve</span><strong>${currency.format(campaign.deposit)}</strong></div>
        <button class="button button-dark button-full" type="button" data-action="reserve" data-id="${campaign.id}">${reserved(campaign) ? 'You’ve already reserved' : `Reserve with ${currency.format(campaign.deposit)}`}</button>
        <p class="notice"><strong>Test mode.</strong> This checkout is simulated. No money is charged.</p>
        <a class="text-link" href="#proof/${campaign.id}">View the proof</a>
      </div>
    </article>
    <nav class="campaign-neighbours" aria-label="Browse campaigns">${neighbours.map(([item, label]) => item ? `<a href="#campaign/${item.id}"><span>${label}</span><strong>${escaped(item.title)}</strong></a>` : '<span></span>').join('')}</nav>
  </div>`;
}

function proofPage(campaign) {
  return `<div class="frame subpage"><div class="sheet">
    <a class="text-link back-link" href="#campaign/${campaign.id}">Back to campaign</a>
    <article class="proof-card">
      <p class="kicker">Proof of reservation / Test mode</p><h1 class="panel-title">${escaped(campaign.title)}</h1>
      <strong class="proof-count" data-proof-count>${displayTotal(campaign)}</strong>
      <p class="proof-label">Demo reservations</p>
      <dl class="stats-grid">
        <div><dt class="stat-label">Test deposit</dt><dd>${currency.format(campaign.deposit)}</dd></div>
        <div><dt class="stat-label">Sample records</dt><dd>${campaign.sample ?? 0}</dd></div>
        <div><dt class="stat-label">Confirmed in this browser</dt><dd>${confirmed(campaign)}</dd></div>
        <div><dt class="stat-label">Planned offer price</dt><dd>${currency.format(campaign.price)}</dd></div>
        ${campaign.launch ? `<div><dt class="stat-label">Planned pilot</dt><dd>${escaped(campaign.launch)}</dd></div>` : ''}
        <div><dt class="stat-label">Counting rule</dt><dd>One per demo account</dd></div>
      </dl>
    </article>
    <div class="proof-actions"><button class="button button-dark" type="button" data-action="copy">Copy proof link</button><a class="button" href="#board">View demand board</a></div>
    <p class="info-note">Each demo account counts once per campaign. Test reservations and custom campaigns stay in this browser. No money is charged.</p>
  </div></div>`;
}

function boardPage() {
  const ranked = campaigns().filter((campaign) => campaign.board).sort((left, right) => displayTotal(right) - displayTotal(left));
  const rows = ranked.map((campaign) => `<tr>
    <td><a href="#proof/${campaign.id}">${escaped(campaign.title)}</a></td>
    <td class="board-kind">${escaped(campaign.category)}</td><td>${currency.format(campaign.deposit)}</td>
    <td>${displayTotal(campaign)}</td></tr>`).join('');
  return `<div class="frame subpage"><div class="board-panel">
    <p class="kicker"><span class="status-dot"></span> Paris Launch Day / Test mode</p><h1 class="panel-title">Demand board.</h1>
    <p>Sample reservations plus confirmations made in this browser. No money is charged.</p>
    <table class="board-table"><thead><tr><th scope="col">Campaign</th><th scope="col" class="board-kind">Category</th><th scope="col">Deposit</th><th scope="col">Demo reservations</th></tr></thead><tbody>${rows}</tbody></table>
  </div></div>`;
}

function createPage() {
  return `<div class="frame subpage"><div class="sheet">
    <header class="sheet-head"><h1 class="panel-title">Start a campaign.</h1><p>Describe what your startup is building, decide what early customers can reserve and publish a local demo campaign.</p></header>
    <div class="form-grid">
      <form class="form-card fields" id="campaign-form">
        <label>Describe your startup<textarea name="idea" required maxlength="240" placeholder="A tool that turns client voice notes into project briefs for freelance designers"></textarea></label>
        <button class="button" type="button" data-action="draft">Fill in sample text</button>
        <p class="form-message" id="form-message" aria-live="polite">You can edit the sample before publishing.</p>
        <label>Campaign title<input name="title" required maxlength="64"></label>
        <label>Founder or team<input name="maker" required maxlength="40" placeholder="Your name or startup team"></label>
        <label>Campaign description<textarea name="description" required maxlength="480"></textarea></label>
        <label>What early customers reserve<input name="offer" maxlength="120" placeholder="e.g. Founding access for one studio for a month"></label>
        <label>Planned pilot<input name="launch" maxlength="40" placeholder="e.g. January 2027"></label>
        <label>Category<select name="category">${categories.slice(1).map((category) => `<option>${category}</option>`).join('')}</select></label>
        <div class="price-fields"><label>Planned price (€)<input name="price" type="number" min="1" max="99999" step=".01" value="25" required></label><label>Test deposit (€)<input name="deposit" type="number" min=".01" max="99999" step=".01" value="1" required></label></div>
        <label class="checkbox"><input type="checkbox" name="board" checked> Include this release on the Demand Board</label>
        <button class="button button-dark button-full" type="submit">Publish demo campaign</button>
      </form>
      <aside class="form-aside"><p class="kicker">Your proof report</p><p>Your campaign starts at zero. The count goes up when a new demo account completes a test reservation.</p></aside>
    </div>
  </div></div>`;
}

function render({ focus = false, preserveScroll = false } = {}) {
  const oldScroll = window.scrollY;
  const [page = 'home', id] = (location.hash.slice(1) || 'home').split('/');
  const campaign = id && findCampaign(id);
  const views = { home: homePage, releases: homePage, board: boardPage, create: createPage };
  let title = 'Pre-orders for startups';
  if (page === 'campaign' && campaign) {
    main.innerHTML = campaignPage(campaign);
    title = campaign.title;
  } else if (page === 'proof' && campaign) {
    main.innerHTML = proofPage(campaign);
    title = `Proof of reservation — ${campaign.title}`;
  } else if (Object.hasOwn(views, page)) {
    main.innerHTML = views[page]();
    if (page === 'board') title = 'Demand board';
    if (page === 'create') title = 'Start a campaign';
  } else {
    main.innerHTML = '<div class="frame subpage"><h1 class="panel-title">Campaign unavailable.</h1><p class="info-note">Custom campaigns are saved in the browser where they were published.</p><p class="proof-actions"><a class="button button-dark" href="#releases">Browse campaigns</a></p></div>';
    title = 'Campaign unavailable';
  }
  document.title = `${title} — Proof`;
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (focus) main.focus({ preventScroll: true });
  if (preserveScroll) window.scrollTo(0, oldScroll);
  else if (page === 'releases') document.querySelector('#releases').scrollIntoView();
  else window.scrollTo(0, 0);
}

function openDialog(title, content, label) {
  modal.innerHTML = `<div class="dialog-top"><p class="kicker">${label}</p><button class="close" type="button" data-action="close" aria-label="Close dialog">×</button></div><h2 id="modal-title" class="modal-title">${escaped(title)}</h2><div class="modal-content">${content}</div>`;
  if (!modal.open) modal.showModal();
}

function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.hidden = false;
  toastTimeout = setTimeout(() => { toast.hidden = true; }, 3800);
}

function showCheckout(campaign) {
  if (reserved(campaign)) {
    openDialog('You’ve already reserved.', `<p>Account ${account} has one confirmed demo reservation for this release.</p><a class="button button-dark button-full" href="#proof/${campaign.id}" data-action="proof">View the proof</a>`, 'Test reservation');
    return;
  }
  openDialog('Test checkout', `<p>${escaped(campaign.title)} · Account ${account}</p><p class="notice">Simulated payment. No money is charged.</p><button class="button button-dark button-full" type="button" data-action="confirm" data-id="${campaign.id}">Confirm ${currency.format(campaign.deposit)} test deposit</button><button class="button button-full" type="button" data-action="close">Cancel checkout</button>`, 'Proof / Demo');
}

function confirmReservation(campaign) {
  if (storageAvailable) state = readState();
  if (reserved(campaign)) {
    showCheckout(campaign);
    return;
  }
  state.reservations.push({ campaign: campaign.id, account });
  saveState();
  render({ preserveScroll: true });
  openDialog('Reservation confirmed.', `<p>Account ${account} now counts once for this release. No money was charged.</p><a class="button button-dark button-full" href="#proof/${campaign.id}" data-action="proof">Open the proof page</a>`, 'Test reservation');
  modal.querySelector('a')?.focus();
}

async function copyProofLink() {
  try {
    await navigator.clipboard.writeText(location.href);
    showToast('Proof link copied.');
  } catch {
    openDialog('Copy the proof link', `<div class="fields"><label>Proof link<input readonly value="${escaped(location.href)}"></label></div>`, 'Share');
    modal.querySelector('input').select();
  }
}

function fillDraft(form) {
  const idea = form.elements.idea.value.trim();
  if (!idea) {
    form.querySelector('#form-message').textContent = 'Describe your release in one sentence to fill in a draft.';
    form.elements.idea.focus();
    form.elements.idea.reportValidity();
    return;
  }
  const sentence = idea[0].toUpperCase() + idea.slice(1);
  if (!form.elements.title.value) form.elements.title.value = sentence.split(/\s+/).slice(0, 7).join(' ').slice(0, 64).replace(/[.,!?]+$/, '');
  if (!form.elements.description.value) form.elements.description.value = `${sentence.replace(/[.!?]+$/, '')}. Reserve a place in the first release with a small test deposit.`;
  form.querySelector('#form-message').textContent = 'Sample draft filled in. Edit the details before publishing.';
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id !== 'campaign-form') return;
  event.preventDefault();
  const entry = new FormData(form);
  const deposit = Number(entry.get('deposit'));
  const price = Number(entry.get('price'));
  const title = String(entry.get('title')).trim();
  const maker = String(entry.get('maker')).trim();
  const description = String(entry.get('description')).trim();
  const issue = form.querySelector('#form-message');
  if (!title || !maker || !description || !String(entry.get('idea')).trim()) {
    issue.textContent = 'Fill in the idea, campaign title, maker and description.';
    return;
  }
  if (deposit > price) {
    issue.textContent = 'The test deposit must be at most the planned price.';
    form.elements.deposit.focus();
    return;
  }
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'release';
  const id = `${slug}-${Date.now().toString(36)}`;
  if (storageAvailable) state = readState();
  state.campaigns.push({ id, title, maker, description, price, deposit, offer: String(entry.get('offer')).trim(), launch: String(entry.get('launch')).trim(), category: entry.get('category'), board: entry.has('board') });
  saveState();
  filter = categories[0];
  location.hash = `campaign/${id}`;
  showToast(storageAvailable ? 'Demo campaign published in this browser.' : 'Demo campaign published for this session.');
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.skip')) {
    event.preventDefault();
    main.focus();
    return;
  }
  const trigger = event.target.closest('[data-action], [data-filter]');
  if (!trigger) return;
  if (trigger.dataset.filter) {
    filter = trigger.dataset.filter;
    for (const button of main.querySelectorAll('[data-filter]')) button.setAttribute('aria-pressed', button.dataset.filter === filter);
    const { visible } = catalog();
    main.querySelector('.release-grid').innerHTML = visible.map(card).join('');
    main.querySelector('.catalog-count').textContent = `${visible.length} ${visible.length === 1 ? 'campaign' : 'campaigns'}`;
    return;
  }
  const campaign = trigger.dataset.id && findCampaign(trigger.dataset.id);
  switch (trigger.dataset.action) {
    case 'feature':
      if (!campaign || campaign === featuredCampaign) break;
      featuredCampaign = campaign;
      main.querySelector('.hero-stage').innerHTML = featuredPanel(campaign);
      for (const button of main.querySelectorAll('[data-action="feature"]')) button.setAttribute('aria-pressed', button === trigger);
      break;
    case 'account':
      openDialog('Switch demo account', `<p>Each profile counts separately in this browser.</p>${accounts.map((option) => `<button class="button button-full ${option === account ? 'button-dark' : ''}" type="button" data-action="select-account" data-account="${option}">Account ${option}${option === account ? ' · Current' : ''}</button>`).join('')}`, 'Demo profiles');
      break;
    case 'select-account':
      setAccount(trigger.dataset.account);
      modal.close();
      render({ preserveScroll: true });
      showToast(`Now browsing as Account ${account}.`);
      break;
    case 'reserve': if (campaign) showCheckout(campaign); break;
    case 'confirm': if (campaign) confirmReservation(campaign); break;
    case 'proof':
    case 'close': modal.close(); break;
    case 'copy': copyProofLink(); break;
    case 'draft': fillDraft(trigger.form); break;
  }
});

window.addEventListener('hashchange', (event) => {
  if (modal.open) modal.close();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previous = new URL(event.oldURL).hash;
  const destination = location.hash;
  const catalogSection = main.querySelector('#releases');
  if (catalogSection && ['', '#home', '#releases'].includes(previous) && ['#home', '#releases'].includes(destination)) {
    const behavior = reducedMotion ? 'instant' : 'smooth';
    const nav = document.querySelector('[data-nav="releases"]');
    if (destination === '#releases') {
      nav.setAttribute('aria-current', 'location');
      const heading = catalogSection.querySelector('h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      catalogSection.scrollIntoView({ behavior });
    } else {
      nav.removeAttribute('aria-current');
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior });
    }
    return;
  }
  if (!reducedMotion && document.startViewTransition) {
    document.startViewTransition(() => {
      if (location.hash === destination) render({ focus: true });
    });
  } else {
    render({ focus: true });
    if (!reducedMotion) main.animate([{ opacity: .72 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
  }
});
window.addEventListener('storage', (event) => {
  if (event.key !== storageKey) return;
  state = readState();
  if (location.hash !== '#create' && !modal.open) render({ preserveScroll: true });
});

setAccount(account);
render();
