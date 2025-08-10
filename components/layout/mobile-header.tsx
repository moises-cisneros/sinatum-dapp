'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Menu } from 'lucide-react'
import { MobileSidebar } from "@/components/layout/mobile-sidebar"

interface MobileHeaderProps {
    userName: string
    userAvatar?: string
    // Sidebar props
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

export function MobileHeader({
    userName,
    userAvatar,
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
}: MobileHeaderProps) {
    return (
        <header className="flex lg:hidden items-center justify-between px-4 py-3 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-3">
                {/* Mobile Menu */}
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="sm">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-72 sm:w-64">
                        <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                        <div className="h-full">
                            <MobileSidebar
                                unreadRequestsCount={unreadRequestsCount}
                                totalPendingNotifications={totalPendingNotifications}
                                pendingImpulses={pendingImpulses}
                                acceptImpulse={acceptImpulse}
                                rejectImpulse={rejectImpulse}
                                impulsesLoading={impulsesLoading}
                                setShowConnectionRequests={setShowConnectionRequests}
                                balance={balance}
                                onShowSettings={onShowSettings}
                                onLogout={onLogout}
                            />
                        </div>
                    </SheetContent>
                </Sheet>

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-gradient-web3 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">S</span>
                    </div>
                    <span className="font-bold text-lg">Sinatum</span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <ThemeToggle />
                <Avatar className="h-8 w-8">
                    <AvatarImage src={userAvatar} />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
        </header>
    )
}
