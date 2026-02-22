import { createClient } from '@/lib/supabase/server'
import { RecommendationsList } from '@/components/student/RecommendationsList'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { getOrCreateStudentProfile } from '@/lib/supabase/student'

export default async function RecommendationsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'student') {
        redirect('/login')
    }

    const profile = await getOrCreateStudentProfile(user.id)

    if (!profile) {
        return <div className="p-8">Error creating student profile. Please contact administration.</div>
    }

    const { data: recommendations } = await supabase
        .from('recommendations')
        .select('*')
        .eq('student_id', profile.id)
        .order('created_at', { ascending: false })

    return (
        <div className="p-6 md:p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-center bg-muted/50 p-6 rounded-lg border mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Your Action Plan</h1>
                    <p className="text-muted-foreground mt-2 max-w-lg">
                        Personalized suggestions directly based on your academic profile, attendance, and extracurricular involvement.
                    </p>
                </div>
            </div>

            <RecommendationsList recommendations={recommendations || []} />
        </div>
    )
}
