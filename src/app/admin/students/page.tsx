import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import { StudentsManage } from '@/components/admin/StudentsManage'

export default async function AdminStudentsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    const supabaseAdmin = createAdminClient()

    // Fetch users via Auth Admin
    const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers()

    if (error) {
        console.error("Error fetching users:", error)
    }

    // Fetch student_profiles via normal select Service Role
    const { data: profiles, error: profilesError } = await supabaseAdmin
        .from('student_profiles')
        .select('*')

    if (profilesError) {
        console.error("Error fetching profiles:", profilesError)
    }

    // Fetch faculties for the dropdowns
    const { data: faculties } = await supabase.from('faculties').select('name')

    const students = users
        ? users
            .filter(u => u.user_metadata?.role === 'student')
            .map(u => {
                const profile = profiles?.find(p => p.user_id === u.id)
                return {
                    id: u.id,
                    email: u.email!,
                    full_name: u.user_metadata?.full_name || 'N/A',
                    created_at: u.created_at,
                    profile_id: profile?.id || null,
                    faculty: profile?.faculty || 'N/A',
                    course: profile?.course || 1,
                    student_id: profile?.student_id || 'N/A',
                }
            })
        : []

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Students Management</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage student accounts and profiles.
                    </p>
                </div>
            </div>

            <StudentsManage
                students={students}
                faculties={faculties?.map(f => f.name) || []}
            />
        </div>
    )
}
