import type { Metadata } from 'next'
import LandingHeader from '@/components/layout/LandingHeader'
import LeadForm from '@/components/shared/LeadForm'
import {
  Shield, CheckCircle, Clock, Award, Building2, Star,
  Phone, MessageCircle, FileCheck, BadgeCheck, Zap, Users,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Commercial CCTV Installation in Dubai',
  description: 'SIRA-approved commercial CCTV for offices, shops, restaurants and warehouses in Dubai. We handle the SIRA application for you. Free site survey.',
  keywords: [
    'commercial CCTV installation Dubai',
    'SIRA approved CCTV company Dubai',
    'SIRA CCTV requirements Dubai',
    'business CCTV Dubai',
    'office CCTV installation Dubai',
    'retail CCTV Dubai',
    'warehouse CCTV Dubai',
    'restaurant CCTV Dubai',
    'commercial security camera Dubai',
    'SIRA CCTV certificate Dubai',
    'business CCTV installation UAE',
    'commercial surveillance system Dubai',
  ],
  openGraph: {
    images: [{ url: '/images/projects/cctv/cctv-10.jpg', alt: 'CCTV installation in Dubai by Mideatek' }],
    title: 'Commercial CCTV Installation in Dubai',
    description:
      'SIRA-approved commercial CCTV for offices, retail, warehouses & restaurants in Dubai. We handle the SIRA application for you.',
    url: 'https://www.cctvdubai.me/commercial-cctv-dubai',
    type: 'website',
  },
  alternates: { canonical: 'https://www.cctvdubai.me/commercial-cctv-dubai' },
}

const complianceBadges = [
  { icon: Shield,     label: 'SIRA Approved',  desc: 'Licensed to install security systems in Dubai' },
  { icon: Award,      label: '31-Day Recording', desc: 'Storage sized for the SIRA minimum, or longer' },
  { icon: FileCheck,  label: 'Paperwork Handled', desc: 'Drawings and SIRA application prepared for you' },
  { icon: BadgeCheck, label: 'TRA Licensed',   desc: 'TRA-licensed structured cabling team' },
]

const services = [
  { icon: Building2,    title: 'Office CCTV',           desc: 'HD/4K cameras covering entrances, corridors, server rooms, and parking. Tailored to your floor plan.' },
  { icon: Star,         title: 'Retail & Mall CCTV',    desc: 'Wide-angle and PTZ cameras for sales floors, cashier desks, stockrooms, and perimeter entry points.' },
  { icon: Shield,       title: 'Warehouse CCTV',        desc: 'High-ceiling cameras, ANPR at entry points, perimeter coverage, and night vision for 24/7 monitoring.' },
  { icon: CheckCircle,  title: 'Restaurant & Café CCTV',desc: 'Kitchen safety cameras, customer area coverage, POS monitoring, and remote owner access via mobile app.' },
  { icon: Award,        title: 'Hotel & Hospitality',   desc: 'Lobby, corridors, car park, and back-of-house coverage. Full SIRA compliance documentation provided.' },
  { icon: Users,        title: 'Co-Working & Clinics',  desc: 'Shared spaces, reception points, and sensitive areas covered with full SIRA-compliant documentation.' },
]

const whyCompliance = [
  { icon: FileCheck,   title: 'Rules for Your Activity',   desc: 'SIRA sets camera requirements by type of business, including hotels, malls, healthcare, warehouses, pharmacies and jewellery shops. We check which ones apply to you.' },
  { icon: Building2,   title: 'Free Zones and Landlords',  desc: 'Your free zone, landlord or building manager may have its own rules for permits and cabling. We ask for them before we design the system.' },
  { icon: Shield,      title: 'Licensed Installer Only',   desc: 'Security systems in Dubai must be installed by a company licensed by SIRA. Hiring an unlicensed installer breaks the rules, whatever your type of business.' },
  { icon: Zap,         title: 'Evidence When You Need It', desc: 'Clear, time-stamped footage helps when you report a theft, answer a complaint or support an insurance claim.' },
  { icon: Users,       title: 'Staff & Asset Protection',  desc: 'Monitor high-value stock areas, cash desks, and server rooms. Real-time alerts and remote viewing protect your assets 24/7.' },
  { icon: Clock,       title: 'Incident Resolution Speed', desc: 'HD/4K footage with timestamps and indexed search means you can retrieve footage for any incident within minutes.' },
]

