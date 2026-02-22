'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import Link from "next/link"

interface RiskStudent {
    id: string // Profile ID
    user_id: string
    users: { full_name: string } | null
    student_id: string
    risk_level: string
    academic_health_score: number
    engagement_score: number
}

export function RiskStudentsList({ students }: { students: RiskStudent[] }) {
    const [searchTerm, setSearchTerm] = useState("")

    // Sort by risk (High -> Medium -> Low), then by health score (lowest first)
    const sortedStudents = [...students].sort((a, b) => {
        const riskWeight = { 'high': 3, 'medium': 2, 'low': 1, 'unknown': 0 }
        const riskA = riskWeight[a.risk_level?.toLowerCase() as keyof typeof riskWeight] || 0
        const riskB = riskWeight[b.risk_level?.toLowerCase() as keyof typeof riskWeight] || 0

        if (riskA !== riskB) return riskB - riskA // Descending risk
        return a.academic_health_score - b.academic_health_score // Ascending health
    })

    const filteredStudents = sortedStudents.filter(s =>
        s.users?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.student_id?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const getRiskColor = (level: string) => {
        switch (level.toLowerCase()) {
            case 'high': return 'bg-red-500 hover:bg-red-600'
            case 'medium': return 'bg-yellow-500 hover:bg-yellow-600'
            case 'low': return 'bg-green-500 hover:bg-green-600'
            default: return 'bg-gray-500 hover:bg-gray-600'
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Input
                    placeholder="Search by name or ID..."
                    className="max-w-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>ID</TableHead>
                            <TableHead>Risk Level</TableHead>
                            <TableHead className="text-right">Health Score</TableHead>
                            <TableHead className="text-right">Engagement</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredStudents.map((student) => (
                            <TableRow key={student.id}>
                                <TableCell className="font-medium">{student.users?.full_name || 'Unknown'}</TableCell>
                                <TableCell>{student.student_id}</TableCell>
                                <TableCell>
                                    <Badge className={`${getRiskColor(student.risk_level)} text-white`}>
                                        {student.risk_level?.toUpperCase() || 'UNKNOWN'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <span className={student.academic_health_score < 60 ? 'text-red-500 font-bold' : ''}>
                                        {student.academic_health_score}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right">{student.engagement_score}</TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/teacher/students/${student.id}`}>
                                        <Button variant="outline" size="sm">View Details</Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                        {filteredStudents.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-muted-foreground p-4">
                                    No students found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
