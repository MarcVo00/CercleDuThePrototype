/* =============================================================
   CHATBOT — Recommandation de thé en 3 questions
   Arbre de décision statique, pas de dépendance externe.
   ============================================================= */

const Chatbot = (() => {
  let step = 0;
  let answers = {};
  let isOpen = false;

  /* ── Decision tree ───────────────────────────────────────── */
  const questions = [
    {
      id: 'moment',
      text: 'Pour quel moment de la journée cherchez-vous un thé ?',
      options: [
        { label: '☀️ Matin — besoin d\'énergie', value: 'matin' },
        { label: '🌤️ Après-midi — pause détente', value: 'aprem' },
        { label: '🌙 Soir — relaxation', value: 'soir' },
      ]
    },
    {
      id: 'taste',
      text: 'Quel type de saveur préférez-vous ?',
      options: [
        { label: '🍃 Nature / boisé', value: 'nature' },
        { label: '🌸 Fruité / floral', value: 'fruite' },
        { label: '🍵 Intense / corsé', value: 'intense' },
        { label: '🍯 Doux / gourmand', value: 'doux' },
      ]
    },
    {
      id: 'caffeine',
      text: 'Avec ou sans théine ?',
      options: [
        { label: '⚡ Avec théine', value: 'oui' },
        { label: '😌 Sans théine', value: 'non' },
        { label: '🤷 Peu importe', value: 'both' },
      ]
    }
  ];

  /* ── Recommendation mapping ─────────────────────────────── */
  function getRecommendations() {
    const { moment, taste, caffeine } = answers;
    let subs = [];

    // Morning
    if (moment === 'matin') {
      if (taste === 'nature' || taste === 'intense') subs = ['thes-noirs', 'pu-erh'];
      else if (taste === 'fruite') subs = ['thes-noirs-aromatises'];
      else subs = ['thes-noirs', 'thes-noirs-aromatises'];
    }
    // Afternoon
    else if (moment === 'aprem') {
      if (taste === 'nature') subs = ['thes-verts', 'oolong'];
      else if (taste === 'fruite') subs = ['thes-verts-aromatises', 'oolong-aromatises'];
      else if (taste === 'intense') subs = ['oolong', 'pu-erh'];
      else subs = ['thes-blancs-aromatises', 'thes-verts-aromatises'];
    }
    // Evening
    else {
      if (caffeine === 'oui') subs = ['thes-blancs', 'oolong'];
      else if (taste === 'fruite') subs = ['infusions-fruitees', 'rooibos-aromatises'];
      else if (taste === 'doux') subs = ['rooibos', 'rooibos-aromatises'];
      else subs = ['infusions', 'rooibos'];
    }

    // Filter by caffeine preference
    const noCaffeine = ['rooibos', 'rooibos-aromatises', 'infusions', 'infusions-fruitees'];
    if (caffeine === 'non') {
      subs = subs.filter(s => noCaffeine.includes(s));
      if (subs.length === 0) subs = noCaffeine;
    } else if (caffeine === 'oui') {
      subs = subs.filter(s => !noCaffeine.includes(s));
      if (subs.length === 0) subs = ['thes-noirs', 'thes-verts', 'oolong'];
    }

    if (!window.CATALOG) return [];
    const products = CATALOG.products.filter(p => subs.includes(p.sub) || subs.includes(p.category));
    // Shuffle and take up to 4
    const shuffled = products.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 4);
  }

  /* ── Render functions ────────────────────────────────────── */
  function render() {
    const body = document.getElementById('chatbotBody');
    if (!body) return;

    if (step < questions.length) {
      const q = questions[step];
      body.innerHTML = `
        <div class="cb-msg cb-msg--bot">
          <div class="cb-avatar">🍵</div>
          <div class="cb-bubble">${q.text}</div>
        </div>
        <div class="cb-options">
          ${q.options.map(o => `
            <button class="cb-option" onclick="Chatbot.answer('${q.id}','${o.value}')">
              ${o.label}
            </button>`).join('')}
        </div>`;
    } else {
      const recs = getRecommendations();
      body.innerHTML = `
        <div class="cb-msg cb-msg--bot">
          <div class="cb-avatar">🍵</div>
          <div class="cb-bubble">Voici ma sélection pour vous :</div>
        </div>
        <div class="cb-results">
          ${recs.map(p => `
            <a href="produit.html?id=${p.id}" class="cb-product">
              <div class="cb-product__thumb" style="background:${p.bg}">${p.image ? `<img src="${p.image}" />` : p.emoji}</div>
              <div class="cb-product__info">
                <div class="cb-product__name">${p.name}</div>
                <div class="cb-product__origin">${p.origin}</div>
                <div class="cb-product__price">CHF ${p.price.toFixed(2)}</div>
              </div>
            </a>`).join('')}
        </div>
        <button class="cb-restart" onclick="Chatbot.restart()">🔄 Recommencer</button>`;
    }
    body.scrollTop = body.scrollHeight;
  }

  /* ── Public API ──────────────────────────────────────────── */
  function answer(id, value) {
    answers[id] = value;
    step++;
    render();
  }

  function restart() {
    step = 0;
    answers = {};
    render();
  }

  function toggle() {
    isOpen = !isOpen;
    const el = document.getElementById('chatbotWidget');
    if (el) el.classList.toggle('open', isOpen);
    if (isOpen && step === 0) render();
  }

  function inject() {
    if (document.getElementById('chatbotWidget')) return;
    const widget = document.createElement('div');
    widget.id = 'chatbotWidget';
    widget.className = 'chatbot-widget';
    widget.innerHTML = `
      <button class="chatbot-fab" onclick="Chatbot.toggle()" aria-label="Aide au choix">
        <span class="chatbot-fab__icon">🍵</span>
        <span class="chatbot-fab__label">Besoin d'aide ?</span>
      </button>
      <div class="chatbot-window">
        <div class="chatbot-header">
          <div class="chatbot-header__title">
            <span>🍵</span> Votre guide thé
          </div>
          <button class="chatbot-header__close" onclick="Chatbot.toggle()">✕</button>
        </div>
        <div class="chatbot-body" id="chatbotBody">
          <div class="cb-msg cb-msg--bot">
            <div class="cb-avatar">🍵</div>
            <div class="cb-bubble">Bonjour ! Je vais vous aider à trouver le thé idéal en 3 questions.</div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(widget);
  }

  document.addEventListener('DOMContentLoaded', inject);

  return { toggle, answer, restart };
})();
