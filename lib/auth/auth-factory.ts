import { AuthService } from './auth-service'
import { MockAuthService } from './mock-auth-service'
import { PrivyAuthService } from './privy-auth-service'
import { AUTH_CONFIG, AuthProvider } from '@/src/constants/auth'

// Factory Pattern para crear el servicio de auth correcto
export class AuthFactory {
    static createAuthService(provider?: AuthProvider, privyHooks?: any): AuthService {
        const authProvider = provider || AUTH_CONFIG.PROVIDER

        switch (authProvider) {
            case 'mock':
                console.log('🚧 Creating Mock Auth Service')
                return new MockAuthService()

            case 'privy':
                console.log('🔐 Creating Privy Auth Service')
                return new PrivyAuthService(privyHooks)

            default:
                throw new Error(`Unsupported auth provider: ${authProvider}`)
        }
    }

    static getAuthProvider(): AuthProvider {
        return AUTH_CONFIG.PROVIDER
    }

    static isMockMode(): boolean {
        return AUTH_CONFIG.PROVIDER === 'mock'
    }
}

// Singleton para el auth service
let authServiceInstance: AuthService | null = null

export class AuthServiceManager {
    static getInstance(privyHooks?: any): AuthService {
        if (!authServiceInstance) {
            authServiceInstance = AuthFactory.createAuthService(undefined, privyHooks)
        }
        return authServiceInstance
    }

    static resetInstance(): void {
        authServiceInstance = null
    }
}
