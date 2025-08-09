import { AuthService } from './auth-service'
import { AuthUser, AuthWallet } from '@/src/types/auth'
import { MOCK_USER_DATA, MOCK_WALLET_DATA, AUTH_CONFIG } from '@/src/constants/auth'

export class MockAuthService extends AuthService {
    private ready = false
    private authenticated = false
    private user: AuthUser | null = null
    private wallets: AuthWallet[] = []

    async initialize(): Promise<void> {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.ready = true
                // Auto-login en mock
                this.authenticated = true
                this.user = MOCK_USER_DATA
                this.wallets = [...MOCK_WALLET_DATA]
                console.log('🚧 Mock Auth Service initialized - Auto-logged in')
                resolve()
            }, AUTH_CONFIG.MOCK_AUTO_LOGIN_DELAY)
        })
    }

    async login(): Promise<void> {
        this.authenticated = true
        this.user = MOCK_USER_DATA
        this.wallets = [...MOCK_WALLET_DATA]
        console.log('🚧 Mock login successful')
    }

    logout(): void {
        this.authenticated = false
        this.user = null
        this.wallets = []
        console.log('🚧 Mock logout successful')
    }

    async connectWallet(): Promise<void> {
        const newWallet: AuthWallet = {
            address: '0x' + Math.random().toString(16).substring(2, 42),
            walletClientType: 'coinbaseWallet',
            chainId: 1,
            connectorType: 'coinbaseWallet'
        }
        this.wallets = [...this.wallets, newWallet]
        console.log('🚧 Mock wallet connected:', newWallet.address)
    }

    async linkWallet(): Promise<void> {
        await this.connectWallet()
    }

    getUser(): AuthUser | null {
        return this.user
    }

    getWallets(): AuthWallet[] {
        return this.wallets
    }

    isReady(): boolean {
        return this.ready
    }

    isAuthenticated(): boolean {
        return this.authenticated
    }
}
