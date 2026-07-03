/**
 * Script de géocodage ROBUSTE pour les médecins
 *
 * Améliorations vs version précédente:
 * - Retry automatique (3 tentatives) sur erreur réseau
 * - Logs dans un fichier pour debug
 * - Sauvegarde progression toutes les 100 entrées
 * - Gestion propre des interruptions
 * - Stats détaillées
 */

import * as fs from 'fs'
import * as path from 'path'
import { createClient } from '@supabase/supabase-js'

// Configuration Supabase
const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Fichiers
const PROGRESS_FILE = 'data_raw/geocode_progress.json'
const LOG_FILE = 'data_raw/geocode.log'
const BAN_API = 'https://api-adresse.data.gouv.fr/search'

// Configuration
const BATCH_SIZE = 50        // Médecins par batch
const GEOCODE_DELAY = 80     // ms entre chaque requête (12.5 req/sec)
const SAVE_INTERVAL = 100    // Sauvegarder tous les X géocodages
const MAX_RETRIES = 3        // Tentatives par requête
const RETRY_DELAY = 2000     // ms avant retry

interface Progress {
  geocodedCount: number
  failedCount: number
  lastId: number
  startedAt: string
  updatedAt: string
}

let isShuttingDown = false
let currentProgress: Progress

// Logger dans fichier + console
function log(message: string, level: 'INFO' | 'ERROR' | 'WARN' = 'INFO') {
  const timestamp = new Date().toISOString()
  const line = `[${timestamp}] [${level}] ${message}`

  // Console (sans timestamp pour lisibilité)
  if (level === 'ERROR') {
    console.error(`[${level}] ${message}`)
  }

  // Fichier
  const logPath = path.join(process.cwd(), LOG_FILE)
  fs.appendFileSync(logPath, line + '\n')
}

function loadProgress(): Progress {
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  if (fs.existsSync(progressPath)) {
    return JSON.parse(fs.readFileSync(progressPath, 'utf-8'))
  }
  return {
    geocodedCount: 0,
    failedCount: 0,
    lastId: 0,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}

function saveProgress(progress: Progress): void {
  progress.updatedAt = new Date().toISOString()
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  fs.writeFileSync(progressPath, JSON.stringify(progress, null, 2))
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function geocodeWithRetry(
  adresse: string,
  codePostal: string,
  ville: string
): Promise<{ lat: number; lon: number; score: number } | null> {
  const query = `${adresse} ${codePostal} ${ville}`.trim()
  if (!query || query.length < 5) return null

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const url = `${BAN_API}?q=${encodeURIComponent(query)}&limit=1&postcode=${codePostal}`
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 10000) // 10s timeout

      const response = await fetch(url, { signal: controller.signal })
      clearTimeout(timeout)

      if (!response.ok) {
        if (response.status === 429) {
          // Rate limited - attendre plus longtemps
          log(`Rate limited, attente 5s...`, 'WARN')
          await sleep(5000)
          continue
        }
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()

      if (data.features && data.features.length > 0) {
        const [lon, lat] = data.features[0].geometry.coordinates
        const score = data.features[0].properties.score || 0
        if (score < 0.4) return null
        return { lat, lon, score }
      }

      return null
    } catch (err: any) {
      if (attempt < MAX_RETRIES) {
        log(`Tentative ${attempt}/${MAX_RETRIES} échouée: ${err.message}, retry...`, 'WARN')
        await sleep(RETRY_DELAY * attempt) // Backoff exponentiel
      } else {
        log(`Échec après ${MAX_RETRIES} tentatives: ${query}`, 'ERROR')
        return null
      }
    }
  }
  return null
}

async function getStats(): Promise<{ total: number; geocoded: number; pending: number }> {
  const { data } = await supabase
    .from('doctors')
    .select('id', { count: 'exact', head: true })

  const { count: total } = await supabase
    .from('doctors')
    .select('*', { count: 'exact', head: true })

  const { count: geocoded } = await supabase
    .from('doctors')
    .select('*', { count: 'exact', head: true })
    .not('lat', 'is', null)

  return {
    total: total || 0,
    geocoded: geocoded || 0,
    pending: (total || 0) - (geocoded || 0)
  }
}

