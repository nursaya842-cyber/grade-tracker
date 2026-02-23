'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'

const supabaseAdmin = createAdminClient()

// --- FACULTIES ---
export async function createFaculty(formData: FormData) {
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    if (!name) return { error: 'Faculty name is required' }

    const { error } = await supabaseAdmin
        .from('faculties')
        .insert([{ name, description }])

    if (error) return { error: error.message }

    revalidatePath('/admin/faculties')
    return { success: true }
}

export async function updateFaculty(id: string, formData: FormData) {
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    const { error } = await supabaseAdmin
        .from('faculties')
        .update({ name, description })
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/admin/faculties')
    return { success: true }
}

export async function deleteFaculty(id: string) {
    const { error } = await supabaseAdmin
        .from('faculties')
        .delete()
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/admin/faculties')
    return { success: true }
}

// --- USERS (Generic Auth Deletion) ---
export async function deleteUserAndProfile(userId: string) {
    // This will trigger cascading deletes in Supabase if FKs are set to CASCADE
    // Otherwise, we manually delete dependencies or the function will fail.

    // 1. First delete auth.users using admin API
    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId)

    if (error) return { error: error.message }

    revalidatePath('/admin/teachers')
    revalidatePath('/admin/students')
    return { success: true }
}

// --- TEACHERS ---
export async function createTeacher(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const fullName = formData.get('full_name') as string

    if (!email || !password || !fullName) return { error: 'Missing required fields' }

    const { data: user, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
            role: 'teacher',
            full_name: fullName,
        }
    })

    if (authError) return { error: authError.message }

    revalidatePath('/admin/teachers')
    return { success: true }
}

export async function updateTeacher(userId: string, formData: FormData) {
    const fullName = formData.get('full_name') as string

    const { error } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: {
            full_name: fullName,
            role: 'teacher'
        }
    })

    if (error) return { error: error.message }

    revalidatePath('/admin/teachers')
    return { success: true }
}

// --- STUDENTS ---
export async function createStudent(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const fullName = formData.get('full_name') as string

    const faculty = formData.get('faculty') as string
    const course = parseInt(formData.get('course') as string)
    const studentIdStr = formData.get('student_id') as string

    if (!email || !password || !fullName || !faculty) return { error: 'Missing required fields' }

    // 1. Create User
    const { data: userResponse, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
            role: 'student',
            full_name: fullName,
        }
    })

    if (authError) return { error: authError.message }

    // 2. Insert into student_profiles
    const studentId = studentIdStr || `STU-${Math.floor(Math.random() * 10000)}`
    const { error: profileError } = await supabaseAdmin
        .from('student_profiles')
        .insert([{
            user_id: userResponse.user.id,
            student_id: studentId,
            faculty: faculty,
            course: course || 1,
            group_name: `Group-${faculty.substring(0, 3).toUpperCase()}`,
            gpa: 0,
            attendance_rate: 0,
            engagement_score: 0,
            academic_health_score: 0,
            risk_level: 'low'
        }])

    if (profileError) {
        // Rollback user creation
        await supabaseAdmin.auth.admin.deleteUser(userResponse.user.id)
        return { error: profileError.message }
    }

    revalidatePath('/admin/students')
    return { success: true }
}

export async function updateStudent(userId: string, formData: FormData) {
    const fullName = formData.get('full_name') as string
    const faculty = formData.get('faculty') as string
    const course = parseInt(formData.get('course') as string)
    const profileId = formData.get('profile_id') as string

    const { error: authError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: {
            full_name: fullName,
            role: 'student'
        }
    })

    if (authError) return { error: authError.message }

    if (profileId) {
        const { error: profileError } = await supabaseAdmin
            .from('student_profiles')
            .update({ faculty, course })
            .eq('id', profileId)

        if (profileError) return { error: profileError.message }
    } else {
        // If the student doesn't have a profile yet (e.g. created manually or an old account),
        // we create one for them now during the update.
        const studentId = `STU-${Math.floor(Math.random() * 10000)}`
        const { error: profileError } = await supabaseAdmin
            .from('student_profiles')
            .insert([{
                user_id: userId,
                student_id: studentId,
                faculty: faculty || 'General',
                course: course || 1,
                group_name: `Group-${(faculty || 'Gen').substring(0, 3).toUpperCase()}`,
                gpa: 0,
                attendance_rate: 0,
                engagement_score: 0,
                academic_health_score: 0,
                risk_level: 'low'
            }])

        if (profileError) return { error: profileError.message }
    }

    revalidatePath('/admin/students')
    return { success: true }
}

// --- SUBJECTS ---
export async function createSubject(formData: FormData) {
    const name = formData.get('name') as string
    const code = formData.get('code') as string
    const facultyId = formData.get('faculty_id') as string
    const description = formData.get('description') as string

    if (!name || !code) return { error: 'Name and Code are required' }

    const { error } = await supabaseAdmin
        .from('subjects')
        .insert([{
            name,
            code,
            faculty_id: facultyId || null,
            description
        }])

    if (error) return { error: error.message }

    revalidatePath('/admin/subjects')
    return { success: true }
}

export async function updateSubject(id: string, formData: FormData) {
    const name = formData.get('name') as string
    const code = formData.get('code') as string
    const facultyId = formData.get('faculty_id') as string
    const description = formData.get('description') as string

    const { error } = await supabaseAdmin
        .from('subjects')
        .update({
            name,
            code,
            faculty_id: facultyId || null,
            description
        })
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/admin/subjects')
    return { success: true }
}

export async function deleteSubject(id: string) {
    const { error } = await supabaseAdmin
        .from('subjects')
        .delete()
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath('/admin/subjects')
    return { success: true }
}

