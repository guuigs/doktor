# Carte interactive médecins + zones de disponibilité par temps de trajet

## Objectif

Application web (desktop + mobile, probablement PWA) permettant de :
- Localiser les professionnels de santé près de chez soi : médecins généralistes **et** spécialistes (radiologues, gynécologues, etc.)
- Afficher une **zone de disponibilité** ("zone bleue") représentant le temps de trajet réel (ex : "à 10 min en voiture de chez moi"), calculée sur le réseau routier réel et non à vol d'oiseau
- Croiser cette zone avec la base des professionnels pour ne montrer que ceux qui sont réellement accessibles dans le temps donné

## Statut légal — pas de blocage identifié

- **Données des professionnels de santé** : réutilisation en open data légale et prévue par le cadre réglementaire (Assurance Maladie / Annuaire Santé, publié conformément à l'article L.1461-2 du Code de la santé publique). Citer la source (Assurance Maladie / data.gouv.fr) et rester dans un usage informationnel (pas de prospection commerciale, pas de fichier de démarchage).
- **Données des utilisateurs de l'app** : c'est le vrai point RGPD à traiter proprement. La géolocalisation de l'utilisateur (position domicile) est une donnée personnelle.
  - Ne pas stocker la position domicile côté serveur si évitable — calculer l'isochrone à la volée, transmettre les coordonnées sans les persister.
  - Demander la permission de géolocalisation explicitement.
  - Si stockage de données utilisateur (favoris, historique) : prévoir une politique de confidentialité minimale.

## Source de données — professionnels de santé

- **Annuaire Santé (CNAM)** : jeu de données open data, mise à jour mensuelle. Contient : profession, spécialité, adresse + coordonnées géographiques (déjà géocodées), secteur conventionnel, tarifs, acceptation carte vitale.
- Disponible directement sur data.gouv.fr, ou repris/enrichi sur des portails régionaux (Île-de-France, AMP, etc.)
- **RPPS** : registre officiel d'identification de tous les professionnels de santé (numéro RPPS obligatoire) — source d'identité de référence, moins pratique en accès direct pour la géoloc que l'Annuaire Santé.
- Filtrage par spécialité déjà possible via les codes présents dans le dataset (généraliste, radiologue, gynécologue, etc.)

## Architecture technique retenue

### 1. Couche données (statique, mise à jour mensuelle/trimestrielle)
- Import/sync du CSV Annuaire Santé filtré par profession/spécialité
- Stockage dans **Supabase** avec extension **PostGIS** activée (déjà utilisé sur le projet Megacarte — logique de réutilisation de stack)
- Chaque médecin = une ligne avec géométrie point (lat/lon)

### 2. Calcul d'isochrone (le cœur technique du projet)
Isochrone = zone réellement accessible en X minutes selon le réseau routier (sens de circulation, types de voirie, vitesse réelle) — différent d'un simple rayon à vol d'oiseau (isodistance), beaucoup moins représentatif.

**Moteur retenu : Valhalla** (routing engine open source basé sur OpenStreetMap)
- Calcule nativement des isochrones (voiture, vélo, piéton, multimodal)
- Retourne un GeoJSON directement exploitable par Leaflet
- Compatible avec la logique de souveraineté numérique déjà suivie sur d'autres projets (auto-hébergeable sur VPS existant, indépendance vis-à-vis de Google/Mapbox)

**Fonctionnement en deux temps distincts (important) :**
1. **Construction du graphe routier** (`.osm.pbf` → tuiles binaires) : opération lourde en CPU/RAM/disque, mais faite **une seule fois** au démarrage du serveur, pas à chaque requête. À refaire seulement en cas de mise à jour périodique des données OSM (rythme mensuel/trimestriel suffisant) ou de changement de zone géographique couverte.
2. **Calcul de l'isochrone à la requête** : quasi instantané (quelques centaines de ms) une fois le graphe chargé en mémoire, car Valhalla explore une structure déjà pré-construite.

**Stratégie de déploiement progressive (pour ne pas perdre de temps en DevOps avant de valider le concept) :**
- **Phase prototype / usage perso** → utiliser des serveurs Valhalla publics gratuits, aucune infra à gérer :
  - Serveur de démo FOSSGIS (communauté OpenStreetMap) : `valhalla1.openstreetmap.de`, couvre la planète entière donc la France d'office. Usage "fair-use" rate-limité. Ajouter un header `X-Client-Id` identifiant l'app si publiée.
  - Alternative : OpenRouteService, gratuit jusqu'à 500 requêtes/jour sur toute l'Europe.
- **Phase production / montée en charge** → migrer vers un Valhalla auto-hébergé sur VPS avec le `.osm.pbf` de la France (ou d'une région pour commencer, moins gourmand en RAM/disque), pour ne plus dépendre du rate-limit ou de la disponibilité d'un service tiers.

### 3. Croisement zone/médecins + affichage
- Polygone isochrone (GeoJSON) → requête PostGIS `ST_Contains` / `ST_Intersects` pour ne récupérer que les médecins dans la zone
- Affichage Leaflet : polygone semi-transparent bleu + markers filtrés par spécialité

## Stack technique résumée

| Composant | Choix |
|---|---|
| Frontend | Next.js + Leaflet (PWA plutôt que natif, une seule codebase mobile+desktop) |
| Backend data | Supabase / PostGIS |
| Moteur isochrone (proto) | Serveur démo public Valhalla (FOSSGIS) ou OpenRouteService |
| Moteur isochrone (prod) | Valhalla auto-hébergé sur VPS existant |
| Source médecins | Annuaire Santé (CNAM), open data, sync mensuelle |

## Prochaines étapes possibles
- Prototyper l'appel isochrone (Valhalla démo) + affichage Leaflet
- Écrire le script de sync/import du CSV Annuaire Santé vers Supabase/PostGIS
- Définir le MVP de filtres (spécialités affichées, temps de trajet configurable, mode de transport)
