import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, MessageCircle, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'This page does not exist or has moved. Find our CCTV and security services in Dubai, or contact us.',
}

const links = [
  { href: '/services/cctv-installation-dubai', label: 'CCTV Installation Dubai' },
  { href: '/services', label: 'All Services' },
  { href: '/cctv-maintenance-dubai', label: 'CCTV Maintenance & AMC' },
  { href: '/areas', label: 'Areas We Serve' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/blog', label: 'Guides & Blog' },
]

export default function NotFound() {
  return (
    <section className="pt-32 pb-20 bg-white dot-grid">
      <div className="container-custom max-w-3xl text-center">
        <div className="badge-red mb-5 inline-flex">Error 404</div>
        <h1 className="text-4xl md:text-5xl font-black font-heading mb-4" style={{ color: '#0F172A' }}>
          Page not found
        </h1>
        <p className="text-gray-600 mb-10">
          This page does not exist or has moved. Try one of these, or contact us and we will help you find it.
        </p>
        <div className="grid sm:grid-cols-2 gap-3 mb-10 text-left">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center justify-between bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-md transition-shadow font-semibold text-blue-700"
            >
              {l.label} <ChevronRight size={16} />
            </Link>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="tel:+971545566456" className="btn-blue justify-center">
            <Phone size={16} /> 054 556 6456
          </a>
          <a href="https://wa.me/971545566456" target="_blank" rel="noopener noreferrer" className="btn-wa justify-center">
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
