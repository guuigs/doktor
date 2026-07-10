# Doktor - Carte Interactive Medecins

## Description du Projet
Application PWA permettant de localiser les professionnels de sante avec zones de disponibilite basees sur le temps de trajet reel (isochrones).

## Architecture Technique
- **Frontend**: Next.js 14 + TypeScript + Tailwind + Leaflet (PWA)
- **Backend Data**: JSON local (proto) / Supabase + PostGIS (prod future)
- **Isochrone Engine**: Valhalla via serveur public FOSSGIS
- **Source donnees**: Annuaire Sante CNAM (data.gouv.fr)
- **Geocodage**: API BAN (api-adresse.data.gouv.fr)

## Etat du Projet - MVP FONCTIONNEL AVEC VRAIES DONNEES

### Fait
- [x] Specifications initiales
- [x] Initialisation Next.js + TypeScript + Tailwind
- [x] Carte Leaflet avec tuiles OSM
- [x] Integration Valhalla isochrone (serveur FOSSGIS)
- [x] Telechargement donnees Annuaire Sante (550k+ PS)
- [x] Script geocodage API BAN
- [x] **4461 medecins geocodes sur 99 departements**
- [x] Filtres UX avec vraies specialites (39 categories)
- [x] Croisement zone/medecins avec filtrage
- [x] PWA manifest

### A faire
- [ ] Supabase/PostGIS (phase prod)
- [ ] Geocodage complet 185k medecins
- [ ] Tests unitaires
- [ ] Deploiement

## Donnees Actuelles

### Medecins geocodes: 4461
Repartition par specialite:
- Medecin generaliste: 2024
- Radiologue: 593
- Ophtalmologiste: 211
- Cardiologue: 202
- Psychiatre: 178
- Chirurgien orthopediste: 128
- Anesthesiste reanimateur: 122
- Gynecologue: 98
- Pediatre: 93
- Gastro-enterologue: 88

### Source
- Dataset: Annuaire Sante Ameli (data.gouv.fr)
- 185 062 medecins dans le CSV source
- 39 specialites medicales identifiees
- Geocodage via API BAN: ~90% de succes

## Structure Projet
```
doktor/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── Map/
│   │   │   └── DoctorMap.tsx     # Carte + isochrone + markers
│   │   └── Filters/
│   │       └── FilterPanel.tsx   # Filtres avec recherche
│   ├── lib/
│   │   ├── valhalla.ts           # Client API isochrone
│   │   └── doctors.ts            # Gestion donnees + filtrage geo
│   └── data/
│       └── specialties.json      # Liste specialites extraites
├── scripts/
│   ├── create-sample.ts          # Geocodage echantillon
│   └── geocode-doctors.ts        # Geocodage complet
├── data_raw/                     # CSV sources (gitignore)
│   └── ps_annuaire.csv           # 146 MB
├── public/
│   ├── data/
│   │   └── doctors.json          # 4461 medecins geocodes
│   └── manifest.json
├── package.json
└── CLAUDE.md
```

## Fonctionnalites UX

### Filtres disponibles
1. **Temps de trajet**: 5-60 min (slider)
2. **Mode transport**: Voiture / Velo / A pied
3. **Specialite**:
   - Medecine generale
   - Specialistes courants (9)
   - Autres specialistes (10)
   - Chirurgiens (10)
   - Recherche texte integree

### Carte
- Click pour definir position
- Bouton geolocalisation
- Zone isochrone bleue
- Markers medecins avec popup
- Compteur resultats

## Commandes Utiles
```bash
# Dev (http://localhost:3000)
npm run dev

# Build
npm run build

# Geocoder echantillon (deja fait)
npx tsx scripts/create-sample.ts

# Geocoder tout (long)
npx tsx scripts/geocode-doctors.ts
```

## Endpoints API

### Valhalla (Isochrone)
- URL: `https://valhalla1.openstreetmap.de/isochrone`
- Methode: GET avec JSON encode
- Header: `X-Client-Id: doktor-app`
- Rate limit: fair-use

### BAN (Geocodage)
- URL: `https://api-adresse.data.gouv.fr/search`
- Methode: GET
- Gratuit et illimite

## Points d'Attention RGPD
- Position utilisateur: calcul cote client uniquement
- Pas de stockage serveur des positions
- Permission geolocalisation explicite

## Notes de Session

### Session 1 (2026-07-02)
- Creation MVP complet
- Import et geocodage 4461 medecins reels
- UX filtres avec 39 specialites
- App testee et fonctionnelle

## Supabase (ACTIF)
- **Projet**: doktor data
- **ID**: civtsqwekaekxqbxwqxi
- **URL**: https://civtsqwekaekxqbxwqxi.supabase.co
- **Region**: eu-west-1
- **Table**: doctors (185k medecins, PostGIS actif)
- **Colonnes**: id, nom, specialty, adresse, code_postal, ville, lat, lon, geom (Point), telephone, secteur
- **Architecture**: Bounding box filtrage serveur + pointInPolygon filtrage client

## Geocodage (TERMINE - 2026-07-09)
- **Total**: 185 062 medecins
- **Geocodes valides**: 182 100 (98.4%)
- **Monaco (ignores)**: 273
- **Echecs restants**: 425 (adresses introuvables)
- **Scripts**:
  - `scripts/geocode-batch.ts` - API BAN CSV batch (~10x plus rapide)
  - `scripts/fix-failed-geocodes.ts` - Correction CEDEX + fallback centroide CP
- **Duree**: ~12 minutes pour 185k medecins

## Prochaines Etapes
1. ~~Configurer Supabase + importer 185k medecins~~ FAIT
2. ~~Geocodage complet vers Supabase~~ FAIT (182k geocodes, 98.4%)
3. ~~Modifier app pour lire depuis Supabase~~ FAIT (requetes bounding box + filtrage client)
4. Deploiement Vercel
5. PWA optimisations (offline, install)

## Scripts
- `npm run import-supabase` - Import initial (obsolete)
- `npx tsx scripts/geocode-robust.ts` - Geocodage classique (12 req/sec)
- `npx tsx scripts/geocode-batch.ts` - **Geocodage batch CSV** (~150 req/sec, 10x plus rapide)
- `npx tsx scripts/sync-existing-coords.ts` - Sync coords JSON vers Supabase

## Fichiers de progression
- `data_raw/geocode_progress.json` - Progression géocodage robuste
- `data_raw/geocode.log` - Logs détaillés du géocodage

## Fichiers Memoire
- `MEMORY_SESSION_1.md` - Contexte complet sessions 1-2 (2026-07-02)
