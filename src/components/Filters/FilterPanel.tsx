'use client'

import { useState, useMemo } from 'react'

interface FilterPanelProps {
  travelTime: number
  setTravelTime: (time: number) => void
  specialty: string
  setSpecialty: (specialty: string) => void
  transportMode: 'auto' | 'bicycle' | 'pedestrian'
  setTransportMode: (mode: 'auto' | 'bicycle' | 'pedestrian') => void
}

// Spécialités organisées par catégorie
const SPECIALTY_CATEGORIES = [
  {
    name: 'Médecine générale',
    specialties: [
      { value: 'Médecin généraliste', label: 'Médecin généraliste' },
    ]
  },
  {
    name: 'Spécialistes courants',
    specialties: [
      { value: 'Cardiologue', label: 'Cardiologue' },
      { value: 'Dermatologue et vénérologue', label: 'Dermatologue' },
      { value: 'Gynécologue / Obstétricien', label: 'Gynécologue' },
      { value: 'Ophtalmologiste', label: 'Ophtalmologue' },
      { value: 'Oto-Rhino-Laryngologue (ORL) et chirurgien cervico-facial', label: 'ORL' },
      { value: 'Pédiatre', label: 'Pédiatre' },
      { value: 'Psychiatre', label: 'Psychiatre' },
      { value: 'Radiologue', label: 'Radiologue' },
      { value: 'Rhumatologue', label: 'Rhumatologue' },
    ]
  },
  {
    name: 'Autres spécialistes',
    specialties: [
      { value: 'Allergologue', label: 'Allergologue' },
      { value: 'Anesthésiste réanimateur', label: 'Anesthésiste' },
      { value: 'Endocrinologue-diabétologue', label: 'Endocrinologue' },
      { value: 'Gastro-entérologue et hépatologue', label: 'Gastro-entérologue' },
      { value: 'Gériatre', label: 'Gériatre' },
      { value: 'Néphrologue', label: 'Néphrologue' },
      { value: 'Neurologue', label: 'Neurologue' },
      { value: 'Pneumologue', label: 'Pneumologue' },
      { value: 'Spécialiste en médecine interne', label: 'Médecine interne' },
      { value: 'Spécialiste en médecine physique et de réadaptation', label: 'Médecine physique' },
    ]
  },
  {
    name: 'Chirurgiens',
    specialties: [
      { value: 'Chirurgien général', label: 'Chirurgien général' },
      { value: 'Chirurgien orthopédiste et traumatologue', label: 'Orthopédiste' },
      { value: 'Chirurgien plasticien', label: 'Chirurgien plasticien' },
      { value: 'Chirurgien urologue', label: 'Urologue' },
      { value: 'Chirurgien vasculaire', label: 'Chirurgien vasculaire' },
      { value: 'Chirurgien viscéral', label: 'Chirurgien viscéral' },
      { value: 'Chirurgien thoracique et cardio-vasculaire', label: 'Chirurgien thoracique' },
      { value: 'Neurochirurgien', label: 'Neurochirurgien' },
      { value: 'Chirurgien infantile', label: 'Chirurgien pédiatrique' },
      { value: 'Chirurgien maxillo-facial et stomatologiste', label: 'Maxillo-facial' },
    ]
  },
]

const TRANSPORT_MODES = [
  { value: 'auto', label: 'Voiture', icon: '🚗' },
  { value: 'bicycle', label: 'Vélo', icon: '🚴' },
  { value: 'pedestrian', label: 'À pied', icon: '🚶' },
]

