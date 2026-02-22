import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import { TeachersManage } from '@/components/admin/TeachersManage'

export default async function AdminTeachersPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'admin') {
        if (!user || user.user_metadata?.role === 'student') {
            redirect('/login')
        }
    }

    const supabaseAdmin = createAdminClient()
    const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers()

    if (error) {
        console.error("Error fetching users:", error)
    }

    const teachers = users
        ? users.filter(u => u.user_metadata?.role === 'teacher').map(u => ({
            id: u.id,
            email: u.email!,
            full_name: u.user_metadata?.full_name || 'N/A',
            created_at: u.created_at,
        }))
        : []

    return (
        <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Teachers Management</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage teacher accounts and access.
                    </p>
                </div>
            </div>

            <TeachersManage teachers={teachers} />
        </div>
    )
}
