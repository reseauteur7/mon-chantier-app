# Croquis fonctionnel — MON CHANTIER

## 1. Objectif
Construire une marketplace indépendante de GOLDOR, spécialisée dans les parcelles, les biens immobiliers à vendre et les activités BTP en Côte d’Ivoire. Les fonctionnalités transversales éprouvées dans GOLDOR sont reprises comme modèles d'usage, puis adaptées au métier de MON CHANTIER. Aucun code métier GOLDOR, aucune clé et aucune règle Firebase de GOLDOR ne sont copiés.

## 2. Navigation principale commune Web / Android
- Accueil
- Parcelles
- Immobilier
- Chantiers
- Travaux & services
- Matériaux
- Professionnels
- Recherche et filtres
- Publier
- Favoris
- Messages
- Notifications
- Mon espace

La navigation Android est adaptée à l'écran mobile (barre inférieure et menus secondaires). Le Web conserve une navigation large et des panneaux latéraux lorsque l'espace le permet. Les fonctions et les intitulés restent cohérents entre les deux.

## 3. Espaces par rôle

### Visiteur
- Consulter les annonces approuvées.
- Rechercher et filtrer les annonces.
- Voir les fiches publiques et les profils professionnels publics.
- Être invité à se connecter pour contacter, enregistrer un favori ou publier.

### Acheteur
- Tableau de bord et profil.
- Recherche de parcelles et de biens immobiliers à vendre.
- Favoris et alertes de recherche.
- Demandes de visite et calendrier des visites.
- Conversations liées aux annonces.
- Dossiers de transaction et pièces associées.
- Historique des demandes et notifications.

### Vendeur / propriétaire
- Tableau de bord vendeur.
- Créer, modifier, suspendre et clôturer ses annonces.
- Suivre le statut de validation et les demandes de correction.
- Gérer les demandes de contact et de visite.
- Messagerie liée à chaque annonce.
- Dossiers de vente, documents et historique.
- Suivi des commissions et justificatifs.

### Professionnel / entreprise
- Profil professionnel (entreprise BTP, artisan, fournisseur, bureau d'études, architecte, promoteur, partenaire financier).
- Services, compétences, zone d'intervention et références.
- Annonces de services et de matériaux.
- Appels d'offres, demandes de devis et réponses.
- Propositions techniques et financières.
- Opportunités de partenariat et demandes de financement.
- Conversations, dossiers et notifications.

### Représentant / agent local
- Candidature et validation par l'administration.
- Profil et zone géographique d'intervention.
- Suivi des demandes qui lui sont attribuées.
- Visites, comptes rendus et dossiers.
- Historique des activités et commissions éventuelles.

### Modérateur
- File des annonces en attente.
- Contrôle des contenus et signalements.
- Demandes de correction, refus ou suspension motivés.
- Consultation des conversations/dossiers autorisés.
- Transmission des cas sensibles à l'administration.
- Journal des actions de modération.

### Administrateur
- Tableau de bord et indicateurs.
- Utilisateurs, rôles et représentants.
- Annonces et catégories.
- Vérifications d'identité et dossiers professionnels.
- Dossiers de transaction et demandes de visite.
- Messagerie et conversations de groupe avec visibilité des rôles autorisés.
- Signalements et litiges.
- Commissions, paiements et justificatifs.
- Publicités et campagnes.
- Paramètres, journal d'audit et support.

## 4. Catégories métier et formulaires

### Parcelles
Offre ou recherche; nature du terrain; superficie; lot/îlot; localisation; documents fonciers déclarés; accès; réseaux; bornage; usage; photos/vidéos; prix et conditions de visite.

### Immobilier (vente uniquement)
Offre ou recherche; type de bien; surfaces; pièces; état; équipements; documents déclarés; localisation; photos/vidéos; prix; visites.

### Chantiers
Appels d'offres; recherche d'un besoin; offre/proposition; travaux BTP; financement de projet. Prévoir objet, domaine, description, lieu, budget et nature du budget, échéance, délais, qualifications, critères, pièces demandées, modalités de réponse et informations de financement.

### Travaux & services
Corps de métier; type d'intervention; zone; expérience; disponibilité; mode de tarification; matériel fourni; garanties; références et devis.

### Matériaux
Produit; marque/référence; quantité; unité; état; prix; disponibilité; livraison; localisation; photos et fournisseur.

### Professionnels
Entreprise ou indépendant; activité; spécialités; zone d'intervention; références; qualifications; documents professionnels déclarés; coordonnées professionnelles.

## 5. Modules transversaux à reprendre et adapter de GOLDOR
- Authentification et profil.
- Vérification d'identité et statut de vérification.
- Identifiant public unique.
- Favoris.
- Messagerie privée et conversations de groupe.
- Notifications distinctes des messages.
- Dossiers et suivi d'étapes.
- Administration et modération.
- Candidatures de représentants.
- Tableau de bord et statistiques.
- Publicités et campagnes.
- Journal des actions administratives.
- Signalements et traitement des litiges.

Les messages doivent rester dans la messagerie. Une notification signale le nouveau message et ouvre la bonne conversation. Une conversation initiée depuis une annonce conserve le lien vers cette annonce et son dossier. Les administrateurs autorisés doivent pouvoir retrouver les conversations pertinentes sans contourner les droits d'accès.

## 6. Règles métier à confirmer avant la phase données
- MON CHANTIER ne propose pas de location immobilière dans le périmètre initial.
- Les commissions et frais de visite concernent les catégories et opérations définies, pas les appels d'offres ou les prestations par défaut.
- Les documents fonciers téléversés sont des déclarations/pièces à examiner; leur présence ne vaut pas certification juridique.
- Les rôles et permissions sont distincts : visiteur, acheteur, vendeur, professionnel, représentant, modérateur, administrateur.
- Une annonce suit un cycle lisible : brouillon, en attente, approuvée, correction demandée, refusée, suspendue, clôturée/expirée.
- Les parcours doivent être conçus d'abord sur Web et Android avec des écrans cohérents.

## 7. Ordre de construction
1. Valider le croquis et les menus.
2. Construire les écrans et espaces Web et Android avec données de démonstration/locales uniquement si nécessaire.
3. Vérifier les formulaires et parcours de navigation.
4. Construire les tableaux de bord, dossiers, messages, notifications, administration et modération côté interface.
5. Tester les deux plateformes et corriger les écarts.
6. Après validation des interfaces seulement : définir le modèle de données, les règles Firestore, les index et les clés MON CHANTIER.
7. Déployer les règles et clés MON CHANTIER, puis tester les parcours réels.
8. Préparer les déploiements Web et Android.

## 8. Hors périmètre de cette première phase
- Ne pas modifier le dépôt GOLDOR.
- Ne pas copier de clés, secrets, service accounts ou règles de sécurité GOLDOR.
- Ne pas déployer ni modifier les règles Firestore ou les clés pendant la construction du croquis et des interfaces.
