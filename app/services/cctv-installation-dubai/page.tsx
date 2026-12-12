import type { Metadata } from 'next'
import { Shield, CheckCircle, Phone, ChevronRight, Building2, Home as HomeIcon, Factory } from 'lucide-react'
import LeadForm from '@/components/shared/LeadForm'
import CTASection from '@/components/shared/CTASection'
import RelatedServices from '@/components/shared/RelatedServices'
import Link from 'next/link'

const BASE = 'https://www.cctvdubai.me'

export const metadata: Metadata = {
  title: 'CCTV Installation in Dubai – SIRA Approved',
  description: 'SIRA-approved CCTV and security camera installation in Dubai and the UAE: HD, 4K and IP cameras, NVR recording and phone viewing. Free site survey and quote.',
  keywords: [
    'CCTV installation Dubai',
    'SIRA approved CCTV Dubai',
    'CCTV company Dubai',
    'security camera installation UAE',
    'IP CCTV Dubai',
    'Hikvision installer Dubai',
    'Dahua CCTV UAE',
    'CCTV camera Dubai',
    '4K CCTV installation Dubai',
    'CCTV system Dubai',
    'CCTV installation company Dubai',
    'best CCTV company Dubai',
    'SIRA CCTV approval Dubai',
    'CCTV installation villa Dubai',
    'CCTV office Dubai',
    'CCTV installation Downtown Dubai',
    'CCTV installation Dubai Marina',
    'CCTV installation Business Bay',
    'dome camera installation Dubai',
    'PTZ camera Dubai',
    'ANPR camera Dubai',
    'CCTV maintenance Dubai',
    'CCTV cost Dubai',
  ],
  alternates: { canonical: `${BASE}/services/cctv-installation-dubai` },
  openGraph: {
    title: 'CCTV Installation in Dubai – SIRA Approved',
    description: 'SIRA-approved CCTV installation in Dubai. HD, 4K & IP cameras, NVR systems, remote monitoring. Free site survey.',
    url: `${BASE}/services/cctv-installation-dubai`,
    images: [{ url: '/images/projects/cctv/cctv-10.jpg', width: 1200, height: 630, alt: 'CCTV Installation Dubai' }],
  },
}

const features = [
  'SIRA & Dubai Civil Defence approved',
  'HD, 4K & thermal IP cameras',
  'Hikvision & Dahua certified installers',
  'Remote monitoring via mobile app',
  'AI-powered motion detection',
  'Cloud & NVR storage solutions',
  'Integration with access control',
  '24/7 technical support',
]

const processSteps = [
  { step: '01', title: 'Free Site Survey',  desc: 'Our SIRA-certified engineer surveys your premises and designs the optimal camera layout.' },
  { step: '02', title: 'Technical Design',  desc: 'We produce a detailed design, BOQ, and SIRA-compliant technical drawings for approval.' },
  { step: '03', title: 'Installation',      desc: 'Certified technicians install all cameras, cabling, DVR/NVR, and network infrastructure.' },
  { step: '04', title: 'Commissioning',     desc: 'Full system test, remote access setup, staff training, and SIRA submission support.' },
]

const cameraTypes = [
  {
    type: 'Dome Camera',
    icon: '⬤',
    desc: 'The most widely used camera in Dubai — ceiling-mounted, vandal-resistant, and discreet. Ideal for indoor areas like offices, hotel lobbies, and apartment corridors. Available in HD, 4K, and fisheye variants.',
    use: 'Offices, hotels, corridors, retail',
  },
  {
    type: 'Bullet Camera',
    icon: '▶',
    desc: 'Long-range outdoor cameras for car parks, perimeter walls, and building facades. Excellent for low-light environments with built-in IR night vision up to 100m. Deterrent effect due to visible housing.',
    use: 'Perimeters, car parks, warehouses',
  },
  {
    type: 'PTZ Camera',
    icon: '↺',
    desc: 'Pan-Tilt-Zoom cameras offer 360° coverage and can track moving subjects. Controlled remotely via software or joystick. Used in large open areas, stadiums, and critical infrastructure in Dubai.',
    use: 'Large open areas, stadiums, ports',
  },
  {
    type: 'ANPR Camera',
    icon: '🔢',
    desc: 'Automatic Number Plate Recognition cameras integrated with gate barriers and parking systems. Reads plates at up to 120km/h. SIRA requires an approved ANPR system at some sites, such as schools and villa compounds.',
    use: 'Gate barriers, car parks, border control',
  },
  {
    type: 'Fisheye / 360° Camera',
    icon: '◎',
    desc: 'Single camera covers an entire room with zero blind spots. One fisheye can replace 4–6 conventional cameras, reducing cabling costs. De-warping software provides multiple virtual camera views.',
    use: 'Open-plan offices, retail floors',
  },
  {
    type: 'Thermal Camera',
    icon: '🌡',
    desc: 'Detects heat signatures in complete darkness, fog, or smoke — invisible to conventional cameras. Used for perimeter protection in high-security facilities and critical infrastructure across the UAE.',
    use: 'High-security perimeters, critical assets',
  },
]

