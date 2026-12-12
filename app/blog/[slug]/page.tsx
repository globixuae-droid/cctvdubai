import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { blogPosts, getBlogPost, getAllSlugs } from '@/lib/blog'
import { BLOG_ANSWERS } from '@/lib/blog-answers'
import { Clock, ChevronRight, Phone, MessageCircle } from 'lucide-react'
import CTASection from '@/components/shared/CTASection'

const BASE = 'https://www.cctvdubai.me'

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

// Short <title> tags (≤ ~49 chars + " | CCTV Dubai") so Google shows them in full.
// The on-page H1 keeps the longer post.title. Year-less where the content is evergreen.
const SEO_TITLES: Record<string, string> = {
  'cctv-installation-cost-dubai-2025':               'CCTV Installation Cost in Dubai – Price Guide',
  'sira-approval-cctv-dubai-guide-2025':             'SIRA CCTV Requirements & Approval in Dubai (2026)',
  'best-cctv-cameras-dubai-villas-homes-2025':       'Best CCTV Cameras for Dubai Villas & Homes',
  'structured-cabling-cat6-fiber-optic-dubai-guide': 'Cat6 vs Cat6A vs Fiber in Dubai: Cost & Uses',
  'gate-barrier-systems-dubai-guide-2025':           'BFT vs FAAC vs CAME Gate Barriers in Dubai',
  'cctv-camera-types-dubai-guide-2025':              'CCTV Camera Types Explained: Dome, Bullet, PTZ',
  'how-to-choose-cctv-company-dubai-2025':           'How to Choose a CCTV Company in Dubai',
  'cctv-maintenance-dubai-amc-contract-guide-2025':  'CCTV Maintenance & AMC Contracts in Dubai',
  'ip-camera-vs-analog-cctv-dubai-guide-2025':       'CCTV Camera vs IP Camera: Which Is Better?',
  'cctv-installation-dubai-marina-2026':             'Dubai Marina CCTV Guide for Apartments & Towers',
  'cctv-installation-jumeirah-village-circle-2026':  'JVC CCTV Guide for Villas, Flats & Retail',
  'cctv-installation-business-bay-dubai-2026':       'Business Bay CCTV Guide for Offices & Towers',
  'villa-cctv-installation-dubai-guide-2026':        'Villa CCTV in Dubai: Cameras, Placement & Cost',
  'warehouse-cctv-installation-dubai-guide-2026':    'Warehouse CCTV Installation in Dubai – Guide',
  'restaurant-cctv-installation-dubai-guide-2026':   'Restaurant CCTV in Dubai – Rules, Costs, Cameras',
  'office-cctv-installation-dubai-guide-2026':       'Office CCTV in Dubai: Rules, Cameras & Cost',
  'access-control-system-cost-dubai-2026':           'Access Control System Cost in Dubai (2026)',
  'gate-barrier-system-dubai-cost-guide-2026':       'Gate Barrier Cost in Dubai – Installation Guide',
  'sira-cctv-requirements-schools-dubai':            'SIRA CCTV Requirements for Dubai Schools (2026)',
  'sharjah-police-cctv-guidelines':                  'Sharjah Police CCTV Guidelines & Approval 2026',
  'cctv-without-internet-or-power-dubai':            'Does CCTV Work Without Internet or Power?',
  'sira-cctv-requirements-pharmacies-dubai': 'SIRA CCTV Requirements for Pharmacies in Dubai',
  'sira-cctv-requirements-clinics-dubai': 'SIRA CCTV Requirements for Clinics in Dubai',
  'sira-cctv-requirements-gyms-dubai': 'SIRA CCTV Requirements for Gyms in Dubai',
  'sira-cctv-requirements-residential-buildings-dubai': 'SIRA CCTV Rules for Residential Buildings',
  'sira-requirements-holiday-homes-dubai': 'SIRA Rules for Holiday Homes: Locks & Cameras',
  'cctv-footage-retention-period-uae': 'How Long Is CCTV Footage Kept in the UAE?',
  'liwa-international-festival-cctv-event-stands': 'Liwa Festival CCTV: Our 2026 Stand Install',
}

