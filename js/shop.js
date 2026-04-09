/* =============================================================
   SHOP PAGE
   Renders the product grid, handles category filtering,
   sorting, price filter, search, wishlist, and mobile filter drawer.
   ============================================================= */

document.addEventListener('DOMContentLoaded', async () => {
  await CatalogLoader.ready;

  /* ── State ──────────────────────────────────────────────────── */
  let activeCategory = null;
  let activeSort     = 'name';
  let searchQuery    = '';
  let priceMax       = null;  // null = no limit

  /* ── Read URL params on load ─────────────────────────────────── */
  const params = new URLSearchParams(window.location.search);
  if (params.get('search')) searchQuery = params.get('search').toLowerCase();

  // Validate ?cat= against the static catalog before trusting it.
  // An unknown / tampered value is silently ignored.
  if (params.get('cat')) {
    const validCatIds = new Set();
    CATALOG.categories.forEach(cat => {
      validCatIds.add(cat.id);
      (cat.children || []).forEach(c => validCatIds.add(c.id));
    });
    if (validCatIds.has(params.get('cat'))) activeCategory = params.get('cat');
  }

  /* ── DOM references ─────────────────────────────────────────── */
  const sidebarEl     = document.getElementById('categorySidebar');
  const gridEl        = document.getElementById('productsGrid');
  const countEl       = document.getElementById('productCount');
  const sortEl        = document.getElementById('sortSelect');
  const searchLabelEl = document.getElementById('searchLabel');

  /* ── Wishlist helpers ──────────────────────────────────────── */
  function getWishlist() {
    try { return JSON.parse(localStorage.getItem('lcdthe_wishlist')) || []; }
    catch { return []; }
  }
  function saveWishlist(list) {
    localStorage.setItem('lcdthe_wishlist', JSON.stringify(list));
  }

  window.toggleWishlist = function(id, event) {
    event.stopPropagation();
    const list = getWishlist();
    const idx  = list.indexOf(id);
    if (idx === -1) list.push(id);
    else list.splice(idx, 1);
    saveWishlist(list);
    const inList = list.includes(id);
    document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(btn => {
      btn.classList.toggle('active', inList);
      btn.textContent = inList ? '♥' : '♡';
      btn.title = inList ? 'Retirer des favoris' : 'Ajouter aux favoris';
    });
  };

  /* ── Max price across all products ──────────────────────────── */
  const MAX_PRICE = Math.max(...CATALOG.products.map(p => p.price));

  /* ── Build category sidebar ──────────────────────────────────── */
  function buildSidebar() {
    if (!sidebarEl) return;

    let html = `
      <div class="sidebar-section-title">Catégories</div>
      <ul class="category-nav">
        <li>
          <button class="cat-btn ${!activeCategory ? 'active' : ''}" onclick="filterByCategory(null)">
            Tous les produits
            <span class="cat-count">${CATALOG.products.length}</span>
          </button>
        </li>
    `;

    CATALOG.categories.forEach(cat => {
      const catCount = CATALOG.products.filter(p => p.category === cat.id).length;
      if (catCount === 0) return;
      const isActive    = activeCategory === cat.id;
      const childActive = cat.children && cat.children.some(c => activeCategory === c.id);
      const isOpen      = isActive || childActive;

      html += `
        <li class="cat-item ${isOpen ? 'open' : ''}">
          <button class="cat-btn ${isActive ? 'active' : ''}" onclick="filterByCategory('${cat.id}')">
            <span>${cat.icon || ''} ${cat.label}</span>
            <span class="cat-count">${catCount}</span>
          </button>
      `;
      if (cat.children && cat.children.length) {
        html += `<ul class="cat-children">`;
        cat.children.forEach(child => {
          const childCount = CATALOG.products.filter(p => p.sub === child.id).length;
          if (childCount === 0) return;
          html += `
            <li>
              <button class="cat-btn cat-btn--child ${activeCategory === child.id ? 'active' : ''}"
                      onclick="filterByCategory('${child.id}')">
                ${child.label}
                <span class="cat-count">${childCount}</span>
              </button>
            </li>
          `;
        });
        html += `</ul>`;
      }
      html += `</li>`;
    });

    html += `</ul>`;

    /* Price range filter */
    const currentMax  = priceMax !== null ? priceMax : MAX_PRICE;
    const pct         = ((currentMax / MAX_PRICE) * 100).toFixed(0);
    html += `
      <div class="price-filter">
        <div class="price-filter__header">
          <span class="price-filter__label">Prix max</span>
          <span class="price-filter__value" id="priceFilterValue">CHF ${currentMax.toFixed(0)}</span>
        </div>
        <input type="range" class="price-filter__range" id="priceRangeInput"
               min="0" max="${MAX_PRICE.toFixed(0)}" value="${currentMax.toFixed(0)}"
               step="1"
               oninput="updatePriceLabel(this.value)"
               onchange="applyPriceFilter(this.value)"
               style="--val:${pct}%" />
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:6px;">
          <span>CHF 0</span><span>CHF ${MAX_PRICE.toFixed(0)}+</span>
        </div>
        ${priceMax !== null ? `
          <button class="cat-btn" style="margin-top:10px;font-size:12px;color:var(--gold);justify-content:center;"
                  onclick="applyPriceFilter(null)">
            ✕ Réinitialiser le prix
          </button>` : ''}
      </div>
    `;

    sidebarEl.innerHTML = html;
  }

  /* ── Price filter helpers ────────────────────────────────────── */
  window.updatePriceLabel = function(val) {
    const el = document.getElementById('priceFilterValue');
    if (el) el.textContent = `CHF ${parseFloat(val).toFixed(0)}`;
    const input = document.getElementById('priceRangeInput');
    if (input) input.style.setProperty('--val', `${(val / MAX_PRICE * 100).toFixed(0)}%`);
  };

  window.applyPriceFilter = function(val) {
    priceMax = (val === null) ? null : parseFloat(val);
    buildSidebar();
    renderGrid();
    syncDrawerContent();
    updateFilterBadge();
  };

  /* ── Filter & sort products ──────────────────────────────────── */
  function getFilteredProducts() {
    let list = CATALOG.products.filter(p => {
      if (activeCategory && p.category !== activeCategory && p.sub !== activeCategory) return false;
      if (searchQuery) {
        const hay = `${p.name} ${p.origin} ${p.desc} ${p.category}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      if (priceMax !== null && p.price > priceMax) return false;
      return true;
    });

    if (activeSort === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (activeSort === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  /* ── Readable category label ─────────────────────────────────── */
  function getCategoryLabel(id) {
    if (!id) return null;
    for (const cat of CATALOG.categories) {
      if (cat.id === id) return `${cat.icon || ''} ${cat.label}`.trim();
      if (cat.children) {
        const child = cat.children.find(c => c.id === id);
        if (child) return child.label;
      }
    }
    return null;  // Unknown IDs never reach innerHTML
  }

  /* ── Update mobile filter badge count ───────────────────────── */
  function updateFilterBadge() {
    const badge = document.getElementById('filterBadge');
    if (!badge) return;
    const count = (activeCategory ? 1 : 0) + (priceMax !== null ? 1 : 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }

  /* ── Render product grid ─────────────────────────────────────── */
  function renderGrid() {
    if (!gridEl) return;
    const products = getFilteredProducts();
    const wishlist = getWishlist();

    /* Active filter tags */
    const tags = [];
    if (activeCategory) tags.push({ label: getCategoryLabel(activeCategory), action: "filterByCategory(null)" });
    if (priceMax !== null) tags.push({ label: `≤ CHF ${priceMax.toFixed(0)}`, action: "applyPriceFilter(null)" });

    let filtersHtml = '';
    if (tags.length > 0) {
      filtersHtml = `
        <div class="active-filters" style="grid-column:1/-1;">
          <span style="font-size:12px;color:var(--text-muted);font-weight:600;">Filtres actifs :</span>
          ${tags.map(t => `
            <button class="active-filter-tag" onclick="${t.action}">
              ${t.label} <span style="font-size:10px;font-weight:700;">✕</span>
            </button>`).join('')}
        </div>`;
    }

    if (countEl) {
      countEl.textContent = `${products.length} produit${products.length !== 1 ? 's' : ''}`;
    }

    if (products.length === 0) {
      gridEl.innerHTML = `
        <div class="no-results">
          <div class="no-results__icon">🔍</div>
          <h3>Aucun produit trouvé</h3>
          <p>Essayez une autre catégorie ou ajustez vos filtres.</p>
          <button class="btn btn--outline" onclick="filterByCategory(null);applyPriceFilter(null)">
            Réinitialiser les filtres
          </button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtersHtml + products.map(p => {
      const inWishlist = wishlist.includes(p.id);
      return `
        <div class="product-card" onclick="window.location='produit.html?id=${p.id}'" style="cursor:pointer;">
          <div class="product-card__image-wrap">
            ${p.image
              ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />`
              : `<div class="product-card__placeholder" style="background:${p.bg}">${p.emoji}</div>`
            }
            ${p.badges && p.badges.includes('bio') ? '<span class="product-card__badge product-card__badge--bio">Bio</span>' : ''}
            ${p.badges && p.badges.includes('new') ? '<span class="product-card__badge product-card__badge--new">Nouveau</span>' : ''}
            <button class="product-card__wishlist ${inWishlist ? 'active' : ''}"
                    data-wishlist="${p.id}"
                    onclick="toggleWishlist('${p.id}', event)"
                    title="${inWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}">
              ${inWishlist ? '♥' : '♡'}
            </button>
            <div class="product-card__actions-wrap">
              <button class="quick-add" onclick="event.stopPropagation(); Cart.add(CATALOG.products.find(x=>x.id==='${p.id}'))">
                + Ajouter
              </button>
            </div>
          </div>
          <div class="product-card__body">
            <div class="product-card__origin">${p.origin}</div>
            <div class="product-card__name">${p.name}</div>
            <p class="product-card__desc">${p.desc}</p>
            <div class="product-card__footer">
              <div class="product-card__price">${window.USER_ROLE === 'pro' && p.price_pro ? 'CHF ' + p.price_pro.toFixed(2) + '<span class="badge-pro">Pro</span>' : 'CHF ' + p.price.toFixed(2)}<small> / ${p.unit}</small></div>
              <div class="product-card__rating">★★★★${p.price > 15 ? '★' : '☆'}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ── Public filter function (sidebar + drawer buttons) ──────── */
  window.filterByCategory = function(catId) {
    activeCategory = catId;
    searchQuery    = '';
    const url = new URL(window.location);
    if (catId) url.searchParams.set('cat', catId);
    else       url.searchParams.delete('cat');
    url.searchParams.delete('search');
    window.history.replaceState({}, '', url);

    buildSidebar();
    renderGrid();
    updateFilterBadge();
    closeFilterDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ── Mobile filter drawer ────────────────────────────────────── */
  function injectFilterDrawer() {
    if (document.getElementById('filterDrawer')) return;
    const drawer = document.createElement('div');
    drawer.id        = 'filterDrawer';
    drawer.className = 'filter-drawer';
    drawer.innerHTML = `
      <div class="filter-drawer__panel">
        <div class="filter-drawer__header">
          <span class="filter-drawer__title">Filtres</span>
          <button class="filter-drawer__close" onclick="closeFilterDrawer()">✕</button>
        </div>
        <div id="drawerSidebarContent"></div>
      </div>
    `;
    drawer.addEventListener('click', e => { if (e.target === drawer) closeFilterDrawer(); });
    document.body.appendChild(drawer);
  }

  function syncDrawerContent() {
    const el = document.getElementById('drawerSidebarContent');
    if (el && sidebarEl) el.innerHTML = sidebarEl.innerHTML;
  }

  window.openFilterDrawer = function() {
    syncDrawerContent();
    const drawer = document.getElementById('filterDrawer');
    if (drawer) drawer.classList.add('open');
  };

  window.closeFilterDrawer = function() {
    const drawer = document.getElementById('filterDrawer');
    if (drawer) drawer.classList.remove('open');
  };

  /* ── Sort handler ────────────────────────────────────────────── */
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      activeSort = sortEl.value;
      renderGrid();
    });
  }

  /* ── Search label ────────────────────────────────────────────── */
  if (searchQuery && searchLabelEl) {
    searchLabelEl.textContent = `Résultats pour "${params.get('search')}"`;
    searchLabelEl.style.display = 'block';
  }

  /* ── Initial render ──────────────────────────────────────────── */
  injectFilterDrawer();
  buildSidebar();
  renderGrid();
  updateFilterBadge();
});
