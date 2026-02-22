'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function WIPLimitsChart() {
    const wipData = [
        { department: 'IT Faculty Mentors', current: 45, limit: 50 },
        { department: 'Business Advisors', current: 30, limit: 25, over: true },
        { department: 'Law Tutoring Center', current: 15, limit: 30 },
    ]

    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>WIP Limits (Work In Progress)</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                    Tracking open student interventions against faculty capacity to prevent overload.
                </p>
                <div className="space-y-6">
                    {wipData.map((item, index) => {
                        const percentage = Math.min((item.current / item.limit) * 100, 100)
                        return (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-medium">{item.department}</span>
                                    <span className={item.over ? 'text-red-500 font-bold' : ''}>
                                        {item.current} / {item.limit}
                                    </span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${item.over ? 'bg-red-500' : percentage > 80 ? 'bg-orange-500' : 'bg-green-500'}`}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                {item.over && (
                                    <p className="text-xs text-red-500">Exceeds WIP Limit. Redistribute load.</p>
                                )}
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    )
}
