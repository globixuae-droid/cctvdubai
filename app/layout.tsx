import type { Metadata } from 'next'
import './globals.css'
import SiteShell from '@/components/layout/SiteShell'
import { GoogleAnalytics } from '@next/third-parties/google'
import ClickTracker from '@/components/analytics/ClickTracker'

const BASE = 'https://www.cctvdubai.me'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'CCTV Installation Dubai – SIRA Approved | CCTV Dubai',
    template: '%s | CCTV Dubai',
  },
  description:
    'SIRA-approved CCTV installation in Dubai since 2014. HD and 4K cameras, gate barriers, access control and cabling for homes and businesses. Free site survey.',
  keywords: [
    'CCTV installation Dubai',
    'CCTV company Dubai',
    'SIRA approved CCTV Dubai',
    'CCTV camera installation UAE',
    'security camera Dubai',
    'gate barrier Dubai',
    'boom barrier Dubai',
    'gate barrier system UAE',
    'structured cabling Dubai',
    'Cat6 cabling Dubai',
    'fiber optic cabling UAE',
    'access control system Dubai',
    'biometric access control Dubai',
    'intercom system Dubai',
    'video door phone Dubai',
    'smart home automation Dubai',
    'video wall Dubai',
    'audio visual systems Dubai',
    'ELV systems Dubai',
    'ANPR camera Dubai',
    'IP camera installation Dubai',
    'Hikvision installer Dubai',
    'Dahua CCTV Dubai',
    'BFT gate barrier UAE',
    'SIRA approved company Dubai',
    'TRA licensed cabling UAE',
    'Mideatek Dubai',
    'cctvdubai.me',
  ],
  authors:   [{ name: 'Mideatek', url: BASE }],
  creator:   'Mideatek',
  publisher: 'Mideatek',
  category:  'Security & ELV Systems',
  robots: {
    index:           true,
    follow:          true,
    googleBot: {
      index:             true,
      follow:            true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },
  openGraph: {
    type:      'website',
    locale:    'en_AE',
    siteName:  'CCTV Dubai',
    title:     'CCTV Installation Dubai – SIRA Approved | CCTV Dubai',
    description: 'SIRA-approved CCTV installation, gate barriers, structured cabling, access control and intercom systems. Free site survey. WhatsApp: 054 556 6456.',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'CCTV Installation Dubai – SIRA Approved | CCTV Dubai',
    description: 'SIRA-approved CCTV, gate barriers, access control, structured cabling & intercom. Free survey. cctvdubai.me',
  },
  // No site-wide canonical here: every page sets its own self-referencing
  // canonical. A layout-level canonical leaks to pages that forget to set one
  // and tells Google they are duplicates of the homepage.
  verification: {
    google: '1nqlCfC-Yyto5e_WxlWBiXKTCs2Yvj8NyrT9avO2b1Y',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'SecurityCompany'],
  '@id': `${BASE}/#business`,
  name: 'CCTV Dubai — by Mideatek',
  alternateName: ['Mideatek', 'CCTV Dubai', 'cctvdubai.me'],
  parentOrganization: { '@id': `${BASE}/#organization` },
  image: `${BASE}/images/projects/cctv/cctv-10.jpg`,
  description: 'SIRA-approved CCTV installation company in Dubai offering CCTV cameras, gate barrier systems, structured cabling, access control, intercom, and smart home automation across Dubai and UAE.',
  url: BASE,
  telephone: '+971545566456',
  email: 'info@mideatek.com',
  priceRange: '$$',
  currenciesAccepted: 'AED',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  areaServed: [
    { '@type': 'City', name: 'Dubai', sameAs: 'https://www.wikidata.org/wiki/Q612' },
    { '@type': 'City', name: 'Sharjah' },
    { '@type': 'AdministrativeArea', name: 'United Arab Emirates' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'First Floor, Offices Land Building, Karama',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '25.2522',
    longitude: '55.3097',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Security & ELV Services Dubai',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Installation Dubai', url: `${BASE}/services/cctv-installation-dubai` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gate Barrier Systems Dubai', url: `${BASE}/services/parking-gate-barrier` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Structured Cabling Dubai', url: `${BASE}/services/structured-cabling-uae` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Access Control Systems Dubai', url: `${BASE}/services/access-control-systems` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Intercom Systems Dubai', url: `${BASE}/services/intercom-systems` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Home Automation Dubai', url: `${BASE}/services/smart-home-automation` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Audio Visual Systems Dubai', url: `${BASE}/services/audio-visual-systems` } },
    ],
  },
  sameAs: [
    'https://www.facebook.com/Mideatek2014',
    'https://www.instagram.com/mideatek.uae',
    'https://www.linkedin.com/company/mideatekltd/',
    'https://www.mideatek.com/',
  ],
  knowsAbout: [
    'CCTV Installation',
    'SIRA Compliance Dubai',
    'Gate Barrier Systems',
    'Structured Cabling',
    'Access Control',
    'Intercom Systems',
    'Smart Home Automation',
    'Video Wall Installation',
    'ELV Systems',
  ],
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE}/#organization`,
  name: 'Mideatek',
  url: BASE,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+971545566456',
      contactType: 'customer service',
      areaServed: 'AE',
      availableLanguage: ['English', 'Arabic'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+971545566456',
      contactType: 'sales',
      areaServed: 'AE',
    },
  ],
  foundingDate: '2014',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: '50' },
  alternateName: ['CCTV Dubai', 'cctvdubai.me'],
  logo: `${BASE}/apple-icon`,
  founder: { '@type': 'Person', name: 'Syed Hammad Rehman', jobTitle: 'Founder & CEO' },
  sameAs: [
    'https://www.facebook.com/Mideatek2014',
    'https://www.instagram.com/mideatek.uae',
    'https://www.linkedin.com/company/mideatekltd/',
    'https://www.mideatek.com/',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE}/#website`,
  url: BASE,
  name: 'CCTV Dubai — cctvdubai.me',
  description: 'SIRA-approved CCTV installation, gate barriers, structured cabling, access control and security systems in Dubai UAE.',
  publisher: { '@id': `${BASE}/#organization` },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai, United Arab Emirates" />
        <meta name="geo.position" content="25.2522;55.3097" />
        <meta name="ICBM" content="25.2522, 55.3097" />
        <meta name="theme-color" content="#1B3F7C" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {/* Microsoft Clarity */}
        <script dangerouslySetInnerHTML={{ __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","wpzcpwm891");` }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <ClickTracker />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID ?? ''} />
      </body>
    </html>
  )
}
