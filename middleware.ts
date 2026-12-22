import { NextRequest, NextResponse } from 'next/server'

// The admin panel needs a sign-in secret and a database. Where they are not
// configured (currently production), every admin URL would crash with a 500,
// so answer with the normal 404 page instead.
export function middleware(req: NextRequest) {
  if (process.env.NEXTAUTH_SECRET && process.env.DATABASE_URL) return NextResponse.next()
  return NextResponse.rewrite(new URL('/not-found', req.url))
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/api/auth/:path*'],
}
