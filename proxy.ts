import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'

export function proxy(request: NextRequest) {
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

export const config = {
    matcher: ['/admin/:path*'],
}