const pricingData = [
  { type: 'Studio / 1BR Apartment', cameras: '2–3', price: 'AED 1,500 – 3,000' },
  { type: '2–3BR Villa / Townhouse', cameras: '4–8', price: 'AED 3,500 – 8,000' },
  { type: 'Large Villa (5+ BR)', cameras: '8–16', price: 'AED 8,000 – 20,000' },
  { type: 'Small Office / Retail Shop', cameras: '4–8', price: 'AED 4,000 – 10,000' },
  { type: 'Commercial Building / Warehouse', cameras: '16–32+', price: 'AED 20,000 – 50,000+' },
]

const areas: { name: string; slug?: string }[] = [
  { name: 'Downtown Dubai',       slug: 'downtown-dubai' },
  { name: 'Dubai Marina',         slug: 'dubai-marina' },
  { name: 'Business Bay',         slug: 'business-bay' },
  { name: 'DIFC' },
  { name: 'JBR',                  slug: 'jbr' },
  { name: 'Palm Jumeirah',        slug: 'palm-jumeirah' },
  { name: 'Jumeirah',             slug: 'jumeirah' },
  { name: 'Al Quoz',              slug: 'al-quoz' },
  { name: 'Deira',                slug: 'deira' },
  { name: 'Bur Dubai',            slug: 'bur-dubai' },
  { name: 'Al Barsha',            slug: 'al-barsha' },
  { name: 'Mirdif',               slug: 'mirdif' },
  { name: 'Dubai Silicon Oasis',  slug: 'silicon-oasis' },
  { name: 'Dubai South' },
  { name: 'Jebel Ali',            slug: 'jebel-ali' },
  { name: 'International City',   slug: 'international-city' },
  { name: 'Discovery Gardens',    slug: 'discovery-gardens' },
  { name: 'Motor City',           slug: 'motor-city' },
  { name: 'JVC',                  slug: 'jvc' },
  { name: 'Dubai Hills',          slug: 'dubai-hills' },
]

