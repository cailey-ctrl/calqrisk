import { NextRequest, NextResponse } from 'next/server'

const PUBLIC_PATHS = ['/login', '/api/auth']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p))

  if (isPublic) {
    const isAuthenticated = request.cookies.has('calqrisk-auth')
    if (isAuthenticated && pathname === '/login') {
      return NextResponse.redirect(new URL('/overview', request.url))
    }
    return NextResponse.next()
  }

  const isAuthenticated = request.cookies.has('calqrisk-auth')
  if (!isAuthenticated) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.svg$).*)'],
}
