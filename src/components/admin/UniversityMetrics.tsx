import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Activity, AlertTriangle } from "lucide-react"

interface UniversityStats {
    totalStudents: number
    avgHealth: number
    avgEngagement: number
    atRiskPercentage: number
}

export function UniversityMetrics({ stats }: { stats: UniversityStats }) {
    return (
        <div className="grid gap-4 md:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.totalStudents}</div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Academic Health</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.avgHealth.toFixed(1)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Out of 100</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Engagement</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.avgEngagement.toFixed(1)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Out of 100</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">At-Risk Students</CardTitle>
                    <AlertTriangle className={stats.atRiskPercentage > 15 ? "h-4 w-4 text-red-500" : "h-4 w-4 text-muted-foreground"} />
                </CardHeader>
                <CardContent>
                    <div className={`text-2xl font-bold ${stats.atRiskPercentage > 15 ? 'text-red-500' : ''}`}>
                        {stats.atRiskPercentage.toFixed(1)}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Requiring intervention</p>
                </CardContent>
            </Card>
        </div>
    )
}
