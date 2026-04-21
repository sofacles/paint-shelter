import { login } from '@/app/api/login'

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
    const { returnTo } = await searchParams
    return (
        <form action={login}>
            <p><input type="hidden" name="returnTo" value={returnTo || '/admin'} /> </p>
            <p><input name="userName" type="text" placeholder="Username" /></p>

            <p><input name="password" type="password" placeholder="Password" /></p>

            <p>
                <label htmlFor="signout">Log out</label><input type="checkbox" name="signout" />
            </p>

            <p> <button className="bg-emerald-400 border-2 p-1 rounded-md hover:border-red-500 m-4" type="submit">Log in</button></p>

        </form>
    )
}