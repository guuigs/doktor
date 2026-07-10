/**
 * Script de géocodage BATCH optimisé
 *
 * Utilise l'API BAN /search/csv/ pour géocoder des milliers d'adresses
 * en une seule requête. 10-50x plus rapide que requête par requête.
 *
 * L'API accepte un CSV et retourne le même CSV avec colonnes ajoutées:
 * latitude, longitude, result_score, result_type, etc.
 */

import * as fs from 'fs'
import * as path from 'path'
import { createClient } from '@supabase/supabase-js'

// Configuration Supabase
const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// API BAN - endpoint CSV batch
const BAN_CSV_API = 'https://api-adresse.data.gouv.fr/search/csv/'

// Configuration
const BATCH_SIZE = 500        // Adresses par batch CSV (plus fiable que 5000)
const BATCH_DELAY = 1000      // ms entre chaque batch
const PROGRESS_FILE = 'data_raw/geocode_batch_progress.json'
const LOG_FILE = 'data_raw/geocode_batch.log'
const API_TIMEOUT = 60000     // 60s timeout pour l'API

interface Doctor {
  id: number
  adresse: string | null
  code_postal: string
  ville: string
}

interface Progress {
  processedBatches: number
  totalGeocoded: number
  totalFailed: number
  lastId: number
  startedAt: string
  updatedAt: string
}

let currentProgress: Progress
let isShuttingDown = false

function log(message: string, level: 'INFO' | 'ERROR' | 'WARN' = 'INFO') {
  const timestamp = new Date().toISOString()
  const line = `[${timestamp}] [${level}] ${message}`

  if (level === 'ERROR') {
    console.error(`[${level}] ${message}`)
  } else if (level === 'WARN') {
    console.warn(`[${level}] ${message}`)
  }

  const logPath = path.join(process.cwd(), LOG_FILE)
  fs.appendFileSync(logPath, line + '\n')
}

