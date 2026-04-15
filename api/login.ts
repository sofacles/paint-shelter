'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import jwt from 'jsonwebtoken'
import { ACCESS_TOKEN_LIFESPAN } from '@/lib/constants'
import { sign } from 'crypto'

export async function login(formData: FormData) {
    const userName = formData.get('userName') as string
    const password = formData.get('password') as string
    const returnTo = formData.get('returnTo') as string
    const signout = formData.get('signout') as string
    console.log(`signout form value is ${signout}`)

    const { ADMIN_USER_NAME, ADMIN_PASSWORD } = process.env
    if (ADMIN_USER_NAME !== userName || ADMIN_PASSWORD !== password) {
        redirect('/login?error=invalid')
    }

    const accessToken = jwt.sign(
        { userName },
        process.env.SITE_OAUTH_LOGIN_SECRET!,
        { expiresIn: ACCESS_TOKEN_LIFESPAN }
    )

    const cookieStore = await cookies()
    if (signout === 'on') {
        cookieStore.set('accessToken', '')
    } else {
        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: ACCESS_TOKEN_LIFESPAN,
            path: '/',
        })
    }


    redirect(returnTo?.startsWith('/') ? returnTo : '/admin')
}