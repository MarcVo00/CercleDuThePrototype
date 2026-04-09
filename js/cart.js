/* =============================================================
   CART
   Manages the shopping cart state using localStorage.
   All other scripts interact with the cart through this object.
   ============================================================= */

const Cart = (() => {
  const STORAGE_KEY = 'lcdthe_cart';

  /* ---- Internal helpers ---- */

  function load() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }

  function save(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    // Notify every script that listens to cart changes
    document.dispatchEvent(new CustomEvent('cart:updated', { detail: { items } }));
  }

  /* ---- Public API ---- */

  function getItems()  { return load(); }
  function getCount()  { return load().reduce((n, i) => n + i.qty, 0); }

  /**
   * Returns the quantity discount rate for a cart item (pro users only).
   * Threshold is based on total weight: qty * unit_grams.
   *   - 1000g+ → 15%
   *   -  500g+ → 10%
   * Returns 0 for non-pro users, non-gram units, or below threshold.
   */
  function getQtyDiscountRate(item) {
    if (window.USER_ROLE !== 'pro') return 0;
    const unitStr = (item.unit || '').toLowerCase();
    const match = unitStr.match(/^(\d+)g$/);
    if (!match) return 0;
    const unitGrams = parseInt(match[1]);
    const totalGrams = item.qty * unitGrams;
    if (totalGrams >= 1000) return 0.15;
    if (totalGrams >= 500)  return 0.10;
    return 0;
  }

  /**
   * Returns the effective unit price for a cart item,
   * applying quantity discount on top of the stored price for pro users.
   */
  function getEffectivePrice(item) {
    const rate = getQtyDiscountRate(item);
    return rate > 0 ? item.price * (1 - rate) : item.price;
  }

  function getTotal()  {
    return load().reduce((sum, i) => sum + getEffectivePrice(i) * i.qty, 0);
  }

  function add(product, qty = 1) {
    const items = load();
    const effectivePrice = (window.USER_ROLE === 'pro' && product.price_pro)
      ? product.price_pro
      : product.price;
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty += qty;
      existing.price = effectivePrice; // update price in case role changed
    } else {
      items.push({
        id:    product.id,
        name:  product.name,
        price: effectivePrice,
        unit:  product.unit,
        bg:    product.bg    || '',
        emoji: product.emoji || '🍵',
        qty
      });
    }
    save(items);
    trackCartEvent(product.id, 'add_to_cart');
    showToast(product.name);
  }

  function remove(id) {
    save(load().filter(i => i.id !== id));
  }

  function update(id, qty) {
    const items = load();
    if (qty <= 0) { remove(id); return; }
    const item = items.find(i => i.id === id);
    if (item) { item.qty = qty; save(items); }
  }

  function clear() { save([]); }

  /* ---- Toast notification ---- */

  function showToast(productName) {
    // Remove any existing toast
    document.querySelectorAll('.cart-toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = 'cart-toast';

    // Build with safe DOM methods so no user-influenced text reaches innerHTML
    const icon  = document.createElement('span');
    icon.className   = 'cart-toast__icon';
    icon.textContent = '✓';

    const text  = document.createElement('div');
    text.className = 'cart-toast__text';
    const strong = document.createElement('strong');
    strong.textContent = productName;       // textContent — XSS safe
    text.appendChild(strong);
    text.append(' ajouté au panier');

    const link  = document.createElement('a');
    link.href      = 'panier.html';
    link.className = 'cart-toast__link';
    link.textContent = 'Voir le panier →';

    toast.append(icon, text, link);
    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => toast.classList.add('visible'));

    // Animate out after 3 seconds
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 350);
    }, 3000);
  }

  /* ---- Analytics: track cart events (fire-and-forget) ---- */

  function trackCartEvent(productId, eventType) {
    if (typeof supabaseClient === 'undefined') return;
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
      supabaseClient.from('cart_events').insert({
        product_id: productId,
        event_type: eventType,
        user_id: session?.user?.id || null
      }).then(({ error }) => {
        if (error) console.warn('cart_events insert error:', error.message);
      });
    });
  }

  return { getItems, getCount, getTotal, add, remove, update, clear, trackCartEvent, getEffectivePrice, getQtyDiscountRate };
})();
