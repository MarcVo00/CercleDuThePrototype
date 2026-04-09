/* =============================================================
   AUTH MANAGER — Supabase Auth
   Gère les 3 vues : auth / confirm / dashboard
   ============================================================= */

const AuthManager = (function () {

  // Email mémorisé pour la vue confirm (resend)
  let _pendingEmail = '';
  let _currentProfile = null;

  /* ── Utilitaires UI ─────────────────────────────────────── */

  function switchView(viewId) {
    ['auth', 'confirm', 'dashboard'].forEach(id => {
      const el = document.getElementById('view-' + id);
      if (el) el.style.display = (id === viewId) ? 'block' : 'none';
    });
  }

  function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
  }

  function clearError(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = '';
    el.classList.remove('visible');
  }

  function showSuccess(elementId, message) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
  }

  function clearSuccess(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = '';
    el.classList.remove('visible');
  }

  function mapError(message) {
    if (!message) return 'Une erreur est survenue. Veuillez réessayer.';
    const m = message.toLowerCase();
    if (m.includes('invalid login credentials')) return 'Email ou mot de passe incorrect.';
    if (m.includes('email already registered') || m.includes('already exists') || m.includes('duplicate')) return 'Cette adresse email est déjà utilisée.';
    if (m.includes('password should be at least') || m.includes('password is too short')) return 'Le mot de passe doit contenir au moins 8 caractères.';
    if (m.includes('email not confirmed')) return 'Veuillez confirmer votre email avant de vous connecter.';
    if (m.includes('user not found')) return 'Aucun compte trouvé avec cet email.';
    if (m.includes('rate limit')) return 'Trop de tentatives. Veuillez patienter quelques minutes.';
    return 'Une erreur est survenue. Veuillez réessayer.';
  }

  /* ── Profil + Rôle ──────────────────────────────────────── */

  async function fetchProfile(userId) {
    const { data, error } = await supabaseClient
      .from('users')
      .select('prenom, nom, email, role, pro_requested, pro_rejection_reason, company_name, ide_number, address, npa, city, phone')
      .eq('id', userId)
      .single();
    if (error) {
      console.warn('fetchProfile error:', error.message);
      return null;
    }
    return data;
  }

  function applyRole(profile) {
    _currentProfile = profile;
    const role = (profile && profile.role) ? profile.role : 'client';
    const firstName = (profile && profile.prenom) ? profile.prenom : '';
    const lastName = (profile && profile.nom) ? profile.nom : '';
    const email = (profile && profile.email) ? profile.email : '';

    // Greeting
    const greetingEl = document.getElementById('dashboard-greeting');
    if (greetingEl) greetingEl.textContent = 'Bonjour, ' + (firstName || email) + ' !';

    // Badge rôle
    const badgeEl = document.getElementById('dashboard-role-badge');
    if (badgeEl) {
      const labels = { client: 'Client', pro: 'Professionnel', manager: 'Manager', admin: 'Admin' };
      badgeEl.textContent = labels[role] || role;
      badgeEl.className = 'dashboard-header__role role-' + role;
    }

    // Infos panel
    const setInfo = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || '—'; };
    setInfo('info-firstname', firstName);
    setInfo('info-lastname', lastName);
    setInfo('info-email', email);
    setInfo('info-role', ({ client: 'Client', pro: 'Professionnel', manager: 'Manager', admin: 'Administrateur' })[role] || role);

    // Lien admin
    const adminSection = document.getElementById('admin-link-section');
    if (adminSection) adminSection.style.display = (role === 'manager' || role === 'admin') ? 'block' : 'none';

    // Pro status banner
    const bannerEl = document.getElementById('pro-status-banner');
    if (bannerEl) {
      if (profile && profile.pro_requested && profile.role !== 'pro') {
        bannerEl.innerHTML = '<div style="background:#e3f2fd;border:1px solid #1565c0;border-radius:8px;padding:16px;margin-bottom:20px;color:#1565c0;">' +
          '<strong>Demande en cours</strong> — Votre demande de compte professionnel est en cours de validation.' +
          '</div>';
      } else if (profile && !profile.pro_requested && profile.pro_rejection_reason && profile.role !== 'pro') {
        bannerEl.innerHTML = '<div style="background:#fff8e1;border:1px solid #f57f17;border-radius:8px;padding:16px;margin-bottom:20px;color:#e65100;">' +
          '<strong>Demande refusée</strong> — Votre demande de compte professionnel a été refusée.<br>' +
          '<span style="font-size:13px;">Motif : ' + escapeHtml(profile.pro_rejection_reason) + '</span><br><br>' +
          '<button class="btn btn--secondary" onclick="AuthManager.openProReRequest()" style="font-size:13px;">Refaire une demande</button>' +
          '</div>';
      } else {
        bannerEl.innerHTML = '';
      }
    }
  }

  /* ── Commandes ──────────────────────────────────────────── */

  async function loadOrders(userId) {
    const container = document.getElementById('orders-container');
    if (!container) return;

    const { data: orders, error } = await supabaseClient
      .from('orders')
      .select('id, created_at, status, total')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      container.innerHTML = '<div class="orders-empty"><div class="orders-empty__icon">⚠️</div>Impossible de charger les commandes.</div>';
      return;
    }

    if (!orders || orders.length === 0) {
      container.innerHTML = '<div class="orders-empty"><div class="orders-empty__icon">📦</div>Vous n\'avez pas encore de commandes.</div>';
      return;
    }

    const statusLabels = {
      pending: 'En attente',
      processing: 'En cours',
      confirmed: 'Confirmée',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée'
    };
    const statusClass = {
      pending: 'status-pending',
      cancelled: 'status-cancelled',
      confirmed: 'status-confirmed',
      delivered: 'status-delivered'
    };

    const html = '<div class="order-list">' + orders.map(o => {
      const date = new Date(o.created_at).toLocaleDateString('fr-CH', { day: '2-digit', month: 'long', year: 'numeric' });
      const statusLabel = statusLabels[o.status] || escapeHtml(String(o.status || '—'));
      const cls = statusClass[o.status] || '';
      const total = o.total != null ? 'CHF ' + parseFloat(o.total).toFixed(2) : '—';
      return '<div class="order-item">' +
        '<div>' +
          '<div class="order-item__date">' + escapeHtml(date) + '</div>' +
          '<div class="order-item__id">#' + escapeHtml(String(o.id)) + '</div>' +
        '</div>' +
        '<span class="order-item__status ' + cls + '">' + statusLabel + '</span>' +
        '<span class="order-item__total">' + escapeHtml(total) + '</span>' +
      '</div>';
    }).join('') + '</div>';

    container.innerHTML = html;
  }

  /* ── Password rules live validation ──────────────────────── */

  const _pwRules = [
    { id: 'pw-rule-length', test: v => v.length >= 8 },
    { id: 'pw-rule-upper',  test: v => /[A-Z]/.test(v) },
    { id: 'pw-rule-lower',  test: v => /[a-z]/.test(v) },
    { id: 'pw-rule-number', test: v => /\d/.test(v) }
  ];

  function checkPasswordRules(value) {
    let allValid = true;
    _pwRules.forEach(rule => {
      const el = document.getElementById(rule.id);
      if (!el) return;
      const ok = rule.test(value);
      el.classList.toggle('valid', ok);
      if (!ok) allValid = false;
    });
    return allValid;
  }

  const _pwRulesPro = [
    { id: 'pw-rule-length-pro', test: v => v.length >= 8 },
    { id: 'pw-rule-upper-pro',  test: v => /[A-Z]/.test(v) },
    { id: 'pw-rule-lower-pro',  test: v => /[a-z]/.test(v) },
    { id: 'pw-rule-number-pro', test: v => /\d/.test(v) }
  ];

  function checkPasswordRulesPro(value) {
    let allValid = true;
    _pwRulesPro.forEach(rule => {
      const el = document.getElementById(rule.id);
      if (!el) return;
      const ok = rule.test(value);
      el.classList.toggle('valid', ok);
      if (!ok) allValid = false;
    });
    return allValid;
  }

  function initPasswordValidation() {
    const input = document.getElementById('regPassword');
    if (input) input.addEventListener('input', () => checkPasswordRules(input.value));
    const inputPro = document.getElementById('proPassword');
    if (inputPro) inputPro.addEventListener('input', () => checkPasswordRulesPro(inputPro.value));
  }

  /* ── Init ───────────────────────────────────────────────── */

  async function init() {
    initPasswordValidation();

    try {
      const { data: { session } } = await supabaseClient.auth.getSession();

      if (session) {
        const profile = await fetchProfile(session.user.id);
        applyRole(profile);
        switchView('dashboard');
        await loadOrders(session.user.id);
      } else {
        switchView('auth');
      }

      supabaseClient.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          const profile = await fetchProfile(session.user.id);
          applyRole(profile);
          switchView('dashboard');
          await loadOrders(session.user.id);
        } else if (event === 'SIGNED_OUT') {
          switchView('auth');
        } else if (event === 'PASSWORD_RECOVERY') {
          switchView('auth');
        }
      });
    } catch (err) {
      console.error('AuthManager.init error:', err);
      switchView('auth');
    }
  }

  /* ── Handlers formulaires ───────────────────────────────── */

  async function handleLoginSubmit(e) {
    e.preventDefault();
    clearError('login-error');

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      showError('login-error', mapError(error.message));
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    clearError('register-error');

    const first = document.getElementById('regFirst').value.trim();
    const last = document.getElementById('regLast').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const address = document.getElementById('regAddress').value.trim();
    const npa = document.getElementById('regNpa').value.trim();
    const city = document.getElementById('regCity').value.trim();
    const phone = (document.getElementById('regPhone').value || '').trim();
    const password = document.getElementById('regPassword').value;

    if (!checkPasswordRules(password)) {
      showError('register-error', 'Veuillez remplir toutes les conditions du mot de passe.');
      return;
    }

    const { error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { first_name: first, last_name: last, address, npa, city, phone }
      }
    });

    if (error) {
      showError('register-error', mapError(error.message));
      return;
    }

    _pendingEmail = email;
    const displayEl = document.getElementById('confirm-email-display');
    if (displayEl) displayEl.textContent = email;
    switchView('confirm');
  }

  async function handleProRegisterSubmit(e) {
    e.preventDefault();
    clearError('register-pro-error');

    const first = document.getElementById('proFirst').value.trim();
    const last = document.getElementById('proLast').value.trim();
    const company = document.getElementById('proCompany').value.trim();
    const ide = document.getElementById('proIde').value.trim();
    const email = document.getElementById('proEmail').value.trim();
    const address = document.getElementById('proAddress').value.trim();
    const npa = document.getElementById('proNpa').value.trim();
    const city = document.getElementById('proCity').value.trim();
    const phone = (document.getElementById('proPhone').value || '').trim();
    const password = document.getElementById('proPassword').value;

    if (!checkPasswordRulesPro(password)) {
      showError('register-pro-error', 'Veuillez remplir toutes les conditions du mot de passe.');
      return;
    }

    const { error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: first,
          last_name: last,
          company_name: company,
          ide_number: ide,
          pro_requested: true,
          address, npa, city, phone
        }
      }
    });

    if (error) {
      showError('register-pro-error', mapError(error.message));
      return;
    }

    _pendingEmail = email;
    const displayEl = document.getElementById('confirm-email-display');
    if (displayEl) displayEl.textContent = email;
    // Update confirm view text for pro
    const confirmTitle = document.querySelector('.confirm-card__title');
    if (confirmTitle) confirmTitle.textContent = 'Demande envoyée !';
    const confirmText = document.querySelector('.confirm-card__text');
    if (confirmText) confirmText.innerHTML =
      'Un email de confirmation a été envoyé à<br>' +
      '<span class="confirm-card__email">' + email + '</span><br><br>' +
      'Votre demande de compte professionnel sera traitée sous 24-48h après confirmation de votre email.';
    switchView('confirm');
  }

  async function handleResetSubmit() {
    clearError('reset-error');
    clearSuccess('reset-success');

    const email = document.getElementById('resetEmail').value.trim();
    if (!email) {
      showError('reset-error', 'Veuillez entrer votre adresse email.');
      return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email);

    if (error) {
      showError('reset-error', mapError(error.message));
    } else {
      showSuccess('reset-success', 'Lien envoyé à ' + email + '. Vérifiez votre boîte mail.');
    }
  }

  async function handleResendConfirmation() {
    clearSuccess('resend-success');
    if (!_pendingEmail) return;

    const { error } = await supabaseClient.auth.resend({
      type: 'signup',
      email: _pendingEmail
    });

    if (error) {
      console.warn('Resend error:', error.message);
    } else {
      showSuccess('resend-success', 'Email renvoyé à ' + _pendingEmail + '.');
    }
  }

  async function handleChangePasswordRequest() {
    clearError('change-pw-error');
    clearSuccess('change-pw-success');

    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) return;

    const { error } = await supabaseClient.auth.resetPasswordForEmail(user.email);

    if (error) {
      showError('change-pw-error', mapError(error.message));
    } else {
      showSuccess('change-pw-success', 'Un lien de réinitialisation a été envoyé à ' + user.email + '.');
    }
  }

  async function logout() {
    await supabaseClient.auth.signOut();
  }

  async function openProReRequest() {
    const bannerEl = document.getElementById('pro-status-banner');
    if (!bannerEl || !_currentProfile) return;

    bannerEl.innerHTML = '<div style="background:#fff8e1;border:1px solid #f57f17;border-radius:8px;padding:20px;margin-bottom:20px;">' +
      '<div style="font-weight:600;color:#e65100;margin-bottom:16px;">Refaire une demande professionnelle</div>' +
      '<div class="form-group" style="margin-bottom:12px;">' +
        '<label class="form-label">Nom de l\'entreprise *</label>' +
        '<input type="text" class="form-input" id="reReqCompany" value="' + escapeHtml(_currentProfile.company_name || '') + '" />' +
      '</div>' +
      '<div class="form-group" style="margin-bottom:16px;">' +
        '<label class="form-label">N\u00b0 IDE / TVA *</label>' +
        '<input type="text" class="form-input" id="reReqIde" value="' + escapeHtml(_currentProfile.ide_number || '') + '" placeholder="CHE-123.456.789" />' +
      '</div>' +
      '<button class="btn btn--primary" onclick="AuthManager.submitProReRequest()" style="font-size:13px;">Soumettre la demande</button>' +
      '<button class="btn btn--secondary" onclick="AuthManager.cancelProReRequest()" style="font-size:13px;margin-left:8px;">Annuler</button>' +
      '<div class="auth-error" id="reReqError" style="margin-top:8px;"></div>' +
    '</div>';
  }

  async function submitProReRequest() {
    const company = (document.getElementById('reReqCompany').value || '').trim();
    const ide = (document.getElementById('reReqIde').value || '').trim();
    const errEl = document.getElementById('reReqError');

    if (!company || !ide) {
      if (errEl) errEl.textContent = 'Entreprise et IDE/TVA sont obligatoires.';
      return;
    }

    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) return;

    const { error } = await supabaseClient
      .from('users')
      .update({ pro_requested: true, pro_rejection_reason: null, company_name: company, ide_number: ide })
      .eq('id', session.user.id);

    if (error) {
      if (errEl) errEl.textContent = 'Erreur : ' + error.message;
      return;
    }

    const profile = await fetchProfile(session.user.id);
    applyRole(profile);
  }

  function cancelProReRequest() {
    if (_currentProfile) applyRole(_currentProfile);
  }

  /* ── Interface publique ─────────────────────────────────── */

  return {
    init,
    switchView,
    handleLoginSubmit,
    handleRegisterSubmit,
    handleProRegisterSubmit,
    handleResetSubmit,
    handleResendConfirmation,
    handleChangePasswordRequest,
    logout,
    openProReRequest,
    submitProReRequest,
    cancelProReRequest
  };

})();

document.addEventListener('DOMContentLoaded', () => {
  AuthManager.init();
});
