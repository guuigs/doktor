'use client'

import { useEffect, useRef } from 'react'
import { useMap } from 'react-leaflet'
import L from 'leaflet'
import { Doctor } from '@/lib/doctors'

interface MarkerClusterProps {
  doctors: Doctor[]
  icon: L.DivIcon
  onUniqueDoctorsCount?: (count: number) => void
}

interface UniqueDoctor {
  nom: string
  prenom: string
  specialty: string
  addresses: Array<{
    adresse: string
    codePostal: string
    ville: string
    lat: number
    lon: number
    telephone?: string
    secteur?: string
  }>
}

// Grouper les entrees par medecin unique (nom + prenom + specialite)
function groupByUniqueDoctor(doctors: Doctor[]): UniqueDoctor[] {
  const groups = new Map<string, UniqueDoctor>()

  for (const doctor of doctors) {
    const key = `${doctor.nom.toUpperCase()}|${doctor.prenom.toUpperCase()}|${doctor.specialty}`

    let group = groups.get(key)
    if (!group) {
      group = {
        nom: doctor.nom,
        prenom: doctor.prenom,
        specialty: doctor.specialty,
        addresses: []
      }
      groups.set(key, group)
    }

    const addrKey = `${doctor.adresse}|${doctor.codePostal}`
    const alreadyHasAddress = group.addresses.some(
      a => `${a.adresse}|${a.codePostal}` === addrKey
    )

    if (!alreadyHasAddress) {
      group.addresses.push({
        adresse: doctor.adresse,
        codePostal: doctor.codePostal,
        ville: doctor.ville,
        lat: doctor.lat,
        lon: doctor.lon,
        telephone: doctor.telephone,
        secteur: doctor.secteur
      })
    }
  }

  return Array.from(groups.values())
}

// Formater le nom complet
function formatName(nom: string, prenom: string): string {
  const formatPart = (s: string) =>
    s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()
  return `${formatPart(prenom)} ${formatPart(nom)}`
}

// Generer le contenu du popup pour un medecin unique (agrandi x1.5)
function createPopupContent(doctor: UniqueDoctor): string {
  const fullName = formatName(doctor.nom, doctor.prenom)

  const baseStyles = `
    font-family: 'Geist', -apple-system, sans-serif;
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.3;
  `

  if (doctor.addresses.length === 1) {
    const addr = doctor.addresses[0]
    return `
      <div style="min-width: 240px; padding: 16px; ${baseStyles}">
        <div style="font-size: 16px; font-weight: 600; color: #000; margin-bottom: 8px;">${fullName}</div>
        <div style="
          display: inline-block;
          background: #D1CEFF;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 13px;
          color: #110C65;
          font-weight: 500;
          margin-bottom: 12px;
        ">${doctor.specialty}</div>
        ${addr.telephone ? `
          <div style="
            display: flex;
            align-items: center;
            gap: 8px;
            background: #f4f4f4;
            padding: 8px 12px;
            border-radius: 6px;
            margin-bottom: 12px;
          ">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#352CB8" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span style="font-size: 14px; color: #352CB8; font-weight: 500;">${addr.telephone}</span>
          </div>
        ` : ''}
        <div style="font-size: 14px; color: #5a5a5a; margin-bottom: 4px;">${addr.adresse}</div>
        <div style="font-size: 14px; color: #5a5a5a; margin-bottom: 6px;">${addr.codePostal} ${addr.ville}</div>
        ${addr.secteur ? `<div style="font-size: 13px; color: #727272; font-style: italic;">${addr.secteur}</div>` : ''}
      </div>
    `
  }

  // Plusieurs adresses
  const addressList = doctor.addresses.map(addr => `
    <div style="padding: 10px 0; border-bottom: 1px solid #e8e8e8;">
      <div style="font-size: 14px; color: #5a5a5a;">${addr.adresse}</div>
      <div style="font-size: 14px; color: #5a5a5a;">${addr.codePostal} ${addr.ville}</div>
      ${addr.telephone ? `<div style="font-size: 13px; color: #352CB8; margin-top: 4px;">${addr.telephone}</div>` : ''}
    </div>
  `).join('')

  const firstAddr = doctor.addresses[0]
  return `
    <div style="min-width: 260px; max-width: 320px; padding: 16px; ${baseStyles}">
      <div style="font-size: 16px; font-weight: 600; color: #000; margin-bottom: 6px;">${fullName}</div>
      <div style="
        display: inline-block;
        background: #D1CEFF;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 13px;
        color: #110C65;
        font-weight: 500;
        margin-bottom: 10px;
      ">${doctor.specialty}</div>
      ${firstAddr.secteur ? `<div style="font-size: 13px; color: #727272; margin-bottom: 10px;">${firstAddr.secteur}</div>` : ''}
      <div style="font-size: 14px; color: #352CB8; font-weight: 500; margin-bottom: 8px;">${doctor.addresses.length} lieux d'exercice</div>
      <div style="max-height: 180px; overflow-y: auto;">
        ${addressList}
      </div>
    </div>
  `
}

// Simple markers without clustering
export default function MarkerCluster({ doctors, icon, onUniqueDoctorsCount }: MarkerClusterProps) {
  const map = useMap()
  const layerGroupRef = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!map) return

    // Nettoyer l'ancien groupe
    if (layerGroupRef.current) {
      map.removeLayer(layerGroupRef.current)
      layerGroupRef.current = null
    }

    if (doctors.length === 0) {
      onUniqueDoctorsCount?.(0)
      return
    }

    // Grouper par medecin unique
    const uniqueDoctors = groupByUniqueDoctor(doctors)
    onUniqueDoctorsCount?.(uniqueDoctors.length)

    // Creer un groupe de layers simple (sans clustering)
    const layerGroup = L.layerGroup()

    // Creer un marker par medecin unique
    uniqueDoctors.forEach((doctor) => {
      const firstAddress = doctor.addresses[0]
      const marker = L.marker([firstAddress.lat, firstAddress.lon], { icon })

      const popupContent = createPopupContent(doctor)
      marker.bindPopup(popupContent, {
        maxHeight: 300,
        className: 'custom-popup',
        closeButton: true,
      })
      layerGroup.addLayer(marker)
    })

    map.addLayer(layerGroup)
    layerGroupRef.current = layerGroup

    return () => {
      if (layerGroupRef.current) {
        map.removeLayer(layerGroupRef.current)
        layerGroupRef.current = null
      }
    }
  }, [map, doctors, icon, onUniqueDoctorsCount])

  return null
}
