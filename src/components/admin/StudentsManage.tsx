'use client'

import { useState } from 'react'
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
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { createStudent, updateStudent, deleteUserAndProfile } from '@/app/admin/actions'
import { toast } from 'sonner'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type Student = {
    id: string
    email: string
    full_name: string
    created_at: string
    profile_id: string | null
    faculty: string
    course: number
    student_id: string
}

export function StudentsManage({ students, faculties }: { students: Student[], faculties: string[] }) {
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [currentEdit, setCurrentEdit] = useState<Student | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleAdd(formData: FormData) {
        setIsLoading(true)
        const result = await createStudent(formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Student created successfully")
            setIsAddOpen(false)
        }
        setIsLoading(false)
    }

    async function handleEdit(formData: FormData) {
        if (!currentEdit) return
        setIsLoading(true)
        // Add profile_id to formData so the action knows which profile to update
        if (currentEdit.profile_id) {
            formData.append('profile_id', currentEdit.profile_id)
        }

        const result = await updateStudent(currentEdit.id, formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Student updated successfully")
            setIsEditOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this student? This action cannot be undone.')) return

        setIsLoading(true)
        const result = await deleteUserAndProfile(id)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Student deleted successfully")
        }
        setIsLoading(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Add Student
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Student</DialogTitle>
                        </DialogHeader>
                        <form action={handleAdd} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="full_name">Full Name</Label>
                                <Input id="full_name" name="full_name" required placeholder="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" required placeholder="student@university.edu" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Temporary Password</Label>
                                <Input id="password" name="password" type="text" required placeholder="Secure123!" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="student_id">Student ID (Optional)</Label>
                                <Input id="student_id" name="student_id" placeholder="STU-1234" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="faculty">Faculty</Label>
                                    <Select name="faculty" required defaultValue={faculties[0] || 'General'}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select faculty" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {faculties.length > 0 ? faculties.map(f => (
                                                <SelectItem key={f} value={f}>{f}</SelectItem>
                                            )) : (
                                                <SelectItem value="General">General</SelectItem>
                                            )}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="course">Course Year</Label>
                                    <Input id="course" name="course" type="number" min="1" max="6" defaultValue="1" required />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                                <Button type="submit" disabled={isLoading}>Save</Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="border rounded-md overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student ID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Faculty</TableHead>
                            <TableHead>Course</TableHead>
                            <TableHead className="w-[100px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {students.map((student) => (
                            <TableRow key={student.id}>
                                <TableCell className="font-mono text-xs">{student.student_id}</TableCell>
                                <TableCell className="font-medium">{student.full_name}</TableCell>
                                <TableCell>{student.email}</TableCell>
                                <TableCell>{student.faculty}</TableCell>
                                <TableCell>{student.course}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => {
                                                setCurrentEdit(student)
                                                setIsEditOpen(true)
                                            }}
                                        >
                                            <Pencil className="h-4 w-4 text-blue-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive"
                                            onClick={() => handleDelete(student.id)}
                                            disabled={isLoading}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {students.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                    No students found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Edit Dialog */}
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Student</DialogTitle>
                    </DialogHeader>
                    {currentEdit && (
                        <form action={handleEdit} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label>Email</Label>
                                <Input disabled defaultValue={currentEdit.email} />
                                <p className="text-xs text-muted-foreground">Email cannot be changed here.</p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-full_name">Full Name</Label>
                                <Input id="edit-full_name" name="full_name" defaultValue={currentEdit.full_name} required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="edit-faculty">Faculty</Label>
                                    <Select name="faculty" required defaultValue={currentEdit.faculty}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select faculty" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {faculties.length > 0 ? faculties.map(f => (
                                                <SelectItem key={f} value={f}>{f}</SelectItem>
                                            )) : (
                                                <SelectItem value="General">General</SelectItem>
                                            )}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="edit-course">Course Year</Label>
                                    <Input id="edit-course" name="course" type="number" min="1" max="6" defaultValue={currentEdit.course} required />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
                                <Button type="submit" disabled={isLoading}>Update</Button>
                            </div>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