export default function FilterPanel({
  travelTime,
  setTravelTime,
  specialty,
  setSpecialty,
  transportMode,
  setTransportMode,
}: FilterPanelProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  // Filtrer les spécialités selon la recherche
  const filteredCategories = useMemo(() => {
    if (!searchTerm) return SPECIALTY_CATEGORIES

    const term = searchTerm.toLowerCase()
    return SPECIALTY_CATEGORIES.map(cat => ({
      ...cat,
      specialties: cat.specialties.filter(
        spec => spec.label.toLowerCase().includes(term) ||
                spec.value.toLowerCase().includes(term)
      )
    })).filter(cat => cat.specialties.length > 0)
  }, [searchTerm])

  // Label de la spécialité sélectionnée
  const selectedLabel = useMemo(() => {
    if (specialty === 'all') return 'Toutes spécialités'
    for (const cat of SPECIALTY_CATEGORIES) {
      const found = cat.specialties.find(s => s.value === specialty)
      if (found) return found.label
    }
    return specialty
  }, [specialty])

  return (
    <aside className="w-full md:w-80 bg-white p-4 shadow-lg z-10 space-y-5 overflow-y-auto max-h-screen md:max-h-none">
      {/* Temps de trajet */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Temps de trajet max: <strong className="text-blue-600">{travelTime} min</strong>
        </label>
        <input
          type="range"
          min="5"
          max="60"
          step="5"
          value={travelTime}
          onChange={(e) => setTravelTime(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>5 min</span>
          <span>30 min</span>
          <span>60 min</span>
        </div>
      </div>

      {/* Mode de transport */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mode de transport
        </label>
        <div className="flex gap-2">
          {TRANSPORT_MODES.map((mode) => (
            <button
              key={mode.value}
              onClick={() => setTransportMode(mode.value as typeof transportMode)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm transition-all ${
                transportMode === mode.value
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="block text-lg">{mode.icon}</span>
              <span className="text-xs">{mode.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Spécialité avec recherche */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Spécialité médicale
        </label>

        {/* Bouton principal */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-3 border border-gray-300 rounded-lg text-left flex items-center justify-between hover:border-blue-400 transition-colors"
        >
          <span className={specialty === 'all' ? 'text-gray-500' : 'text-gray-900'}>
            {selectedLabel}
          </span>
          <svg
            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Panel de sélection */}
        {isExpanded && (
          <div className="mt-2 border border-gray-200 rounded-lg shadow-lg bg-white max-h-80 overflow-hidden">
            {/* Recherche */}
            <div className="p-2 border-b sticky top-0 bg-white">
              <input
                type="text"
                placeholder="Rechercher une spécialité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            <div className="overflow-y-auto max-h-64">
              {/* Option "Toutes spécialités" */}
              <button
                onClick={() => {
                  setSpecialty('all')
                  setIsExpanded(false)
                  setSearchTerm('')
                }}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-blue-50 ${
                  specialty === 'all' ? 'bg-blue-100 text-blue-700 font-medium' : ''
                }`}
              >
                Toutes spécialités
              </button>

              {/* Catégories */}
              {filteredCategories.map((category) => (
                <div key={category.name}>
                  <div className="px-4 py-1 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {category.name}
                  </div>
                  {category.specialties.map((spec) => (
                    <button
                      key={spec.value}
                      onClick={() => {
                        setSpecialty(spec.value)
                        setIsExpanded(false)
                        setSearchTerm('')
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-blue-50 ${
                        specialty === spec.value ? 'bg-blue-100 text-blue-700 font-medium' : ''
                      }`}
                    >
                      {spec.label}
                    </button>
                  ))}
                </div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">
                  Aucune spécialité trouvée
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="p-3 bg-blue-50 rounded-lg text-sm text-blue-800">
        <p className="font-medium mb-1">Comment utiliser</p>
        <ul className="text-xs space-y-1 list-disc list-inside">
          <li>Cliquez sur la carte pour définir votre position</li>
          <li>Ou utilisez le bouton de géolocalisation</li>
          <li>La zone bleue montre les médecins accessibles</li>
        </ul>
      </div>

      {/* Attribution données */}
      <div className="text-xs text-gray-400 pt-2 border-t">
        Données: Annuaire Santé CNAM (data.gouv.fr)
      </div>
    </aside>
  )
}
