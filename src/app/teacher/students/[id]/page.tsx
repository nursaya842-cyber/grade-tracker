import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { StudentPerformanceManage } from '@/components/teacher/StudentPerformanceManage'

export default async function TeacherStudentDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()

    // Auth check
    const { data: { user } } = await supabase.auth.getUser()
    if (!user || (user.user_metadata?.role !== 'teacher' && user.user_metadata?.role !== 'admin')) {
        redirect('/login')
    }

    // Fetch student profile + user details
    const { data: student, error: studentError } = await supabase
        .from('student_profiles')
        .select(`
            *,
            users:user_id ( full_name, email )
        `)
        .eq('id', id)
        .single()

    if (studentError || !student) {
        return notFound()
    }

    // Fetch attendance records
    const { data: attendance } = await supabase
        .from('attendance_records')
        .select('*')
        .eq('student_id', id)
        .order('date', { ascending: false })

    // Fetch grades
    const { data: grades } = await supabase
        .from('grades')
        .select('*')
        .eq('student_id', id)
        .order('date', { ascending: false })

    // Fetch subjects list for select
    const { data: subjects } = await supabase
        .from('subjects')
        .select('name, code')
        .order('name')

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <StudentPerformanceManage
                student={student}
                attendance={attendance || []}
                grades={grades || []}
                subjects={subjects || []}
            />
        </div>
    )
}
