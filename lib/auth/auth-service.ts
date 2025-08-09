// Auth Service Interface (Strategy Pattern)
import { AuthUser, AuthWallet } from '@/src/types/auth'

export abstract class AuthService {
    abstract initialize(): Promise<void>
    abstract login(): Promise<void>
    abstract logout(): void
    abstract connectWallet(): Promise<void>
    abstract linkWallet(): Promise<void>
    abstract getUser(): AuthUser | null
    abstract getWallets(): AuthWallet[]
    abstract isReady(): boolean
    abstract isAuthenticated(): boolean
}

// Navigation service
export class NavigationService {
    static goToDashboard() {
        if (typeof window !== 'undefined') {
            window.location.href = '/dashboard'
        }
    }

    static goToHome() {
        if (typeof window !== 'undefined') {
            window.location.href = '/'
        }
    }

    static goToProfile() {
        if (typeof window !== 'undefined') {
            window.location.href = '/profile'
        }
    }
}

// Utility functions
export class AuthUtils {
    static getUserDisplayName(user: AuthUser | null): string {
        if (!user) return 'Usuario'
        return user.google?.name || user.email?.address || 'Usuario'
    }

    static getUserInitials(user: AuthUser | null): string {
        if (!user) return 'U'
        const name = this.getUserDisplayName(user)
        return name.charAt(0).toUpperCase()
    }

    static formatWalletAddress(address: string): string {
        return `${address.slice(0, 6)}...${address.slice(-4)}`
    }
}
