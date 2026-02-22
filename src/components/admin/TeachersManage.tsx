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
import { createTeacher, updateTeacher, deleteUserAndProfile } from '@/app/admin/actions'
import { toast } from 'sonner'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

type Teacher = {
    id: string
    email: string
    full_name: string
    created_at: string
}

export function TeachersManage({ teachers }: { teachers: Teacher[] }) {
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [currentEdit, setCurrentEdit] = useState<Teacher | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleAdd(formData: FormData) {
        setIsLoading(true)
        const result = await createTeacher(formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Teacher created successfully")
            setIsAddOpen(false)
        }
        setIsLoading(false)
    }

    async function handleEdit(formData: FormData) {
        if (!currentEdit) return
        setIsLoading(true)
        const result = await updateTeacher(currentEdit.id, formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Teacher updated successfully")
            setIsEditOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this teacher? This action cannot be undone.')) return

        setIsLoading(true)
        const result = await deleteUserAndProfile(id)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Teacher deleted successfully")
        }
        setIsLoading(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Add Teacher
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Teacher</DialogTitle>
                        </DialogHeader>
                        <form action={handleAdd} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="full_name">Full Name</Label>
                                <Input id="full_name" name="full_name" required placeholder="John Doe" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" required placeholder="teacher@university.edu" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Temporary Password</Label>
                                <Input id="password" name="password" type="text" required placeholder="Secure123!" />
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
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead className="hidden md:table-cell">Joined</TableHead>
                            <TableHead className="w-[100px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {teachers.map((teacher) => (
                            <TableRow key={teacher.id}>
                                <TableCell className="font-medium">{teacher.full_name}</TableCell>
                                <TableCell>{teacher.email}</TableCell>
                                <TableCell className="hidden md:table-cell text-muted-foreground">
                                    {new Date(teacher.created_at).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => {
                                                setCurrentEdit(teacher)
                                                setIsEditOpen(true)
                                            }}
                                        >
                                            <Pencil className="h-4 w-4 text-blue-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive"
                                            onClick={() => handleDelete(teacher.id)}
                                            disabled={isLoading}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {teachers.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                    No teachers found.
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
                        <DialogTitle>Edit Teacher</DialogTitle>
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
