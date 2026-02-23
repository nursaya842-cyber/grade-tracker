import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { SubjectsManage } from '@/components/admin/SubjectsManage'

export default async function AdminSubjectsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    // Fetch subjects with faculty info
    const { data: subjects, error } = await supabase
        .from('subjects')
        .select(`
            *,
            faculties:faculty_id ( id, name )
        `)
        .order('name', { ascending: true })

    if (error) {
        console.error("Error fetching subjects:", error)
    }

    // Fetch faculties for the dropdowns
    const { data: faculties } = await supabase
        .from('faculties')
        .select('id, name')
        .order('name', { ascending: true })

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Subjects Management</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage university course catalog and assignments.
                    </p>
                </div>
            </div>

            <SubjectsManage
                subjects={subjects || []}
                faculties={faculties || []}
            />
        </div>
    )
}
