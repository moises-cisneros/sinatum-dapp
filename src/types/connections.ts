export type ConnectionStatus = 'pending' | 'accepted' | 'rejected' | 'expired'
export type ImpulseStatus = 'pending' | 'accepted' | 'rejected' | 'expired' | 'refunded'

export interface ContactInfo {
    telegram?: string
    discord?: string
    whatsapp?: string
    email?: string
    twitter?: string
    linkedin?: string
}

export interface Connection {
    id: string
    fromUserId: string
    toUserId: string
    status: ConnectionStatus
    createdAt: Date
    updatedAt: Date
    impulseId?: string
    mutualConnection?: boolean
}

export interface Impulse {
    id: string
    fromUserId: string
    toUserId: string
    amount: number
    currency: 'USDC' | 'XLM'
    status: ImpulseStatus
    message?: string
    escrowTxHash?: string
    releaseTxHash?: string
    refundTxHash?: string
    expiresAt: Date
    createdAt: Date
    updatedAt: Date
    connectionId?: string
}

export interface ImpulseEscrowConfig {
    escrowContractId: string
    platformFeePercentage: number // 20% = 0.20
    expirationHours: number // 48 hours
    supportedTokens: {
        USDC: {
            contractId: string
            issuer: string
            decimals: number
        }
        XLM: {
            contractId: string
            issuer: string
            decimals: number
        }
    }
}
