import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { RiskStudentsList } from '@/components/teacher/RiskStudentsList'

export default async function TeacherStudentsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || (user.user_metadata?.role !== 'teacher' && user.user_metadata?.role !== 'admin')) {
        redirect('/login')
    }

    const { data: students, error } = await supabase
        .from('student_profiles')
        .select(`
            id,
            user_id,
            student_id,
            risk_level,
            academic_health_score,
            engagement_score,
            users:user_id ( full_name )
        `)

    if (error) {
        console.error('Error fetching students:', error)
    }

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Students Directory</h1>
                <p className="text-muted-foreground mt-2">
                    Complete list of students with risk markers and performance metrics.
                </p>
            </div>

            <RiskStudentsList students={students || [] as any[]} />
        </div>
    )
}
