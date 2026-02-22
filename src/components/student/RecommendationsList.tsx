'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecommendationCard } from "./RecommendationCard"

interface Recommendation {
    id: string
    title: string
    description: string
    type: string
    priority: number
    status: string
}

export function RecommendationsList({ recommendations }: { recommendations: Recommendation[] }) {
    const pending = recommendations.filter(r => r.status === 'pending').sort((a, b) => b.priority - a.priority)
    const completed = recommendations.filter(r => r.status === 'completed')

    return (
        <Tabs defaultValue="pending" className="w-full mt-6">
            <TabsList className="mb-4">
                <TabsTrigger value="all">All ({recommendations.length})</TabsTrigger>
                <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
                {recommendations.length === 0 ? <p className="text-muted-foreground p-4">No recommendations found.</p> : null}
                {recommendations.map(r => <RecommendationCard key={r.id} {...r} />)}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
                {pending.length === 0 ? <p className="text-muted-foreground p-4">You have no pending recommendations or actions!</p> : null}
                {pending.map(r => <RecommendationCard key={r.id} {...r} />)}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
                {completed.length === 0 ? <p className="text-muted-foreground p-4">No completed recommendations yet.</p> : null}
                {completed.map(r => <RecommendationCard key={r.id} {...r} />)}
            </TabsContent>
        </Tabs>
    )
}
