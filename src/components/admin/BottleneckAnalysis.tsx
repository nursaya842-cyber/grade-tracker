import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle, TrendingUp, Users } from "lucide-react"

export function BottleneckAnalysis() {
    const bottlenecks = [
        {
            id: 1,
            title: "High Absence Rate in Year 2 IT",
            description: "Attendance drops below 70% average during the second semester of Year 2 in IT Faculty.",
            impact: "High",
            icon: <Users className="h-4 w-4" />
        },
        {
            id: 2,
            title: "Delayed Intervention Actions",
            description: "Teachers are taking an average of 5 days to act on 'High Priority' student recommendations.",
            impact: "Critical",
            icon: <AlertTriangle className="h-4 w-4" />
        },
        {
            id: 3,
            title: "Low Engagement in Core Subjects",
            description: "Engagement scores are 20% lower in mandatory university-wide subjects compared to electives.",
            impact: "Medium",
            icon: <TrendingUp className="h-4 w-4" />
        }
    ]

    const getImpactColor = (impact: string) => {
        switch (impact) {
            case 'Critical': return 'border-red-500 text-red-600'
            case 'High': return 'border-orange-500 text-orange-600'
            default: return 'border-yellow-500 text-yellow-600'
        }
    }

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>Bottleneck Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground mb-2">
                    System automatically identifies constraints in the educational process.
                </p>
                {bottlenecks.map((issue) => (
                    <Alert key={issue.id} className={getImpactColor(issue.impact)}>
                        {issue.icon}
                        <AlertTitle className="ml-2 font-semibold">
                            {issue.title} <span className="text-xs ml-2 opacity-70">[{issue.impact} Impact]</span>
                        </AlertTitle>
                        <AlertDescription className="ml-2 mt-1text-slate-600">
                            {issue.description}
                        </AlertDescription>
                    </Alert>
                ))}
            </CardContent>
        </Card>
    )
}
