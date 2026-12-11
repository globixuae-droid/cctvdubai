import type { Metadata } from 'next'
import { Lock, CheckCircle, Phone, ChevronRight, Fingerprint, ScanFace, CreditCard, Smartphone, Car, Flame } from 'lucide-react'
import Image from 'next/image'
import LeadForm from '@/components/shared/LeadForm'
import CTASection from '@/components/shared/CTASection'
import RelatedServices from '@/components/shared/RelatedServices'
import Link from 'next/link'

const BASE = 'https://www.cctvdubai.me'

export const metadata: Metadata = {
  title: 'Biometric & Door Access Control System Dubai',
  description: 'Door access control systems in Dubai: fingerprint, face, card and mobile readers for offices, buildings and villas. Supply, install and support. Free survey.',
  keywords: [
    'access control Dubai',
    'access control system Dubai',
    'door access control system Dubai',
    'access control system supplier Dubai',
    'access control companies Dubai',
    'access control system UAE',
    'biometric access control Dubai',
    'RFID access control UAE',
    'door access system Dubai',
    'facial recognition access Dubai',
    'time attendance Dubai',
    'fingerprint door access UAE',
    'smart door lock Dubai',
    'visitor management Dubai',
    'multi-door access control UAE',
    'hotel access control Dubai',
    'access control installation Dubai',
    'card reader access control UAE',
    'ZKTeco Dubai',
    'Hikvision access control Dubai',
    'office access control Dubai',
    'SIRA access control Dubai',
  ],
  alternates: { canonical: `${BASE}/services/access-control-systems` },
  openGraph: {
    title: 'Biometric & Door Access Control System Dubai',
    description: 'Fingerprint, face, card and mobile door access control for offices, buildings and villas in Dubai. Supply, installation and support. Free site survey.',
    url: `${BASE}/services/access-control-systems`,
    images: [{ url: '/images/access-control/access-control-1.jpg', width: 1200, height: 630, alt: 'Access Control System Installation Dubai' }],
  },
}

const features = [
  'Biometric fingerprint readers',
  'RFID & proximity card systems',
  'Facial recognition technology',
  'Mobile phone access via app',
  'Time & attendance integration',
  'Multi-door & floor control',
  'Remote management platform',
  'Visitor management system',
]

const systemTypes = [
  { title: 'Office Access Control', desc: 'Main entrance, server room, finance and HR doors on one system, with staff attendance reports and visitor passes.' },
  { title: 'Residential Buildings & Compounds', desc: 'Lobby, car park, gym and roof doors for tenants, with a dashboard for the building manager and video intercom at the entrance.' },
  { title: 'Villas', desc: 'Main gate, front door and staff entrance on fingerprint, card or phone, so there are no keys to copy or replace.' },
  { title: 'Warehouses & Industrial Sites', desc: 'Loading bays, stores and restricted areas with heavy-duty readers, plus vehicle access at the gate.' },
  { title: 'Hotels & Hospitality', desc: 'RFID guest room locks, staff-only areas and back-of-house doors with master card management.' },
]

const methods = [
  { icon: CreditCard,  name: 'Card / RFID fob',            best: 'Offices and buildings with many users', cost: '1,500 – 3,500', note: 'Fast and cheap. Cards can be lent to someone else, so add a PIN for sensitive rooms.' },
  { icon: Fingerprint, name: 'Fingerprint (biometric)',    best: 'Offices, server rooms, HR and stores',  cost: '2,500 – 5,000', note: 'Nothing to lose or share. Every entry is tied to a named person, so it doubles as attendance.' },
  { icon: ScanFace,    name: 'Face recognition',           best: 'Busy entrances, staff doors, data rooms', cost: '3,500 – 7,000', note: 'Hands-free and quick. Choose a model rated for outdoor light if the reader faces the sun.' },
  { icon: Smartphone,  name: 'Mobile phone (Bluetooth / NFC)', best: 'Co-working, smart buildings, villas', cost: '2,000 – 4,500', note: 'The phone is the key. Easy to add and remove users remotely.' },
  { icon: Car,         name: 'Long-range card reader',     best: 'Car park and compound gates',            cost: 'On survey',     note: 'Reads a tag on the windscreen from a distance and opens the barrier without stopping.' },
]

