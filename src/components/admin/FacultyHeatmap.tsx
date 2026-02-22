'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function FacultyHeatmap({ data }: { data: any[] }) {
    // Aggregate data dynamically: rows = faculty, cols = course (year)
    const faculties = Array.from(new Set(data.map(d => d.faculty)))
    const courses = Array.from(new Set(data.map(d => d.course))).sort((a, b) => a - b)

    const getHeatColor = (score: number) => {
        if (score < 60) return 'bg-red-500 text-white'
        if (score < 80) return 'bg-yellow-500 text-white'
        return 'bg-green-500 text-white'
    }

    // Helper to find avg health securely per faculty/course
    function getScore(faculty: string, course: number) {
        const students = data.filter(d => d.faculty === faculty && d.course === course)
        if (students.length === 0) return null
        const avg = students.reduce((acc, curr) => acc + curr.academic_health_score, 0) / students.length
        return Math.round(avg)
    }

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>Faculty Risk Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Faculty</TableHead>
                                {courses.map(c => <TableHead key={c} className="text-center">Year {c}</TableHead>)}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {faculties.map(faculty => (
                                <TableRow key={faculty}>
                                    <TableCell className="font-medium">{faculty}</TableCell>
                                    {courses.map(course => {
                                        const score = getScore(faculty, course)
                                        return (
                                            <TableCell key={`${faculty}-${course}`} className="text-center p-0">
                                                {score !== null ? (
                                                    <div className={`w-full h-full p-2 flex items-center justify-center ${getHeatColor(score)}`}>
                                                        {score}
                                                    </div>
                                                ) : (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </TableCell>
                                        )
                                    })}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
