'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface MetricsCardsProps {
    healthScore: number
    engagementScore: number
    riskLevel: string
}

export function MetricsCards({ healthScore, engagementScore, riskLevel }: MetricsCardsProps) {
    const getRiskColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'low': return 'bg-green-500'
            case 'medium': return 'bg-yellow-500'
            case 'high': return 'bg-red-500'
            default: return 'bg-gray-500'
        }
    }

    return (
        <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Academic Health Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{healthScore}/100</div>
                    <p className="text-xs text-muted-foreground mt-1">Based on GPA and attendance</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Engagement Index</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold mb-2">{engagementScore}/100</div>
                    <Progress value={engagementScore} className="h-2" />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Current Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mt-2">
                        <Badge className={`${getRiskColor(riskLevel)} text-white hover:${getRiskColor(riskLevel)} text-sm py-1 px-4`}>
                            {riskLevel.toUpperCase()} RISK
                        </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Overall risk assessment</p>
                </CardContent>
            </Card>
        </div>
    )
}
