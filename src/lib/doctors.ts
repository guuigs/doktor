import type { Feature, Polygon } from 'geojson'
import { pointInPolygon } from './valhalla'

export interface Doctor {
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

/**
 * Charge les données des médecins depuis le fichier JSON local
 */
export async function loadDoctors(): Promise<Doctor[]> {
  try {
    const response = await fetch('/data/doctors.json')
    if (!response.ok) {
      console.warn('Fichier doctors.json non trouvé, utilisation des données de démo')
      return getDemoDoctors()
    }
    const data = await response.json()
    // Si le fichier est vide, utiliser les données de démo
    if (!data || data.length === 0) {
      return getDemoDoctors()
    }
    return data
  } catch {
    console.warn('Erreur chargement médecins, utilisation des données de démo')
    return getDemoDoctors()
  }
}

/**
 * Filtre les médecins dans une zone isochrone et par spécialité
 * Utilise une comparaison directe avec le nom de la spécialité
 */
export function filterDoctorsInZone(
  doctors: Doctor[],
  isochrone: Feature<Polygon>,
  specialty: string
): Doctor[] {
  return doctors.filter((doctor) => {
    // Filtre par spécialité
    if (specialty !== 'all') {
      // Comparaison directe avec le label de spécialité du dataset
      // Le specialty vient directement du FilterPanel qui utilise les mêmes labels
      if (doctor.specialty !== specialty) {
        return false
      }
    }

    // Filtre géographique
    return pointInPolygon(doctor.lat, doctor.lon, isochrone)
  })
}

/**
 * Récupère les statistiques par spécialité
 */
export function getSpecialtyStats(doctors: Doctor[]): Record<string, number> {
  const stats: Record<string, number> = {}
  doctors.forEach(d => {
    stats[d.specialty] = (stats[d.specialty] || 0) + 1
  })
  return stats
}

/**
 * Données de démonstration pour tester l'application
 * En attendant l'import du vrai dataset
 */
function getDemoDoctors(): Doctor[] {
  return [
    // Paris centre - avec les vrais labels du dataset
    {
      id: '1',
      nom: 'Dr Martin Dupont',
      specialty: 'Médecin généraliste',
      specialtyCode: '01',
      adresse: '12 Rue de Rivoli',
      codePostal: '75001',
      ville: 'Paris',
      lat: 48.8606,
      lon: 2.3376,
      telephone: '01 42 00 00 01',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '2',
      nom: 'Dr Sophie Bernard',
      specialty: 'Cardiologue',
      specialtyCode: '03',
      adresse: '45 Avenue de l\'Opéra',
      codePostal: '75002',
      ville: 'Paris',
      lat: 48.8690,
      lon: 2.3330,
      telephone: '01 42 00 00 02',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
    {
      id: '3',
      nom: 'Dr Pierre Lefebvre',
      specialty: 'Dermatologue et vénérologue',
      specialtyCode: '05',
      adresse: '78 Boulevard Haussmann',
      codePostal: '75008',
      ville: 'Paris',
      lat: 48.8738,
      lon: 2.3160,
      telephone: '01 42 00 00 03',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '4',
      nom: 'Dr Marie Laurent',
      specialty: 'Gynécologue / Obstétricien',
      specialtyCode: '07',
      adresse: '23 Rue de la Paix',
      codePostal: '75002',
      ville: 'Paris',
      lat: 48.8680,
      lon: 2.3290,
      telephone: '01 42 00 00 04',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
    {
      id: '5',
      nom: 'Dr Jean Moreau',
      specialty: 'Ophtalmologiste',
      specialtyCode: '15',
      adresse: '56 Rue Saint-Honoré',
      codePostal: '75001',
      ville: 'Paris',
      lat: 48.8630,
      lon: 2.3420,
      telephone: '01 42 00 00 05',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '6',
      nom: 'Dr Claire Dubois',
      specialty: 'Médecin généraliste',
      specialtyCode: '01',
      adresse: '15 Avenue de la République',
      codePostal: '75011',
      ville: 'Paris',
      lat: 48.8640,
      lon: 2.3810,
      telephone: '01 42 00 00 06',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '7',
      nom: 'Dr Antoine Petit',
      specialty: 'Pédiatre',
      specialtyCode: '12',
      adresse: '89 Rue de Belleville',
      codePostal: '75019',
      ville: 'Paris',
      lat: 48.8760,
      lon: 2.3880,
      telephone: '01 42 00 00 07',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
    {
      id: '8',
      nom: 'Dr Isabelle Roux',
      specialty: 'Radiologue',
      specialtyCode: '06',
      adresse: '34 Rue de Charonne',
      codePostal: '75011',
      ville: 'Paris',
      lat: 48.8530,
      lon: 2.3830,
      telephone: '01 42 00 00 08',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '9',
      nom: 'Dr François Blanc',
      specialty: 'Psychiatre',
      specialtyCode: '33',
      adresse: '67 Boulevard Voltaire',
      codePostal: '75011',
      ville: 'Paris',
      lat: 48.8580,
      lon: 2.3700,
      telephone: '01 42 00 00 09',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
    {
      id: '10',
      nom: 'Dr Nathalie Martin',
      specialty: 'Médecin généraliste',
      specialtyCode: '01',
      adresse: '12 Rue Oberkampf',
      codePostal: '75011',
      ville: 'Paris',
      lat: 48.8660,
      lon: 2.3680,
      telephone: '01 42 00 00 10',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '11',
      nom: 'Dr Philippe Girard',
      specialty: 'Médecin généraliste',
      specialtyCode: '01',
      adresse: '25 Avenue Jean Jaurès',
      codePostal: '93500',
      ville: 'Pantin',
      lat: 48.8930,
      lon: 2.4020,
      telephone: '01 48 00 00 11',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '12',
      nom: 'Dr Catherine Leroy',
      specialty: 'Cardiologue',
      specialtyCode: '03',
      adresse: '78 Rue de Paris',
      codePostal: '93100',
      ville: 'Montreuil',
      lat: 48.8610,
      lon: 2.4420,
      telephone: '01 48 00 00 12',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
    {
      id: '13',
      nom: 'Dr Oto-Rhino-Laryngologue',
      specialty: 'Oto-Rhino-Laryngologue (ORL) et chirurgien cervico-facial',
      specialtyCode: '11',
      adresse: '45 Boulevard Saint-Germain',
      codePostal: '75005',
      ville: 'Paris',
      lat: 48.8500,
      lon: 2.3470,
      telephone: '01 42 00 00 13',
      secteur: 'Secteur 1 ou conventionné',
      carteVitale: true,
    },
    {
      id: '14',
      nom: 'Dr Chirurgien Orthopédiste',
      specialty: 'Chirurgien orthopédiste et traumatologue',
      specialtyCode: '41',
      adresse: '120 Avenue de France',
      codePostal: '75013',
      ville: 'Paris',
      lat: 48.8310,
      lon: 2.3750,
      telephone: '01 42 00 00 14',
      secteur: 'Secteur 2',
      carteVitale: true,
    },
  ]
}
