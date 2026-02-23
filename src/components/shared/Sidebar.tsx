'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
    LayoutDashboard,
    Users,
    LineChart,
    Building2,
    BookOpen,
    UserCircle,
    Menu,
    GraduationCap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet'
import { useState, useEffect } from 'react'

const routes = {
    admin: [
        {
            label: 'Dashboard',
            icon: LayoutDashboard,
            href: '/admin/dashboard',
        },
        {
            label: 'Analytics',
            icon: LineChart,
            href: '/admin/analytics',
        },
        {
            label: 'Faculties',
            icon: Building2,
            href: '/admin/faculties',
        },
        {
            label: 'Teachers',
            icon: Users,
            href: '/admin/teachers',
        },
        {
            label: 'Students',
            icon: GraduationCap,
            href: '/admin/students',
        },
        {
            label: 'Subjects',
            icon: BookOpen,
            href: '/admin/subjects',
        },
    ],
    teacher: [
        {
            label: 'Dashboard',
            icon: LayoutDashboard,
            href: '/teacher/dashboard',
        },
        {
            label: 'Students',
            icon: Users,
            href: '/teacher/students',
        },
    ],
    student: [
        {
            label: 'Dashboard',
            icon: LayoutDashboard,
            href: '/student/dashboard',
        },
        {
            label: 'Recommendations',
            icon: BookOpen,
            href: '/student/recommendations',
        },
        {
            label: 'Profile',
            icon: UserCircle,
            href: '/student/profile',
        },
    ]
}

export function Sidebar() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return null
    }

    // Determine the role based on the URL path
    const pathSegments = pathname.split('/')
    const roleMatch = pathSegments[1] as keyof typeof routes

    // Only show sidebar on role-specific routes
    if (!roleMatch || !routes[roleMatch]) {
        return null
    }

    const currentRoutes = routes[roleMatch]

    const SidebarContent = () => (
        <div className="space-y-4 py-4 flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-100">
            <div className="px-3 flex-1">
                <Link href="/" className="flex items-center pl-3 mb-10">
                    <h1 className="text-2xl font-bold">
                        UniCVM
                    </h1>
                </Link>
                <div className="space-y-1 mt-4">
                    {currentRoutes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            onClick={() => setOpen(false)}
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-slate-800 rounded-lg transition",
                                pathname.startsWith(route.href) ? "text-white bg-slate-800" : "text-slate-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("h-5 w-5 mr-3")} />
                                {route.label}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )

    return (
        <>
            {/* Mobile Sidebar */}
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 border-r-0 max-w-[280px]">
                    <SidebarContent />
                </SheetContent>
            </Sheet>

            {/* Desktop Sidebar */}
            <div className="hidden md:flex flex-col h-screen w-64 shrink-0 overflow-y-auto">
                <SidebarContent />
            </div>
        </>
    )
}
