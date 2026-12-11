import Link from 'next/link'
import {
  Baby, Users, Smartphone, Moon, BellRing, Cloud, Shield, Camera, Lock, Wrench,
  Clock, Store, Warehouse, Utensils, GraduationCap, Building2, Video, Eye, Wifi,
  HardDrive, CheckCircle, Volume2, Monitor, Settings, AlertTriangle, Truck,
  Phone, ChevronRight,
  type LucideIcon,
} from 'lucide-react'
import LeadForm from '@/components/shared/LeadForm'
import CTASection from '@/components/shared/CTASection'
import type { LandingPage, IconKey } from '@/lib/landing-pages'

const BASE = 'https://www.cctvdubai.me'
const PHONE = '+971 54 556 6456'

const ICONS: Record<IconKey, LucideIcon> = {
  baby: Baby, users: Users, phone: Smartphone, moon: Moon, bell: BellRing,
  cloud: Cloud, shield: Shield, camera: Camera, lock: Lock, wrench: Wrench,
  clock: Clock, store: Store, warehouse: Warehouse, utensils: Utensils,
  school: GraduationCap, office: Building2, video: Video, eye: Eye, wifi: Wifi,
  disk: HardDrive, check: CheckCircle, audio: Volume2, monitor: Monitor,
  settings: Settings, alert: AlertTriangle, truck: Truck,
}

export default function SeoLandingPage({ page }: { page: LandingPage }) {
  const url = `${BASE}/${page.slug}`
  const area = page.area ?? 'Dubai'

  // Schema built only from facts on the page — no invented ratings or reviews.
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.serviceName,
    description: page.description,
    url,
    serviceType: page.serviceName,
    provider: { '@type': 'LocalBusiness', name: 'CCTV Dubai — by Mideatek', '@id': `${BASE}/#business`, telephone: '+971545566456', url: BASE },
    areaServed: area === 'Dubai'
      ? { '@type': 'City', name: 'Dubai', sameAs: 'https://www.wikidata.org/wiki/Q612' }
      : { '@type': 'City', name: area },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: page.h1, item: url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-white dot-grid">
        <div className="container-custom">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-5">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-600 font-medium">{page.h1}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="section-tag">{page.heroTag ?? (area === 'Dubai' ? 'SIRA APPROVED · DUBAI' : `SERVING ${area.toUpperCase()}`)}</div>
              <h1 className="section-title mb-5">{page.h1}</h1>
              <p className="section-subtitle mb-8">{page.intro}</p>

              <div className="flex flex-wrap gap-3">
                <a href="tel:+971545566456" className="btn-primary">
                  <Phone size={17} /> Call {PHONE}
                </a>
                <Link href="/contact" className="btn-outline">Book a free survey</Link>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-sm text-gray-500">
                {(page.badges ?? ['SIRA approved', 'Free site survey', '10+ years in Dubai', '2-year warranty']).map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle size={14} className="text-green-600 flex-shrink-0" /> {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <LeadForm source={page.slug} title={page.formTitle} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section className="section-pad bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="section-tag">WHAT YOU GET</div>
            <h2 className="section-title">What you get with your {page.h1.replace(/ in (Dubai|Sharjah|Liwa).*$/, '')}</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {page.features.map((f) => {
              const Icon = ICONS[f.icon]
              return (
                <div key={f.title}
                  className="flex gap-3.5 p-5 rounded-xl bg-white border border-gray-200 hover:border-blue-200 transition-all duration-200"
                  style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1" style={{ color: '#0F172A' }}>{f.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Real job photos (optional) ─────────────────────────── */}
      {page.gallery && (
        <section className="section-pad bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="section-tag">RECENT PROJECT</div>
              <h2 className="section-title mb-3">{page.gallery.heading}</h2>
              <p className="section-subtitle">{page.gallery.intro}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {page.gallery.photos.map((ph) => (
                <figure key={ph.src} className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                  <img src={ph.src} alt={ph.alt} width={1600} height={720} loading="lazy" decoding="async"
                    className="w-full h-44 object-cover" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Price ranges (optional) ───────────────────────────── */}
      {page.priceTable && (
        <section className="section-pad bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="section-tag">PRICES</div>
              <h2 className="section-title mb-3">{page.priceTable.heading}</h2>
              <p className="section-subtitle">{page.priceTable.intro}</p>
            </div>
            <div className="max-w-3xl mx-auto overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {page.priceTable.columns.map((c) => (
                      <th key={c} scope="col" className="text-left font-bold px-4 py-3" style={{ color: '#0F172A' }}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.priceTable.rows.map((r) => (
                    <tr key={r[0]} className="border-t border-gray-100">
                      {r.map((cell, i) => (
                        <td key={i} className={i === r.length - 1 ? 'px-4 py-3 font-semibold text-blue-700' : 'px-4 py-3 text-gray-600'}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-3xl mx-auto text-xs text-gray-400 mt-3">{page.priceTable.note}</p>
          </div>
        </section>
      )}

      {/* ── How we do it ─────────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="section-tag">HOW WE DO IT</div>
              <h2 className="section-title mb-6">What the installation covers</h2>
              <div className="space-y-4">
                {page.covered.map((c) => (
                  <div key={c.title} className="flex gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={13} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-1" style={{ color: '#0F172A' }}>{c.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-2xl bg-white p-6 md:p-8"
              style={{ border: '1px solid #E2E8F0', boxShadow: '0 8px 40px rgba(37,99,235,0.08)' }}>
              <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">
                Related pages
              </div>
              <div className="space-y-1">
                {page.related.map((r) => (
                  <Link key={r.href} href={r.href}
                    className="flex items-center justify-between gap-3 py-3 px-4 rounded-xl text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-transparent hover:border-blue-100">
                    {r.label}
                    <ChevronRight size={15} className="flex-shrink-0 opacity-50" />
                  </Link>
                ))}
              </div>

              {page.relatedBlog && (
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <div className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">
                    Read more
                  </div>
                  <Link href={page.relatedBlog.href}
                    className="flex items-start gap-2.5 text-sm font-semibold text-blue-700 hover:text-blue-800">
                    <ChevronRight size={15} className="flex-shrink-0 mt-0.5" />
                    {page.relatedBlog.label}
                  </Link>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-gray-100">
                <a href="tel:+971545566456" className="btn-primary w-full justify-center">
                  <Phone size={17} /> {PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────────── */}
      <section className="section-pad bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="section-tag">QUESTIONS</div>
            <h2 className="section-title">{page.h1}: common questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q}
                className="group rounded-xl bg-white border border-gray-200 p-5"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer font-bold text-base list-none" style={{ color: '#0F172A' }}>
                  {f.q}
                  <ChevronRight size={17} className="flex-shrink-0 text-blue-700 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-gray-500 text-sm leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={page.ctaTitle} subtitle={page.ctaSubtitle} />
    </>
  )
}
