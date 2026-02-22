import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function UpcomingDeadlines() {
    const mockDeadlines = [
        { id: 1, title: 'Math Midterm', date: 'Tomorrow', urgency: 'high' },
        { id: 2, title: 'CS Project submission', date: 'In 3 days', urgency: 'medium' },
        { id: 3, title: 'Library Book Return', date: 'Next week', urgency: 'low' },
    ]

    const getUrgencyColor = (u: string) => {
        switch (u) {
            case 'high': return 'bg-red-500'
            case 'medium': return 'bg-yellow-500'
            default: return 'bg-blue-500'
        }
    }

    return (
        <Card className="col-span-1">
            <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4 mt-2">
                    {mockDeadlines.map((deadline) => (
                        <div key={deadline.id} className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium">{deadline.title}</p>
                                <p className="text-xs text-muted-foreground">{deadline.date}</p>
                            </div>
                            <Badge className={`${getUrgencyColor(deadline.urgency)} text-white hover:${getUrgencyColor(deadline.urgency)}`}>
                                {deadline.urgency}
                            </Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
