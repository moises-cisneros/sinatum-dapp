import { User as PrivyUser, ConnectedWallet as PrivyWallet } from '@privy-io/react-auth'
import { AuthUser, AuthWallet } from '@/src/types/auth'

/**
 * Adaptadores para convertir tipos de Privy a tipos unificados
 */

export function adaptPrivyUser(privyUser: PrivyUser | null): AuthUser | null {
    if (!privyUser) return null

    return {
        id: privyUser.id,
        email: privyUser.email ? {
            address: privyUser.email.address
        } : undefined,
        google: privyUser.google ? {
            name: privyUser.google.name || '',
            email: privyUser.google.email || ''
        } : undefined,
        createdAt: privyUser.createdAt.toISOString()
    }
}

export function adaptPrivyWallet(privyWallet: PrivyWallet): AuthWallet {
    return {
        address: privyWallet.address,
        chainId: parseInt(privyWallet.chainId, 10) || 1,
        walletClientType: privyWallet.walletClientType,
        connectorType: privyWallet.connectorType
    }
}

export function adaptPrivyWallets(privyWallets: PrivyWallet[]): AuthWallet[] {
    return privyWallets.map(adaptPrivyWallet)
}
