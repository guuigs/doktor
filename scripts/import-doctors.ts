/**
 * Script d'import des données de l'Annuaire Santé CNAM
 * Source: https://www.data.gouv.fr/fr/datasets/annuaire-sante-de-la-cnam/
 *
 * Usage: npm run import-doctors
 */

import * as fs from 'fs'
import * as path from 'path'

const DATA_URL = 'https://www.data.gouv.fr/fr/datasets/r/64e02cff-8e89-4070-8c68-c836addab247'

interface RawDoctor {
  'Identification nationale PP': string
  'Nom d\'exercice': string
  'Prénom d\'exercice': string
  'Libellé profession': string
  'Libellé savoir-faire': string
  'Code savoir-faire': string
  'Numéro de voie (coord. structure)': string
  'Indice de répétition de voie (coord. structure)': string
  'Libellé de type de voie (coord. structure)': string
  'Libellé de voie (coord. structure)': string
  'Code postal (coord. structure)': string
  'Libellé commune (coord. structure)': string
  'Coordonnées (coord. structure)': string // Format: "lat,lon"
  'Téléphone (coord. structure)': string
  'Convention': string // Secteur
  'Carte Vitale': string
}

interface Doctor {
  id: string
  nom: string
  specialty: string
  specialtyCode: string
  adresse: string
  codePostal: string
  ville: string
  lat: number
  lon: number
  telephone?: string
  secteur?: string
  carteVitale?: boolean
}

async function downloadCSV(url: string): Promise<string> {
  console.log('Téléchargement du CSV...')

  // Pour le proto, on simule avec des données locales si le téléchargement échoue
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    return await response.text()
  } catch (error) {
    console.error('Erreur téléchargement:', error)
    console.log('Utilisation des données de démonstration...')
    return ''
  }
}

function parseCSV(csv: string): RawDoctor[] {
  if (!csv) return []

  const lines = csv.split('\n')
  const headers = lines[0].split(';').map(h => h.trim().replace(/"/g, ''))

  const doctors: RawDoctor[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]
    if (!line.trim()) continue

    const values = line.split(';').map(v => v.trim().replace(/"/g, ''))
    const doctor: Record<string, string> = {}

    headers.forEach((header, index) => {
      doctor[header] = values[index] || ''
    })

    doctors.push(doctor as unknown as RawDoctor)
  }

  return doctors
}

function transformDoctor(raw: RawDoctor, index: number): Doctor | null {
  // Vérifier les coordonnées
  const coords = raw['Coordonnées (coord. structure)']
  if (!coords || !coords.includes(',')) {
    return null
  }

  const [latStr, lonStr] = coords.split(',')
  const lat = parseFloat(latStr)
  const lon = parseFloat(lonStr)

  if (isNaN(lat) || isNaN(lon)) {
    return null
  }

  // Construire l'adresse
  const adresseComponents = [
    raw['Numéro de voie (coord. structure)'],
    raw['Indice de répétition de voie (coord. structure)'],
    raw['Libellé de type de voie (coord. structure)'],
    raw['Libellé de voie (coord. structure)'],
  ].filter(Boolean)

  return {
    id: raw['Identification nationale PP'] || `doc-${index}`,
    nom: `Dr ${raw['Prénom d\'exercice'] || ''} ${raw['Nom d\'exercice'] || ''}`.trim(),
    specialty: raw['Libellé savoir-faire'] || raw['Libellé profession'] || 'Non spécifié',
    specialtyCode: raw['Code savoir-faire'] || '',
    adresse: adresseComponents.join(' '),
    codePostal: raw['Code postal (coord. structure)'] || '',
    ville: raw['Libellé commune (coord. structure)'] || '',
    lat,
    lon,
    telephone: raw['Téléphone (coord. structure)'] || undefined,
    secteur: raw['Convention'] || undefined,
    carteVitale: raw['Carte Vitale'] === 'Oui',
  }
}

async function main() {
  console.log('=== Import Annuaire Santé CNAM ===\n')

  const csvContent = await downloadCSV(DATA_URL)

  if (!csvContent) {
    console.log('Pas de données téléchargées, création du fichier de démo...')

    // Créer le dossier public/data s'il n'existe pas
    const dataDir = path.join(process.cwd(), 'public', 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    // Le fichier doctors.json sera créé vide, l'app utilisera les données de démo
    fs.writeFileSync(
      path.join(dataDir, 'doctors.json'),
      JSON.stringify([], null, 2)
    )

    console.log('Fichier public/data/doctors.json créé (vide, données de démo seront utilisées)')
    return
  }

  console.log('Parsing du CSV...')
  const rawDoctors = parseCSV(csvContent)
  console.log(`${rawDoctors.length} entrées trouvées`)

  console.log('Transformation des données...')
  const doctors = rawDoctors
    .map((raw, i) => transformDoctor(raw, i))
    .filter((d): d is Doctor => d !== null)

  console.log(`${doctors.length} médecins avec coordonnées valides`)

  // Filtrer par profession médicale si besoin
  const medicalDoctors = doctors.filter(d =>
    d.specialty.toLowerCase().includes('médecin') ||
    d.specialty.toLowerCase().includes('cardio') ||
    d.specialty.toLowerCase().includes('dermato') ||
    d.specialty.toLowerCase().includes('gynéco') ||
    d.specialty.toLowerCase().includes('ophtalmo') ||
    d.specialty.toLowerCase().includes('pédiatr') ||
    d.specialty.toLowerCase().includes('radio') ||
    d.specialty.toLowerCase().includes('psychiatr')
  )

  console.log(`${medicalDoctors.length} médecins après filtrage`)

  // Sauvegarder
  const dataDir = path.join(process.cwd(), 'public', 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  fs.writeFileSync(
    path.join(dataDir, 'doctors.json'),
    JSON.stringify(medicalDoctors, null, 2)
  )

  console.log(`\nFichier sauvegardé: public/data/doctors.json`)
  console.log(`Total: ${medicalDoctors.length} médecins`)
}

main().catch(console.error)
