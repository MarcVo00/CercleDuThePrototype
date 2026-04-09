/* =============================================================
   SUPABASE CONFIGURATION
   Initialisation du client pour communiquer avec la base de données.
   ============================================================= */

const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Remplacez par votre Project URL
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Remplacez par votre Project API Key (anon)

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// On met à jour la fonction de test
async function testerConnexion() {
  // On utilise supabaseClient ici aussi
  const { data, error } = await supabaseClient.from('products').select('*');

  if (error) {
    console.error("❌ Erreur de connexion à Supabase :", error.message);
  } else {
    console.log("✅ Connexion à Supabase réussie ! Voici les produits :", data);
  }
}