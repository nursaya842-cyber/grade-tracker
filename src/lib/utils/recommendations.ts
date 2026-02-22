// Basic types structure expected from DB
export interface StudentProfile {
    id: string
    gpa: number
    attendance_rate: number
    engagement_score: number
    risk_level: string
}

export interface Grade {
    subject: string
    grade: number
    date: string
}

export interface RecommendationDraft {
    type: 'academic' | 'social' | 'administrative'
    title: string
    description: string
    priority: number // 1 to 5
}

export function generateRecommendationsForStudent(student: StudentProfile, recentGrades: Grade[]): RecommendationDraft[] {
    const recommendations: RecommendationDraft[] = []

    // Rule 1: Academic Risk
    if (student.gpa < 2.5 || student.attendance_rate < 70) {
        recommendations.push({
            type: 'academic',
            priority: 5,
            title: 'Urgent: Academic Intervention Required',
            description: 'Schedule a meeting with an academic advisor. Your attendance or GPA is below the threshold.',
        })
    }

    // Rule 2: Declining Trend check (simplified logic)
    if (recentGrades.length >= 2) {
        // Check if the last two grades were poor (< 70)
        if (recentGrades[0].grade < 70 && recentGrades[1].grade < 70) {
            recommendations.push({
                type: 'academic',
                priority: 4,
                title: 'Recent Grades Declining',
                description: 'Consider tutoring or additional classes for struggling subjects.',
            })
        }
    }

    // Rule 3: Social Isolation
    if (student.engagement_score < 30) {
        recommendations.push({
            type: 'social',
            priority: 3,
            title: 'Low Social Engagement',
            description: 'Try joining university clubs or upcoming social events to boost your engagement score.',
        })
    }

    // Rule 4: Positive Reinforcement
    if (student.gpa > 3.5 && student.attendance_rate > 90) {
        recommendations.push({
            type: 'social',
            priority: 2,
            title: 'Great Performance!',
            description: 'You are doing great! Consider mentoring junior students or joining the Honors society.',
        })
    }

    return recommendations
}
