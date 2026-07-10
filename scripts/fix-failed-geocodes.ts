/**
 * Script pour corriger les échecs de géocodage
 *
 * 1. Nettoie les codes CEDEX (01012 → 01000)
 * 2. Géocode au centroïde du code postal pour les échecs
 */

import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const BAN_API = 'https://api-adresse.data.gouv.fr/search'

// Table de conversion CEDEX → Code postal réel (les plus courants)
const CEDEX_TO_CP: Record<string, string> = {
  // Format: code CEDEX complet → vrai code postal
  // Les CEDEX ont généralement les 2 derniers chiffres > 00
}

function cleanPostcode(cp: string): string {
  if (!cp) return cp

  // Supprimer "CEDEX" du code postal si présent dans la string
  cp = cp.replace(/\s*CEDEX.*$/i, '').trim()

  // Si c'est un code à 5 chiffres qui ressemble à un CEDEX
  // (se termine par des chiffres > 00 pour les petits départements)
  // Exemples: 01012 → 01000, 26953 → 26000
  if (/^\d{5}$/.test(cp)) {
    const dept = cp.substring(0, 2)
    const suffix = parseInt(cp.substring(2))

    // Pour les départements 01-09, les CEDEX ont souvent des suffixes spéciaux
    // On convertit en code postal standard (département + 000 ou ville principale)
    if (suffix > 900 || (parseInt(dept) < 10 && suffix > 100)) {
      // C'est probablement un CEDEX, on prend le préfixe département + 000
      return dept + '000'
    }
  }

  return cp
}

async function geocodeByPostcode(cp: string, ville: string): Promise<{ lat: number; lon: number } | null> {
  try {
    // Nettoyer le code postal
    const cleanCp = cleanPostcode(cp)

    // Nettoyer la ville (enlever CEDEX)
    const cleanVille = ville.replace(/\s*CEDEX.*$/i, '').trim()

    // Requête avec juste ville + code postal → retourne le centroïde
    const query = `${cleanVille} ${cleanCp}`
    const url = `${BAN_API}?q=${encodeURIComponent(query)}&type=municipality&limit=1`

    const response = await fetch(url)
    if (!response.ok) return null

    const data = await response.json()

    if (data.features && data.features.length > 0) {
      const [lon, lat] = data.features[0].geometry.coordinates
      return { lat, lon }
    }

    // Fallback: chercher juste avec le code postal
    const url2 = `${BAN_API}?q=${cleanCp}&type=municipality&limit=1`
    const response2 = await fetch(url2)
    if (!response2.ok) return null

    const data2 = await response2.json()
    if (data2.features && data2.features.length > 0) {
      const [lon, lat] = data2.features[0].geometry.coordinates
      return { lat, lon }
    }

    return null
  } catch {
    return null
  }
}

async function main() {
  console.log('╔═══════════════════════════════════════════════════╗')
  console.log('║  CORRECTION DES ÉCHECS DE GÉOCODAGE               ║')
  console.log('╚═══════════════════════════════════════════════════╝\n')

  // Récupérer tous les échecs (lat = 0) - pagination pour tout récupérer
  let allFailed: { id: number; code_postal: string; ville: string }[] = []
  let offset = 0
  const pageSize = 1000

  while (true) {
    const { data: page, error: pageError } = await supabase
      .from('doctors')
      .select('id, code_postal, ville')
      .eq('lat', 0)
      .not('code_postal', 'like', '98%') // Ignorer Monaco
      .range(offset, offset + pageSize - 1)

    if (pageError) {
      console.error('Erreur:', pageError.message)
      return
    }

    if (!page || page.length === 0) break

    allFailed = allFailed.concat(page)
    offset += pageSize

    if (page.length < pageSize) break
  }

  const failed = allFailed

  console.log(`📊 ${failed?.length || 0} médecins à corriger (hors Monaco)\n`)

  if (!failed || failed.length === 0) {
    console.log('✅ Aucun échec à corriger!')
    return
  }

  // Grouper par code postal pour éviter les requêtes dupliquées
  const byPostcode = new Map<string, { ids: number[]; ville: string }>()

  for (const doc of failed) {
    const key = `${doc.code_postal}|${doc.ville}`
    if (!byPostcode.has(key)) {
      byPostcode.set(key, { ids: [], ville: doc.ville })
    }
    byPostcode.get(key)!.ids.push(doc.id)
  }

  console.log(`📍 ${byPostcode.size} codes postaux uniques à géocoder\n`)

  let fixed = 0
  let stillFailed = 0
  let processed = 0
  const startTime = Date.now()

  for (const [key, { ids, ville }] of Array.from(byPostcode)) {
    const cp = key.split('|')[0]

    const coords = await geocodeByPostcode(cp, ville)

    if (coords) {
      // Mettre à jour tous les médecins avec ce code postal
      const { error: updateError } = await supabase
        .from('doctors')
        .update({
          lat: coords.lat,
          lon: coords.lon,
          geocode_score: 0.5, // Score bas car c'est un centroïde
          geocoded_at: new Date().toISOString()
        })
        .in('id', ids)

      if (!updateError) {
        fixed += ids.length
      } else {
        stillFailed += ids.length
      }
    } else {
      stillFailed += ids.length
    }

    processed++

    if (processed % 50 === 0) {
      const elapsed = (Date.now() - startTime) / 1000
      const rate = processed / elapsed
      const remaining = byPostcode.size - processed
      const eta = remaining / rate / 60

      process.stdout.write(
        `\r📍 ${processed}/${byPostcode.size} CP | ` +
        `✓ ${fixed} fixés | ✗ ${stillFailed} échecs | ` +
        `ETA: ${eta.toFixed(1)}min   `
      )
    }

    // Rate limit
    await new Promise(r => setTimeout(r, 50))
  }

  const totalTime = (Date.now() - startTime) / 1000

  console.log('\n\n' + '═'.repeat(55))
  console.log('📈 RÉSUMÉ')
  console.log('═'.repeat(55))
  console.log(`   Durée: ${(totalTime / 60).toFixed(1)} minutes`)
  console.log(`   Codes postaux traités: ${byPostcode.size}`)
  console.log(`   Médecins corrigés: ${fixed}`)
  console.log(`   Échecs restants: ${stillFailed}`)
  console.log('═'.repeat(55))
}

main().catch(console.error)
