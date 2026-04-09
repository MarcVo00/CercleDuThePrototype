/* =============================================================
   CATALOG LOADER
   Charge produits + catégories depuis Supabase, reconstruit
   l'arbre CATALOG et résout CatalogLoader.ready.
   products.js doit être chargé AVANT pour servir de fallback.
   ============================================================= */

// var (pas const) pour que window.CatalogLoader soit accessible depuis les autres scripts.
var CatalogLoader = (() => {
  let _resolve;
  const ready = new Promise(resolve => { _resolve = resolve; });

  // Assume max 2 niveaux de profondeur — correspond au schéma Supabase actuel.
  // Si des sous-sous-catégories sont ajoutées un jour, il faudra une fonction récursive.
  function buildCategoryTree(flat) {
    const roots = flat.filter(c => !c.parent_id);
    roots.forEach(cat => {
      cat.children = flat.filter(c => c.parent_id === cat.id);
    });
    return roots;
  }

  function normalizeProduct(p) {
    return {
      ...p,
      price:    Number(p.price),
      badges:   Array.isArray(p.badges)   ? p.badges   : [],
      variants: Array.isArray(p.variants) ? p.variants : [],
    };
  }

  async function load() {
    try {
      const [{ data: products, error: pErr }, { data: categories, error: cErr }] = await Promise.all([
        supabaseClient.from('products').select('*').eq('active', true),
        supabaseClient.from('categories').select('*')
      ]);
      if (pErr) throw pErr;
      if (cErr) throw cErr;
      window.CATALOG = {
        categories: buildCategoryTree(categories || []),
        products:   (products || []).map(normalizeProduct)
      };
    } catch (err) {
      console.warn('CatalogLoader: échec Supabase, fallback sur catalogue statique.', err);
      // window.CATALOG reste celui de products.js
    } finally {
      _resolve(window.CATALOG);
    }
  }

  load();
  return { ready };
})();
