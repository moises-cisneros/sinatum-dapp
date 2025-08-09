// Auth provider types
export type AuthProvider = 'mock' | 'privy'

// Environment configuration
export const AUTH_CONFIG = {
    PROVIDER: (process.env.NODE_ENV === 'development' &&
        process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true') ? 'mock' : 'privy',
    PRIVY_APP_ID: process.env.NEXT_PUBLIC_PRIVY_APP_ID,
    MOCK_AUTO_LOGIN_DELAY: 500, // Reducido de 1000ms para mejor UX
} as const

// Mock user data
export const MOCK_USER_DATA = {
    id: 'dev-user-123',
    email: { address: 'developer@sinatum.dev' },
    google: {
        name: 'Developer User',
        email: 'developer@sinatum.dev'
    },
    createdAt: new Date().toISOString()
} as const

// Mock wallet data
export const MOCK_WALLET_DATA = [
    {
        address: '0x742d35Cc6634C0532925a3b8D9C9f8bB4BD3d8D8',
        walletClientType: 'metamask',
        chainId: 1,
        connectorType: 'injected'
    }
] as const

// Navigation routes
export const ROUTES = {
    HOME: '/',
    DASHBOARD: '/dashboard',
    PROFILE: '/profile',
    TEST: '/test-privy'
} as const
