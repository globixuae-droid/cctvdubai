import type { Metadata } from 'next'
import { Cable, CheckCircle, Phone, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import LeadForm from '@/components/shared/LeadForm'
import CTASection from '@/components/shared/CTASection'
import RelatedServices from '@/components/shared/RelatedServices'
import Link from 'next/link'

const BASE = 'https://www.cctvdubai.me'

export const metadata: Metadata = {
  title: 'Structured Cabling Dubai – Cat6 & Fiber Optic',
  description: 'Cat6, Cat6A and fibre optic structured cabling in Dubai for offices, warehouses and hotels. Tested, labelled and documented to TIA-568. Free survey.',
  keywords: [
    'structured cabling Dubai',
    'network cabling UAE',
    'Cat6 cabling Dubai',
    'Cat6A cabling UAE',
    'fiber optic installation Dubai',
    'fiber optic cabling UAE',
    'data cabling Dubai',
    'server room cabling Dubai',
    'network infrastructure Dubai',
    'TIA EIA cabling Dubai',
    'Etisalat certified cabling UAE',
    'structured cabling company Dubai',
    'network rack installation Dubai',
    'patch panel installation UAE',
  ],
  alternates: { canonical: `${BASE}/services/structured-cabling-uae` },
  openGraph: {
    title: 'Structured Cabling Dubai – Cat6 & Fiber Optic',
    description: 'Cat6, Cat6A, fiber optic & server room cabling. Etisalat certified. TIA/EIA compliant. Free site survey.',
    url: `${BASE}/services/structured-cabling-uae`,
    images: [{ url: '/images/projects/structured-cabling/cabling-7.jpg', width: 1200, height: 630, alt: 'Structured Cabling Dubai' }],
  },
}

const features = [
  'Cat5e, Cat6, Cat6A installations',
  'Fiber optic (single & multi-mode)',
  'Etisalat & du certified',
  'Server room & data center design',
  'TIA/EIA 568 compliant',
  'Full cable management & labeling',
  'Network rack installation',
  'Testing & certification reports',
]

const faqs = [
  { q: 'What structured cabling standards do you follow in Dubai?', a: 'We follow TIA/EIA 568 and ISO/IEC 11801 structured cabling standards. All installations are certified with Fluke DSX test reports and comply with Etisalat and du requirements for commercial properties in the UAE.' },
  { q: 'What is the difference between Cat6 and Cat6A cabling?', a: 'Cat6 carries 1 Gbps over 100 metres, and 10 Gbps only on short runs of up to about 55 metres. Cat6A carries 10 Gbps over the full 100 metres, so it is the better choice for new office fit-outs.' },
  { q: 'How much does structured cabling cost per point in Dubai?', a: 'As a guide, AED 120–200 per Cat6 point and AED 180–300 per Cat6A point, including cable, faceplate, patch panel, labour and testing. The final price depends on the number of points and the cable route.' },
  { q: 'Do you install fiber optic cabling in Dubai?', a: 'Yes. We install both single-mode and multi-mode fiber optic cabling for building backbones, inter-floor connections, campus networks, and data centres across Dubai and the UAE.' },
  { q: 'How long does structured cabling installation take?', a: 'A 50-point office cabling installation typically takes 1–2 days. Larger projects (200+ points) are planned in phases to minimise disruption, with full testing and certification on completion.' },
  { q: 'Do you provide a warranty on structured cabling installations?', a: 'Yes. We offer up to 15-year system warranties on structured cabling installations, backed by manufacturer extended warranties from leading brands including Nexans, Belden, and Panduit.' },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',     item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
    { '@type': 'ListItem', position: 3, name: 'Structured Cabling UAE', item: `${BASE}/services/structured-cabling-uae` },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Structured Cabling Dubai',
  alternateName: ['Cat6 Cabling Dubai', 'Network Cabling UAE', 'Fiber Optic Installation Dubai'],
  description: 'Professional structured cabling installation in Dubai including Cat6, Cat6A, fiber optic, server room design, and network rack installation. TIA/EIA compliant with full Fluke certification.',
  provider: { '@type': 'LocalBusiness', '@id': `${BASE}/#business` },
  areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'AdministrativeArea', name: 'UAE' }],
  serviceType: 'Structured Cabling Installation',
  url: `${BASE}/services/structured-cabling-uae`,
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