const steps = [
  { step: '01', title: 'Free site survey',   desc: 'We walk every door with you, check the door type, frame and power, and agree who needs access where.' },
  { step: '02', title: 'Design & quote',     desc: 'A door-by-door schedule with reader, lock and controller for each door, and a fixed itemised quote.' },
  { step: '03', title: 'Installation',       desc: 'Cabling, locks, readers and controllers fitted and labelled, linked to the fire alarm and CCTV where needed.' },
  { step: '04', title: 'Handover & support', desc: 'Users enrolled, software set up, your admin trained, and a maintenance contract if you want one.' },
]

const faqs = [
  { q: 'What access control systems do you install in Dubai?', a: 'We install biometric (fingerprint and facial recognition), RFID card, PIN, and mobile app-based access control systems from leading brands including Hikvision, ZKTeco, Suprema, and HID for offices, hotels, villas, and warehouses across Dubai.' },
  { q: 'Can access control integrate with CCTV in Dubai?', a: 'Yes. We integrate access control with CCTV systems to create a complete security ecosystem — every door opening event can trigger CCTV recording and alert notifications, giving you a full audit trail.' },
  { q: 'Do you provide time and attendance systems in Dubai?', a: 'Yes. Our biometric access control systems include time and attendance functionality, generating detailed reports for payroll and HR compliance. Data can integrate with leading HR software systems used in the UAE.' },
  { q: 'How many doors can one access control system manage?', a: 'Our systems can manage from a single door up to thousands of doors across multiple sites. Multi-door and multi-site systems are centrally managed from one software platform, with real-time monitoring and remote access.' },
  { q: 'What is the best access control system for an office in Dubai?', a: 'For most Dubai offices we recommend fingerprint or face readers on the main entrance with time attendance, and card plus PIN on rooms such as the server room. This gives a named record of every entry without cards being shared. The right mix depends on how many staff and doors you have, which we confirm at the free survey.' },
  { q: 'How much does an access control system cost in Dubai?', a: 'As a guide, one card or PIN door costs about AED 1,500 – 3,500 installed, a fingerprint door about AED 2,500 – 5,000 and a face recognition door about AED 3,500 – 7,000. On multi-door systems the cost per door is usually AED 1,200 – 3,000. Software, CCTV integration and difficult cable runs add to this. We give a fixed itemised quote after a free site survey.' },
  { q: 'Is a fingerprint or a card system better?', a: 'Cards are cheaper and quicker for large numbers of users, but they can be lent or lost. Fingerprint and face readers tie each entry to a real person and also give you attendance records. Many sites use biometrics on the main door and cards on internal doors.' },
  { q: 'What happens to the doors during a power cut?', a: 'Magnetic locks release when power is lost, which keeps escape routes safe. We fit a backup battery to the controller so the system keeps working through short power cuts. For doors that must stay locked, such as stores, a fail-secure lock can be used where fire rules allow.' },
  { q: 'Will the doors unlock when the fire alarm goes off?', a: 'They should. Access-controlled doors on escape routes must release when the fire alarm activates, under Dubai Civil Defence rules. We connect the access control system to the building fire alarm panel and test the release at handover.' },
  { q: 'Can you add access control to my existing doors?', a: 'Usually, yes. Wooden, metal, glass and aluminium doors all have suitable locks, such as magnetic locks, electric strikes or drop bolts for frameless glass. We check each door at the survey and tell you if any door needs a change.' },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',     item: BASE },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE}/services` },
    { '@type': 'ListItem', position: 3, name: 'Access Control Systems Dubai', item: `${BASE}/services/access-control-systems` },
  ],
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Access Control Systems Dubai',
  alternateName: ['Biometric Access Control Dubai', 'RFID Door Access UAE', 'Time Attendance Dubai'],
  description: 'Advanced biometric, RFID, and smart access control system installation in Dubai for offices, hotels, warehouses, and residential compounds. Includes time attendance, visitor management, and CCTV integration.',
  provider: { '@type': 'LocalBusiness', '@id': `${BASE}/#business` },
  areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'City', name: 'Sharjah' }, { '@type': 'Country', name: 'United Arab Emirates' }],
  serviceType: 'Access Control Installation',
  url: `${BASE}/services/access-control-systems`,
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

