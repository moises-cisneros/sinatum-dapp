import { AuthService } from './auth-service'
import { AuthUser, AuthWallet } from '@/src/types/auth'

// Esta es una implementación wrapper para Privy
export class PrivyAuthService extends AuthService {
    private privyInstance: any = null

    constructor(privyHooks: any) {
        super()
        this.privyInstance = privyHooks
    }

    async initialize(): Promise<void> {
        // Privy se inicializa automáticamente via provider
        console.log('🔐 Privy Auth Service initialized')
    }

    async login(): Promise<void> {
        if (this.privyInstance?.login) {
            await this.privyInstance.login()
        }
    }

    logout(): void {
        if (this.privyInstance?.logout) {
            this.privyInstance.logout()
        }
    }

    async connectWallet(): Promise<void> {
        if (this.privyInstance?.connectWallet) {
            await this.privyInstance.connectWallet()
        }
    }

    async linkWallet(): Promise<void> {
        if (this.privyInstance?.linkWallet) {
            await this.privyInstance.linkWallet()
        }
    }

    getUser(): AuthUser | null {
        return this.privyInstance?.user || null
    }

    getWallets(): AuthWallet[] {
        return this.privyInstance?.wallets || []
    }

    isReady(): boolean {
        return this.privyInstance?.ready || false
    }

    isAuthenticated(): boolean {
        return this.privyInstance?.authenticated || false
    }
}
