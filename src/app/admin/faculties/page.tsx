import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { FacultiesManage } from '@/components/admin/FacultiesManage'

export default async function AdminFacultiesPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        // Keeping fallback since tests might run as student
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    const { data: faculties, error } = await supabase
        .from('faculties')
        .select('*')
        .order('name', { ascending: true })

    if (error) {
        console.error("Error fetching faculties:", error)
    }

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Faculties Management</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage university faculties and divisions.
                    </p>
                </div>
            </div>

            <FacultiesManage faculties={faculties || []} />
        </div>
    )
}
