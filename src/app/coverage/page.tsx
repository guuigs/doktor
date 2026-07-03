import dynamic from 'next/dynamic'

// Import dynamique car Leaflet nécessite window
const CoverageMap = dynamic(
  () => import('@/components/Map/CoverageMap'),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen w-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
          <p className="text-gray-600">Chargement de la carte...</p>
        </div>
      </div>
    )
  }
)

export default function CoveragePage() {
  return <CoverageMap />
}

export const metadata = {
  title: 'Couverture médicale - Doktor',
  description: 'Carte de France des déserts médicaux'
}
