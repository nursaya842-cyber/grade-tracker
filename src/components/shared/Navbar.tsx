import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { ThemeToggle } from '@/components/theme-toggle'
import { redirect } from 'next/navigation'

export async function Navbar() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    async function signOut() {
        'use server'
        const supabase = await createClient()
        await supabase.auth.signOut()
        redirect('/login')
    }

    return (
        <nav className="border-b h-16 flex items-center px-4 justify-between bg-background">
            <Link href="/" className="font-bold text-xl">UniCVM</Link>
            <div className="flex items-center gap-4">
                <ThemeToggle />
                {user ? (
                    <form action={signOut}>
                        <Button variant="outline" type="submit">Sign out</Button>
                    </form>
                ) : (
                    <Button variant="outline" asChild><Link href="/login">Login</Link></Button>
                )}
            </div>
        </nav>
    )
}
