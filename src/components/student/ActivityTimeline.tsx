import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ActivityTimeline({ activities }: any) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities?.map((activity: any) => (
                        <div key={activity.id} className="flex gap-4">
                            <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-blue-500" />
                            <div>
                                <p className="text-sm font-medium">{activity.title}</p>
                                <p className="text-xs text-muted-foreground">
                                    {new Date(activity.date).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                    {(!activities || activities.length === 0) && (
                        <p className="text-sm text-muted-foreground text-center">No recent activities</p>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
