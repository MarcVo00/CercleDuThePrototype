/* =============================================================
   ADMIN HELPERS
   Shared utilities for all admin pages.
   ============================================================= */

const Admin = (() => {

  /* ── Sidebar ────────────────────────────────────────────── */

  function renderSidebar(activePage) {
    const sidebar = document.getElementById('admin-sidebar');
    if (!sidebar) return;

    const links = [
      { id: 'dashboard',  href: 'index.html',      icon: '📊', label: 'Dashboard' },
      { id: 'produits',   href: 'produits.html',    icon: '📦', label: 'Produits' },
      { id: 'commandes',  href: 'commandes.html',   icon: '🛒', label: 'Commandes' },
      { id: 'categories', href: 'categories.html',   icon: '📂', label: 'Catégories' },
      { id: 'coupons',    href: 'coupons.html',     icon: '🎟️', label: 'Coupons' },
      { id: 'utilisateurs', href: 'utilisateurs.html', icon: '👥', label: 'Utilisateurs' },
    ];

    sidebar.innerHTML = `
      <div class="admin-sidebar__header">
        <a href="../index.html" class="admin-sidebar__logo">Le Cercle du Thé</a>
        <div class="admin-sidebar__subtitle">Backoffice</div>
      </div>
      <nav class="admin-sidebar__nav">
        ${links.map(l => `
          <a href="${l.href}" class="admin-sidebar__link ${l.id === activePage ? 'active' : ''}">
            <span class="admin-sidebar__icon">${l.icon}</span>
            ${l.label}
          </a>
        `).join('')}
      </nav>
      <div class="admin-sidebar__footer">
        <a href="../index.html" class="admin-sidebar__link">← Retour au site</a>
        <button onclick="Admin.logout()" class="admin-sidebar__link" style="border:none;background:none;cursor:pointer;text-align:left;width:100%;padding:10px 16px;color:inherit;font:inherit;">Déconnexion</button>
      </div>
    `;
  }

  /* ── Mobile toggle ──────────────────────────────────────── */

  function initMobileToggle() {
    const toggle = document.getElementById('admin-sidebar-toggle');
    const sidebar = document.getElementById('admin-sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
  }

  /* ── Format helpers ─────────────────────────────────────── */

  function formatCHF(amount) {
    return 'CHF ' + parseFloat(amount || 0).toFixed(2);
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('fr-CH', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }

  function formatDateTime(dateStr) {
    return new Date(dateStr).toLocaleDateString('fr-CH', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  const STATUS_LABELS = {
    pending: 'En attente',
    confirmed: 'Confirmée',
    processing: 'En cours',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée'
  };

  const STATUS_CLASSES = {
    pending: 'badge--warning',
    confirmed: 'badge--info',
    processing: 'badge--info',
    shipped: 'badge--primary',
    delivered: 'badge--success',
    cancelled: 'badge--danger'
  };

  /* ── Logout ─────────────────────────────────────────────── */

  async function logout() {
    await supabaseClient.auth.signOut();
    window.location.href = '../mon-compte.html';
  }

  /* ── Greeting ───────────────────────────────────────────── */

  function setGreeting(profile) {
    const el = document.getElementById('admin-greeting');
    if (el && profile) {
      el.textContent = profile.prenom || profile.email;
    }
  }

  return {
    renderSidebar, initMobileToggle, formatCHF, formatDate, formatDateTime,
    STATUS_LABELS, STATUS_CLASSES, logout, setGreeting
  };
})();
