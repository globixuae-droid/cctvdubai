import type { Metadata } from 'next'
import SeoLandingPage from '@/components/landing/SeoLandingPage'
import { getLandingPage } from '@/lib/landing-pages'

const page = getLandingPage('biometric-attendance-system-dubai')!

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: page.keywords,
  alternates: { canonical: `https://www.cctvdubai.me/${page.slug}` },
  openGraph: {
    title: page.title,
    description: page.description,
    url: `https://www.cctvdubai.me/${page.slug}`,
    type: 'website',
    images: [{ url: '/images/projects/access-control/access-control-1.jpg', alt: page.h1 }],
  },
  twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: ['/images/projects/access-control/access-control-1.jpg'] },
}

export default function Page() {
  return <SeoLandingPage page={page} />
}
