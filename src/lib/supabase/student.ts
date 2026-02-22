import { createClient } from "./server"

export async function getOrCreateStudentProfile(userId: string) {
    const supabase = await createClient()

    // 1. Try to fetch existing profile
    const { data: profile } = await supabase
        .from('student_profiles')
        .select('*')
        .eq('user_id', userId)
        .single()

    if (profile) {
        return profile
    }

    // 2. Fetch user to get details for auto-creation
    const { data: { user } } = await supabase.auth.admin.getUserById(userId).catch(() => supabase.auth.getUser())

    // 3. Auto-create a generic profile so the student doesn't see "setup incomplete"
    const newProfile = {
        user_id: userId,
        student_id: `STU-${Math.floor(Math.random() * 10000)}`,
        faculty: 'General',
        course: 1,
        group_name: 'GEN-101',
        gpa: 3.0,
        attendance_rate: 85.0,
        engagement_score: 50,
        academic_health_score: 75,
        risk_level: 'low'
    }

    const { data: createdProfile, error } = await supabase
        .from('student_profiles')
        .insert(newProfile)
        .select()
        .single()

    if (error) {
        console.error('Error auto-creating student profile:', error)
        return null
    }

    return createdProfile
}
