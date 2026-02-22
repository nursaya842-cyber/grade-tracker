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
import { createFaculty, updateFaculty, deleteFaculty } from '@/app/admin/actions'
import { toast } from 'sonner'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

type Faculty = {
    id: string
    name: string
    description: string | null
    created_at: string
}

export function FacultiesManage({ faculties }: { faculties: Faculty[] }) {
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [currentEdit, setCurrentEdit] = useState<Faculty | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleAdd(formData: FormData) {
        setIsLoading(true)
        const result = await createFaculty(formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Faculty created successfully")
            setIsAddOpen(false)
        }
        setIsLoading(false)
    }

    async function handleEdit(formData: FormData) {
        if (!currentEdit) return
        setIsLoading(true)
        const result = await updateFaculty(currentEdit.id, formData)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Faculty updated successfully")
            setIsEditOpen(false)
        }
        setIsLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this faculty?')) return

        setIsLoading(true)
        const result = await deleteFaculty(id)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success("Faculty deleted successfully")
        }
        setIsLoading(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" /> Add Faculty
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Faculty</DialogTitle>
                        </DialogHeader>
                        <form action={handleAdd} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Faculty Name</Label>
                                <Input id="name" name="name" required placeholder="e.g. Science" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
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
                            <TableHead>Name</TableHead>
                            <TableHead className="hidden md:table-cell">Description</TableHead>
                            <TableHead className="w-[100px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {faculties.map((faculty) => (
                            <TableRow key={faculty.id}>
                                <TableCell className="font-medium">{faculty.name}</TableCell>
                                <TableCell className="hidden md:table-cell text-muted-foreground">
                                    {faculty.description || '-'}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => {
                                                setCurrentEdit(faculty)
                                                setIsEditOpen(true)
                                            }}
                                        >
                                            <Pencil className="h-4 w-4 text-blue-500" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-destructive"
                                            onClick={() => handleDelete(faculty.id)}
                                            disabled={isLoading}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {faculties.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                                    No faculties found.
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
                        <DialogTitle>Edit Faculty</DialogTitle>
                    </DialogHeader>
                    {currentEdit && (
                        <form action={handleEdit} className="space-y-4 pt-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-name">Faculty Name</Label>
                                <Input id="edit-name" name="name" defaultValue={currentEdit.name} required />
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
