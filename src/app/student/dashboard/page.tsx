import { createClient } from '@/lib/supabase/server'
import { MetricsCards } from '@/components/student/MetricsCards'
import { AttendanceChart } from '@/components/student/AttendanceChart'
import { GradesChart } from '@/components/student/GradesChart'
import { UpcomingDeadlines } from '@/components/student/UpcomingDeadlines'
import { redirect } from 'next/navigation'
import { getOrCreateStudentProfile } from '@/lib/supabase/student'

export default async function StudentDashboardPage() {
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

    // Fetch attendance records
    const { data: attendance } = await supabase
        .from('attendance_records')
        .select('*')
        .eq('student_id', profile.id)
        .order('date', { ascending: false })
        .limit(30)

    // Fetch grades
    const { data: grades } = await supabase
        .from('grades')
        .select('*')
        .eq('student_id', profile.id)
        .order('date', { ascending: false })

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                    Welcome back, {user.user_metadata?.full_name || 'Student'}. Here is your current academic overview.
                </p>
            </div>

            <MetricsCards
                healthScore={profile.academic_health_score || 0}
                engagementScore={profile.engagement_score || 0}
                riskLevel={profile.risk_level || 'unknown'}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <AttendanceChart data={attendance || []} />
                <UpcomingDeadlines />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GradesChart data={grades || []} />
            </div>
        </div>
    )
}
