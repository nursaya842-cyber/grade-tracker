'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export function TrendCharts() {
    // We'll use mocked historical trend data here since our DB currently only has snapshots
    const mockTrendData = [
        { month: 'Sep', health: 85, engagement: 70 },
        { month: 'Oct', health: 82, engagement: 65 },
        { month: 'Nov', health: 78, engagement: 60 },
        { month: 'Dec', health: 75, engagement: 55 }, // Exam period stress
        { month: 'Jan', health: 88, engagement: 80 }, // Fresh start
        { month: 'Feb', health: 85, engagement: 75 },
    ]

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>University Trends (6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[250px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={mockTrendData}>
                            <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Area
                                type="monotone"
                                dataKey="health"
                                stackId="1"
                                stroke="#82ca9d"
                                fill="#82ca9d"
                                fillOpacity={0.6}
                                name="Avg Health"
                            />
                            <Area
                                type="monotone"
                                dataKey="engagement"
                                stackId="2"
                                stroke="#8884d8"
                                fill="#8884d8"
                                fillOpacity={0.6}
                                name="Avg Engagement"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
