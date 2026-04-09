/* =============================================================
   COMPONENTS
   Injects the shared header and footer into every page.
   Also handles: cart badge sync, active nav, mobile menu.
   ============================================================= */

/* ── HEADER HTML ─────────────────────────────────────────────── */
function buildHeader() {
  return `
    <!-- Skip to content (accessibility) -->
    <a href="#main-content" class="skip-to-content">Aller au contenu principal</a>

    <!-- Free shipping bar -->
    <div class="free-shipping-bar">
      🍃 Livraison gratuite dès CHF 80.– d'achat &nbsp;|&nbsp; 3–5 jours ouvrables
    </div>

    <!-- Contact topbar -->
    <div class="topbar">
      <div class="container">
        <a href="tel:+41218062828">☎ +41 21 806 28 28</a>
        <span>|</span>
        <a href="mailto:lausanne@lecercleduthe.com">✉ lausanne@lecercleduthe.com</a>
        <span>|</span>
        Lausanne &amp; Nyon, Suisse
      </div>
    </div>

    <!-- Main sticky header -->
    <header class="header">
      <div class="container">
        <div class="header__inner">

          <a href="index.html" class="logo">
            <img src="assets/Logo_LeCercleduThe.png" alt="Le Cercle du Thé" />
          </a>

          <nav class="nav" id="mainNav" aria-label="Navigation principale">
            <a href="index.html"           data-page="index.html">Accueil</a>
            <a href="shop.html"            data-page="shop.html">Nos Produits</a>
            <a href="le-monde-du-the.html" data-page="le-monde-du-the.html">Le Monde du Thé</a>
            <a href="qui-sommes-nous.html" data-page="qui-sommes-nous.html">À Propos</a>
            <a href="nos-boutiques.html"   data-page="nos-boutiques.html">Nos Boutiques</a>
            <a href="contact.html"         data-page="contact.html">Contact</a>
            <a href="espace-pro.html"    data-page="espace-pro.html" class="nav-pro-link" id="navProLink" style="display:none;">Espace Pro</a>
          </nav>

          <div class="header__actions">
            <button class="icon-btn" id="darkModeToggle" title="Mode sombre" aria-label="Basculer mode sombre/clair">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" class="dark-mode-icon--light">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" class="dark-mode-icon--dark" style="display:none;">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </button>

            <button class="icon-btn" id="searchToggleBtn" title="Rechercher" aria-label="Rechercher">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>

            <a href="favoris.html" class="icon-btn" title="Mes favoris" aria-label="Mes favoris" id="wishlistBtn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </a>

            <a href="mon-compte.html" class="icon-btn" title="Mon compte" aria-label="Mon compte">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </a>

            <a href="panier.html" class="cart-btn" id="cartBtn" aria-label="Panier">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Panier
              <span class="cart-count" id="cartCount" style="display:none;">0</span>
            </a>

            <button class="hamburger" id="hamburgerBtn" aria-label="Ouvrir le menu">
              <span></span><span></span><span></span>
            </button>
          </div>

        </div>
      </div>

      <!-- Search bar (hidden by default) -->
      <div class="search-bar" id="searchBar">
        <div class="container">
          <form class="search-form" onsubmit="handleSearch(event)">
            <input type="search" class="search-input" id="searchInput" placeholder="Rechercher un thé…" autocomplete="off" />
            <button type="submit" class="search-submit" aria-label="Rechercher">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
          </form>
          <div class="search-results" id="searchResults"></div>
        </div>
      </div>
    </header>

    <!-- Mobile menu overlay -->
    <div class="mobile-menu" id="mobileMenu">
      <div class="mobile-menu__panel">
        <button class="mobile-menu__close" id="mobileMenuClose">✕</button>
        <nav class="mobile-nav">
          <a href="index.html">Accueil</a>
          <a href="shop.html">Nos Produits</a>
          <a href="le-monde-du-the.html">Le Monde du Thé</a>
          <a href="qui-sommes-nous.html">À Propos</a>
          <a href="nos-boutiques.html">Nos Boutiques</a>
          <a href="contact.html">Contact</a>
          <a href="espace-pro.html" class="mobile-nav-pro-link" id="mobileNavProLink" style="display:none;">Espace Pro</a>
          <a href="favoris.html">♡ Mes Favoris</a>
          <a href="mon-compte.html">👤 Mon Compte</a>
          <a href="panier.html">🛒 Mon Panier</a>
          <a href="tel:+41218062828">☎ +41 21 806 28 28</a>
        </nav>
      </div>
    </div>
  `;
}