export default function StructuredCablingPage() {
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
            <span style={{ color: '#0F172A' }}>Structured Cabling UAE</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-700 text-sm font-medium px-4 py-2 rounded-full mb-5">
                <Cable size={14} /> TIA/EIA & Etisalat Certified
              </div>
              <h1 className="text-4xl md:text-5xl font-black font-heading leading-tight mb-5" style={{ color: '#0F172A' }}>
                Structured Cabling Dubai — Cat6, Cat6A & Fiber Optic
              </h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Enterprise-grade structured cabling for offices, warehouses, hotels, and data centers. Cat6, Cat6A, and fiber optic networks built to last with full TIA/EIA certification.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+971545566456" className="btn-primary py-4 px-7 text-base justify-center">
                  <Phone size={18} /> Free Survey
                </a>
                <a href="#quote" className="btn-outline py-4 px-7 text-base justify-center">Request Quote <ChevronRight size={18} /></a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md" id="quote">
              <LeadForm source="cabling-page" title="Get Free Cabling Quote" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-tag">STRUCTURED CABLING</div>
              <h2 className="section-title mb-6">Office and Building Network Cabling, Tested and Labelled</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                A well-designed structured cabling system is the backbone of your entire technology infrastructure. Mideatek designs and installs networks that support 1 and 10 Gigabit speeds. Not sure which cable you need? Compare them in our <Link href="/blog/structured-cabling-cat6-fiber-optic-dubai-guide" className="text-blue-700 font-semibold underline">Cat6, Cat6A and fiber guide</Link>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ value: 'Free', label: 'Site Survey' }, { value: '100%', label: 'Tested & Certified' }, { value: '15yr', label: 'Warranty Available' }].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-4 text-center border border-gray-200">
                    <div className="text-2xl font-black font-heading" style={{ color: '#1B3F7C' }}>{s.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="/images/projects/structured-cabling/cabling-7.jpg"
                alt="Structured Cabling Dubai — Cat6 Network Rack Installation by Mideatek"
                className="rounded-2xl w-full object-cover h-80 mb-4 shadow-md" />
              <div className="grid grid-cols-3 gap-3">
                <img src="/images/projects/structured-cabling/cabling-5.jpg" alt="Fiber optic termination Dubai" className="rounded-xl w-full h-24 object-cover" />
                <img src="/images/projects/structured-cabling/cabling-6.jpg" alt="Fiber optic rack cabling UAE"  className="rounded-xl w-full h-24 object-cover" />
                <img src="/images/projects/structured-cabling/cabling-1.jpg" alt="Cat6 patch panel installation" className="rounded-xl w-full h-24 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">OUR WORK</div>
            <h2 className="section-title mb-4">Structured Cabling Installations in Dubai</h2>
            <p className="section-subtitle max-w-xl mx-auto">Real Cat6, fiber optic, and patch panel installations completed by Mideatek across Dubai.</p>
          </div>
          {/* Row 1: featured wide + 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-1.jpg" alt="Cat6 structured cabling installation Dubai by Mideatek" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-4.jpg" alt="Fiber optic cabling installation Dubai" fill className="object-cover" />
            </div>
          </div>
          {/* Row 2: 3 equal */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-3.jpg" alt="Cat6 patch panel termination Dubai office" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-5.jpg" alt="Fiber optic termination UAE" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-6.jpg" alt="Fiber optic cable pulling installation Dubai" fill className="object-cover" />
            </div>
          </div>
          {/* Row 3: 1 wide + 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-7.jpg" alt="Network rack cabling Dubai data centre" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-8.jpg" alt="Structured cabling server room UAE" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-9.jpg" alt="Cat6A cabling installation Dubai office" fill className="object-cover" />
            </div>
          </div>
          {/* Row 4: 4 equal */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-10.jpg" alt="Network cabling UAE commercial building" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-11.jpg" alt="TIA EIA structured cabling Dubai" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-12.jpg" alt="Cable management and labeling Dubai" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/structured-cabling/structured-cabling-13.jpg" alt="Ethernet cabling installation UAE" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <div className="section-tag">FAQ</div>
            <h2 className="section-title mb-4">Structured Cabling Dubai — Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold mb-2" style={{ color: '#0F172A' }}>{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices exclude="/services/structured-cabling-uae" title="Complete Your Building's ELV Systems" />

      <CTASection title="Need Structured Cabling in Dubai?" subtitle="Contact Mideatek for enterprise-grade network infrastructure with full TIA/EIA compliance and certification." />
    </>
  )
}
