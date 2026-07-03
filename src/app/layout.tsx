import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Doktor - Trouvez un médecin près de chez vous',
  description: 'Localisez les professionnels de santé accessibles selon votre temps de trajet réel',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