/* ── FOOTER HTML ─────────────────────────────────────────────── */
function buildFooter() {
  return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer__grid">

          <!-- Brand -->
          <div>
            <img src="assets/Logo_LeCercleduThe.png" alt="Le Cercle du Thé" class="footer__logo" />
            <p class="footer__tagline">Thés d'exception sourcés éthiquement, livrés en 3–5 jours ouvrables. Trois boutiques en Suisse romande.</p>
            <div class="footer__social">
              <a href="#" class="social-link" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Pinterest">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>
              </a>
            </div>
          </div>

          <!-- Navigation -->
          <div>
            <div class="footer__col-title">Navigation</div>
            <ul class="footer__links">
              <li><a href="index.html">Accueil</a></li>
              <li><a href="shop.html">Nos Produits en Ligne</a></li>
              <li><a href="nos-boutiques.html">Nos Boutiques</a></li>
              <li><a href="le-monde-du-the.html">Le Monde du Thé</a></li>
              <li><a href="qui-sommes-nous.html">À Propos</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="espace-pro.html">Espace Pro</a></li>
            </ul>
          </div>

          <!-- Categories -->
          <div>
            <div class="footer__col-title">Catégories</div>
            <ul class="footer__links">
              <li><a href="shop.html?cat=thes-en-vrac">Thés en Vrac</a></li>
              <li><a href="shop.html?cat=thes-bio">Thés Bio</a></li>
              <li><a href="shop.html?cat=matcha">Matcha</a></li>
              <li><a href="shop.html?cat=thes-froids">Thés Froids</a></li>
              <li><a href="shop.html?cat=nos-coffrets">Coffrets Cadeaux</a></li>
              <li><a href="shop.html?cat=accessoires">Accessoires</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <div class="footer__col-title">Contact</div>
            <div class="footer__contact">
              <div class="footer__contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Rue Grand-Saint-Jean 1<br>1003 Lausanne</span>
              </div>
              <div class="footer__contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <a href="tel:+41218062828">+41 21 806 28 28</a>
              </div>
              <div class="footer__contact-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href="mailto:lausanne@lecercleduthe.com">lausanne@lecercleduthe.com</a>
              </div>
            </div>
          </div>

        </div>

        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Le Cercle du Thé. Tous droits réservés.</span>
          <div class="footer__bottom-links">
            <a href="politique-confidentialite.html">Politique de confidentialité</a>
            <a href="cgv.html">Conditions générales</a>
            <a href="politique-confidentialite.html#sec8">Politique de cookies</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Cookie consent banner -->
    <div class="cookie-banner" id="cookieBanner">
      <div class="container">
        <div class="cookie-banner__inner">
          <div class="cookie-banner__text">
            🍪 Nous utilisons des cookies pour améliorer votre expérience. En continuant, vous acceptez notre <a href="politique-confidentialite.html#sec8">politique de cookies</a>.
          </div>
          <div class="cookie-banner__actions">
            <button class="cookie-btn cookie-btn--decline" onclick="Components.declineCookies()">Refuser</button>
            <button class="cookie-btn cookie-btn--accept"  onclick="Components.acceptCookies()">Accepter</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ── PRODUCT DETAIL MODAL ────────────────────────────────────── */
function buildModal() {
  return `
    <div class="modal-overlay" id="productModal" style="display:none" onclick="if(event.target===this)Components.closeModal()">
      <div class="modal">
        <button class="modal-close" onclick="Components.closeModal()">✕</button>
        <div class="modal-image" id="modalImage"></div>
        <div class="modal-body">
          <div class="modal-badges" id="modalBadges"></div>
          <div class="modal-origin" id="modalOrigin"></div>
          <h2 class="modal-name" id="modalName"></h2>
          <p class="modal-desc" id="modalDesc"></p>
          <div class="modal-variants" id="modalVariants"></div>
          <div class="modal-price-row">
            <div class="modal-price" id="modalPrice"></div>
            <div class="modal-unit"  id="modalUnit"></div>
          </div>
          <div class="modal-actions">
            <div class="qty-control">
              <button class="qty-btn" onclick="Components.adjustQty(-1)">−</button>
              <input  class="qty-input" id="modalQty" type="number" value="1" min="1" max="99" />
              <button class="qty-btn" onclick="Components.adjustQty(1)">+</button>
            </div>
            <button class="btn btn--primary modal-add-btn" id="modalAddBtn">
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ── HTML-escape utility (prevents XSS wherever user input goes
      into innerHTML or attribute values) ─────────────────────── */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ── INIT ─────────────────────────────────────────────────────── */
const Components = (() => {
  let currentProduct = null;

  function init() {
    // Inject header, footer and modal into placeholder divs
    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');
    if (headerEl) headerEl.innerHTML = buildHeader();
    if (footerEl) footerEl.innerHTML = buildFooter();
    document.body.insertAdjacentHTML('beforeend', buildModal());

    // Add main-content id for skip-to-content accessibility link
    const firstContentEl = headerEl && headerEl.nextElementSibling;
    if (firstContentEl && !document.getElementById('main-content')) {
      firstContentEl.id = 'main-content';
    }

    // Wire up interactive bits that were just injected
    bindMobileMenu();
    bindSearchBar();
    setActiveNav();
    updateCartBadge();
    initCookieBanner();
    initScrollBehaviors();
    initScrollReveal();
    initDarkMode();

    // Keep badge in sync whenever the cart changes
    document.addEventListener('cart:updated', updateCartBadge);

    // Escape key: close modal and search bar
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        toggleSearch(false);
      }
    });

    // Detect user role for B2B pricing
    detectUserRole();
  }

  /* ---- User role detection (B2B) ---- */
  async function detectUserRole() {
    window.USER_ROLE = null;
    if (typeof supabaseClient === 'undefined') return;
    try {
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (!session) return;
      const { data } = await supabaseClient
        .from('users')
        .select('role')
        .eq('id', session.user.id)
        .single();
      if (data) {
        window.USER_ROLE = data.role;
        // Show "Espace Pro" nav link for pro/manager/admin users
        if (['pro', 'manager', 'admin'].includes(data.role)) {
          const navPro = document.getElementById('navProLink');
          const mobileNavPro = document.getElementById('mobileNavProLink');
          if (navPro) navPro.style.display = '';
          if (mobileNavPro) mobileNavPro.style.display = '';
        }
      }
    } catch (e) { /* silently fail for non-auth pages */ }
  }

  /* ---- Cart badge ---- */
  function updateCartBadge() {
    const count = Cart.getCount();
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }

  /* ---- Active nav link ---- */
  function setActiveNav() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-page]').forEach(link => {
      link.classList.toggle('active', link.dataset.page === file);
    });
  }

  /* ---- Mobile menu ---- */
  function bindMobileMenu() {
    const btn   = document.getElementById('hamburgerBtn');
    const menu  = document.getElementById('mobileMenu');
    const close = document.getElementById('mobileMenuClose');
    if (btn)   btn.addEventListener('click',   () => menu.classList.add('open'));
    if (close) close.addEventListener('click', () => menu.classList.remove('open'));
    if (menu)  menu.addEventListener('click',  e => { if (e.target === menu) menu.classList.remove('open'); });
  }

  /* ---- Search bar + live suggestions ---- */
  function bindSearchBar() {
    const btn   = document.getElementById('searchToggleBtn');
    const input = document.getElementById('searchInput');
    if (btn)   btn.addEventListener('click', () => {
      const bar = document.getElementById('searchBar');
      toggleSearch(!bar.classList.contains('open'));
    });
    if (input) input.addEventListener('input', e => renderSearchSuggestions(e.target.value.trim()));
  }

  function renderSearchSuggestions(q) {
    const resultsEl = document.getElementById('searchResults');
    if (!resultsEl) return;
    if (!q || q.length < 2) {
      resultsEl.innerHTML = '';
      resultsEl.style.display = 'none';
      return;
    }
    if (!window.CATALOG) return;
    const lower   = q.toLowerCase();
    const matches = CATALOG.products
      .filter(p => `${p.name} ${p.origin} ${p.desc}`.toLowerCase().includes(lower))
      .slice(0, 6);

    const safeQ = escapeHtml(q);

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div class="search-no-results">Aucun résultat pour « ${safeQ} »</div>`;
      resultsEl.style.display = 'block';
      return;
    }

    // Product data comes from the static CATALOG — safe to embed.
    // Only the user's query `q` needs escaping (done via safeQ above).
    resultsEl.innerHTML =
      matches.map(p => `
        <a class="search-result-item"
           href="produit.html?id=${encodeURIComponent(p.id)}"
           onclick="toggleSearch(false)">
          <div class="search-result-item__thumb" style="background:${p.bg}">${p.emoji}</div>
          <div class="search-result-item__info">
            <div class="search-result-item__name">${p.name}</div>
            <div class="search-result-item__origin">${p.origin}</div>
          </div>
          <div class="search-result-item__price">${window.USER_ROLE === 'pro' && p.price_pro ? 'CHF ' + p.price_pro.toFixed(2) + '<span class="badge-pro">Pro</span>' : 'CHF ' + p.price.toFixed(2)}</div>
        </a>`).join('') +
      `<a class="search-all-link" href="shop.html?search=${encodeURIComponent(q)}" onclick="toggleSearch(false)">
         Voir tous les résultats pour « ${safeQ} » →
       </a>`;
    resultsEl.style.display = 'block';
  }

  /* ---- Dark mode ---- */
  function initDarkMode() {
    const saved = localStorage.getItem('lcdthe_dark_mode');
    if (saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      updateDarkModeIcons(true);
    }
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('lcdthe_dark_mode', isDark);
        updateDarkModeIcons(isDark);
      });
    }
  }

  function updateDarkModeIcons(isDark) {
    const lightIcon = document.querySelector('.dark-mode-icon--light');
    const darkIcon = document.querySelector('.dark-mode-icon--dark');
    if (lightIcon) lightIcon.style.display = isDark ? 'none' : '';
    if (darkIcon) darkIcon.style.display = isDark ? '' : 'none';
  }

  /* ---- Cookie banner ---- */
  function initCookieBanner() {
    if (!localStorage.getItem('cookie_consent')) {
      setTimeout(() => {
        const b = document.getElementById('cookieBanner');
        if (b) b.classList.add('visible');
      }, 1200);
    }
  }
  function acceptCookies() {
    localStorage.setItem('cookie_consent', 'accepted');
    document.getElementById('cookieBanner').classList.remove('visible');
  }
  function declineCookies() {
    localStorage.setItem('cookie_consent', 'declined');
    document.getElementById('cookieBanner').classList.remove('visible');
  }

  /* ---- Product modal ---- */
  function openModal(productId) {
    if (!window.CATALOG) return;
    const p = CATALOG.products.find(x => x.id === productId);
    if (!p) return;
    currentProduct = p;

    document.getElementById('modalImage').innerHTML = p.image
      ? `<img src="${p.image}" alt="${p.name}" />`
      : `<div class="modal-image-placeholder" style="background:${p.bg}">${p.emoji}</div>`;

    document.getElementById('modalBadges').innerHTML = (p.badges || []).map(b =>
      `<span class="product-card__badge product-card__badge--${b}">${b === 'bio' ? '🌿 Bio' : b === 'new' ? '✨ Nouveauté' : b}</span>`
    ).join('');

    document.getElementById('modalOrigin').textContent = p.origin;
    document.getElementById('modalName').textContent   = p.name;
    document.getElementById('modalDesc').textContent   = p.long || p.desc;
    const modalProPrice = (window.USER_ROLE === 'pro' && p.price_pro) ? p.price_pro : p.price;
    document.getElementById('modalPrice').innerHTML = `CHF ${modalProPrice.toFixed(2)}${window.USER_ROLE === 'pro' && p.price_pro ? '<span class="badge-pro">Pro</span>' : ''}`;
    document.getElementById('modalUnit').textContent   = `/ ${p.unit}`;
    document.getElementById('modalQty').value = 1;

    // Variants
    const variantsEl = document.getElementById('modalVariants');
    if (p.variants && p.variants.length) {
      variantsEl.innerHTML = p.variants.map((v, i) =>
        `<label class="variant-option">
          <input type="radio" name="variant" value="${i}" ${i === 0 ? 'checked' : ''} onchange="Components.selectVariant(${JSON.stringify(v).replace(/"/g, '&quot;')})">
          <span>${v.label} — CHF ${v.price.toFixed(2)}</span>
        </label>`
      ).join('');
      variantsEl.style.display = 'block';
    } else {
      variantsEl.innerHTML = '';
      variantsEl.style.display = 'none';
    }

    document.getElementById('modalAddBtn').onclick = () => {
      const qty = parseInt(document.getElementById('modalQty').value) || 1;
      Cart.add(currentProduct, qty);
      closeModal();
    };

    document.getElementById('productModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('productModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function adjustQty(delta) {
    const input = document.getElementById('modalQty');
    input.value = Math.max(1, (parseInt(input.value) || 1) + delta);
  }

  function selectVariant(variant) {
    currentProduct = { ...currentProduct, price: variant.price, unit: variant.label };
    document.getElementById('modalPrice').textContent = `CHF ${variant.price.toFixed(2)}`;
    document.getElementById('modalUnit').textContent  = `/ ${variant.label}`;
  }

  /* ---- Back-to-top + mobile cart FAB + scroll header ---- */
  function initScrollBehaviors() {
    // Back-to-top button
    const topBtn = document.createElement('button');
    topBtn.id        = 'backToTop';
    topBtn.className = 'back-to-top';
    topBtn.innerHTML = '↑';
    topBtn.setAttribute('aria-label', 'Retour en haut');
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(topBtn);

    // Mobile cart FAB
    const fab = document.createElement('a');
    fab.id        = 'mobileCartFab';
    fab.className = 'mobile-cart-fab';
    fab.href      = 'panier.html';
    fab.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"
           stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
      Panier
      <span class="mobile-cart-fab__count" id="fabCartCount"></span>
    `;
    document.body.appendChild(fab);

    function updateFab() {
      const count = Cart.getCount();
      const el    = document.getElementById('fabCartCount');
      if (el) {
        el.textContent    = count;
        el.style.display  = count > 0 ? 'inline-flex' : 'none';
      }
    }
    document.addEventListener('cart:updated', updateFab);
    updateFab();

    // Scroll listener: back-to-top visibility + header scroll effect
    const headerEl2 = document.querySelector('.header');
    window.addEventListener('scroll', () => {
      topBtn.classList.toggle('visible', window.scrollY > 400);
      if (headerEl2) headerEl2.classList.toggle('header--scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  function initScrollReveal() {
    // Elements to animate in
    const SELECTORS = [
      '.section-header', '.two-col', '.content-block h2',
      '.stats-bar__grid > div',
      '.newsletter__box',
    ].join(', ');

    // Grids whose children get staggered
    const GRID_SELECTORS = [
      '.categories__grid', '.products__grid', '.products-grid',
      '.ethics__grid', '.info-grid', '.boutiques__grid',
      '.tea-types-grid', '.stats-bar__grid',
    ].join(', ');

    // Mark grid parents so CSS stagger delays apply
    document.querySelectorAll(GRID_SELECTORS).forEach(grid => {
      grid.classList.add('anim-stagger');
      grid.querySelectorAll(':scope > *').forEach(child => {
        child.classList.add('anim-fade-up');
      });
    });

    // Single elements
    document.querySelectorAll(SELECTORS).forEach(el => {
      if (!el.classList.contains('anim-fade-up')) {
        el.classList.add('anim-fade-up');
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        // Also trigger stagger children when a grid becomes visible
        if (entry.target.classList.contains('anim-stagger')) {
          entry.target.querySelectorAll('.anim-fade-up').forEach(child => {
            child.classList.add('is-visible');
          });
        }
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

    // Observe grids themselves + individual elements
    document.querySelectorAll('.anim-fade-up, .anim-stagger').forEach(el => {
      observer.observe(el);
    });
  }

  return { init, updateCartBadge, openModal, closeModal, adjustQty, selectVariant, acceptCookies, declineCookies };
})();

/* ── GLOBAL HELPERS ──────────────────────────────────────────── */

function toggleSearch(open) {
  const bar     = document.getElementById('searchBar');
  const input   = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!bar) return;
  bar.classList.toggle('open', open);
  if (open) {
    input.focus();
  } else {
    if (input)   input.value = '';
    if (results) { results.innerHTML = ''; results.style.display = 'none'; }
  }
}

function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!q) return;
  window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
}

/* Run on every page */
document.addEventListener('DOMContentLoaded', () => Components.init());
