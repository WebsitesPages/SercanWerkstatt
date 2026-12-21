import type { Metadata, Viewport } from 'next'
import { asset } from '@/lib/inal/asset'
import './inal.css'
import './projekte.css'

const title = 'INAL München – Karosserie, Lackierung und Kfz-Service'
const description =
  'INAL in München – Unfallinstandsetzung, Lackierung, Felgenreparatur und Kfz-Service in der Tagetesstraße 7. Telefon 089 356 572 85.'

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: asset('icon.svg') },
  openGraph: { title, description, type: 'website', locale: 'de_DE', siteName: 'INAL' },
  robots: 'index, follow',
  other: { 'geo.region': 'DE-BY', 'geo.placename': 'München' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090a0d',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'INAL Unfallinstandsetzung und Fahrzeuglackierung',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Tagetesstraße 7',
    addressLocality: 'München',
    postalCode: '80935',
    addressCountry: 'DE',
  },
  telephone: '+498935657285',
  email: 'rengin-al@gmx.de',
  areaServed: {
    '@type': 'City',
    name: 'München',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preload" href={asset('closed.webp')} as="image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>
            {
              '.tip,.enlarge,.jobs,.dots,.filters,.pager,.rotate-hint,.divider,.split input,.peek{display:none!important} #start{height:100svh}.stage{position:relative}.steps,.zoom span,.foot button{display:none}'
            }
          </style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  )
}