const faqs = [
  { q: 'Do you provide SIRA-approved CCTV systems?', a: 'Yes. Mideatek is a SIRA-approved company, and we design systems to the SIRA requirements for your type of premises. We prepare the drawings and documents and handle the SIRA submission. SIRA certification has its own cost per project, so it is quoted separately.' },
  { q: 'How many CCTV cameras do I need for my property?', a: 'The number depends on your property size, layout, and security requirements. A typical villa needs 6–12 cameras, while commercial properties may need 20 or more. Our free site survey determines the optimal number and placement.' },
  { q: 'What CCTV brands do you install in Dubai?', a: 'We supply and install Hikvision, Dahua, Bosch, Axis, Uniview, and other leading brands. We recommend the best solution for your budget and requirements, with full warranty support.' },
  { q: 'How long does CCTV installation take in Dubai?', a: 'A typical 8–16 camera system takes 1–2 days. Larger commercial CCTV projects are carefully planned and executed to minimise disruption to your operations.' },
  { q: 'What is the cost of CCTV installation in Dubai?', a: 'CCTV installation prices in Dubai range from AED 1,500 for a basic home system to AED 50,000+ for large commercial projects. Key factors include number of cameras, resolution (HD, 4K), NVR storage, cabling runs, and SIRA approval fees. We provide free site surveys and itemised quotations.' },
  { q: 'Do you offer CCTV maintenance and support in Dubai?', a: 'Yes. We offer 24/7 technical support and scheduled maintenance contracts (AMC) to keep your CCTV system operating at peak performance. Our AMC contracts include preventive maintenance visits, camera cleaning, firmware updates, and priority response.' },
  { q: 'Can I view my CCTV cameras remotely on my phone?', a: 'Yes. All our CCTV systems include remote monitoring via mobile app (Hikvision iVMS-4500, Dahua DMSS, or brand-specific apps). You can view live and recorded footage from anywhere in the world with an internet connection.' },
  { q: 'What is the difference between DVR and NVR in Dubai?', a: 'A DVR (Digital Video Recorder) works with older analog CCTV cameras, while an NVR (Network Video Recorder) connects to modern IP cameras over your network. We recommend NVR-based IP systems for all new installations in Dubai as they offer higher resolution, better scalability, and easier remote access.' },
  { q: 'How long is CCTV footage stored in Dubai?', a: 'SIRA requires regulated premises in Dubai to keep footage for at least 31 days. Some activities need longer: 75 days for ATM cameras and 90 days for self-storage facilities. We size your NVR storage accordingly — typically 2TB to 8TB depending on camera count and resolution.' },
  { q: 'Do you install CCTV in apartments and residential buildings?', a: 'Yes. We install CCTV for individual apartments, villas, townhouses, and entire residential buildings. For buildings with multiple units, we design systems with dedicated security rooms, digital recording, and management access for building security staff.' },
  { q: 'What areas in Dubai do you cover for CCTV installation?', a: 'We cover all areas of Dubai including Downtown Dubai, Dubai Marina, Business Bay, DIFC, JBR, Palm Jumeirah, Jumeirah, Al Quoz, Deira, Bur Dubai, Al Barsha, Mirdif, and all other communities. We also work across the UAE.' },
  { q: 'Is CCTV installation mandatory in Dubai?', a: 'It depends on the property. SIRA sets CCTV requirements for certain sectors and buildings, including banks, jewellery shops, hotels, malls, healthcare, restaurants, schools and residential towers. Cameras in your own private home are generally your choice. In every case, the company that installs the system must be licensed by SIRA. Check your licensed activity with SIRA, or ask us during the free site survey.' },
]

const recentJobs = [
  {
    img: '/images/projects/liwa/liwa-ford-stand-dome-camera.jpg',
    title: 'Ford stand, Liwa International Festival',
    place: 'Liwa, Abu Dhabi · December 2026',
    desc: 'Five 4MP Hikvision dome cameras, an 8-channel NVR with 4 TB storage and a network cabinet with Cat-6 cabling, installed overnight before the festival opened.',
    href: '/cctv-installation-liwa',
  },
  {
    img: '/images/projects/dic/dic-1.jpg',
    title: 'DIC corporate campus',
    place: 'Dubai Investment Centre',
    desc: 'Enterprise CCTV surveillance with SIRA compliance, network infrastructure and access control.',
    href: '/projects',
  },
  {
    img: '/images/projects/atcon/atcon-1.jpg',
    title: 'Atcon commercial ELV project',
    place: 'Dubai',
    desc: 'Complete ELV infrastructure including structured cabling, CCTV and access control for a large commercial complex.',
    href: '/projects',
  },
]

const galleryImages = [
  { src: '/images/projects/cctv/cctv-11.jpg', alt: 'Hikvision dome camera installation Dubai' },
  { src: '/images/projects/cctv/cctv-10.jpg', alt: 'CCTV installation hotel corridor Dubai' },
  { src: '/images/projects/cctv/cctv-3.jpg',  alt: 'PTZ camera outdoor installation UAE' },
  { src: '/images/projects/cctv/cctv-4.jpg',  alt: 'Outdoor Hikvision bullet cameras' },
  { src: '/images/projects/cctv/cctv-6.jpg',  alt: 'Indoor dome camera ceiling installation' },
  { src: '/images/projects/cctv/cctv-9.jpg',  alt: 'Dome camera installation villa Dubai' },
]

