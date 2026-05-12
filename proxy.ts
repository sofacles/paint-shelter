import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

export function proxy(request: NextRequest) {
    if (request.nextUrl.pathname.startsWith("/admin")) {
        const token = request.cookies.get('accessToken')?.value

        if (!token) {
            const loginUrl = new URL('/login', request.url)
            loginUrl.searchParams.set('returnTo', request.nextUrl.pathname)
            return NextResponse.redirect(loginUrl)
        }

        try {
            jwt.verify(token, process.env.SITE_OAUTH_LOGIN_SECRET!)
            return NextResponse.next()
        } catch {
            const loginUrl = new URL('/login', request.url)
            loginUrl.searchParams.set('returnTo', request.nextUrl.pathname)
            return NextResponse.redirect(loginUrl)
        }
    }

    if (request.nextUrl.pathname.startsWith("/latest-paints")) {
        const zipCode = request.cookies.get('zipCode')?.value
        if (zipCode) {
            const zipCodeUrl = new URL(`/${zipCode}`, request.url)
            return NextResponse.redirect(zipCodeUrl)
        }
    }
}

export const config = {
    matcher: ['/admin/:path*', '/latest-paints'],
}