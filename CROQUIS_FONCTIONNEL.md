# Croquis fonctionnel — MON CHANTIER

## 1. Objectif
Construire une plateforme indépendante de GOLDOR dédiée aux parcelles, à l'immobilier à vendre et aux activités BTP en Côte d’Ivoire. GOLDOR sert uniquement de référence fonctionnelle; aucun secret ni règle de sécurité n'est copié.

## 2. Principe fondamental des comptes
MON CHANTIER ne sépare pas les utilisateurs ordinaires en « acheteurs » et « vendeurs ». Chaque personne possède un compte unique et peut, selon ses besoins et selon chaque opération, publier une offre, rechercher un bien, demander une visite, répondre à une annonce, proposer un service ou acheter/vendre. Une même personne peut changer de position d'une opération à l'autre sans changer de compte ni de rôle.

Les interfaces doivent donc employer des termes neutres et contextuels : « Utilisateur », « Membre », « Mes publications », « Mes recherches », « Demandes reçues », « Demandes envoyées », « Visites », « Dossiers » et « Mes conversations ». Le rôle d'une personne dans une transaction est déterminé par l'annonce ou le dossier concerné, pas par une identité permanente d'acheteur ou de vendeur.

Les espaces spécifiques sont réservés aux fonctions qui nécessitent des autorisations particulières : Professionnel, Représentant, Modération et Administration. Un utilisateur peut également disposer d'un profil professionnel, sans perdre son compte ordinaire.

## 3. Navigation commune Web / Android
- Accueil, Parcelles, Immobilier, Chantiers, Travaux & services, Matériaux, Professionnels
- Recherche et filtres, Publier, Favoris, Messages, Notifications, Mon espace

## 4. Mon espace (compte unique)
- Profil et informations du compte.
- Mes publications : offres, demandes, recherches publiées, prestations et produits.
- Mes recherches et favoris.
- Demandes reçues et demandes envoyées.
- Visites et rendez-vous.
- Dossiers et documents liés aux opérations.
- Conversations et notifications.
- Historique et suivi des opérations.

Une publication ou une opération précise si le membre intervient comme proposant, demandeur, propriétaire, candidat ou prestataire. Ces positions sont contextuelles et ne deviennent pas des rôles permanents du compte.

## 5. Espaces spécialisés
### Professionnel
Profil professionnel, services et compétences, matériaux et produits, appels d'offres, demandes de devis, propositions techniques et financières, partenariats, financements, références et documents.

### Représentant
Candidature, validation, zone d'intervention, missions attribuées, visites, comptes rendus, dossiers et historique.

### Modération
Annonces à examiner, signalements, demandes de correction, contenus suspendus, dossiers transmis et journal de modération.

### Administration
Tableau de bord, utilisateurs et autorisations, annonces et catégories, vérifications KYC, dossiers et visites, messages et groupes, commissions et paiements, publicités, représentants, journal des actions, paramètres et support.

## 6. Catégories métier
### Parcelles
Offre ou recherche; nature du terrain; superficie; lot/îlot; localisation; documents fonciers déclarés; accès; réseaux; bornage; usage; photos/vidéos; prix et conditions de visite.

### Immobilier (vente uniquement)
Offre ou recherche; type de bien; surfaces; pièces; état; équipements; documents déclarés; localisation; photos/vidéos; prix; visites. Pas de location dans le périmètre initial.

### Chantiers
Appels d'offres, recherche de besoins, propositions, travaux BTP et financement de projet; description, lieu, budget, échéance, qualifications, critères et pièces.

### Travaux & services
Corps de métier, intervention, zone, expérience, disponibilité, tarification, matériel, garanties, références et devis.

### Matériaux
Produit, marque/référence, quantité, unité, état, prix, disponibilité, livraison, localisation, photos et fournisseur.

### Professionnels
Entreprise ou indépendant, activité, spécialités, zone, références, qualifications et documents professionnels déclarés.

## 7. Modules transversaux
Authentification, profil, vérification d'identité, identifiant public, favoris, messagerie privée et de groupe, notifications, dossiers, administration, modération, candidatures de représentants, statistiques, publicités, audit et signalements.

Les messages restent dans la messagerie; les notifications signalent les nouveaux messages et ouvrent la conversation concernée. Une conversation créée depuis une annonce conserve le lien vers l'annonce et le dossier associé.

## 8. Règles métier
- Un seul compte ordinaire par personne, sans statut permanent acheteur/vendeur.
- Les positions dans les opérations sont contextuelles et peuvent varier d'une annonce ou d'un dossier à l'autre.
- Les rôles Professionnel, Représentant, Modérateur et Administrateur correspondent à des fonctions ou autorisations spécifiques.
- Les commissions et frais de visite ne s'appliquent qu'aux opérations explicitement concernées.
- Les documents fournis ne valent pas certification juridique automatique.
- Cycle d'annonce : brouillon, en attente, approuvée, correction demandée, refusée, suspendue, clôturée/expirée.

## 9. Ordre de construction
1. Valider les menus et les parcours.
2. Construire les interfaces Web et Android avec données locales/de démonstration.
3. Vérifier formulaires, navigation et cohérence des deux plateformes.
4. Construire les écrans de dossiers, messagerie, notifications, administration et modération.
5. Tester et corriger les deux plateformes.
6. Après validation des interfaces seulement : modèle de données, règles Firestore, index et clés propres à MON CHANTIER.
7. Déployer et tester les parcours réels.
8. Préparer les versions Web et Android.

## 10. Protections
- Ne pas modifier le dépôt GOLDOR.
- Ne pas copier les secrets, clés, comptes de service ni règles de sécurité GOLDOR.
- Ne pas modifier ni déployer Firestore pendant la phase de construction des interfaces.
