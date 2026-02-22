import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { MetricsCards } from '@/components/student/MetricsCards'
import { AttendanceChart } from '@/components/student/AttendanceChart'
import { GradesChart } from '@/components/student/GradesChart'
import { ActivityTimeline } from '@/components/student/ActivityTimeline'
import { RecommendedActions } from '@/components/teacher/RecommendedActions'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default async function TeacherStudentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    // Verify auth
    const { data: { user } } = await supabase.auth.getUser()
    if (!user || (user.user_metadata?.role !== 'teacher' && user.user_metadata?.role !== 'admin')) {
        redirect('/login')
    }

    // Fetch student profile wrapper
    const { data: profile } = await supabase
        .from('student_profiles')
        .select(`
      *,
      users:user_id ( full_name, email )
    `)
        .eq('id', id)
        .single()

    if (!profile) {
        return <div className="p-8">Student not found.</div>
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

    const { data: activities } = await supabase
        .from('activities')
        .select('*')
        .eq('student_id', profile.id)
        .order('date', { ascending: false })
        .limit(10)

    // @ts-ignore - Supabase type issue where users might be considered an array or plain object depending on query builder
    const studentUser = Array.isArray(profile.users) ? profile.users[0] : profile.users

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/teacher/dashboard">
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{studentUser?.full_name || 'Student Details'}</h1>
                    <p className="text-muted-foreground mt-1">
                        Student ID: {profile.student_id} | {profile.faculty}, Year {profile.course}, Group {profile.group_name}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <MetricsCards
                        healthScore={profile.academic_health_score || 0}
                        engagementScore={profile.engagement_score || 0}
                        riskLevel={profile.risk_level || 'unknown'}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <AttendanceChart data={attendance || []} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <GradesChart data={grades || []} />
                    </div>
                </div>

                <div className="col-span-1 space-y-6">
                    <RecommendedActions riskLevel={profile.risk_level} studentName={studentUser?.full_name || 'Student'} />
                    <ActivityTimeline activities={activities || []} />
                </div>
            </div>
        </div>
    )
}
