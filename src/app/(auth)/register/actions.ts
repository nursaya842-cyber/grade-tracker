'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function register(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const role = formData.get('role') as string
    const full_name = formData.get('full_name') as string

    const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                role,
                full_name,
            }
        }
    })

    if (signUpError) {
        redirect('/register?message=Could not authenticate user')
    }

    // Auto-login the user right after registration
    const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (signInError) {
        // Fallback: if sign-in fails for some reason, redirect back to login
        redirect('/login?message=Registration successful. Please log in.')
    }

    revalidatePath('/', 'layout')
    redirect(`/${role}/dashboard`)
}
