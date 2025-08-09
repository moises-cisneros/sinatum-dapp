export interface AuthUser {
    id: string
    email?: {
        address: string
    }
    google?: {
        name: string
        email: string
    }
    createdAt: string
}

export interface AuthWallet {
    address: string
    walletClientType: string
    chainId: number
    connectorType: string
}

export interface AuthContextType {
    ready: boolean
    authenticated: boolean
    user: AuthUser | null
    login: () => Promise<void>
    logout: () => void
    connectWallet: () => Promise<void>
    linkWallet: () => Promise<void>
}

export interface WalletsContextType {
    wallets: AuthWallet[]
}
