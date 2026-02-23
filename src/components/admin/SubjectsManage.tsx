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
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react'
import { createSubject, updateSubject, deleteSubject } from '@/app/admin/actions'
import { toast } from 'sonner'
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
import { Badge } from "@/components/ui/badge"

type Faculty = {
    id: string
    name: string
}

type Subject = {
    id: string
    name: string
    code: string
    faculty_id: string | null
    description: string | null
    faculties?: Faculty | null
}

export function SubjectsManage({ subjects, faculties }: { subjects: Subject[], faculties: Faculty[] }) {
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [currentEdit, setCurrentEdit] = useState<Subject | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleAdd(formData: FormData) {
        setIsLoading(true)
        const result = await createSubject(formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Subject created successfully")
            setIsAddOpen(false)
        }
        setIsLoading(false)
    }

    async function handleEdit(formData: FormData) {
        if (!currentEdit) return
        setIsLoading(true)
        const result = await updateSubject(currentEdit.id, formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Subject updated successfully")
            setIsEditOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this subject?')) return

        setIsLoading(true)
        const result = await deleteSubject(id)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Subject deleted successfully")
        }
        setIsLoading(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Add Subject
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Subject</DialogTitle>
                        </DialogHeader>
                        <form action={handleAdd} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Subject Name</Label>
                                <Input id="name" name="name" required placeholder="e.g. Data Science" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="code">Subject Code</Label>
                                <Input id="code" name="code" required placeholder="e.g. CS101" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="faculty_id">Faculty</Label>
                                <Select name="faculty_id">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select faculty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None</SelectItem>
                                        {faculties.map((f) => (
                                            <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description (Optional)</Label>
                                <Input id="description" name="description" placeholder="Brief description" />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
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
                            <TableHead>Code</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Faculty</TableHead>
                            <TableHead className="w-[100px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {subjects.map((subject) => (
                            <TableRow key={subject.id}>
                                <TableCell>
                                    <Badge variant="outline" className="font-mono">{subject.code}</Badge>
                                </TableCell>
                                <TableCell className="font-medium">{subject.name}</TableCell>
                                <TableCell>
                                    {subject.faculties?.name || (
                                        <span className="text-muted-foreground text-xs italic">Unassigned</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => {
                                                setCurrentEdit(subject)
                                                setIsEditOpen(true)
                                            }}
                                        >
                                            <Pencil className="h-4 w-4 text-blue-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive"
                                            onClick={() => handleDelete(subject.id)}
                                            disabled={isLoading}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {subjects.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                    No subjects found.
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
                        <DialogTitle>Edit Subject</DialogTitle>
                    </DialogHeader>
                    {currentEdit && (
                        <form action={handleEdit} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-name">Subject Name</Label>
                                <Input id="edit-name" name="name" defaultValue={currentEdit.name} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-code">Subject Code</Label>
                                <Input id="edit-code" name="code" defaultValue={currentEdit.code} required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-faculty_id">Faculty</Label>
                                <Select name="faculty_id" defaultValue={currentEdit.faculty_id || "none"}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select faculty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None</SelectItem>
                                        {faculties.map((f) => (
                                            <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="edit-description">Description</Label>
                                <Input id="edit-description" name="description" defaultValue={currentEdit.description || ''} />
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
