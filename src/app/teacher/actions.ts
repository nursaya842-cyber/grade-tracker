'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

// --- ATTENDANCE ---
export async function addAttendance(formData: FormData) {
    const supabase = await createClient()

    const studentId = formData.get('student_id') as string
    const date = formData.get('date') as string
    const subject = formData.get('subject') as string
    const status = formData.get('status') as string

    if (!studentId || !date || !subject || !status) {
        return { error: 'Missing required fields' }
    }

    const { error } = await supabase
        .from('attendance_records')
        .insert([{
            student_id: studentId,
            date,
            subject,
            status
        }])

    if (error) return { error: error.message }

    revalidatePath(`/teacher/students/${studentId}`)
    return { success: true }
}

export async function deleteAttendance(id: string, studentId: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('attendance_records')
        .delete()
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath(`/teacher/students/${studentId}`)
    return { success: true }
}

// --- GRADES ---
export async function addGrade(formData: FormData) {
    const supabase = await createClient()

    const studentId = formData.get('student_id') as string
    const subject = formData.get('subject') as string
    const grade = parseInt(formData.get('grade') as string)
    const semester = formData.get('semester') as string
    const date = formData.get('date') as string || new Date().toISOString().split('T')[0]

    if (!studentId || !subject || isNaN(grade)) {
        return { error: 'Missing required fields' }
    }

    const { error } = await supabase
        .from('grades')
        .insert([{
            student_id: studentId,
            subject,
            grade,
            semester,
            date
        }])

    if (error) return { error: error.message }

    revalidatePath(`/teacher/students/${studentId}`)
    return { success: true }
}

export async function deleteGrade(id: string, studentId: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('grades')
        .delete()
        .eq('id', id)

    if (error) return { error: error.message }

    revalidatePath(`/teacher/students/${studentId}`)
    return { success: true }
}
