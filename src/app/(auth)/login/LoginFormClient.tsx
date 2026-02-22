'use client'

import { useState } from 'react'
import { login } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CardContent, CardFooter } from '@/components/ui/card'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export function LoginFormClient() {
    const [isLoading, setIsLoading] = useState(false)
    const searchParams = useSearchParams()
    const errorMsg = searchParams.get('message')

    async function onSubmit(formData: FormData) {
        setIsLoading(true)
        try {
            await login(formData)
        } catch (error) {
            console.error("Action threw:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form action={onSubmit}>
            <CardContent className="space-y-4">
                {errorMsg && (
                    <div className="p-3 text-sm text-red-500 bg-red-100/50 rounded-md border border-red-200">
                        {errorMsg}
                    </div>
                )}
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="m@example.com" required disabled={isLoading} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required disabled={isLoading} />
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Button className="w-full" type="submit" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                </Button>
                <div className="text-sm text-center text-muted-foreground">
                    Don't have an account? <Link href="/register" className="underline hover:text-primary">Register</Link>
                </div>
            </CardFooter>
        </form>
    )
}
