'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface DesktopHeaderProps {
    userName: string
    userAvatar?: string
}

export function DesktopHeader({ userName, userAvatar }: DesktopHeaderProps) {
    return (
        <header className="hidden lg:flex items-center justify-between px-6 py-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-4">
                {/* Contenido del header desktop si es necesario */}
            </div>

            <div className="flex items-center gap-4">
                {/* Avatar del usuario visible solo en desktop */}
            </div>
        </header>
    )
}
