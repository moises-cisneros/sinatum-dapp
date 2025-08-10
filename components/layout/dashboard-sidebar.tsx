'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Home, Compass, Bell, Users, Zap, User, MoreHorizontal, Settings, LogOut, HelpCircle, Info } from 'lucide-react'
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { ImpulseNotifications } from "@/components/connections/impulse-notifications"
import { cn } from "@/lib/utils"

interface DashboardSidebarProps {
    unreadRequestsCount: number
    totalPendingNotifications: number
    pendingImpulses: any[]
    acceptImpulse: (impulseId: string) => Promise<void>
    rejectImpulse: (impulseId: string) => Promise<void>
    impulsesLoading: boolean
    setShowConnectionRequests: (show: boolean) => void
    balance?: {
        USDC: number
        XLM: number
    }
    onShowSettings?: () => void
    onLogout?: () => void
}

export function DashboardSidebar({
    unreadRequestsCount,
    totalPendingNotifications,
    pendingImpulses,
    acceptImpulse,
    rejectImpulse,
    impulsesLoading,
    setShowConnectionRequests,
    balance,
    onShowSettings,
    onLogout
}: DashboardSidebarProps) {
    const pathname = usePathname()
    const isLowBalance = balance && (balance.USDC < 10 && balance.XLM < 20)
    const sidebarItems = [
        {
            href: "/home",
            label: "Feed",
            icon: Home,
            badge: null
        },
        {
            href: "/descubrir",
            label: "Descubrir",
            icon: Compass,
            badge: null
        },
        {
            href: "/mi-red",
            label: "Mi Red",
            icon: Users,
            badge: null
        },
        {
            href: "/energia",
            label: "Energía",
            icon: Zap,
            badge: isLowBalance ? "!" : null
        }
    ]

    return (
        <div className="hidden lg:flex w-64 flex-col border-r border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 h-screen">
            {/* Header */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-border shrink-0">
                <div className="w-8 h-8 bg-gradient-web3 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-bold text-xl">Sinatum</span>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-4 py-6 overflow-y-auto">
                <nav className="space-y-2">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.label}
                                {item.badge && (
                                    <Badge variant="destructive" className="ml-auto">
                                        {item.badge}
                                    </Badge>
                                )}
                            </Link>
                        )
                    })}

                    <button
                        onClick={() => setShowConnectionRequests(true)}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-accent"
                    >
                        <Bell className="h-4 w-4" />
                        Notificaciones
                        {totalPendingNotifications > 0 && (
                            <Badge variant="destructive" className="ml-auto">
                                {totalPendingNotifications}
                            </Badge>
                        )}
                    </button>

                    <Link
                        href="/perfil"
                        className={cn(
                            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            pathname === "/perfil"
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                    >
                        <User className="h-4 w-4" />
                        Perfil
                    </Link>

                    {/* Ver más section */}
                    <div className="mt-4 pt-4 border-t border-border">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-accent">
                                    <MoreHorizontal className="h-4 w-4" />
                                    Ver más
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48">
                                <DropdownMenuItem asChild>
                                    <Link href="/configuracion" className="flex items-center">
                                        <Settings className="h-4 w-4 mr-2" />
                                        Configuración
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/ayuda" className="flex items-center">
                                        <HelpCircle className="h-4 w-4 mr-2" />
                                        Ayuda y Soporte
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/acerca" className="flex items-center">
                                        <Info className="h-4 w-4 mr-2" />
                                        Acerca de Sinatum
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={onLogout} className="text-destructive">
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Cerrar Sesión
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </nav>

                {/* Impulse Notifications Section */}
                {pendingImpulses.length > 0 && (
                    <div className="mt-6">
                        <div className="text-xs font-medium text-muted-foreground mb-3 px-3">IMPULSOS PENDIENTES</div>
                        <ImpulseNotifications
                            impulses={pendingImpulses}
                            onAcceptImpulse={async (impulseId: string) => {
                                try {
                                    await acceptImpulse(impulseId)
                                } catch (error) {
                                    console.error('Error accepting impulse:', error)
                                }
                            }}
                            onRejectImpulse={async (impulseId: string) => {
                                try {
                                    await rejectImpulse(impulseId)
                                } catch (error) {
                                    console.error('Error rejecting impulse:', error)
                                }
                            }}
                            loading={impulsesLoading}
                        />
                    </div>
                )}
            </div>

            {/* Footer - Solo ThemeToggle */}
            <div className="p-4 border-t border-border">
                <div className="flex items-center justify-center">
                    <ThemeToggle />
                </div>
            </div>
        </div>
    )
}
