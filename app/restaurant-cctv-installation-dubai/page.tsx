import type { Metadata } from 'next'
import SeoLandingPage from '@/components/landing/SeoLandingPage'
import { getLandingPage } from '@/lib/landing-pages'

const page = getLandingPage('restaurant-cctv-installation-dubai')!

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
  },
}

export default function Page() {
  return <SeoLandingPage page={page} />
}
