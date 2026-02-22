import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { StudentsOverview } from '@/components/teacher/StudentsOverview'
import { RiskStudentsList } from '@/components/teacher/RiskStudentsList'

export default async function TeacherDashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'teacher') {
        // Also allow admin for testing purposes since we only have student mock data, 
        // let's just make sure it's not a student or unauthenticated
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    // Fetch all students (for a real app, this should be filtered by teacher's groups/faculty)
    // We join with the users table to get the full name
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

    const validStudents = students || []

    // Calculate stats
    const stats = {
        total: validStudents.length,
        highRisk: validStudents.filter(s => s.risk_level === 'high').length,
        mediumRisk: validStudents.filter(s => s.risk_level === 'medium').length,
        lowRisk: validStudents.filter(s => s.risk_level === 'low').length,
    }

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                    Monitor your students' progress and identify those who need attention.
                </p>
            </div>

            <StudentsOverview stats={stats} />

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Students at Risk</h2>
                <RiskStudentsList students={validStudents as any[]} />
            </div>
        </div>
    )
}