const process = [
  { step: '01', title: 'Free Site Survey',       desc: 'We visit your premises, assess the layout, and provide a camera-count plan and quote within 24 hours — at no cost.' },
  { step: '02', title: 'SIRA-Approved Design',   desc: 'Our engineers produce a camera layout plan that follows the SIRA requirements that apply to your business activity.' },
  { step: '03', title: 'Professional Installation',desc: 'Fully concealed cabling, branded camera housings, NVR/DVR setup, and remote access configured for management.' },
  { step: '04', title: 'SIRA Paperwork',         desc: 'Where your business needs SIRA approval, we prepare the documents, submit the application and follow it through for you.' },
]

const faqs = [
  {
    q: 'Is CCTV mandatory for commercial premises in Dubai?',
    a: 'It depends on your business activity. SIRA sets CCTV requirements for certain sectors and buildings, including banks, jewellery shops, hotels, malls, healthcare, warehouses, pharmacies, restaurants and multi-storey commercial buildings. Other businesses often install CCTV by choice. In every case, the company that installs it must be licensed by SIRA. Check your licensed activity with SIRA, or ask us during the free site survey.',
  },
  {
    q: 'How long does SIRA approval take?',
    a: 'For covered sectors, SIRA decides on an application to install and use security equipment within three working days, once the application meets all requirements. Survey, design, installation and any corrections take extra time, so the total depends on your site. We prepare and submit the application for you.',
  },
  {
    q: 'Do you work in free zones such as DMCC?',
    a: 'Yes. Free zones, landlords and building managers can have their own rules for permits and cabling, on top of any SIRA requirements for your activity. Send us your fit-out guide or permit conditions and we design the system around them.',
  },
  {
    q: 'What camera brands do you install?',
    a: 'We install Hikvision, Dahua, Uniview, and Hanwha — all SIRA-approved brands. We can also service or upgrade existing systems from other brands.',
  },
  {
    q: 'Can managers view cameras remotely?',
    a: 'Yes. All our commercial installations include remote access setup via mobile app (Hik-Connect, DMSS, or iVMS-4500), allowing managers and owners to view live or recorded footage from anywhere in the world.',
  },
  {
    q: 'Do you offer maintenance contracts?',
    a: 'Yes. We offer annual maintenance contracts (AMC) that include quarterly inspections, camera cleaning, firmware updates, and priority response in case of any faults.',
  },
  {
    q: 'Does CCTV work without internet or WiFi?',
    a: 'Yes. A wired CCTV system records to its own recorder (NVR or DVR) and does not need internet. You only need internet to watch the cameras on your phone, get alerts or use cloud backup. If the connection drops, recording continues and remote viewing returns when it comes back.',
  },
  {
    q: 'Does CCTV keep recording during a power cut?',
    a: 'Only if it has backup power. Wired cameras and recorders stop when the electricity goes off, unless they are connected to a UPS (a battery backup). The UPS must feed the recorder, the network switch and the cameras, not only the recorder. SIRA\'s Preventive Systems Manual (2025) says security systems must have a UPS that runs them for at least 30 minutes in a power cut. Some activities need longer; self-storage needs 8 hours.',
  },
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Commercial CCTV Installation Dubai',
  provider: {
    '@type': 'LocalBusiness',
    name: 'CCTV Dubai — by Mideatek',
    telephone: '+971545566456',
    url: 'https://www.cctvdubai.me',
  },
  description:
    'SIRA-approved commercial CCTV installation for offices, retail, warehouses, and restaurants in Dubai. Includes site survey, design, installation and handling of the SIRA application.',
  areaServed: { '@type': 'City', name: 'Dubai' },
  url: 'https://www.cctvdubai.me/commercial-cctv-dubai',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function CommercialCCTVPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LandingHeader />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d2550] via-[#1B3F7C] to-[#1a3a6e] pt-12 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Shield size={12} className="text-yellow-400" />
                SIRA Approved · Free Site Survey · Paperwork Handled
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white leading-tight mb-5">
                Commercial CCTV Installation Dubai — SIRA Approved & Compliance Ready
              </h1>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                We design and install CCTV around the SIRA requirements for your type of business,
                and{' '}
                <strong className="text-yellow-400">we handle the SIRA application for you</strong>.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'SIRA drawings and application handled for you',
                  'At least 31 days of recording for SIRA-covered sites',
                  'Free commercial site survey — same day',
                  'Remote access for management & owners',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/90 text-sm">
                    <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+971545566456"
                  className="flex items-center gap-2 bg-white text-[#1B3F7C] font-bold px-5 py-3 rounded-lg hover:bg-blue-50 transition-colors text-sm"
                >
                  <Phone size={15} /> Call Now
                </a>
                <a
                  href="https://wa.me/971545566456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-lg transition-colors text-sm"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8">
              <LeadForm
                source="landing-commercial"
                title="Get a Free Commercial Survey"
                subtitle="Our engineer will visit your premises within 24 hours"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance badges */}
      <section className="bg-gray-50 py-10 px-4 border-b border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {complianceBadges.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="text-center p-4">
              <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon size={22} className="text-white" />
              </div>
              <div className="font-bold text-blue-700 text-sm mb-1">{label}</div>
              <div className="text-gray-500 text-xs leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why compliance matters */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="section-tag">Commercial CCTV Compliance Dubai</span>
            <h2 className="section-title mt-3 mb-4">
              What Dubai Businesses Should Know About CCTV Rules
            </h2>
            <p className="section-subtitle">
              Some businesses must meet SIRA camera rules and others install CCTV by choice. We tell you which applies to you before you spend anything.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyCompliance.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-xl border border-gray-100 bg-gray-50 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-blue-700/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={20} className="text-blue-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">Commercial CCTV Services Dubai</span>
            <h2 className="section-title mt-3 mb-4">We Cover Every Type of Commercial Premises</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">How It Works</span>
            <h2 className="section-title mt-3 mb-4">From Survey to Finished System in 4 Steps</h2>
            <p className="section-subtitle">
              Most commercial installations are completed within 1–3 days. SIRA approval, where needed, takes extra time that depends on your site.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map(({ step, title, desc }) => (
              <div key={step}>
                <div className="text-5xl font-black font-heading text-blue-700/10 mb-2">{step}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1B3F7C] py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: 'Free',   label: 'Site Survey' },
            { val: '1–3 days', label: 'Typical Installation' },
            { val: '31 days', label: 'SIRA Minimum Recording' },
            { val: '10+',    label: 'Years in Dubai' },
          ].map(({ val, label }) => (
            <div key={label}>
              <div className="text-3xl font-black font-heading text-white mb-1">{val}</div>
              <div className="text-white/60 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title mt-3 mb-4">
              Frequently Asked Questions — Commercial CCTV Dubai
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="section-title mb-3">Ready for Your Free Commercial Survey?</h2>
            <p className="section-subtitle">
              Our engineer will visit your premises, assess your requirements, and provide a full compliance plan — at no cost.
            </p>
          </div>
          <div className="bg-[#1B3F7C] rounded-2xl p-8 shadow-2xl">
            <LeadForm
              source="landing-commercial-bottom"
              title="Book Your Free Survey"
              subtitle="We'll respond within 1 hour during business hours"
              dark
            />
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 text-center text-xs py-6 px-4">
        <p>© 2025 Mideatek — SIRA Approved CCTV Installation Company Dubai</p>
        <p className="mt-1">
          <a href="tel:+971545566456" className="text-white hover:text-blue-300 transition-colors">+971 54 556 6456</a>
          {' · '}
          <a href="mailto:info@mideatek.com" className="hover:text-blue-300 transition-colors">info@mideatek.com</a>
          {' · '}
          <a href="/" className="hover:text-blue-300 transition-colors">cctvdubai.me</a>
        </p>
      </footer>
    </>
  )
}
