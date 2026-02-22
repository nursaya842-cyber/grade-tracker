import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function ValueStreamMap() {
    const processSteps = [
        { id: 1, name: 'Enrollment', avgTime: '15 days', dropOff: '2%' },
        { id: 2, name: 'Onboarding', avgTime: '30 days', dropOff: '5%' },
        { id: 3, name: 'Learning', avgTime: '4 years', dropOff: '15%', hasBottleneck: true },
        { id: 4, name: 'Assessment', avgTime: '2 weeks', dropOff: '3%' },
        { id: 5, name: 'Graduation', avgTime: '1 day', dropOff: '0%' },
    ]

    return (
        <Card className="col-span-1 md:col-span-3">
            <CardHeader>
                <CardTitle>Value Stream Map (Student Journey)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row items-center justify-between w-full overflow-x-auto pb-4 gap-4 md:gap-0">
                    {processSteps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                            <div className={`p-4 rounded-lg border-2 w-32 text-center relative ${step.hasBottleneck ? 'border-red-500 bg-red-50' : 'border-slate-200'}`}>
                                {step.hasBottleneck && (
                                    <div className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] px-2 py-1 rounded-full font-bold">
                                        BOTTLENECK
                                    </div>
                                )}
                                <p className="font-semibold text-sm">{step.name}</p>
                                <div className="mt-2 space-y-1">
                                    <p className="text-xs text-muted-foreground">Time: {step.avgTime}</p>
                                    <p className="text-xs text-red-400">Drop: {step.dropOff}</p>
                                </div>
                            </div>
                            {index < processSteps.length - 1 && (
                                <ArrowRight className="h-6 w-6 text-muted-foreground mx-2 flex-shrink-0 rotate-90 md:rotate-0" />
                            )}
                        </div>
                    ))}
                </div>
                <div className="mt-4 p-4 bg-muted rounded-md text-sm">
                    <strong>Lean Insight:</strong> The 'Learning' phase currently shows the highest drop-off rate (15%) and is marked as a bottleneck due to resource constraints in high-risk interventions.
                </div>
            </CardContent>
        </Card>
    )
}
