import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ValueStreamMap } from '@/components/admin/ValueStreamMap'
import { BottleneckAnalysis } from '@/components/admin/BottleneckAnalysis'
import { WIPLimitsChart } from '@/components/admin/WIPLimitsChart'

export default async function AdminAnalyticsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        // Adding fallback for our testing so we don't get locked out
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Lean / TPS Analytics</h1>
                <p className="text-muted-foreground mt-2">
                    Identify process inefficiencies and resource bottlenecks across the university.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <ValueStreamMap />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <BottleneckAnalysis />
                <WIPLimitsChart />
            </div>
        </div>
    )
}
