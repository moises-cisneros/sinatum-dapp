'use client'

import { useState, useEffect, useCallback } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from '@/src/providers/auth-provider'
import { ConnectionProvider } from "@/src/providers/connection-context"
import { DashboardSidebar, MobileHeader, ConnectionRequestsPanel, NotificationsPanel } from "@/components/layout"
import { AuthButton } from "@/components/auth"
import { useConnections as useImpulseConnections } from "@/src/hooks/use-connections"

interface AppLayoutProps {
    children: React.ReactNode
}

function AppLayout({ children }: AppLayoutProps) {
    const { ready, authenticated, user } = useAuth()
    const router = useRouter()
    const pathname = usePathname()

    // Impulse system integration
    const userId = user?.id || 'mock-user-1'
    const {
        impulses,
        balance,
        isLoading: impulsesLoading,
        acceptImpulse,
        rejectImpulse,
    } = useImpulseConnections(userId)

    // State management
    const [showConnectionRequests, setShowConnectionRequests] = useState(false)
    const [localBalance, setLocalBalance] = useState(balance)

    // Update local balance when balance from hook changes
    useEffect(() => {
        setLocalBalance(balance)
    }, [balance])

    // Mock data - Balance siempre disponible para desarrollo
    const effectiveBalance = {
        USDC: localBalance.USDC || 150,
        XLM: localBalance.XLM || 300
    }

    const pendingImpulses = impulses.filter(impulse => impulse.status === 'pending' && impulse.toUserId === userId)
    const totalPendingNotifications = pendingImpulses.length

    // Handle actions
    const handleLogout = () => {
        // Clear profile data on logout
        if (typeof window !== 'undefined') {
            localStorage.removeItem('user_profile')
        }
        router.push('/')
    }

    const handleShowSettings = () => {
        router.push('/configuracion')
    }

    const userName = user?.google?.name || user?.email?.address || 'Usuario'
    const userAvatar = undefined // TODO: Add profile picture support

    // Redirect to landing if not authenticated
    useEffect(() => {
        if (ready && !authenticated && typeof window !== 'undefined') {
            router.push('/')
        }
    }, [ready, authenticated, router])

    // Cleanup modal states on unmount
    useEffect(() => {
        return () => {
            setShowConnectionRequests(false)
        }
    }, [])

    if (!ready) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <img
                            src="/logo.png"
                            alt="Sinatum"
                            className="w-16 h-16 object-contain"
                        />
                    </div>
                    <h2 className="text-2xl font-bold mb-4 text-foreground">Cargando...</h2>
                    <p className="text-muted-foreground">
                        Inicializando Sinatum
                    </p>
                </div>
            </div>
        )
    }

    if (!authenticated) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <img
                            src="/logo.png"
                            alt="Sinatum"
                            className="w-16 h-16 object-contain"
                        />
                    </div>
                    <h2 className="text-2xl font-bold mb-4 text-foreground">Acceso Requerido</h2>
                    <p className="text-muted-foreground mb-6">
                        Necesitas iniciar sesión para acceder a Sinatum.
                    </p>
                    <AuthButton />
                </div>
            </div>
        )
    }

    return (
        <>
            <ConnectionProvider>
                <div className="flex h-screen bg-background overflow-hidden">
                    {/* Sidebar - Solo visible en desktop */}
                    <DashboardSidebar
                        unreadRequestsCount={0}
                        totalPendingNotifications={totalPendingNotifications}
                        pendingImpulses={pendingImpulses}
                        acceptImpulse={acceptImpulse}
                        rejectImpulse={rejectImpulse}
                        impulsesLoading={impulsesLoading}
                        setShowConnectionRequests={setShowConnectionRequests}
                        balance={effectiveBalance}
                        onShowSettings={handleShowSettings}
                        onLogout={handleLogout}
                    />

                    {/* Mobile Layout - Solo visible en mobile */}
                    <div className="flex lg:hidden flex-col w-full min-h-screen">
                        {/* Mobile Header */}
                        <MobileHeader
                            userName={userName}
                            userAvatar={userAvatar}
                            unreadRequestsCount={0}
                            totalPendingNotifications={totalPendingNotifications}
                            pendingImpulses={pendingImpulses}
                            acceptImpulse={acceptImpulse}
                            rejectImpulse={rejectImpulse}
                            impulsesLoading={impulsesLoading}
                            setShowConnectionRequests={setShowConnectionRequests}
                            balance={effectiveBalance}
                            onShowSettings={handleShowSettings}
                            onLogout={handleLogout}
                        />

                        {/* Main Content - Mobile */}
                        <main className="flex-1 overflow-auto bg-background p-4">
                            {children}
                        </main>
                    </div>

                    {/* Desktop Layout - Solo visible en desktop */}
                    <div className="hidden lg:flex flex-col flex-1 min-h-screen">
                        {/* Main Content - Desktop */}
                        <main className="flex-1 overflow-auto bg-background p-6">
                            {children}
                        </main>
                    </div>
                </div>

                {/* Connection Requests Panel */}
                <ConnectionRequestsPanel 
                    open={showConnectionRequests}
                    onOpenChange={setShowConnectionRequests}
                />
            </ConnectionProvider>
        </>
    )
}

export default AppLayout
export { AppLayout }
