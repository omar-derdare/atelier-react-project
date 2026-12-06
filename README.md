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
Omar Derdare — Full-Stack Developer (conception, développement, déploiement). Ajoutez ici la contribution de votre binôme.

## Audit et état d'avancement (mise à jour)
**Ajouté dans ce lot** : menu mobile en tiroir (hamburger, overlay, Échap, scroll bloqué, ARIA) · module **Devis** (création, acceptation/refus, expiration calculée, total calculé) · CRUD **pièces** (admin) · règles : stock insuffisant → devis refusé, pièce utilisée par une intervention active → suppression refusée, prix/stock négatifs refusés · routes protégées par rôle (`/devis` réservé admin) · hooks `useAuth` et `useDebounce` · 16 tests.
**Architecture MockAPI** : le plan gratuit limite le nombre de ressources ; tout est donc stocké dans une seule ressource `/atelier` avec un champ `type` (user, client, appareil, piece, intervention, devis).
**Pas encore fait (honnêtement)** : champs du schéma non alignés sur l'énoncé détaillé (noms anglais, champs appareil/intervention complets) · pages détail client/appareil, historique · CRUD complet des appareils · page /admin · graphiques · toasts, confirmations, skeletons, pagination · captures d'écran · document de conception 3-6 pages · bilan chiffré (commits réels à relever avec `git shortlog -sn`) · test visuel sur 320→1440 px dans un navigateur.
**Limite de sécurité** : les rôles sont vérifiés côté interface ; MockAPI n'a pas d'authentification serveur, les mots de passe sont dans les données.