function loadProgress(): Progress {
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  if (fs.existsSync(progressPath)) {
    return JSON.parse(fs.readFileSync(progressPath, 'utf-8'))
  }
  return {
    processedBatches: 0,
    totalGeocoded: 0,
    totalFailed: 0,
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

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function escapeCSV(value: string | null): string {
  if (!value) return ''
  // Escape quotes and wrap in quotes if contains comma, quote or newline
  const escaped = value.replace(/"/g, '""')
  if (escaped.includes(',') || escaped.includes('"') || escaped.includes('\n')) {
    return `"${escaped}"`
  }
  return escaped
}

function createCSV(doctors: Doctor[]): string {
  const header = 'id,adresse,postcode,city'
  const rows = doctors.map(d => {
    const adresse = escapeCSV(d.adresse || '')
    const cp = escapeCSV(d.code_postal)
    const ville = escapeCSV(d.ville)
    return `${d.id},${adresse},${cp},${ville}`
  })
  return [header, ...rows].join('\n')
}

interface GeocodedRow {
  id: string
  latitude: string
  longitude: string
  result_score: string
  result_type: string
}

function parseCSVResponse(csvText: string): GeocodedRow[] {
  const lines = csvText.split('\n')
  if (lines.length < 2) return []

  const header = lines[0].split(',')
  const idIdx = header.indexOf('id')
  const latIdx = header.indexOf('latitude')
  const lonIdx = header.indexOf('longitude')
  const scoreIdx = header.indexOf('result_score')
  const typeIdx = header.indexOf('result_type')

  if (latIdx === -1 || lonIdx === -1) {
    log('Colonnes latitude/longitude non trouvées dans la réponse', 'ERROR')
    return []
  }

  const results: GeocodedRow[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    // Parse CSV line (handles quoted values)
    const values: string[] = []
    let current = ''
    let inQuotes = false

    for (const char of line) {
      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === ',' && !inQuotes) {
        values.push(current)
        current = ''
      } else {
        current += char
      }
    }
    values.push(current)

    results.push({
      id: values[idIdx] || '',
      latitude: values[latIdx] || '',
      longitude: values[lonIdx] || '',
      result_score: values[scoreIdx] || '',
      result_type: values[typeIdx] || ''
    })
  }

  return results
}

async function geocodeBatch(doctors: Doctor[]): Promise<{ success: number; failed: number }> {
  const csvContent = createCSV(doctors)

  // Créer le boundary pour multipart
  const boundary = '----FormBoundary' + Math.random().toString(36).substring(2)

  // Construire le body multipart manuellement (plus fiable que FormData natif)
  const parts: string[] = []

  // Fichier CSV
  parts.push(`--${boundary}`)
  parts.push('Content-Disposition: form-data; name="data"; filename="doctors.csv"')
  parts.push('Content-Type: text/csv')
  parts.push('')
  parts.push(csvContent)

  // Paramètre columns
  parts.push(`--${boundary}`)
  parts.push('Content-Disposition: form-data; name="columns"')
  parts.push('')
  parts.push('adresse')

  // Paramètre postcode
  parts.push(`--${boundary}`)
  parts.push('Content-Disposition: form-data; name="postcode"')
  parts.push('')
  parts.push('postcode')

  // Paramètre city
  parts.push(`--${boundary}`)
  parts.push('Content-Disposition: form-data; name="city"')
  parts.push('')
  parts.push('city')

  parts.push(`--${boundary}--`)

  const body = parts.join('\r\n')

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), API_TIMEOUT)

    const response = await fetch(BAN_CSV_API, {
      method: 'POST',
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`
      },
      body: body,
      signal: controller.signal
    })
    clearTimeout(timeout)

    if (!response.ok) {
      log(`API erreur HTTP ${response.status}`, 'ERROR')
      return { success: 0, failed: doctors.length }
    }

    const responseText = await response.text()
    const results = parseCSVResponse(responseText)

    let success = 0
    let failed = 0

    // Préparer les updates en batch
    const successUpdates: { id: number; lat: number; lon: number; score: number }[] = []
    const failedIds: number[] = []

    for (const row of results) {
      const id = parseInt(row.id)
      const lat = parseFloat(row.latitude)
      const lon = parseFloat(row.longitude)
      const score = parseFloat(row.result_score) || 0

      if (isNaN(id)) continue

      if (!isNaN(lat) && !isNaN(lon) && score >= 0.4) {
        successUpdates.push({ id, lat, lon, score })
      } else {
        failedIds.push(id)
      }
    }

    // Updates réussis par batch de 50
    for (let i = 0; i < successUpdates.length; i += 50) {
      const batch = successUpdates.slice(i, i + 50)
      const promises = batch.map(({ id, lat, lon, score }) =>
        supabase
          .from('doctors')
          .update({
            lat,
            lon,
            geocode_score: score,
            geocoded_at: new Date().toISOString()
          })
          .eq('id', id)
      )
      const results = await Promise.all(promises)
      success += results.filter(r => !r.error).length
      failed += results.filter(r => r.error).length
    }

    // Marquer les échecs par batch de 50
    for (let i = 0; i < failedIds.length; i += 50) {
      const batch = failedIds.slice(i, i + 50)
      const promises = batch.map(id =>
        supabase
          .from('doctors')
          .update({
            lat: 0,
            lon: 0,
            geocoded_at: new Date().toISOString()
          })
          .eq('id', id)
      )
      await Promise.all(promises)
      failed += batch.length
    }

    return { success, failed }
  } catch (err: any) {
    if (err.name === 'AbortError') {
      log(`Timeout API après ${API_TIMEOUT/1000}s`, 'ERROR')
    } else {
      log(`Erreur batch: ${err.message}`, 'ERROR')
    }
    return { success: 0, failed: doctors.length }
  }
}

async function getStats(): Promise<{ total: number; pending: number; geocoded: number }> {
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
  console.log('╔═══════════════════════════════════════════════════╗')
  console.log('║  GÉOCODAGE BATCH OPTIMISÉ (API BAN CSV)           ║')
  console.log('║  ~10x plus rapide que requête par requête         ║')
  console.log('╚═══════════════════════════════════════════════════╝\n')

  // Stats initiales
  const stats = await getStats()
  console.log(`📊 État actuel:`)
  console.log(`   Total: ${stats.total.toLocaleString()}`)
  console.log(`   Géocodés: ${stats.geocoded.toLocaleString()}`)
  console.log(`   Restants: ${stats.pending.toLocaleString()}\n`)

  if (stats.pending === 0) {
    console.log('✅ Tous les médecins sont déjà géocodés!')
    return
  }

  // Charger progression
  currentProgress = loadProgress()
  log(`Démarrage batch - lastId: ${currentProgress.lastId}`)

  console.log(`📁 Reprise depuis ID ${currentProgress.lastId}`)
  console.log(`   Batches traités: ${currentProgress.processedBatches}`)
  console.log(`   Total succès: ${currentProgress.totalGeocoded}`)
  console.log(`   Total échecs: ${currentProgress.totalFailed}\n`)

  const startTime = Date.now()
  let sessionProcessed = 0
  let sessionGeocoded = 0
  let sessionFailed = 0

  // Estimer temps restant
  const batchesNeeded = Math.ceil(stats.pending / BATCH_SIZE)
  const estimatedMinutes = (batchesNeeded * (BATCH_DELAY / 1000 + 5)) / 60 // 5s par batch en moyenne
  console.log(`⏱️  Estimation: ${batchesNeeded} batches, ~${estimatedMinutes.toFixed(0)} minutes\n`)

  while (!isShuttingDown) {
    // Récupérer un batch de médecins non géocodés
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
      console.log('\n✅ Tous les médecins ont été traités!')
      break
    }

    const batchNum = currentProgress.processedBatches + 1
    console.log(`\n📦 Batch #${batchNum}: ${doctors.length} médecins (ID ${doctors[0].id} → ${doctors[doctors.length-1].id})`)

    const batchStart = Date.now()
    const { success, failed } = await geocodeBatch(doctors)
    const batchTime = (Date.now() - batchStart) / 1000

    sessionProcessed += doctors.length
    sessionGeocoded += success
    sessionFailed += failed

    currentProgress.processedBatches++
    currentProgress.totalGeocoded += success
    currentProgress.totalFailed += failed
    currentProgress.lastId = doctors[doctors.length - 1].id

    console.log(`   ✓ ${success} géocodés | ✗ ${failed} échecs | ${batchTime.toFixed(1)}s`)

    saveProgress(currentProgress)

    // Stats globales
    const elapsed = (Date.now() - startTime) / 1000
    const rate = sessionProcessed / elapsed
    const remaining = stats.pending - sessionProcessed
    const eta = remaining / rate / 60

    console.log(`   📊 Session: ${sessionProcessed.toLocaleString()}/${stats.pending.toLocaleString()} | ${rate.toFixed(0)}/sec | ETA: ${eta.toFixed(0)}min`)

    if (!isShuttingDown && doctors.length === BATCH_SIZE) {
      await sleep(BATCH_DELAY)
    }
  }

  // Résumé final
  const totalTime = (Date.now() - startTime) / 1000
  console.log('\n' + '═'.repeat(55))
  console.log('📈 RÉSUMÉ DE SESSION')
  console.log('═'.repeat(55))
  console.log(`   Durée: ${(totalTime / 60).toFixed(1)} minutes`)
  console.log(`   Traités: ${sessionProcessed.toLocaleString()}`)
  console.log(`   Succès: ${sessionGeocoded.toLocaleString()}`)
  console.log(`   Échecs: ${sessionFailed.toLocaleString()}`)
  console.log(`   Vitesse: ${(sessionProcessed / totalTime).toFixed(1)} médecins/sec`)
  console.log('═'.repeat(55))

  log(`Fin session - ${sessionProcessed} traités, ${sessionGeocoded} succès`)
}

// Gestion interruption
process.on('SIGINT', () => {
  console.log('\n\n⚠️  Interruption, sauvegarde...')
  isShuttingDown = true
  if (currentProgress) {
    saveProgress(currentProgress)
    console.log('✓ Progression sauvegardée')
  }
  setTimeout(() => process.exit(0), 1000)
})

main().catch(err => {
  log(`Erreur fatale: ${err.message}`, 'ERROR')
  console.error('Erreur fatale:', err)
  if (currentProgress) saveProgress(currentProgress)
  process.exit(1)
})