const OG_IMAGE_BY_SLUG: Record<string, string> = {
  'liwa-international-festival-cctv-event-stands': '/images/projects/liwa/liwa-technicians-installing-camera.jpg',
}

const OG_IMAGE_BY_CATEGORY: Record<string, string> = {
  'Structured Cabling': '/images/projects/structured-cabling/cabling-7.jpg',
  'Gate Barriers':      '/images/projects/gate-barrier/barrier-2.jpg',
  'Access Control':     '/images/projects/access-control/access-control-1.jpg',
}

function ogImageFor(category: string, slug?: string) {
  if (slug && OG_IMAGE_BY_SLUG[slug]) return OG_IMAGE_BY_SLUG[slug]
  return OG_IMAGE_BY_CATEGORY[category] ?? '/images/projects/cctv/cctv-10.jpg'
}

/** Trim to ≤158 chars, preferring a full sentence, so the snippet isn't cut mid-word. */
function metaDescription(text: string, max = 158) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '))
  if (lastStop >= 120) return cut.slice(0, lastStop + 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]\s*$/, '') + '…'
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  const title = SEO_TITLES[post.slug] ?? post.title
  const description = metaDescription(post.excerpt)
  const image = ogImageFor(post.category, post.slug)
  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: `${BASE}/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      url: `${BASE}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      images: [{ url: image, alt: post.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-AE', { year: 'numeric', month: 'long', day: 'numeric' })
}

const categoryColors: Record<string, string> = {
  'CCTV':               'bg-blue-50 text-blue-700 border-blue-200',
  'SIRA Compliance':    'bg-red-50 text-red-700 border-red-200',
  'Structured Cabling': 'bg-green-50 text-green-700 border-green-200',
  'Gate Barriers':      'bg-orange-50 text-orange-700 border-orange-200',
  'Smart Home':         'bg-purple-50 text-purple-700 border-purple-200',
}

/** Give every <h2> an id and return the list, for the "On this page" links. */
function withHeadingIds(content: string) {
  const headings: { id: string; text: string }[] = []
  const html = content.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim()
    let id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'
    if (headings.some((h) => h.id === id)) id = `${id}-${headings.length + 1}`
    headings.push({ id, text })
    return `<h2 id="${id}">${inner}</h2>`
  })
  return { html, headings }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  // Guides with their own `faqs` already print them inside the content.
  const extra = BLOG_ANSWERS[post.slug]
  const faqs = post.faqs ?? extra?.faqs ?? []
  const { html, headings } = withHeadingIds(post.content)
  const toc = !post.faqs && extra ? [...headings, { id: 'common-questions', text: 'Common questions' }] : headings

  // Related: same-category posts first, then the next posts in sequence (wrapping),
  // so internal links are spread across every post instead of always the first 3.
  const idx = blogPosts.findIndex((p) => p.slug === post.slug)
  const rotated = [...blogPosts.slice(idx + 1), ...blogPosts.slice(0, idx)]
  const related = [
    ...rotated.filter((p) => p.category === post.category),
    ...rotated.filter((p) => p.category !== post.category),
  ].slice(0, 4)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: {
      '@type': 'ImageObject',
      url: `${BASE}${ogImageFor(post.category, post.slug)}`,
    },
    // A team is not a Person: use Organization unless a named author is set.
    author: post.author?.name
      ? { '@type': 'Person', name: post.author.name, jobTitle: post.author.role, url: `${BASE}/about` }
      : { '@type': 'Organization', name: 'Mideatek Engineering Team', url: `${BASE}/about` },
    publisher: {
      '@type': 'Organization',
      name: 'Mideatek',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/apple-icon`,
        width: 180,
        height: 180,
      },
    },
    url: `${BASE}/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE}/blog/${post.slug}` },
    keywords: post.keywords.join(', '),
    articleSection: post.category,
    inLanguage: 'en-AE',
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',  item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog',  item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${BASE}/blog/${post.slug}` },
    ],
  }

  const faqSchema = faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  } : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Hero */}
      <section className="pt-32 pb-12 bg-white dot-grid">
        <div className="container-custom max-w-4xl">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 flex-wrap">
            <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-blue-700 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-gray-600 line-clamp-1">{post.title}</span>
          </div>
          <div className="flex items-center gap-3 mb-5">
            <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${categoryColors[post.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-400"><Clock size={13} /> {post.readTime}</span>
            <span className="text-sm text-gray-400">{post.updated ? `Updated ${formatDate(post.updated)}` : formatDate(post.date)}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black font-heading leading-tight mb-6" style={{ color: '#0F172A' }}>
            {post.title}
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm"
              style={{ background: 'linear-gradient(135deg, #1B3F7C, #2563EB)' }}>M</div>
            <div>
              <div className="font-bold text-sm" style={{ color: '#0F172A' }}>{post.author?.name ?? 'Mideatek Engineering Team'}</div>
              <div className="text-gray-400 text-xs">{post.author?.role ?? 'SIRA Approved · TRA Licensed · 10+ Years Dubai Experience'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="section-pad" style={{ background: '#F8FAFC' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

            {/* Article */}
            <article className="min-w-0 lg:col-span-2 bg-white rounded-2xl p-8 border border-gray-200 shadow-sm prose-custom"
              style={{ lineHeight: '1.8' }}>
              {extra && (
                <div className="rounded-xl p-5 mb-6" style={{ background: '#EFF6FF', borderLeft: '4px solid #1B3F7C' }}>
                  <p className="font-bold text-sm mb-1" style={{ color: '#1B3F7C' }}>Short answer</p>
                  <p style={{ color: '#0F172A', lineHeight: 1.7 }}>{extra.answer}</p>
                </div>
              )}
              {toc.length >= 4 && (
                <details className="rounded-xl border border-gray-200 px-5 py-4 mb-6">
                  <summary className="font-bold text-sm cursor-pointer" style={{ color: '#0F172A' }}>On this page</summary>
                  <ul className="mt-3 space-y-2 text-sm">
                    {toc.map((h) => (
                      <li key={h.id}><a href={`#${h.id}`} className="text-blue-700 hover:underline">{h.text}</a></li>
                    ))}
                  </ul>
                </details>
              )}
              <div
                style={{ color: '#374151' }}
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: html }}
              />
              {!post.faqs && extra && (
                <div className="blog-content">
                  <h2 id="common-questions">Common questions</h2>
                  {extra.faqs.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">

              {/* CTA card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm sticky top-28">
                <h3 className="font-black font-heading text-lg mb-2" style={{ color: '#0F172A' }}>
                  Get a Free Quote
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  Talk to our certified engineers. Free site survey across Dubai and UAE.
                </p>
                <div className="space-y-3">
                  <a href="tel:+971545566456"
                    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-5 rounded-xl transition-all text-sm w-full">
                    <Phone size={15} /> +971 54 556 6456
                  </a>
                  <a href="https://wa.me/971545566456" target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-white font-bold py-3 px-5 rounded-xl transition-all text-sm w-full"
                    style={{ background: '#25D366' }}>
                    <MessageCircle size={15} /> WhatsApp Now
                  </a>
                  <Link href="/contact"
                    className="flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-blue-200 text-gray-700 hover:text-blue-700 font-bold py-3 px-5 rounded-xl transition-all text-sm w-full">
                    Request Free Survey <ChevronRight size={15} />
                  </Link>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-100 space-y-1.5 text-xs text-gray-400">
                  <div>✓ SIRA Approved Installer</div>
                  <div>✓ TRA Licensed Contractor</div>
                  <div>✓ Response within 1 hour</div>
                </div>
              </div>

              {/* Related posts */}
              <div>
                <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider mb-3">Related Articles</h3>
                <div className="space-y-3">
                  {related.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`}
                      className="block bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-200 hover:shadow-sm transition-all group">
                      <div className="text-xs text-gray-400 mb-1">{p.category}</div>
                      <div className="font-semibold text-sm leading-snug group-hover:text-blue-700 transition-colors" style={{ color: '#0F172A' }}>
                        {p.title}
                      </div>
                      <div className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                        <Clock size={10} /> {p.readTime}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTASection title="Ready to Secure Your Property?" subtitle="Get a free site survey and detailed quotation from Mideatek's certified engineers across Dubai and UAE." />
    </>
  )
}