export default function AccessControlPage() {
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
            <span style={{ color: '#0F172A' }}>Access Control Systems</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm font-medium px-4 py-2 rounded-full mb-5">
                <Lock size={14} /> Biometric & Smart Access
              </div>
              <h1 className="text-4xl md:text-5xl font-black font-heading leading-tight mb-5" style={{ color: '#0F172A' }}>
                Access Control Systems in Dubai: Biometric, Card &amp; Door Access
              </h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                We supply, install and support door access control for offices, residential buildings, villas, warehouses and hotels across the UAE: fingerprint, face recognition, card, PIN and mobile readers, with time attendance and CCTV links. Hikvision, ZKTeco, Suprema and HID.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+971545566456" className="btn-primary py-4 px-7 text-base justify-center">
                  <Phone size={18} /> Free Survey
                </a>
                <a href="#quote" className="btn-outline py-4 px-7 text-base justify-center">Get Quote <ChevronRight size={18} /></a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md" id="quote">
              <LeadForm source="access-control-page" title="Get Free Access Control Quote" />
            </div>
          </div>
        </div>
      </section>

      {/* Features + system types */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="section-tag">ACCESS CONTROL</div>
              <h2 className="section-title mb-6">Secure Every Door with Smart Technology</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Our access control systems give you complete visibility and control over who enters your premises, when, and through which doors. Integrate with CCTV, time attendance, and HR systems for a complete security ecosystem.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-green-500 flex-shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {systemTypes.map((s) => (
                <div key={s.title} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:border-blue-200 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center mb-3">
                    <Lock size={16} className="text-blue-700" />
                  </div>
                  <h3 className="font-semibold mb-1" style={{ color: '#0F172A' }}>{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Access methods */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">CHOOSE YOUR READER</div>
            <h2 className="section-title mb-4">Types of Door Access Control in Dubai</h2>
            <p className="section-subtitle max-w-2xl mx-auto">Most sites use a mix: biometrics on the main door, cards or PIN on internal doors, and long-range readers for vehicles. Prices are a guide per door, installed.</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#1B3F7C' }}>
                  <th className="px-5 py-4 text-left text-white font-semibold">Method</th>
                  <th className="px-5 py-4 text-left text-white font-semibold">Best for</th>
                  <th className="px-5 py-4 text-left text-white font-semibold">Guide cost per door (AED)</th>
                  <th className="px-5 py-4 text-left text-white font-semibold hidden md:table-cell">Good to know</th>
                </tr>
              </thead>
              <tbody>
                {methods.map((m, i) => {
                  const Icon = m.icon
                  return (
                    <tr key={m.name} style={{ background: i % 2 === 0 ? '#F8FAFC' : 'white' }}>
                      <td className="px-5 py-4 font-semibold" style={{ color: '#0F172A' }}>
                        <span className="inline-flex items-center gap-2"><Icon size={16} className="flex-shrink-0" style={{ color: '#1B3F7C' }} /> {m.name}</span>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{m.best}</td>
                      <td className="px-5 py-4 font-semibold" style={{ color: '#1B3F7C' }}>{m.cost}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs hidden md:table-cell">{m.note}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            Multi-door systems usually work out at AED 1,200 – 3,000 per door. Full breakdown in our <Link href="/blog/access-control-system-cost-dubai-2026" className="text-blue-700 font-semibold hover:underline">access control cost guide</Link>. VAT may apply.
          </p>
        </div>
      </section>

      {/* Locks, fire alarm, integration */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">DONE PROPERLY</div>
            <h2 className="section-title mb-4">What a Good Access Control Installation Includes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <Lock size={22} style={{ color: '#1B3F7C' }} className="mb-3" />
              <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>The right lock for each door</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Magnetic locks, electric strikes or drop bolts, matched to wooden, metal, aluminium or frameless glass doors, with a door closer and exit button or break-glass on the inside.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <Flame size={22} style={{ color: '#1B3F7C' }} className="mb-3" />
              <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>Fire alarm release</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Doors on escape routes must unlock when the fire alarm goes off. We wire the system to the fire alarm panel, add a backup battery, and test it at handover.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <CheckCircle size={22} style={{ color: '#1B3F7C' }} className="mb-3" />
              <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>Linked to CCTV and intercom</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Every door event can be matched to <Link href="/services/cctv-installation-dubai" className="text-blue-700 hover:underline">CCTV</Link> footage, and visitors can be let in from a <Link href="/services/intercom-systems" className="text-blue-700 hover:underline">video intercom</Link> or phone.</p>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-8 max-w-2xl mx-auto">
            Need staff attendance as well? See <Link href="/biometric-attendance-system-dubai" className="text-blue-700 font-semibold hover:underline">biometric attendance systems</Link>. For vehicle gates, see <Link href="/services/parking-gate-barrier" className="text-blue-700 font-semibold hover:underline">gate barriers and parking access</Link>.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="section-tag">HOW WE WORK</div>
            <h2 className="section-title mb-4">Access Control Installation Process</h2>
            <p className="section-subtitle max-w-2xl mx-auto">We supply and install across the UAE, from a single door to full buildings. A 5–10 door office is usually finished in one working day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-200">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-4" style={{ background: '#1B3F7C' }}>{s.step}</div>
                <h3 className="font-bold font-heading mb-2" style={{ color: '#0F172A' }}>{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo & Video Gallery */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <div className="section-tag">OUR WORK</div>
            <h2 className="section-title mb-4">Access Control Installations in Dubai</h2>
            <p className="section-subtitle max-w-xl mx-auto">Real access control and intercom installations by Mideatek, including gated community access control at Pearl Creek. More on our <Link href="/projects" className="text-blue-700 hover:underline">projects page</Link>.</p>
          </div>

          {/* Row 1: featured wide image + 1 image */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/access-control/access-control-1.jpg" alt="Outdoor intercom system installation Dubai by Mideatek" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/access-control/access-control-2.jpg" alt="Video intercom door phone system Dubai" fill className="object-cover" />
            </div>
          </div>

          {/* Row 2: 3 images */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/access-control/access-control-3.jpg" alt="Access control panel installation Dubai office" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/access-control/access-control-4.jpg" alt="Biometric fingerprint door reader UAE" fill className="object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative">
              <Image src="/images/access-control/access-control-5.jpg" alt="RFID access control system Dubai" fill className="object-cover" />
            </div>
          </div>

          {/* Row 3: 3 videos */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { src: '/videos/access-control/access-control-1.mp4', label: 'Access control installation Dubai' },
              { src: '/videos/access-control/access-control-2.mp4', label: 'Intercom system Dubai' },
              { src: '/videos/access-control/access-control-3.mp4', label: 'Door access system UAE' },
            ].map((v) => (
              <div key={v.src} className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-video relative bg-gray-900">
                <video
                  src={v.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  aria-label={v.label}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <div className="section-tag">FAQ</div>
            <h2 className="section-title mb-4">Access Control Dubai — Frequently Asked Questions</h2>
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

      <RelatedServices exclude="/services/access-control-systems" title="Complete Your Security System" />

      <CTASection title="Secure Your Premises Today" subtitle="Contact Mideatek for a free access control consultation and system design." />
    </>
  )
}
