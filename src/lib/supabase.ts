import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface DoctorRow {
  id: number
  nom: string
  specialite: string
  adresse: string | null
  code_postal: string
  ville: string
  lat: number
  lon: number
  telephone: string | null
}
