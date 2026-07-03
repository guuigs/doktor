'use client'

import { useEffect, useState, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import { fetchIsochrone } from '@/lib/valhalla'
import { Doctor, filterDoctorsInZone, loadDoctors } from '@/lib/doctors'
import type { Feature, Polygon } from 'geojson'

// Fix Leaflet default icon issue with Next.js
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const userIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

L.Marker.prototype.options.icon = defaultIcon

interface DoctorMapProps {
  travelTime: number
  specialty: string
  transportMode: 'auto' | 'bicycle' | 'pedestrian'
}

// Composant pour gérer les clics sur la carte
function MapClickHandler({ onLocationSelect }: { onLocationSelect: (lat: number, lon: number) => void }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

// Composant pour géolocalisation
function GeolocationControl({ onLocate }: { onLocate: (lat: number, lon: number) => void }) {
  const map = useMap()

  const handleGeolocate = useCallback(() => {
    map.locate({ setView: true, maxZoom: 13 })
  }, [map])

  useEffect(() => {
    const onLocationFound = (e: L.LocationEvent) => {
      onLocate(e.latlng.lat, e.latlng.lng)
    }

    map.on('locationfound', onLocationFound)
    return () => {
      map.off('locationfound', onLocationFound)
    }
  }, [map, onLocate])

  return (
    <div className="leaflet-top leaflet-right" style={{ marginTop: '10px', marginRight: '10px' }}>
      <div className="leaflet-control">
        <button
          onClick={handleGeolocate}
          className="bg-white p-2 rounded shadow-md hover:bg-gray-100 text-xl"
          title="Ma position"
        >
          📍
        </button>
      </div>
    </div>
  )
}

export default function DoctorMap({ travelTime, specialty, transportMode }: DoctorMapProps) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [isochrone, setIsochrone] = useState<Feature<Polygon> | null>(null)
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Charger les données médecins au montage
  useEffect(() => {
    loadDoctors().then(setDoctors).catch(console.error)
  }, [])

  // Calculer l'isochrone quand la position ou les paramètres changent
  useEffect(() => {
    if (!userLocation) return

    const computeIsochrone = async () => {
      setLoading(true)
      setError(null)
      try {
        const isochroneData = await fetchIsochrone(
          userLocation[0],
          userLocation[1],
          travelTime,
          transportMode
        )
        setIsochrone(isochroneData)
      } catch (err) {
        console.error('Erreur isochrone:', err)
        setError('Erreur lors du calcul de la zone')
        setIsochrone(null)
      } finally {
        setLoading(false)
      }
    }

    computeIsochrone()
  }, [userLocation, travelTime, transportMode])

  // Filtrer les médecins quand l'isochrone ou la spécialité change
  useEffect(() => {
    if (!isochrone || doctors.length === 0) {
      setFilteredDoctors([])
      return
    }

    const inZone = filterDoctorsInZone(doctors, isochrone, specialty)
    setFilteredDoctors(inZone)
  }, [isochrone, doctors, specialty])

  const handleLocationSelect = useCallback((lat: number, lon: number) => {
    setUserLocation([lat, lon])
  }, [])

  // Position par défaut: Paris
  const defaultCenter: [number, number] = [48.8566, 2.3522]

  return (
    <div className="w-full h-full relative">
      {loading && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white px-4 py-2 rounded-full shadow-lg">
          Calcul de la zone...
        </div>
      )}
      {error && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-red-100 text-red-700 px-4 py-2 rounded-full shadow-lg">
          {error}
        </div>
      )}

      <MapContainer
        center={defaultCenter}
        zoom={12}
        className="w-full h-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onLocationSelect={handleLocationSelect} />
        <GeolocationControl onLocate={handleLocationSelect} />

        {/* Position utilisateur */}
        {userLocation && (
          <Marker position={userLocation} icon={userIcon}>
            <Popup>Votre position</Popup>
          </Marker>
        )}

        {/* Zone isochrone */}
        {isochrone && (
          <GeoJSON
            key={JSON.stringify(isochrone)}
            data={isochrone}
            style={{
              fillColor: '#3b82f6',
              fillOpacity: 0.2,
              color: '#2563eb',
              weight: 2,
            }}
          />
        )}

        {/* Markers médecins */}
        {filteredDoctors.map((doctor) => (
          <Marker
            key={doctor.id}
            position={[doctor.lat, doctor.lon]}
            icon={defaultIcon}
          >
            <Popup>
              <div className="min-w-[200px]">
                <p className="font-bold">{doctor.nom}</p>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>
                <p className="text-sm">{doctor.adresse}</p>
                {doctor.telephone && (
                  <p className="text-sm mt-1">
                    <a href={`tel:${doctor.telephone}`} className="text-blue-600">
                      {doctor.telephone}
                    </a>
                  </p>
                )}
                {doctor.secteur && (
                  <p className="text-xs mt-1 text-gray-500">Secteur {doctor.secteur}</p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Compteur de résultats */}
      {userLocation && (
        <div className="absolute bottom-4 left-4 z-[1000] bg-white px-4 py-2 rounded-lg shadow-lg">
          <p className="text-sm">
            <strong>{filteredDoctors.length}</strong> médecin(s) dans la zone
          </p>
        </div>
      )}
    </div>
  )
}
