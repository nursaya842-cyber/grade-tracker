'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface GradeRecord {
    subject: string
    grade: number
}

export function GradesChart({ data }: { data: GradeRecord[] }) {
    // Aggregate grades by subject if there are multiple entries (simplified for mock)
    const chartData = data.map(record => ({
        name: record.subject.length > 10 ? record.subject.substring(0, 10) + '...' : record.subject,
        score: record.grade
    }))

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>Current Grades</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                            <Tooltip cursor={{ fill: 'var(--accent)' }} />
                            <Bar dataKey="score" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
