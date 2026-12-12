import { MetadataRoute } from 'next'
import { LOCATIONS } from '@/lib/locations'
import { blogPosts } from '@/lib/blog'
import { LANDING_PAGES } from '@/lib/landing-pages'

const BASE = 'https://www.cctvdubai.me'

// Date of the last real content change to the static/area pages. Bump this when
// you edit them — a lastmod that changes on every build is ignored by Google.
const SITE_UPDATED = new Date('2026-12-12')

export default function sitemap(): MetadataRoute.Sitemap {
  const landingEntries: MetadataRoute.Sitemap = LANDING_PAGES.map((p) => ({
    url: `${BASE}/${p.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.86,
  }))

  const locationEntries: MetadataRoute.Sitemap = LOCATIONS.map((l) => ({
    url: `${BASE}/cctv-installation-${l.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: 'weekly' as const,
    priority: 0.88,
  }))

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [
    {
      url: BASE,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE}/services`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.92,
    },
    {
      url: `${BASE}/services/cctv-installation-dubai`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${BASE}/services/parking-gate-barrier`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/services/structured-cabling-uae`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/services/access-control-systems`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE}/services/intercom-systems`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/services/smart-home-automation`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/services/audio-visual-systems`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE}/projects`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE}/blog`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE}/areas`,
      lastModified: SITE_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    { url: `${BASE}/commercial-cctv-dubai`, lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${BASE}/home-cctv-dubai`, lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${BASE}/hikvision-cctv-dubai`, lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.88 },
    { url: `${BASE}/dahua-cctv-dubai`, lastModified: SITE_UPDATED, changeFrequency: 'monthly' as const, priority: 0.88 },
    ...landingEntries,
    ...locationEntries,
    ...blogEntries,
  ]
}