const brandComparison = [
  { brand: 'Hikvision', tier: 'Premium', best: 'Commercial buildings, SIRA projects', colorVu: '✓', ai: '✓', anpr: '✓', fourK: '✓', notes: 'Global #1 brand. Most widely SIRA-accepted in Dubai.' },
  { brand: 'Dahua', tier: 'Professional', best: 'Villas, offices, warehouses', colorVu: '✓', ai: '✓', anpr: '✓', fourK: '✓', notes: 'Excellent colour-night cameras. Strong value for residential.' },
  { brand: 'Uniview', tier: 'Professional', best: 'Mid-range commercial', colorVu: '✓', ai: '✓', anpr: '✗', fourK: '✓', notes: 'OEM technology from the original Hikvision engineers.' },
  { brand: 'Axis', tier: 'Enterprise', best: 'Critical infrastructure, embassies', colorVu: '✗', ai: '✓', anpr: '✓', fourK: '✓', notes: 'Swedish engineering. Premium price, highest build quality.' },
  { brand: 'Bosch', tier: 'Enterprise', best: 'Hotels, government, hospitals', colorVu: '✗', ai: '✓', anpr: '✓', fourK: '✓', notes: 'German precision. Preferred for healthcare and government.' },
]

const propertyTypes = [
  {
    icon: HomeIcon,
    title: 'Residential CCTV Installation Dubai',
    href: '/home-cctv-dubai',
    desc: 'Villas, townhouses, apartments — mobile app viewing, clean concealed wiring, aesthetic dome cameras. Family safety focused. Help with building NOC documents.',
    cta: 'Villa & Home CCTV →',
    highlights: ['2–16 cameras', 'Mobile remote access', 'Clean cable runs', 'Wired & wireless options'],
  },
  {
    icon: Building2,
    title: 'Commercial CCTV Installation Dubai',
    href: '/commercial-cctv-dubai',
    desc: 'Offices, retail, restaurants, hotels — SIRA application handled, access control integration, POS camera sync, 31–90 day recording.',
    cta: 'Commercial CCTV →',
    highlights: ['SIRA application handled', 'Free zone permit support', '31–90 day recording', 'Enterprise NVR systems'],
  },
  {
    icon: Factory,
    title: 'Industrial CCTV Installation Dubai',
    href: '/cctv-installation-al-quoz',
    desc: 'Warehouses, factories, JAFZA facilities — high-channel NVRs, wide-angle 4K cameras, long-range bullet cameras, perimeter protection, ANPR at vehicle entries.',
    cta: 'Industrial CCTV →',
    highlights: ['32–128 channel systems', 'Long-range IR cameras', 'Perimeter protection', 'JAFZA compliant'],
  },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',     item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
    { '@type': 'ListItem', position: 3, name: 'CCTV Installation Dubai', item: `${BASE}/services/cctv-installation-dubai` },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE}/services/cctv-installation-dubai#service`,
  name: 'CCTV Installation Dubai',
  alternateName: ['CCTV Camera Installation Dubai', 'SIRA Approved CCTV Dubai', 'Security Camera Installation UAE'],
  description: 'Professional SIRA-approved CCTV installation in Dubai for homes, villas, offices, warehouses, and commercial properties. We supply and install Hikvision, Dahua, Bosch, and Axis IP cameras, DVR/NVR systems, and remote monitoring solutions.',
  provider: {
    '@type': 'LocalBusiness',
    '@id': `${BASE}/#business`,
    name: 'CCTV Dubai — by Mideatek',
  },
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'AdministrativeArea', name: 'UAE' },
  ],
  serviceType: 'CCTV Installation',
  category: 'Security Systems',
  url: `${BASE}/services/cctv-installation-dubai`,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'CCTV Installation Services Dubai',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'HD CCTV Installation Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '4K IP Camera Installation Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'PTZ Camera Installation UAE' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NVR DVR System Setup Dubai' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SIRA CCTV Compliance Dubai' } },
    ],
  },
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

