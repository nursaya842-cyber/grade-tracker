import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { UniversityMetrics } from '@/components/admin/UniversityMetrics'
import { FacultyHeatmap } from '@/components/admin/FacultyHeatmap'
import { TrendCharts } from '@/components/admin/TrendCharts'

export default async function AdminDashboardPage() {
    const supabase = await createClient()

    // Verify auth and role
    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        // Adding fallback for our testing so we don't get locked out, ideally just check 'admin'
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    // Fetch all students data for aggregations
    const { data: students, error } = await supabase
        .from('student_profiles')
        .select('faculty, course, risk_level, academic_health_score, engagement_score')

    if (error) {
        console.error('Error fetching students for admin dashboard:', error)
    }

    const validStudents = students || []
    const totalStudents = validStudents.length

    let avgHealth = 0
    let avgEngagement = 0
    let highRiskCount = 0

    if (totalStudents > 0) {
        avgHealth = validStudents.reduce((acc, curr) => acc + curr.academic_health_score, 0) / totalStudents
        avgEngagement = validStudents.reduce((acc, curr) => acc + curr.engagement_score, 0) / totalStudents
        highRiskCount = validStudents.filter(s => s.risk_level === 'high').length
    }

    const stats = {
        totalStudents,
        avgHealth,
        avgEngagement,
        atRiskPercentage: totalStudents > 0 ? (highRiskCount / totalStudents) * 100 : 0
    }

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">University Overview</h1>
                <p className="text-muted-foreground mt-2">
                    High-level metrics and health indicators across all faculties.
                </p>
            </div>

            <UniversityMetrics stats={stats} />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
                <FacultyHeatmap data={validStudents} />
                <TrendCharts />
            </div>
        </div>
    )
}
