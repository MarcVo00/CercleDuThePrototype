/* =============================================================
   ADMIN GUARD
   Checks session + role before allowing admin page access.
   Must be loaded after supabase.js on every admin page.
   Exposes: window.AdminGuard.ready (Promise<currentUser>)
   ============================================================= */

window.AdminGuard = (() => {
  const ready = (async () => {
    try {
      const { data: { session } } = await supabaseClient.auth.getSession();

      if (!session) {
        window.location.href = '../mon-compte.html';
        return null;
      }

      const { data: profile, error } = await supabaseClient
        .from('users')
        .select('id, email, prenom, nom, role')
        .eq('id', session.user.id)
        .single();

      if (error || !profile || !['manager', 'admin'].includes(profile.role)) {
        alert('Accès refusé. Vous devez être manager ou admin.');
        window.location.href = '../mon-compte.html';
        return null;
      }

      return profile;
    } catch (err) {
      console.error('AdminGuard error:', err);
      window.location.href = '../mon-compte.html';
      return null;
    }
  })();

  return { ready };
})();
