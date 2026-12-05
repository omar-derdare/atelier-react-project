# Document de conception (à étoffer à 3-6 pages)
**Problème** : suivi des réparations sur papier/tableur ; pièces et paiements perdus. **Utilisateurs** : admin (gère, encaisse), technicien (répare).
**Règles métier** : (1) pas de réparation sans devis accepté ; (2) pas de livraison sans paiement ; (3) pas d'ajout de pièce hors stock ; (+) pas de suppression d'un client ayant des appareils.
**Hors périmètre** : facturation PDF, notifications, multi-ateliers.
**Données** : clients(id,nom,tel) 1─n appareils(id,clientId,libelle) 1─n interventions(id,appareilId,clientId,description,statut,devisAccepte,paye,montantMO,pieces[{pieceId,qty}]) ; pieces(id,nom,stock,prix) ; users(id,email,role).
**État global** : `{ auth:{user,status,error}, clients|appareils|pieces|interventions:{items,status,error} }`.
**Redux / local / calculé** : listes serveur → Redux ; champs de formulaire, messages de refus → state local ; recherche/filtres → URL ; liste filtrée, coûts, KPI → calculés (sélecteurs).
**Actions** : asynchrones fetchAll/create/update/remove par entité + login ; synchrone logout. **Sélecteurs** : base (selectUser, selectInterventions…) ; dérivés mémorisés selectFiltered, selectStats.
**Routes** : /login (publique) · / (protégée, Layout+Outlet) · /interventions?q&statut&client · /interventions/:id · /clients · /pieces · * (404).
**Travail** : une personne par couche (store/règles vs pages), branches par fonctionnalité, PR relues.
