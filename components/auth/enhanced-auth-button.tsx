'use client'

import { useSinatumUser } from '@/src/hooks/use-sinatum-user'
import { usePrivy, useWallets } from '@privy-io/react-auth'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogOut, Settings, User, Wallet, Plus, Star, Users } from 'lucide-react'

export function EnhancedAuthButton() {
    const {
        privyUser,
        authenticated,
        ready,
        wallets,
        sinatumUser,
        loading,
        isNewUser
    } = useSinatumUser()

    const { login, logout, connectWallet, linkWallet } = usePrivy()

    const handleDashboard = () => {
        if (typeof window !== 'undefined') {
            window.location.href = '/dashboard'
        }
    }

    const handleLogout = () => {
        logout()
        if (typeof window !== 'undefined') {
            window.location.href = '/'
        }
    }

    const handleConnectWallet = async () => {
        try {
            await connectWallet()
        } catch (error) {
            console.error('Error connecting wallet:', error)
        }
    }

    const handleLinkWallet = async () => {
        try {
            await linkWallet()
        } catch (error) {
            console.error('Error linking wallet:', error)
        }
    }

    if (!ready || loading) {
        return (
            <Button disabled className="bg-gradient-to-r from-purple-600 to-blue-600 opacity-50">
                Cargando...
            </Button>
        )
    }

    if (!authenticated) {
        return (
            <Button
                onClick={() => login()}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
                Unirse Ahora
            </Button>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback>
                            {privyUser?.google?.name?.[0] || privyUser?.email?.address?.[0]?.toUpperCase() || sinatumUser?.username?.[0]?.toUpperCase() || 'U'}
                        </AvatarFallback>
                    </Avatar>
                    {isNewUser && (
                        <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-xs text-white">✨</span>
                        </div>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end" forceMount>
                {/* User Info */}
                <div className="flex flex-col space-y-1 p-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium leading-none">
                                {sinatumUser?.username || privyUser?.google?.name || privyUser?.email?.address || 'Builder'}
                            </p>
                            <p className="text-xs leading-none text-muted-foreground">
                                {privyUser?.email?.address}
                            </p>
                        </div>
                        {isNewUser && (
                            <Badge variant="secondary" className="text-xs">
                                ¡Nuevo!
                            </Badge>
                        )}
                    </div>

                    {/* Sinatum Profile Stats */}
                    {sinatumUser && (
                        <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t">
                            <div className="text-center">
                                <div className="text-sm font-bold text-purple-600">{sinatumUser.reputation}</div>
                                <div className="text-xs text-muted-foreground">Rep</div>
                            </div>
                            <div className="text-center">
                                <div className="text-sm font-bold text-blue-600">{sinatumUser.followers}</div>
                                <div className="text-xs text-muted-foreground">Followers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-sm font-bold text-green-600">{sinatumUser.totalProjects}</div>
                                <div className="text-xs text-muted-foreground">Proyectos</div>
                            </div>
                        </div>
                    )}
                </div>

                <DropdownMenuSeparator />

                {/* Wallet Status */}
                <div className="px-3 py-2">
                    <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg border">
                        <div className="flex items-center space-x-2">
                            <Wallet className="h-4 w-4 text-purple-600" />
                            <div>
                                <p className="text-xs font-medium">Wallets Web3</p>
                                <p className="text-xs text-muted-foreground">
                                    {wallets.length > 0 ? `${wallets.length} conectadas` : 'Sin wallets'}
                                </p>
                            </div>
                        </div>
                        {wallets.length === 0 && (
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={handleConnectWallet}
                                className="h-8 text-xs"
                            >
                                <Plus className="mr-1 h-3 w-3" />
                                Conectar
                            </Button>
                        )}
                    </div>

                    {/* Lista de wallets conectadas */}
                    {wallets.length > 0 && (
                        <div className="mt-2 space-y-1">
                            {wallets.slice(0, 2).map((wallet, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs">
                                    <span className="flex items-center">
                                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                        {wallet.walletClientType} - {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                                    </span>
                                </div>
                            ))}
                            {wallets.length > 2 && (
                                <div className="text-xs text-muted-foreground text-center">
                                    +{wallets.length - 2} más
                                </div>
                            )}
                            <Button
                                size="sm"
                                variant="ghost"
                                onClick={handleLinkWallet}
                                className="w-full h-6 text-xs"
                            >
                                <Plus className="mr-1 h-3 w-3" />
                                Agregar Wallet
                            </Button>
                        </div>
                    )}
                </div>

                <DropdownMenuSeparator />

                {/* Actions */}
                <DropdownMenuItem onClick={handleDashboard}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Mi Perfil</span>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={wallets.length === 0 ? handleConnectWallet : undefined}>
                    <Wallet className="mr-2 h-4 w-4" />
                    <span>
                        {wallets.length === 0 ? 'Conectar Wallet' : 'Gestionar Wallets'}
                    </span>
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <Users className="mr-2 h-4 w-4" />
                    <span>Mi Red</span>
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configuración</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Cerrar Sesión</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
