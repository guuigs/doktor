'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import FilterPanel from '@/components/Filters/FilterPanel'

// Import dynamique pour éviter les erreurs SSR avec Leaflet
const DoctorMap = dynamic(() => import('@/components/Map/DoctorMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <p>Chargement de la carte...</p>
    </div>
  ),
})

export default function Home() {
  const [travelTime, setTravelTime] = useState(10) // minutes
  const [specialty, setSpecialty] = useState<string>('all')
  const [transportMode, setTransportMode] = useState<'auto' | 'bicycle' | 'pedestrian'>('auto')

  return (
    <main className="h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 shadow-md z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Doktor</h1>
            <p className="text-sm opacity-90">Trouvez un médecin près de chez vous</p>
          </div>
          <a
            href="/coverage"
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Carte de couverture
          </a>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        <FilterPanel
          travelTime={travelTime}
          setTravelTime={setTravelTime}
          specialty={specialty}
          setSpecialty={setSpecialty}
          transportMode={transportMode}
          setTransportMode={setTransportMode}
        />

        <div className="flex-1 relative">
          <DoctorMap
            travelTime={travelTime}
            specialty={specialty}
            transportMode={transportMode}
          />
        </div>
      </div>
    </main>
  )
}
