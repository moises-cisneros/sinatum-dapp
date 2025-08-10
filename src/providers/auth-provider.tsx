'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { usePrivy, useWallets as usePrivyWallets } from '@privy-io/react-auth'
import { PrivyProvider } from '@privy-io/react-auth'
import { AuthContextType, WalletsContextType, AuthUser, AuthWallet } from '@/src/types/auth'
import { AuthServiceManager, AuthFactory } from '@/lib/auth/auth-factory'
import { NavigationService } from '@/lib/auth/auth-service'
import { adaptPrivyUser, adaptPrivyWallets } from '@/lib/auth/privy-adapters'
import { AUTH_CONFIG } from '@/src/constants/auth'

// Contexts
const AuthContext = createContext<AuthContextType | null>(null)
const WalletsContext = createContext<WalletsContextType | null>(null)

// Mock Provider Component
function MockAuthProviderInner({ children }: { children: React.ReactNode }) {
    const [ready, setReady] = useState(false)
    const [authenticated, setAuthenticated] = useState(false)
    const [user, setUser] = useState<AuthUser | null>(null)
    const [wallets, setWallets] = useState<AuthWallet[]>([])

    useEffect(() => {
        const authService = AuthServiceManager.getInstance()

        const initializeAuth = async () => {
            await authService.initialize()
            setReady(authService.isReady())
            setAuthenticated(authService.isAuthenticated())
            setUser(authService.getUser())
            setWallets(authService.getWallets())
        }

        initializeAuth()
    }, [])

    const handleLogin = async () => {
        const authService = AuthServiceManager.getInstance()
        await authService.login()
        setAuthenticated(authService.isAuthenticated())
        setUser(authService.getUser())
        setWallets(authService.getWallets())
        
        // Redirigir al dashboard después del login (igual que Privy)
        if (authService.isAuthenticated()) {
            NavigationService.goToDashboard()
        }
    }

    const handleLogout = () => {
        const authService = AuthServiceManager.getInstance()
        authService.logout()
        setAuthenticated(authService.isAuthenticated())
        setUser(authService.getUser())
        setWallets(authService.getWallets())
    }

    const handleConnectWallet = async () => {
        const authService = AuthServiceManager.getInstance()
        await authService.connectWallet()
        setWallets(authService.getWallets())
    }

    const handleLinkWallet = async () => {
        const authService = AuthServiceManager.getInstance()
        await authService.linkWallet()
        setWallets(authService.getWallets())
    }

    return (
        <AuthContext.Provider
            value={{
                ready,
                authenticated,
                user,
                login: handleLogin,
                logout: handleLogout,
                connectWallet: handleConnectWallet,
                linkWallet: handleLinkWallet,
            }}
        >
            <WalletsContext.Provider value={{ wallets }}>
                {children}
            </WalletsContext.Provider>
        </AuthContext.Provider>
    )
}

// Privy Provider Component con manejo de errores
function PrivyAuthProviderInner({ children }: { children: React.ReactNode }) {
    const [initError, setInitError] = useState<string | null>(null)

    try {
        const privyAuth = usePrivy()
        const privyWallets = usePrivyWallets()

        const handleLogin = async () => {
            try {
                await privyAuth.login()
            } catch (error) {
                console.error('Error during login:', error)
            }
        }

        const handleConnectWallet = async () => {
            try {
                return privyAuth.connectWallet()
            } catch (error) {
                console.error('Error connecting wallet:', error)
            }
        }

        const handleLinkWallet = async () => {
            try {
                return privyAuth.linkWallet()
            } catch (error) {
                console.error('Error linking wallet:', error)
            }
        }

        if (initError) {
            console.error('Privy initialization error:', initError)
            return <MockAuthProviderInner>{children}</MockAuthProviderInner>
        }

        return (
            <AuthContext.Provider
                value={{
                    ready: privyAuth.ready,
                    authenticated: privyAuth.authenticated,
                    user: adaptPrivyUser(privyAuth.user),
                    login: handleLogin,
                    logout: privyAuth.logout,
                    connectWallet: handleConnectWallet,
                    linkWallet: handleLinkWallet,
                }}
            >
                <WalletsContext.Provider value={{ wallets: adaptPrivyWallets(privyWallets.wallets || []) }}>
                    {children}
                </WalletsContext.Provider>
            </AuthContext.Provider>
        )
    } catch (error) {
        console.error('Error in PrivyAuthProviderInner:', error)
        setInitError(error instanceof Error ? error.message : 'Unknown error')
        return <MockAuthProviderInner>{children}</MockAuthProviderInner>
    }
}

// Main Auth Provider
export function AuthProvider({ children }: { children: React.ReactNode }) {
    // Usar la configuración del environment en lugar de forzar mock
    const shouldUseMock = AUTH_CONFIG.PROVIDER === 'mock'

    if (shouldUseMock) {
        console.log('🚧 Using Mock Auth Provider (configured via NEXT_PUBLIC_USE_MOCK_AUTH)')
        return <MockAuthProviderInner>{children}</MockAuthProviderInner>
    }

    console.log('🔐 Using Privy Auth Provider')
    if (!AUTH_CONFIG.PRIVY_APP_ID) {
        console.warn('NEXT_PUBLIC_PRIVY_APP_ID no está configurado')
        return <MockAuthProviderInner>{children}</MockAuthProviderInner>
    }

    try {
        return (
            <PrivyProvider
                appId={AUTH_CONFIG.PRIVY_APP_ID}
                config={{
                    // Solo métodos básicos para evitar problemas con wallets
                    loginMethods: ['email', 'wallet'],
                    appearance: {
                        theme: 'dark'
                    },
                    // Configuración más robusta para wallets
                    embeddedWallets: {
                        createOnLogin: 'users-without-wallets',
                        requireUserPasswordOnCreate: false,
                        showWalletUIs: true,
                    },
                    // Deshabilitar algunos features problemáticos
                    supportedChains: undefined,
                    walletConnectCloudProjectId: undefined,
                }}
            >
                <PrivyAuthProviderInner>{children}</PrivyAuthProviderInner>
            </PrivyProvider>
        )
    } catch (error) {
        console.error('Error initializing Privy:', error)
        console.log('🚧 Falling back to Mock Auth Provider')
        return <MockAuthProviderInner>{children}</MockAuthProviderInner>
    }
}

// Custom Hooks
export function useAuth(): AuthContextType {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export function useWallets(): WalletsContextType {
    const context = useContext(WalletsContext)
    if (!context) {
        throw new Error('useWallets must be used within an AuthProvider')
    }
    return context
}

// Navigation hooks
export function useAuthNavigation() {
    return {
        goToDashboard: NavigationService.goToDashboard,
        goToHome: NavigationService.goToHome,
        goToProfile: NavigationService.goToProfile,
    }
}