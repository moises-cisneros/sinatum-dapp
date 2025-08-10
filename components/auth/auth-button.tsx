'use client'

import { useAuth, useWallets, useAuthNavigation } from '@/src/providers/auth-provider'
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
import { LogOut, Settings, User, Wallet, Plus } from 'lucide-react'

export function AuthButton() {
  const {
    ready,
    authenticated,
    user,
    login,
    logout,
    connectWallet,
    linkWallet
  } = useAuth()

  const { wallets } = useWallets()
  const { goToDashboard, goToHome } = useAuthNavigation()

  const handleDashboard = async () => {
    await goToDashboard()
  }

  const handleLogout = async () => {
    logout()
    await goToHome()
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

  const handleLogin = async () => {
    try {
      await login()
      // Redirigir al dashboard después del login exitoso
      await goToDashboard()
    } catch (error) {
      console.error('Error during login:', error)
    }
  }

  if (!ready) {
    return (
      <Button disabled className="bg-gradient-web3 opacity-50">
        Cargando...
      </Button>
    )
  }

  if (!authenticated) {
    return (
      <Button
        onClick={handleLogin}
        className="bg-gradient-web3 hover:glow-web3 transition-all duration-300"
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
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback>
              {user?.google?.name?.[0] || user?.email?.address?.[0]?.toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        {/* User Info */}
        <div className="flex flex-col space-y-1 p-3">
          <p className="text-sm font-medium leading-none">
            {user?.google?.name || user?.email?.address || 'Usuario'}
          </p>
          <p className="text-xs leading-none text-muted-foreground">
            {user?.email?.address}
          </p>
          {process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true' && (
            <Badge variant="secondary" className="text-xs w-fit">
              Modo Desarrollo 🚧
            </Badge>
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
                  {wallets?.length > 0 ? `${wallets.length} conectadas` : 'Sin wallets'}
                </p>
              </div>
            </div>
            {(!wallets || wallets.length === 0) && (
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
          {wallets && wallets.length > 0 && (
            <div className="mt-2 space-y-1">
              {wallets.map((wallet, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs">
                  <span className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    {wallet.walletClientType} - {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
                  </span>
                </div>
              ))}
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
          <span>Dashboard</span>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={(!wallets || wallets.length === 0) ? handleConnectWallet : undefined}>
          <Wallet className="mr-2 h-4 w-4" />
          <span>
            {(!wallets || wallets.length === 0) ? 'Conectar Wallet' : 'Gestionar Wallets'}
          </span>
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
