# Fonctionnalites du site — Le Cercle du The

> Document decrivant l'ensemble des fonctionnalites disponibles dans la version actuelle du site e-commerce.
> Annexe au contrat de prestation.

---

## 1. Boutique en ligne (B2C)

### Catalogue
- **190+ produits** organises en categories et sous-categories
- Fiches produit detaillees : nom, origine, description, prix, poids, badges (Bio, Nouveaute, Grand Cru)
- Variantes de produits (differents poids/conditionnements)
- Recherche en temps reel avec suggestions (nom, origine, description)
- Filtres : categorie, sous-categorie, fourchette de prix, tri (prix, nom, nouveautes)
- Images produits (avec fallback emoji pour les produits sans photo)

### Panier
- Ajout au panier avec toast de confirmation
- Modification des quantites, suppression d'articles
- Persistance du panier (conserve entre les visites)
- Livraison gratuite des CHF 80.–
- Recommandations "Vous aimerez aussi" basees sur le contenu du panier

### Favoris (wishlist)
- Ajouter/retirer des favoris depuis n'importe quelle page
- Page dediee "Mes Favoris" avec acces rapide au panier

### Commande et paiement
- Checkout en 3 etapes : Livraison > Paiement > Confirmation
- Formulaire d'adresse avec pre-remplissage (profil ou adresses enregistrees)
- Adresse de facturation separee (optionnelle)
- **Paiement securise via Stripe** : Visa, Mastercard, Amex
- Codes promo (pourcentage, montant fixe, livraison offerte)
- Verification des prix cote serveur (securite anti-manipulation)
- Confirmation de commande avec numero de suivi
- Email de confirmation automatique

### Avis clients
- Section avis sur chaque fiche produit
- Note en etoiles (1 a 5)
- Formulaire pour laisser un avis
- Donnees structurees pour Google (etoiles dans les resultats de recherche)

---

## 2. Espace Professionnel (B2B)

### Inscription et validation
- Formulaire d'inscription pro dedie (nom entreprise, numero IDE/TVA)
- Validation des demandes par l'administrateur (accepter/refuser avec motif)
- Bandeau de statut cote client (en cours / refuse / accepte)
- Possibilite de re-soumettre une demande apres refus

### Tarification pro
- **Prix preferentiels** affiches avec badge "Pro" sur tout le catalogue
- Prix pro visible sur : boutique, fiche produit, modal, recherche, panier, favoris
- **Remises quantite automatiques** :
  - -10% des 500g commandes
  - -15% des 1kg commandes
- Avertissement commande minimale CHF 150.– (non bloquant)

### Navigation pro
- Lien "Espace Pro" dans la navigation (visible uniquement pour les pros connectes)
- Page de presentation B2B dediee avec argumentaire par secteur :
  - Restauration
  - Hotellerie
  - Entreprises

---

## 3. Compte client

### Authentification
- Inscription par email avec verification
- Connexion / deconnexion securisee
- Reinitialisation de mot de passe par email
- Validation du mot de passe en temps reel (8 caracteres, majuscule, minuscule, chiffre)

### Espace personnel
- Tableau de bord avec informations personnelles
- Badge de role (Client / Pro / Manager / Admin)
- **Historique des commandes** avec :
  - Filtres (Toutes / En cours / Livrees)
  - Detail par commande : articles, quantites, prix, adresse, mode de paiement
  - Statuts couleur : En attente, Paye, Expediee, Livree, Annulee
- **Carnet d'adresses** (jusqu'a 5 adresses) :
  - Ajouter, modifier, supprimer
  - Definir une adresse par defaut
  - Pre-remplissage automatique au checkout
- Changement de mot de passe

---

## 4. Backoffice d'administration

Accessible aux roles **manager** et **admin** uniquement.

### Tableau de bord
- Chiffre d'affaires (jour / 7 jours / 30 jours)
- Nombre de commandes
- Panier moyen
- Top 10 produits ajoutes au panier
- Top 10 produits achetes
- Demandes pro en attente

### Gestion des produits
- Liste paginee avec recherche et filtre par categorie
- Ajout / modification / suppression de produits
- Toggle actif/inactif
- Gestion du stock (alertes stock bas / rupture)
- **Export CSV** de la liste des produits

### Gestion des categories
- Ajouter, renommer, supprimer des categories
- Structure parent/enfant (2 niveaux)

### Gestion des commandes
- Liste filtrable par statut
- Detail de chaque commande (articles, adresse, paiement)
- Changement de statut (en attente > paye > expediee > livree)
- **Export CSV** des commandes

