'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface AttendanceRecord {
    date: string
    status: string
}

export function AttendanceChart({ data }: { data: AttendanceRecord[] }) {
    // Transform data for the chart: count presents and absents per day or just plot attendance score
    // Assuming simpler structure for chart for demonstration
    const chartData = data.map(record => ({
        name: new Date(record.date).toLocaleDateString('en-US', { weekday: 'short' }),
        present: record.status === 'present' ? 1 : 0
    })).reverse() // Order oldest to newest

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>Recent Attendance</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value * 100}%`} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Line type="monotone" dataKey="present" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
