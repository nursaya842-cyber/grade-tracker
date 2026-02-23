'use client'

import { useState } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, ArrowLeft, GraduationCap, Calendar, BookOpen } from 'lucide-react'
import { addAttendance, deleteAttendance, addGrade, deleteGrade } from '@/app/teacher/actions'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

type Props = {
    student: any
    attendance: any[]
    grades: any[]
    subjects: any[]
}

export function StudentPerformanceManage({ student, attendance, grades, subjects }: Props) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isAttendanceOpen, setIsAttendanceOpen] = useState(false)
    const [isGradeOpen, setIsGradeOpen] = useState(false)

    async function handleAddAttendance(formData: FormData) {
        setIsLoading(true)
        formData.append('student_id', student.id)
        const result = await addAttendance(formData)
        if (result.error) toast.error(result.error)
        else {
            toast.success("Attendance recorded")
            setIsAttendanceOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDeleteAttendance(id: string) {
        if (!confirm('Delete this record?')) return
        setIsLoading(true)
        const result = await deleteAttendance(id, student.id)
        if (result.error) toast.error(result.error)
        else toast.success("Record deleted")
        setIsLoading(false)
    }

    async function handleAddGrade(formData: FormData) {
        setIsLoading(true)
        formData.append('student_id', student.id)
        const result = await addGrade(formData)
        if (result.error) toast.error(result.error)
        else {
            toast.success("Grade added")
            setIsGradeOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDeleteGrade(id: string) {
        if (!confirm('Delete this grade?')) return
        setIsLoading(true)
        const result = await deleteGrade(id, student.id)
        if (result.error) toast.error(result.error)
        else toast.success("Grade deleted")
        setIsLoading(false)
    }

    return (
        <div className="space-y-6">
            <Button variant="ghost" onClick={() => router.back()} className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to List
            </Button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{student.users.full_name}</h1>
                    <div className="flex gap-4 mt-2 text-muted-foreground">
                        <span className="flex items-center gap-1"><GraduationCap className="h-4 w-4" /> {student.student_id}</span>
                        <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {student.faculty}, Year {student.course}</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Badge variant={student.risk_level === 'high' ? 'destructive' : student.risk_level === 'medium' ? 'secondary' : 'default'} className="uppercase">
                        Risk: {student.risk_level}
                    </Badge>
                </div>
            </div>

            <Tabs defaultValue="attendance" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-md">
                    <TabsTrigger value="attendance">Attendance History</TabsTrigger>
                    <TabsTrigger value="grades">Grade Book</TabsTrigger>
                </TabsList>

                {/* --- ATTENDANCE TAB --- */}
                <TabsContent value="attendance" className="space-y-4 pt-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Attendance</h2>
                        <Dialog open={isAttendanceOpen} onOpenChange={setIsAttendanceOpen}>
                            <DialogTrigger asChild>
                                <Button className="gap-2"><Plus className="h-4 w-4" /> Add Record</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader><DialogTitle>Mark Attendance</DialogTitle></DialogHeader>
                                <form action={handleAddAttendance} className="space-y-4 pt-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="date">Date</Label>
                                        <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Select name="subject" required>
                                            <SelectTrigger><SelectValue placeholder="Choose subject" /></SelectTrigger>
                                            <SelectContent>
                                                {subjects.map(s => <SelectItem key={s.code} value={s.name}>{s.name} ({s.code})</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="status">Status</Label>
                                        <Select name="status" required defaultValue="present">
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="present">Present</SelectItem>
                                                <SelectItem value="absent">Absent</SelectItem>
                                                <SelectItem value="late">Late</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="flex justify-end gap-2 pt-2">
                                        <Button type="button" variant="outline" onClick={() => setIsAttendanceOpen(false)}>Cancel</Button>
                                        <Button type="submit" disabled={isLoading}>Save</Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-[80px] text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {attendance.map(h => (
                                    <TableRow key={h.id}>
                                        <TableCell>{h.date}</TableCell>
                                        <TableCell>{h.subject}</TableCell>
                                        <TableCell>
                                            <Badge variant={h.status === 'present' ? 'default' : h.status === 'late' ? 'secondary' : 'destructive'}>
                                                {h.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteAttendance(h.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {attendance.length === 0 && <TableRow><TableCell colSpan={4} className="text-center py-8 text-muted-foreground">No records</TableCell></TableRow>}
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>

                {/* --- GRADES TAB --- */}
                <TabsContent value="grades" className="space-y-4 pt-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Grades</h2>
                        <Dialog open={isGradeOpen} onOpenChange={setIsGradeOpen}>
                            <DialogTrigger asChild>
                                <Button className="gap-2"><Plus className="h-4 w-4" /> Add Grade</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader><DialogTitle>Add New Grade</DialogTitle></DialogHeader>
                                <form action={handleAddGrade} className="space-y-4 pt-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="subject-grade">Subject</Label>
                                        <Select name="subject" required>
                                            <SelectTrigger><SelectValue placeholder="Choose subject" /></SelectTrigger>
                                            <SelectContent>
                                                {subjects.map(s => <SelectItem key={s.code} value={s.name}>{s.name} ({s.code})</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="grade">Grade (0-100)</Label>
                                        <Input id="grade" name="grade" type="number" min="0" max="100" required />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="semester">Semester</Label>
                                        <Select name="semester" defaultValue="Spring 2026">
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Fall 2025">Fall 2025</SelectItem>
                                                <SelectItem value="Spring 2026">Spring 2026</SelectItem>
                                                <SelectItem value="Summer 2026">Summer 2026</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="flex justify-end gap-2 pt-2">
                                        <Button type="button" variant="outline" onClick={() => setIsGradeOpen(false)}>Cancel</Button>
                                        <Button type="submit" disabled={isLoading}>Save</Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Grade</TableHead>
                                    <TableHead>Semester</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="w-[80px] text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {grades.map(g => (
                                    <TableRow key={g.id}>
                                        <TableCell className="font-medium">{g.subject}</TableCell>
                                        <TableCell>
                                            <Badge variant={g.grade >= 70 ? 'default' : g.grade >= 50 ? 'secondary' : 'destructive'} className="text-lg">
                                                {g.grade}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{g.semester}</TableCell>
                                        <TableCell className="text-muted-foreground text-sm">{g.date}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteGrade(g.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {grades.length === 0 && <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No grades found</TableCell></TableRow>}
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
