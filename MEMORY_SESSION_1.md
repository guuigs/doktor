# Mémoire Session 1 - Doktor

## Date: 2026-07-02

## Contexte du projet
Application PWA pour localiser les médecins avec zones d'accessibilité basées sur le temps de trajet réel (isochrones).

## Ce qui a été fait

### 1. Architecture créée
- Next.js 14 + TypeScript + Tailwind + Leaflet
- Valhalla pour les isochrones (serveur FOSSGIS gratuit)
- Structure complète du projet

### 2. Données téléchargées
- **Source**: Annuaire Santé Améli (data.gouv.fr)
- **Fichier**: `data_raw/ps_annuaire.csv` (146 Mo)
- **Contenu**: 550 749 professionnels de santé
- **Médecins filtrés**: 185 062 (39 spécialités médicales)

### 3. Géocodage échantillon
- **4 461 médecins géocodés** sur 99 départements
- Via API BAN (api-adresse.data.gouv.fr) - gratuit
- Stocké dans `public/data/doctors.json`
- Taux de succès: ~90%

### 4. UX Filtres implémentés
- Temps de trajet: 5-60 min (slider)
- Mode transport: Voiture / Vélo / À pied
- Spécialités organisées par catégorie avec recherche

## Problème identifié
- 4 461 médecins = échantillon, pas le dataset complet
- 185 000 médecins à géocoder = ~6 heures
- Fichier JSON unique = pas scalable (150 Mo à télécharger)

## Solution décidée: Supabase + Géocodage progressif

### Plan d'action (à faire après ajout MCP Supabase)
1. **Importer les 185k médecins dans Supabase** (sans coordonnées)
   - Table avec: nom, spécialité, adresse, téléphone, secteur, etc.
   - Colonnes lat/lon vides initialement

2. **Lancer géocodage progressif**
   - Script qui lit les médecins sans coords dans Supabase
   - Appelle API BAN pour chaque adresse
   - Met à jour lat/lon dans Supabase
   - Peut être interrompu et repris

3. **Modifier l'app pour lire depuis Supabase**
   - Requête spatiale: "médecins dans ce polygone isochrone"
   - Ne charge que les données nécessaires

## Fichiers clés

### Code
- `src/app/page.tsx` - Page principale
- `src/components/Map/DoctorMap.tsx` - Carte Leaflet + isochrone
- `src/components/Filters/FilterPanel.tsx` - Filtres avec recherche
- `src/lib/valhalla.ts` - Client API isochrone
- `src/lib/doctors.ts` - Gestion données médecins

### Scripts
- `scripts/create-sample.ts` - Géocodage échantillon (déjà exécuté)
- `scripts/geocode-doctors.ts` - Géocodage complet (prêt)

### Données
- `data_raw/ps_annuaire.csv` - CSV source (185k médecins)
- `public/data/doctors.json` - Échantillon géocodé (4461)
- `src/data/specialties.json` - Liste des 39 spécialités

## Spécialités médicales (top 10)
1. Médecin généraliste: 63 686
2. Radiologue: 32 394
3. Ophtalmologiste: 10 303
4. Cardiologue: 10 214
5. Psychiatre: 7 159
6. Anesthésiste réanimateur: 6 878
7. Chirurgien orthopédiste: 6 625
8. Gynécologue: 5 269
9. Gastro-entérologue: 4 222
10. Pédiatre: 3 418

## Points techniques importants
- **Valhalla FOSSGIS**: `https://valhalla1.openstreetmap.de/isochrone`
- **API BAN**: `https://api-adresse.data.gouv.fr/search` (gratuit, illimité)
- **PostGIS**: Extension Supabase pour requêtes spatiales (ST_Contains, etc.)

## Commandes utiles
```bash
# Dev server
npm run dev

# Géocoder échantillon
npx tsx scripts/create-sample.ts

# Géocoder tout (6h)
npx tsx scripts/geocode-doctors.ts
```

## Notes RGPD
- Position utilisateur: calcul côté client uniquement
- Pas de stockage serveur des positions
- Données médecins: open data légal (Assurance Maladie)

## Session 2 (2026-07-02 soir)

### Supabase configuré
- **Projet**: doktor data (civtsqwekaekxqbxwqxi)
- **Région**: eu-west-1
- **URL**: https://civtsqwekaekxqbxwqxi.supabase.co

### Migrations appliquées
1. `enable_postgis` - Extension PostGIS activée
2. `create_doctors_table` - Table avec géométrie + trigger auto
3. `doctors_rls_policy` - Lecture publique + insert/update pour import

### Import lancé (2026-07-02 17:38)
- **185 062 médecins** importés dans Supabase
- Géocodage en cours (~10/sec via API BAN)
- Script: `scripts/import-to-supabase.ts`
- Progression sauvée dans: `data_raw/import_progress.json`
- Estimation: ~5-6h pour tout géocoder

### Prochaine étape
- Modifier l'app pour lire depuis Supabase (requêtes PostGIS)

## App actuellement fonctionnelle
- URL: http://localhost:3000
- Échantillon de 4461 médecins (fichier JSON local)
- Toutes fonctionnalités OK (carte, isochrone, filtres)
