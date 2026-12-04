import type { Metadata } from 'next'
import { Home, CheckCircle, Phone, ChevronRight, Wifi, Lightbulb, Thermometer, Camera } from 'lucide-react'
import LeadForm from '@/components/shared/LeadForm'
import CTASection from '@/components/shared/CTASection'
import RelatedServices from '@/components/shared/RelatedServices'
import Link from 'next/link'

const BASE = 'https://www.cctvdubai.me'

export const metadata: Metadata = {
  title: 'Smart Home Automation Dubai – KNX & Control4',
  description: 'Smart home automation in Dubai and the UAE: KNX, Control4 and Lutron systems, typical costs, and lighting, climate and security control. Free consultation.',
  keywords: [
    'smart home Dubai', 'home automation UAE', 'smart home automation Dubai',
    'Crestron Dubai', 'Lutron Dubai', 'Control4 Dubai', 'Savant Dubai',
    'smart villa Dubai', 'smart lighting Dubai', 'home automation system UAE',
    'smart home company Dubai', 'KNX Dubai', 'HDL automation Dubai',
    'smart apartment Dubai', 'home automation installation UAE',
    'smart home Palm Jumeirah', 'smart villa Emirates Hills',
    'home automation Downtown Dubai', 'smart curtains Dubai',
    'smart home automation companies in UAE', 'smart home Dubai cost', 'KNX smart home Dubai',
    'smart HVAC Dubai', 'home automation contractor UAE',
  ],
  alternates: { canonical: `${BASE}/services/smart-home-automation` },
  openGraph: {
    title: 'Smart Home Automation Dubai – KNX & Control4',
    description: 'Luxury smart home automation for Dubai villas & apartments. Lighting, climate, security & AV control. Free consultation.',
    url: `${BASE}/services/smart-home-automation`,
    images: [{ url: '/images/projects/cctv/cctv-8.jpg', width: 1200, height: 630, alt: 'Smart Home Automation Dubai by Mideatek' }],
  },
}

const features = [
  { icon: Lightbulb,    title: 'Smart Lighting',     desc: 'Automated scenes, dimming control, mood lighting, and circadian rhythm optimization.' },
  { icon: Thermometer,  title: 'Climate Control',     desc: 'Intelligent HVAC control with geofencing, scheduling, and energy optimization.' },
  { icon: Camera,       title: 'Security Integration', desc: 'Integrated CCTV, smart locks, alarm systems, and video doorbells in one platform.' },
  { icon: Wifi,         title: 'Entertainment',       desc: 'Whole-home audio, multi-zone AV, home theatre, and streaming integration.' },
  { icon: Home,         title: 'Blinds & Curtains',   desc: 'Motorized shades, drapes, and solar screens controlled automatically or via app.' },
  { icon: Wifi,         title: 'Voice & App Control', desc: 'Amazon Alexa, Google Home, Apple HomeKit, and custom app control from anywhere.' },
]

const platforms = ['Crestron', 'Lutron', 'Control4', 'Savant', 'KNX', 'Loxone', 'HDL', 'Google Home', 'Apple HomeKit', 'Amazon Alexa']

const faqs = [
  { q: 'What is smart home automation and how does it work in Dubai?', a: 'Smart home automation connects your home\'s lighting, climate, security, and entertainment systems to a central controller (like Crestron, Lutron, or Control4) so you can control everything from a single app or voice command. In Dubai, we design and install complete smart home ecosystems for villas, apartments, and penthouses.' },
  { q: 'What smart home brands do you install in Dubai?', a: 'We install and program Crestron, Lutron, Control4, Savant, KNX, HDL, Loxone, and other leading smart home platforms. We also integrate Google Home, Amazon Alexa, and Apple HomeKit into existing systems.' },
  { q: 'How much does smart home automation cost in Dubai?', a: 'Smart home automation in Dubai ranges from AED 15,000 for a basic lighting and climate system to AED 500,000+ for a fully integrated luxury villa with Crestron or Savant. We provide free consultations and detailed proposals based on your specific requirements.' },
  { q: 'Can smart home automation be installed in an existing villa in Dubai?', a: 'Yes. We can retrofit smart home systems into existing villas and apartments in Dubai with minimal structural work, using wireless protocols and smart switches that fit into existing wiring.' },
  { q: 'Is KNX a good choice for a Dubai villa?', a: 'For a new build or a major renovation, yes. KNX is an open standard supported by hundreds of manufacturers, so you are not locked into one brand, and the wired bus is very reliable. For an existing villa where new cabling is difficult, a wireless system is usually the more practical choice.' },
  { q: 'How do I choose a smart home company in the UAE?', a: 'Ask to see completed projects, check which platforms they are trained on, get an itemised proposal that separates hardware, programming and support, and confirm who maintains the system after handover. A good integrator also designs the network the system depends on.' },
  { q: 'Does smart home automation work with Dubai DEWA systems?', a: 'Yes. Our smart home systems are fully compatible with DEWA\'s smart metering and energy management infrastructure, and can help reduce energy consumption through intelligent scheduling and occupancy sensing.' },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',     item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
    { '@type': 'ListItem', position: 3, name: 'Smart Home Automation Dubai', item: `${BASE}/services/smart-home-automation` },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Smart Home Automation Dubai',
  alternateName: ['Home Automation UAE', 'Crestron Installation Dubai', 'Lutron Dubai', 'Control4 Dubai'],
  description: 'Complete smart home automation design and installation in Dubai using Crestron, Lutron, Control4, and KNX platforms. Lighting, climate, security, entertainment, and voice control integration.',
  provider: { '@type': 'LocalBusiness', '@id': `${BASE}/#business` },
  areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'AdministrativeArea', name: 'UAE' }],
  serviceType: 'Smart Home Automation',
  url: `${BASE}/services/smart-home-automation`,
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