async function main() {
  console.log('╔═══════════════════════════════════════════════╗')
  console.log('║  GÉOCODAGE ROBUSTE DES MÉDECINS               ║')
  console.log('╚═══════════════════════════════════════════════╝\n')

  // Stats initiales
  const stats = await getStats()
  console.log(`Total: ${stats.total} | Géocodés: ${stats.geocoded} | Restants: ${stats.pending}\n`)

  if (stats.pending === 0) {
    console.log('Tous les médecins sont déjà géocodés!')
    return
  }

  // Charger progression
  currentProgress = loadProgress()
  log(`Démarrage - lastId: ${currentProgress.lastId}, geocoded: ${currentProgress.geocodedCount}`)

  console.log(`Reprise depuis ID ${currentProgress.lastId}`)
  console.log(`Déjà traités: ${currentProgress.geocodedCount} succès, ${currentProgress.failedCount} échecs\n`)

  let processed = 0
  let sessionGeocoded = 0
  let sessionFailed = 0
  const startTime = Date.now()

  // Boucle principale
  while (!isShuttingDown) {
    // Récupérer un batch
    const { data: doctors, error } = await supabase
      .from('doctors')
      .select('id, adresse, code_postal, ville')
      .is('lat', null)
      .gt('id', currentProgress.lastId)
      .order('id')
      .limit(BATCH_SIZE)

    if (error) {
      log(`Erreur Supabase: ${error.message}`, 'ERROR')
      await sleep(5000)
      continue
    }

    if (!doctors || doctors.length === 0) {
      console.log('\n\nTous les médecins ont été traités!')
      break
    }

    for (const doc of doctors) {
      if (isShuttingDown) break

      const coords = await geocodeWithRetry(doc.adresse || '', doc.code_postal, doc.ville)

      if (coords) {
        const { error: updateError } = await supabase
          .from('doctors')
          .update({
            lat: coords.lat,
            lon: coords.lon,
            geocode_score: coords.score,
            geocoded_at: new Date().toISOString()
          })
          .eq('id', doc.id)

        if (!updateError) {
          currentProgress.geocodedCount++
          sessionGeocoded++
        } else {
          currentProgress.failedCount++
          sessionFailed++
        }
      } else {
        // Marquer comme non géocodable
        await supabase
          .from('doctors')
          .update({
            lat: 0,
            lon: 0,
            geocoded_at: new Date().toISOString()
          })
          .eq('id', doc.id)
        currentProgress.failedCount++
        sessionFailed++
      }

      currentProgress.lastId = doc.id
      processed++

      // Afficher progression
      const elapsed = (Date.now() - startTime) / 1000
      const rate = processed / elapsed
      const remaining = stats.pending - processed
      const eta = remaining / rate / 60 // minutes

      process.stdout.write(
        `\r[${new Date().toLocaleTimeString()}] ` +
        `Traités: ${processed} | ` +
        `Succès: ${sessionGeocoded} | ` +
        `Échecs: ${sessionFailed} | ` +
        `${rate.toFixed(1)}/sec | ` +
        `ETA: ${eta.toFixed(0)} min   `
      )

      // Sauvegarder régulièrement
      if (processed % SAVE_INTERVAL === 0) {
        saveProgress(currentProgress)
      }

      await sleep(GEOCODE_DELAY)
    }
  }

  // Sauvegarde finale
  saveProgress(currentProgress)

  const elapsed = (Date.now() - startTime) / 1000
  console.log('\n\n=== Résumé de session ===')
  console.log(`Durée: ${(elapsed / 60).toFixed(1)} minutes`)
  console.log(`Traités: ${processed}`)
  console.log(`Succès: ${sessionGeocoded}`)
  console.log(`Échecs: ${sessionFailed}`)
  console.log(`Vitesse moyenne: ${(processed / elapsed).toFixed(1)} req/sec`)

  log(`Fin de session - ${processed} traités, ${sessionGeocoded} succès, ${sessionFailed} échecs`)
}

// Gestion propre de l'interruption
process.on('SIGINT', () => {
  console.log('\n\nInterruption demandée, sauvegarde en cours...')
  isShuttingDown = true
  if (currentProgress) {
    saveProgress(currentProgress)
    console.log('Progression sauvegardée. Relancez le script pour reprendre.')
  }
  setTimeout(() => process.exit(0), 1000)
})

process.on('uncaughtException', (err) => {
  log(`Exception non gérée: ${err.message}`, 'ERROR')
  if (currentProgress) {
    saveProgress(currentProgress)
  }
  process.exit(1)
})

process.on('unhandledRejection', (reason: any) => {
  log(`Promise rejetée: ${reason?.message || reason}`, 'ERROR')
  if (currentProgress) {
    saveProgress(currentProgress)
  }
  process.exit(1)
})

main().catch(err => {
  log(`Erreur fatale: ${err.message}`, 'ERROR')
  if (currentProgress) {
    saveProgress(currentProgress)
  }
  process.exit(1)
})
