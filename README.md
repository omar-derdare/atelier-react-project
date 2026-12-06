# Atelier de réparation

Application React de gestion d'un atelier : clients, appareils, interventions, pièces détachées, devis et paiements. React 18 + Redux Toolkit + React Router v6 + Bootstrap 5.

## Installation
Prérequis : Node 18+ et npm.
```
npm install
npm run seed     # une fois : importe db.json dans MockAPI (ressource unique /atelier)
npm run dev      # application sur http://localhost:5173
npm test         # 9 tests
```
Pour MockAPI : créer les ressources `users, clients, appareils, pieces, interventions`, importer `db.json (source du seed)`, puis définir `VITE_API_URL`.
Déploiement : Vercel/Netlify (`vercel.json` et `public/_redirects` assurent le F5 sur les routes internes).

## Comptes de test
| E-mail | Mot de passe | Rôle |
|---|---|---|
| admin@atelier.ma | admin123 | admin (tout, dont suppression et encaissement) |
| tech@atelier.ma | tech123 | technicien (ni suppression, ni encaissement) |

## Fonctionnalités réalisées
4 entités liées · CRUD clients et interventions · 3 règles métier (`src/rules.js`) · tableau de bord à 4 indicateurs calculés · recherche + 2 filtres dans l'URL · authentification à 2 rôles · 4 états d'écran · 7 routes (paramétrée, protégée, imbriquée, 404) · animation CSS.

## Non réalisées / bugs connus (à compléter honnêtement)
- Pas de CRUD complet des pièces ni des appareils (lecture/création indirecte seulement).
- Mots de passe en clair dans `db.json (source du seed)` et route protégée côté client uniquement : elle ne protège pas les données (l'API est ouverte). Une vraie API (Laravel + jetons) serait nécessaire.
- Le stock est décrémenté avant l'enregistrement de la ligne : un échec réseau entre les deux laisse un état incohérent.
- Pas de composant react-bootstrap ; Bootstrap par classes.

## Architecture
`src/store` slices (fabrique CRUD + auth) et sélecteurs · `src/rules.js` règles métier pures · `src/hooks` useLoad, useFilters · `src/pages` écrans · `src/components` Layout, Protected, Async · `src/__tests__` tests.

## Qui a fait quoi
À remplir par votre binôme.
