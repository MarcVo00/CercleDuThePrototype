# Le Cercle du Thé — Prototype e-commerce

Prototype d'un site e-commerce pour une boutique de thé suisse (Lausanne & Nyon).

## Stack

- HTML / CSS / JavaScript vanilla (aucun framework, aucun build)
- [Supabase](https://supabase.com) — base de données PostgreSQL + API REST
- Ouverture directe en `file://` ou via un serveur statique

## Fonctionnalités

- Catalogue produits dynamique (Supabase)
- Filtres, recherche live, fiche produit
- Panier et favoris (localStorage)
- Checkout avec codes promo
- Authentification (Supabase Auth) + espace client
- Espace professionnel (tarifs pro, inscription B2B)
- Backoffice admin (commandes, produits, coupons, utilisateurs, analytics)
- Chatbot de recommandation

## Configuration

1. Créer un projet sur [supabase.com](https://supabase.com)
2. Copier `js/db/supabase.js` et remplacer les variables :

```js
const SUPABASE_URL = 'https://votre-projet.supabase.co';
const SUPABASE_ANON_KEY = 'votre-anon-key';
```

3. Ouvrir `index.html` dans un navigateur

## Développé par

[Tung-Son DU](https://github.com/ductu) — développeur web freelance
