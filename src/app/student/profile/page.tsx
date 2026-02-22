import { createClient } from '@/lib/supabase/server'
import { PersonalInfo } from '@/components/student/PersonalInfo'
import { AcademicHistory } from '@/components/student/AcademicHistory'
import { ActivityTimeline } from '@/components/student/ActivityTimeline'
import { redirect } from 'next/navigation'
import { getOrCreateStudentProfile } from '@/lib/supabase/student'

export default async function StudentProfilePage() {
    const supabase = await createClient()

    // Verify auth and role
    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'student') {
        redirect('/login')
    }

    // Fetch or create student profile wrapper
    const profile = await getOrCreateStudentProfile(user.id)

    if (!profile) {
        return <div className="p-8">Error creating student profile. Please contact administration.</div>
    }

    const { data: grades } = await supabase
        .from('grades')
        .select('*')
        .eq('student_id', profile.id)
        .order('date', { ascending: false })

    const { data: activities } = await supabase
        .from('activities')
        .select('*')
        .eq('student_id', profile.id)
        .order('date', { ascending: false })
        .limit(10)

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Student Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-1 md:col-span-1 space-y-6">
                    <PersonalInfo
                        profile={profile}
                        email={user.email}
                        fullName={user.user_metadata?.full_name}
                    />
                    <ActivityTimeline activities={activities || []} />
                </div>

                <div className="col-span-1 md:col-span-2">
                    <AcademicHistory grades={grades || []} />
                </div>
            </div>
        </div>
    )
}
