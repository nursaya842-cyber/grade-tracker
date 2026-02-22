'use client'

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, FileText } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface RecommendationCardProps {
    id: string
    title: string
    description: string
    type: string
    priority: number
    status: string
}

export function RecommendationCard({ id, title, description, type, priority, status }: RecommendationCardProps) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    const getTypeIcon = () => {
        switch (type) {
            case 'academic': return <BookOpen className="h-5 w-5 text-red-500" />
            case 'social': return <Users className="h-5 w-5 text-blue-500" />
            case 'administrative': return <FileText className="h-5 w-5 text-yellow-500" />
            default: return <BookOpen className="h-5 w-5" />
        }
    }

    const renderStars = () => {
        return Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`text-lg ${i < priority ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
        ))
    }

    const handleAction = async (action: 'complete' | 'dismiss') => {
        try {
            setIsLoading(true)
            const res = await fetch(`/api/recommendations/${id}/${action}`, { method: 'POST' })
            const data = await res.json()

            if (data.success) {
                toast.success(`Recommendation ${action}d`)
                router.refresh()
            } else {
                toast.error(`Failed to ${action} recommendation: ${data.error}`)
            }
        } catch (error) {
            toast.error("An unexpected error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className={`mb-4 ${status === 'completed' ? 'opacity-60 bg-gray-50' : ''}`}>
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="p-2 bg-muted rounded-full">
                    {getTypeIcon()}
                </div>
                <div className="flex-1">
                    <CardTitle className="text-lg">{title}</CardTitle>
                </div>
                <div>
                    {status === 'pending' && <div className="flex">{renderStars()}</div>}
                    {status === 'completed' && <Badge variant="secondary">Completed</Badge>}
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{description}</p>
            </CardContent>
            {status === 'pending' && (
                <CardFooter className="flex justify-end gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAction('dismiss')}
                        disabled={isLoading}
                    >
                        Dismiss
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => handleAction('complete')}
                        disabled={isLoading}
                    >
                        {isLoading ? "Processing..." : "Complete Action"}
                    </Button>
                </CardFooter>
            )}
        </Card>
    )
}
