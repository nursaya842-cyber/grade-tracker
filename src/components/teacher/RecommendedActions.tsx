import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MessageSquare, UserPlus } from "lucide-react"

interface RecommendedActionsProps {
    riskLevel: string
    studentName: string
}

export function RecommendedActions({ riskLevel, studentName }: RecommendedActionsProps) {
    const getActions = () => {
        switch (riskLevel?.toLowerCase()) {
            case 'high':
                return [
                    { icon: <Calendar className="mr-2 h-4 w-4" />, text: "Schedule Urgent 1-on-1 Meeting", variant: "destructive" },
                    { icon: <UserPlus className="mr-2 h-4 w-4" />, text: "Refer to Academic Advisor", variant: "default" },
                ]
            case 'medium':
                return [
                    { icon: <MessageSquare className="mr-2 h-4 w-4" />, text: "Send Check-in Message", variant: "default" },
                    { icon: <Calendar className="mr-2 h-4 w-4" />, text: "Schedule Brief Meeting", variant: "outline" },
                ]
            default:
                return [
                    { icon: <MessageSquare className="mr-2 h-4 w-4" />, text: "Send Encouragement Message", variant: "outline" },
                ]
        }
    }

    const actions = getActions()

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                    Based on {studentName}'s current status, here are suggested steps to take.
                </p>
                <div className="flex flex-col gap-3">
                    {actions.map((action, i) => (
                        <Button key={i} variant={action.variant as any} className="justify-start w-full">
                            {action.icon}
                            {action.text}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