export default function CCTVPage() {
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
            <span style={{ color: '#0F172A' }}>CCTV Installation Dubai</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="badge-red mb-5">
                <Shield size={13} /> SIRA Approved Installation
              </div>
              <h1 className="text-4xl md:text-5xl font-black font-heading leading-tight mb-5" style={{ color: '#0F172A' }}>
                CCTV Installation Dubai — SIRA Approved
              </h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Professional CCTV surveillance systems for homes, offices, villas, warehouses, and commercial properties across Dubai and the UAE. Systems designed to SIRA requirements where your premises need them.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+971545566456" className="btn-primary py-4 px-7 text-base justify-center">
                  <Phone size={18} /> Get Free Survey
                </a>
                <a href="#quote" className="btn-outline py-4 px-7 text-base justify-center">
                  Request Quote <ChevronRight size={18} />
                </a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md" id="quote">
              <LeadForm source="cctv-page" title="Get Free CCTV Quote" />
            </div>
          </div>
        </div>
      </section>

      {/* Features + Real photos */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-tag">WHAT WE OFFER</div>
              <h2 className="section-title mb-6">Complete CCTV Solutions for Dubai & UAE</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Mideatek delivers end-to-end CCTV surveillance solutions that are fully compliant with SIRA requirements and Dubai Civil Defence regulations. From a single camera to large multi-building networks, we design, supply, install, and maintain every system.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ value: 'Free', label: 'Site Survey' }, { value: '2014', label: 'In the UAE since' }, { value: '24/7', label: 'Support' }].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-4 text-center border border-gray-200">
                    <div className="text-2xl font-black font-heading" style={{ color: '#1B3F7C' }}>{s.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="/images/projects/cctv/cctv-10.jpg"
                alt="CCTV Installation Dubai by Mideatek — SIRA Approved"
                className="rounded-2xl w-full object-cover h-80 mb-4 shadow-md" />
              <div className="grid grid-cols-3 gap-3">
                <img src="/images/projects/cctv/cctv-1.jpg"  alt="Hikvision dome camera installation Dubai" className="rounded-xl w-full h-24 object-cover" />
                <img src="/images/projects/cctv/cctv-3.jpg"  alt="PTZ camera outdoor installation UAE"      className="rounded-xl w-full h-24 object-cover" />
                <img src="/images/projects/cctv/cctv-11.jpg" alt="Dual dome CCTV camera Dubai"              className="rounded-xl w-full h-24 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Camera Types */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">CAMERA TYPES</div>
            <h2 className="section-title mb-4">CCTV Camera Types We Install in Dubai</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Every property has different security requirements. We select the right camera type for each location during the free site survey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cameraTypes.map((c) => (
              <div key={c.type} className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl" style={{ background: '#EFF6FF' }}>
                  {c.icon}
                </div>
                <h3 className="font-bold font-heading text-lg mb-2" style={{ color: '#0F172A' }}>{c.type}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{c.desc}</p>
                <div className="text-xs font-medium px-3 py-1 rounded-full inline-block" style={{ background: '#EFF6FF', color: '#1B3F7C' }}>
                  Best for: {c.use}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">BY PROPERTY TYPE</div>
            <h2 className="section-title mb-4">CCTV Installation for Every Property in Dubai</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Different properties have different security requirements. We design each system around your specific property type, usage, and SIRA compliance needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {propertyTypes.map((pt) => {
              const Icon = pt.icon
              return (
                <div key={pt.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 flex-shrink-0" style={{ background: '#EFF6FF' }}>
                    <Icon size={22} style={{ color: '#1B3F7C' }} />
                  </div>
                  <h3 className="font-bold font-heading text-lg mb-3" style={{ color: '#0F172A' }}>{pt.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{pt.desc}</p>
                  <ul className="space-y-1.5 mb-5">
                    {pt.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle size={13} className="text-green-500 flex-shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                  <Link href={pt.href} className="text-sm font-semibold hover:underline" style={{ color: '#1B3F7C' }}>
                    {pt.cta}
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">REAL INSTALLATIONS</div>
            <h2 className="section-title mb-4">Our CCTV Work in Dubai</h2>
            <p className="section-subtitle max-w-xl mx-auto">Real photos from our CCTV installations across Dubai — hotels, offices, villas, and commercial properties.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div key={img.src} className="relative overflow-hidden rounded-2xl group aspect-[4/3]">
                <img src={img.src} alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent jobs */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">RECENT JOBS</div>
            <h2 className="section-title mb-4">Recent CCTV Installations by Mideatek</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentJobs.map((j) => (
              <Link key={j.title} href={j.href} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:border-blue-200 transition-colors flex flex-col">
                <img src={j.img} alt={`${j.title} CCTV installation`} className="w-full h-48 object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="font-bold font-heading mb-1" style={{ color: '#0F172A' }}>{j.title}</h3>
                  <div className="text-xs font-medium mb-3" style={{ color: '#1B3F7C' }}>{j.place}</div>
                  <p className="text-gray-500 text-sm leading-relaxed">{j.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/projects" className="text-sm font-semibold inline-flex items-center gap-1.5" style={{ color: '#1B3F7C' }}>
              See all projects <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">PRICING GUIDE</div>
            <h2 className="section-title mb-4">CCTV &amp; Security Camera Installation Cost in Dubai (2026)</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Transparent pricing guide. Exact cost depends on camera count, resolution, cable runs, and SIRA approval — our free site survey gives you a precise itemised quote. See the full <Link href="/cctv-installation-price-dubai" className="text-blue-700 font-semibold hover:underline">CCTV installation price guide</Link>.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1B3F7C' }}>
                  <th className="px-6 py-4 text-left text-white font-semibold">Property Type</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">Cameras</th>
                  <th className="px-6 py-4 text-left text-white font-semibold">Estimated Cost (AED)</th>
                </tr>
              </thead>
              <tbody>
                {pricingData.map((row, i) => (
                  <tr key={row.type} style={{ background: i % 2 === 0 ? '#F8FAFC' : 'white' }}>
                    <td className="px-6 py-4 font-medium" style={{ color: '#0F172A' }}>{row.type}</td>
                    <td className="px-6 py-4 text-gray-500">{row.cameras}</td>
                    <td className="px-6 py-4 font-semibold" style={{ color: '#1B3F7C' }}>{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">Prices include supply, installation, recorder and cabling. Where your premises need SIRA certification, it is quoted separately. VAT may apply. More detail in our <Link href="/cctv-installation-price-dubai" className="text-blue-700 font-semibold hover:underline">CCTV price guide</Link>.</p>
          <div className="text-center mt-6">
            <a href="tel:+971545566456" className="btn-primary py-4 px-8 text-base inline-flex items-center gap-2">
              Get Your Free Quote
            </a>
          </div>
        </div>
      </section>

      {/* Brand Comparison */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">BRANDS WE INSTALL</div>
            <h2 className="section-title mb-4">Hikvision vs Dahua vs Uniview — Which CCTV Brand is Right for Dubai?</h2>
            <p className="section-subtitle max-w-2xl mx-auto">We are a <Link href="/hikvision-cctv-dubai" className="text-blue-700 font-semibold hover:underline">Hikvision Technology Partner</Link> and a <Link href="/dahua-cctv-dubai" className="text-blue-700 font-semibold hover:underline">Dahua certified installer</Link>, and we also supply Uniview, Axis and Bosch. Here is how they compare.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1B3F7C' }}>
                  <th className="px-5 py-4 text-left text-white font-semibold">Brand</th>
                  <th className="px-5 py-4 text-left text-white font-semibold">Tier</th>
                  <th className="px-5 py-4 text-left text-white font-semibold">Best For</th>
                  <th className="px-5 py-4 text-center text-white font-semibold">Colour Night</th>
                  <th className="px-5 py-4 text-center text-white font-semibold">AI Detection</th>
                  <th className="px-5 py-4 text-center text-white font-semibold">4K</th>
                  <th className="px-5 py-4 text-left text-white font-semibold hidden lg:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {brandComparison.map((b, i) => (
                  <tr key={b.brand} style={{ background: i % 2 === 0 ? '#F8FAFC' : 'white' }}>
                    <td className="px-5 py-4 font-bold" style={{ color: '#1B3F7C' }}>{b.brand}</td>
                    <td className="px-5 py-4 text-gray-600">{b.tier}</td>
                    <td className="px-5 py-4 text-gray-600">{b.best}</td>
                    <td className="px-5 py-4 text-center">{b.colorVu === '✓' ? <span className="text-green-600 font-bold">✓</span> : <span className="text-gray-300">✗</span>}</td>
                    <td className="px-5 py-4 text-center">{b.ai === '✓' ? <span className="text-green-600 font-bold">✓</span> : <span className="text-gray-300">✗</span>}</td>
                    <td className="px-5 py-4 text-center">{b.fourK === '✓' ? <span className="text-green-600 font-bold">✓</span> : <span className="text-gray-300">✗</span>}</td>
                    <td className="px-5 py-4 text-gray-500 text-xs hidden lg:table-cell">{b.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">Our free site survey includes brand recommendation based on your property type, budget, and SIRA requirements.</p>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="section-tag">HOW WE WORK</div>
            <h2 className="section-title mb-4">Our CCTV Installation Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 text-center border border-gray-200 shadow-sm">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-4"
                  style={{ background: '#1B3F7C' }}>{s.step}</div>
                <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Served */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">COVERAGE</div>
            <h2 className="section-title mb-4">CCTV Installation Across All Dubai Areas</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Our SIRA-approved engineers provide CCTV installation across every community in Dubai. Same-day site surveys available.</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            {areas.map((area) =>
              area.slug ? (
                <Link key={area.name} href={`/cctv-installation-${area.slug}`}
                  className="px-4 py-2 rounded-full text-sm font-medium border border-gray-200 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                  style={{ color: '#1B3F7C' }}>
                  {area.name}
                </Link>
              ) : (
                <span key={area.name} className="px-4 py-2 rounded-full text-sm font-medium border border-gray-200 bg-gray-50" style={{ color: '#1B3F7C' }}>
                  {area.name}
                </span>
              )
            )}
          </div>
          <div className="text-center mb-8">
            <Link href="/areas" className="text-sm font-semibold inline-flex items-center gap-1.5 hover:gap-2 transition-all" style={{ color: '#1B3F7C' }}>
              View all 41 Dubai areas we serve <ChevronRight size={15} />
            </Link>
            <p className="text-gray-500 text-sm mt-3">
              Outside Dubai we also install in <Link href="/cctv-installation-sharjah" className="text-blue-700 font-semibold hover:underline">Sharjah</Link>, Ajman, Ras Al Khaimah, Fujairah and <Link href="/cctv-installation-liwa" className="text-blue-700 font-semibold hover:underline">Liwa</Link>.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-bold font-heading mb-2" style={{ color: '#1B3F7C' }}>CCTV Installation Downtown Dubai</h3>
              <p className="text-gray-600 text-sm">Serving Burj Khalifa, Dubai Mall, and all Downtown towers. SIRA-compliant systems for residential and commercial properties.</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-bold font-heading mb-2" style={{ color: '#1B3F7C' }}>CCTV Installation Dubai Marina</h3>
              <p className="text-gray-600 text-sm">Apartments, JBR, and Marina Walk coverage. Discrete dome cameras for high-rise buildings, car parks, and lobby areas.</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-bold font-heading mb-2" style={{ color: '#1B3F7C' }}>CCTV Installation Business Bay & DIFC</h3>
              <p className="text-gray-600 text-sm">Enterprise-grade IP CCTV for offices, banks, and commercial towers. Full SIRA and DCD compliance. NVR systems with 31–90 day recording.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — structured for Google AI Overview + featured snippets */}
      <section className="section-pad bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <div className="section-tag">FAQ</div>
            <h2 className="section-title mb-4">CCTV Installation Dubai — Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold mb-2" style={{ color: '#0F172A' }}>{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-sm text-center mt-8">
            Read more: <Link href="/blog/ip-camera-vs-analog-cctv-dubai-guide-2025" className="text-blue-700 font-semibold hover:underline">CCTV camera or IP camera</Link> and <Link href="/blog/cctv-without-internet-or-power-dubai" className="text-blue-700 font-semibold hover:underline">CCTV without internet or power</Link>.
          </p>
        </div>
      </section>

      <RelatedServices exclude="/services/cctv-installation-dubai" title="Other Security Services We Offer" />

      <CTASection title="Need CCTV Installation in Dubai?" subtitle="Contact Mideatek for SIRA-approved CCTV systems with professional installation and ongoing support." />
    </>
  )
}
