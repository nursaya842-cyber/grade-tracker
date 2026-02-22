import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const supabase = await createClient()

        // Verify auth
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Update recommendation status
        const { data: rec, error: updateError } = await supabase
            .from('recommendations')
            .update({ status: 'dismissed' })
            .eq('id', id)
            .select()
            .single()

        if (updateError) {
            console.error('Error dismissing recommendation:', updateError)
            return NextResponse.json({ error: 'Failed to dismiss recommendation' }, { status: 500 })
        }

        // Optional: Log activity
        if (rec) {
            await supabase.from('activities').insert({
                student_id: rec.student_id,
                activity_type: 'recommendation_dismissed',
                title: `Dismissed: ${rec.title}`,
                date: new Date().toISOString()
            })
        }

        return NextResponse.json({ success: true, recommendation: rec })
    } catch (error) {
        console.error('Unexpected error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
