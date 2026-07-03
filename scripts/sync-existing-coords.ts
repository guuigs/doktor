/**
 * Synchronise les coordonnées des 4461 médecins déjà géocodés
 * depuis public/data/doctors.json vers Supabase
 */

import * as fs from 'fs'
import * as path from 'path'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

interface JsonDoctor {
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

function extractNameParts(fullName: string): { nom: string; prenom: string } {
  // "Dr YOHANN KNAFO" -> { prenom: "YOHANN", nom: "KNAFO" }
  // "Dr JEAN-PIERRE DUPONT" -> { prenom: "JEAN-PIERRE", nom: "DUPONT" }
  const cleaned = fullName.replace(/^(Dr|Pr|M\.|Mme|Mlle)\s+/i, '').trim()
  const parts = cleaned.split(' ')

  if (parts.length >= 2) {
    // Le dernier mot est généralement le nom de famille
    const nom = parts[parts.length - 1]
    const prenom = parts.slice(0, -1).join(' ')
    return { nom, prenom }
  }

  return { nom: cleaned, prenom: '' }
}

async function main() {
  console.log('=== Synchronisation des coordonnées existantes ===\n')

  // Charger le JSON
  const jsonPath = path.join(process.cwd(), 'public/data/doctors.json')
  const doctors: JsonDoctor[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
  console.log(`${doctors.length} médecins dans le fichier JSON\n`)

  let matched = 0
  let notFound = 0
  let errors = 0

  // Traiter par batch pour afficher la progression
  const batchSize = 100

  for (let i = 0; i < doctors.length; i += batchSize) {
    const batch = doctors.slice(i, i + batchSize)

    for (const doc of batch) {
      const { nom, prenom } = extractNameParts(doc.nom)

      // Chercher le médecin dans Supabase par plusieurs critères
      const { data, error } = await supabase
        .from('doctors')
        .select('id, lat')
        .eq('code_postal', doc.codePostal)
        .eq('ville', doc.ville.toUpperCase())
        .eq('specialty_code', doc.specialtyCode)
        .ilike('nom', `%${nom}%`)
        .is('lat', null)
        .limit(1)

      if (error) {
        errors++
        continue
      }

      if (data && data.length > 0) {
        // Mettre à jour avec les coordonnées
        const { error: updateError } = await supabase
          .from('doctors')
          .update({
            lat: doc.lat,
            lon: doc.lon,
            geocode_score: 0.95, // Score élevé car déjà validé
            geocoded_at: new Date().toISOString()
          })
          .eq('id', data[0].id)

        if (updateError) {
          errors++
        } else {
          matched++
        }
      } else {
        notFound++
      }
    }

    process.stdout.write(`\rTraités: ${Math.min(i + batchSize, doctors.length)}/${doctors.length} | Matchés: ${matched} | Non trouvés: ${notFound} | Erreurs: ${errors}`)
  }

  console.log('\n\n=== Résultat ===')
  console.log(`Matchés et mis à jour: ${matched}`)
  console.log(`Non trouvés: ${notFound}`)
  console.log(`Erreurs: ${errors}`)
}

main().catch(console.error)