### Gestion des coupons
- Creer des codes promo (pourcentage, montant fixe, livraison offerte)
- Activer / desactiver
- Nombre d'utilisations restantes

### Gestion des utilisateurs
- Liste avec recherche et filtre par role
- Modification de role (client / pro / manager / admin)
- Validation des demandes pro (accepter / refuser avec motif)
- Champs entreprise et IDE/TVA pour les pros
- **Export CSV** de la liste des utilisateurs

---

## 5. Chatbot de recommandation

- Widget flottant en bas a droite de chaque page
- Questionnaire en 3 etapes :
  1. Quel moment de la journee ? (Matin / Apres-midi / Soir)
  2. Preference de saveur ou de preparation
  3. Avec ou sans theine
- Recommande 4 thes personnalises du catalogue
- Cartes produit cliquables vers les fiches
- Bouton "Recommencer" pour relancer le questionnaire

---

## 6. Design et experience utilisateur

### Identite visuelle
- Palette : vert fonce (#2a4a1e), or (#9b7d2f), creme (#f8f5ef)
- Typographies : Playfair Display (titres), Open Sans (corps)
- Design premium : effets frosted glass, ombres douces, coins arrondis

### Mode sombre (Dark Mode)
- Toggle dans le header (icone lune/soleil)
- Preference conservee entre les visites
- Adaptation complete de toutes les pages

### Responsive (mobile / tablette / desktop)
- Navigation hamburger sur mobile
- Bouton panier flottant sur mobile
- Formulaires adaptes (pas de zoom iOS)
- Boutons de taille tactile (44px minimum)
- Grilles qui s'adaptent (1-2-3-4 colonnes selon l'ecran)

### Pages speciales
- **Page 404** stylisee avec recherche integree
- **Banniere promotionnelle** sur la page d'accueil (offres saisonnieres)

### Animations
- Scroll reveal (apparition progressive des elements)
- Hero entry animation
- Stagger sur les grilles de produits
- Hover effects sur les cartes

---

## 7. SEO (referencement Google)

### Technique
- Balises meta uniques sur chaque page (titre, description, mots-cles)
- Donnees structurees JSON-LD :
  - `LocalBusiness` (page d'accueil)
  - `Store` x2 (page boutiques)
  - `Product` + `BreadcrumbList` (fiches produit)
  - `FAQPage` (page Le Monde du The)
  - `Review` + `AggregateRating` (avis produits)
- Open Graph + Twitter Cards sur toutes les pages
- Sitemap XML (12 URLs)
- robots.txt configure
- URLs canoniques
- Favicon SVG sur toutes les pages

### Contenu
- FAQ interactive (7 questions) optimisee pour Google Featured Snippets
- Descriptions produits uniques generees dynamiquement
- Section "Le Monde du The" avec contenu educatif

---

## 8. Securite

- **Paiement** : verification des prix cote serveur (Netlify Function + Supabase)
- **Authentification** : Supabase Auth (JWT + refresh token automatique)
- **Base de donnees** : Row Level Security (RLS) sur toutes les tables
- **XSS** : echappement HTML sur toutes les entrees utilisateur
- **Headers HTTP** : X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy
- **Backoffice** : protege par session + verification de role serveur
- **Stripe** : aucune donnee de carte ne transite par le site (PCI-DSS via Stripe)
- **URLs** : validation des redirections (anti open-redirect)

---

## 9. Infrastructure

| Composant | Technologie |
|---|---|
| Frontend | HTML + CSS + JS vanilla (aucun framework) |
| Base de donnees | Supabase (PostgreSQL) |
| Authentification | Supabase Auth |
| Paiement | Stripe Checkout |
| Hebergement | Netlify (cercledethe.netlify.app) |
| Fonctions serveur | Netlify Functions (Node.js) |

---

## 10. Ce qui est prepare pour la suite (non actif)

| Fonctionnalite | Statut |
|---|---|
| TWINT (paiement mobile suisse) | Pret — a activer dans Stripe |
| PostFinance | Pret — a activer dans Stripe |
| Programme de fidelite Cash Flow | En attente de la documentation API |
| Chatbot IA (Claude API) | Architecture prete, upgrade possible |
| Blog / articles | Section existante, contenu a rediger |
| Google Business Profile | A creer par le client |
| Nom de domaine definitif | A decider avec le client |

---

*Document genere le 31 mars 2026*
*Version du site : prototype fonctionnel — pret pour mise en production*