export default function SmartHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-white dot-grid">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-blue-700 transition-colors">Services</Link>
            <span>/</span>
            <span style={{ color: '#0F172A' }}>Smart Home Automation</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 text-cyan-700 text-sm font-medium px-4 py-2 rounded-full mb-5">
                <Home size={14} /> Crestron · Lutron · Control4 Specialists
              </div>
              <h1 className="text-4xl md:text-5xl font-black font-heading leading-tight mb-5" style={{ color: '#0F172A' }}>
                Smart Home Automation Dubai & UAE
              </h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Transform your villa or apartment into an intelligent, connected home. Control lighting, climate, security, and entertainment from your smartphone or voice — anytime, anywhere.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+971545566456" className="btn-primary py-4 px-7 text-base justify-center">
                  <Phone size={18} /> Free Consultation
                </a>
                <a href="#quote" className="btn-outline py-4 px-7 text-base justify-center">Get Quote <ChevronRight size={18} /></a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md" id="quote">
              <LeadForm source="smart-home-page" title="Get Smart Home Quote" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="section-tag">SMART HOME</div>
            <h2 className="section-title mb-4">Everything Smart, Seamlessly Integrated</h2>
            <p className="section-subtitle mx-auto max-w-2xl">We design and install complete smart home ecosystems using Crestron, Lutron, Savant, and Control4 platforms.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 rounded-xl flex items-center justify-center mb-4">
                  <f.icon size={24} className="text-cyan-600" />
                </div>
                <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl p-8 md:p-10 text-center border border-gray-200 bg-white shadow-sm">
            <h3 className="text-xl font-bold font-heading mb-6" style={{ color: '#0F172A' }}>Platforms We Work With</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {platforms.map((brand) => (
                <span key={brand} className="bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium px-4 py-2 rounded-lg">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cost */}
      <section className="section-pad bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-10">
            <div className="section-tag">COST</div>
            <h2 className="section-title mb-4">Smart Home Automation Cost in Dubai</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Projects range from about AED 15,000 for a basic lighting and climate system to AED 500,000+ for a fully integrated luxury villa. Where yours lands depends on four things:
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { t: 'Number of rooms and zones', d: 'Each controlled room adds keypads, dimmers, sensors and programming. An apartment with a few scenes costs far less than a villa with every room automated.' },
              { t: 'Platform', d: 'Wireless and KNX systems sit at the accessible end. Crestron and Savant, with custom interfaces and deep AV integration, sit at the top.' },
              { t: 'New build or retrofit', d: 'Wiring during construction is the cheapest time to automate. Retrofits use wireless devices to avoid opening walls, which changes the equipment choice.' },
              { t: 'What you integrate', d: 'Lighting and climate are the core. Blinds, multi-room audio, home cinema, CCTV and access control each add hardware and programming time.' },
            ].map((c) => (
              <div key={c.t} className="rounded-xl p-5 border border-gray-200 bg-gray-50">
                <h3 className="font-bold mb-1.5" style={{ color: '#0F172A' }}>{c.t}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-5 text-center">You receive an itemised proposal after a free consultation, separating hardware, programming and support.</p>
        </div>
      </section>

      {/* KNX + choosing a company */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom grid lg:grid-cols-2 gap-10">
          <div>
            <div className="section-tag">KNX</div>
            <h2 className="section-title mb-4">KNX Smart Home in Dubai</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              KNX is the open, wired standard behind many high-end Dubai villas. Lighting, climate, blinds and sensors share one bus cable, and devices from hundreds of manufacturers work together, so you are never tied to a single brand or installer.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              {['Best fitted at construction or major renovation stage', 'Very reliable: no dependence on WiFi for core functions', 'Keypads and sensors from many brands, including ABB and Schneider Electric', 'Can be paired with Control4, Crestron or app control on top'].map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle size={16} className="text-cyan-600 flex-shrink-0 mt-0.5" />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-tag">CHOOSING A COMPANY</div>
            <h2 className="section-title mb-4">Choosing a Smart Home Company in the UAE</h2>
            <ul className="space-y-3 text-sm text-gray-600">
              {[
                'Ask to visit or see completed projects similar to yours.',
                'Check which platforms the team is trained to program, not just to supply.',
                'Insist on an itemised proposal: hardware, programming and support listed separately.',
                'Confirm who maintains and updates the system after handover.',
                'Make sure they design the network too. A smart home is only as reliable as its WiFi and cabling.',
              ].map((t) => (
                <li key={t} className="flex gap-2"><CheckCircle size={16} className="text-cyan-600 flex-shrink-0 mt-0.5" />{t}</li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 mt-4">
              We also handle the <Link href="/services/structured-cabling-uae" className="text-blue-700 font-semibold hover:underline">structured cabling</Link> and <Link href="/home-cctv-dubai" className="text-blue-700 font-semibold hover:underline">home CCTV</Link> that a smart home depends on.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <div className="section-tag">FAQ</div>
            <h2 className="section-title mb-4">Smart Home Automation Dubai — FAQ</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold mb-2" style={{ color: '#0F172A' }}>{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices exclude="/services/smart-home-automation" title="Pair Your Smart Home With These Systems" />

      <CTASection title="Make Your Home Smarter Today" subtitle="Contact Mideatek for a complete smart home consultation and custom design proposal." />
    </>
  )
}
