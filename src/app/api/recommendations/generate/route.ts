import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { generateRecommendationsForStudent } from '@/lib/utils/recommendations'

export async function POST(request: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await request.json()
        const { studentId } = body

        if (!studentId) {
            return NextResponse.json({ error: 'Student ID required' }, { status: 400 })
        }

        // Fetch student profile and related data
        const { data: profile, error: profileErr } = await supabase
            .from('student_profiles')
            .select('*')
            .eq('id', studentId)
            .single()

        if (profileErr || !profile) {
            return NextResponse.json({ error: 'Student not found' }, { status: 404 })
        }

        const { data: grades } = await supabase
            .from('grades')
            .select('*')
            .eq('student_id', studentId)
            .order('date', { ascending: false })

        // Generate smart recommendations
        const recommendations = generateRecommendationsForStudent(profile, grades || [])

        // Delete old pending recommendations to avoid duplicates (simplified logic)
        await supabase
            .from('recommendations')
            .delete()
            .eq('student_id', studentId)
            .eq('status', 'pending')

        // Insert new recommendations
        if (recommendations.length > 0) {
            const { error: insertErr } = await supabase
                .from('recommendations')
                .insert(recommendations.map(r => ({ ...r, student_id: studentId })))

            if (insertErr) {
                console.error('Error inserting recommendations:', insertErr)
                return NextResponse.json({ error: 'Failed to save recommendations' }, { status: 500 })
            }
        }

        return NextResponse.json({ success: true, count: recommendations.length })

    } catch (error) {
        console.error('API Error:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
