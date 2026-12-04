import type { Metadata } from 'next'
import Hero          from '@/components/home/Hero'
import ServiceShowcase from '@/components/home/ServiceShowcase'
import ServicesSection from '@/components/home/ServicesSection'
import WhyChooseUs   from '@/components/home/WhyChooseUs'
import TrustedBrands  from '@/components/home/TrustedBrands'
import ProjectsGallery from '@/components/home/ProjectsGallery'
import FinalCTA      from '@/components/home/FinalCTA'

export const metadata: Metadata = {
  title: { absolute: 'CCTV Installation Dubai – SIRA Approved | CCTV Dubai' },
  description: 'SIRA-approved CCTV and security camera installation in Dubai and Sharjah since 2014. HD & 4K cameras, access control, gate barriers and cabling. Free survey.',
  keywords: [
    'CCTV installation Dubai',
    'CCTV company Dubai',
    'CCTV installation companies in UAE',
    'security camera installation Dubai',
    'CCTV installation Sharjah',
    'gate barrier Dubai',
    'access control Dubai',
    'structured cabling Dubai Cat6 fiber',
    'smart home automation Dubai',
    'SIRA approved CCTV',
    'cctvdubai.me',
  ],
  alternates: { canonical: 'https://www.cctvdubai.me' },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceShowcase />
      <ServicesSection />
      <WhyChooseUs />
      <TrustedBrands />
      <ProjectsGallery />
      <FinalCTA />
    </>
  )
}
