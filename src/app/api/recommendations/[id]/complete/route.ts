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
            .update({ status: 'completed' })
            .eq('id', id)
            // Make sure the recommendation belongs to the user or an admin is doing it. 
            // For simplicity, we just check if it exists right now.
            .select()
            .single()

        if (updateError) {
            console.error('Error completing recommendation:', updateError)
            return NextResponse.json({ error: 'Failed to complete recommendation' }, { status: 500 })
        }

        // Optional: Log activity
        if (rec) {
            await supabase.from('activities').insert({
                student_id: rec.student_id,
                activity_type: 'recommendation_completed',
                title: `Completed: ${rec.title}`,
                date: new Date().toISOString()
            })

            // Increase engagement score slightly (+2)
            const { data: profile } = await supabase
                .from('student_profiles')
                .select('engagement_score')
                .eq('id', rec.student_id)
                .single()

            if (profile) {
                await supabase
                    .from('student_profiles')
                    .update({ engagement_score: Math.min(100, profile.engagement_score + 2) })
                    .eq('id', rec.student_id)
            }
        }

        return NextResponse.json({ success: true, recommendation: rec })
    } catch (error) {
        console.error('Unexpected error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
