import { NextRequest, NextResponse } from 'next/server'
import { Connection, Impulse } from '@/src/types/connections'

// Simulación de base de datos en memoria
const connections = new Map<string, Connection>()
const impulses = new Map<string, Impulse>()
const userBalances = new Map<string, { USDC: number, XLM: number }>()

// Inicializar algunos balances de ejemplo
userBalances.set('user1', { USDC: 100, XLM: 500 })
userBalances.set('user2', { USDC: 50, XLM: 200 })

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const type = searchParams.get('type') // 'connections' | 'impulses' | 'balance'

    if (!userId) {
        return NextResponse.json({ error: 'userId is required' }, { status: 400 })
    }

    try {
        switch (type) {
            case 'connections':
                const userConnections = Array.from(connections.values()).filter(
                    conn => conn.fromUserId === userId || conn.toUserId === userId
                )
                return NextResponse.json({ connections: userConnections })

            case 'impulses':
                const userImpulses = Array.from(impulses.values()).filter(
                    impulse => impulse.toUserId === userId
                )
                return NextResponse.json({ impulses: userImpulses })

            case 'balance':
                let balance = userBalances.get(userId)
                if (!balance) {
                    balance = { USDC: 150, XLM: 300 } // Balance inicial por defecto
                    userBalances.set(userId, balance)
                }
                return NextResponse.json({ balance })

            default:
                return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 })
        }
    } catch (error) {
        console.error('Error in connections GET:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { action, ...data } = body

        switch (action) {
            case 'send_impulse':
                return handleSendImpulse(data)
            case 'accept_impulse':
                return handleAcceptImpulse(data)
            case 'reject_impulse':
                return handleRejectImpulse(data)
            case 'create_connection':
                return handleCreateConnection(data)
            default:
                return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
        }
    } catch (error) {
        console.error('Error in connections POST:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

async function handleSendImpulse(data: {
    fromUserId: string
    toUserId: string
    amount: number
    currency: 'USDC' | 'XLM'
    message?: string
}) {
    const { fromUserId, toUserId, amount, currency, message } = data

    // Check balance - Inicializar balance por defecto si no existe
    let senderBalance = userBalances.get(fromUserId)
    if (!senderBalance) {
        senderBalance = { USDC: 150, XLM: 300 } // Balance inicial por defecto
        userBalances.set(fromUserId, senderBalance)
    }
    
    if (senderBalance[currency] < amount) {
        return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 })
    }

    // Create impulse
    const impulseId = `impulse_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 48) // 48 hours from now

    const impulse: Impulse = {
        id: impulseId,
        fromUserId,
        toUserId,
        amount,
        currency,
        status: 'pending',
        message,
        expiresAt,
        createdAt: new Date(),
        updatedAt: new Date(),
        escrowTxHash: `mock_escrow_${impulseId}` // En producción, sería el hash real de Stellar
    }

    // Deduct from sender balance (simulate escrow)
    senderBalance[currency] -= amount
    userBalances.set(fromUserId, senderBalance)

    impulses.set(impulseId, impulse)

    console.log(`💸 Impulse sent: ${amount} ${currency} from ${fromUserId} to ${toUserId}`)

    return NextResponse.json({
        success: true,
        impulse,
        message: 'Impulse sent successfully'
    })
}

async function handleAcceptImpulse(data: { impulseId: string, userId: string }) {
    const { impulseId, userId } = data

    const impulse = impulses.get(impulseId)
    if (!impulse) {
        return NextResponse.json({ error: 'Impulse not found' }, { status: 404 })
    }

    if (impulse.toUserId !== userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    if (impulse.status !== 'pending') {
        return NextResponse.json({ error: 'Impulse not pending' }, { status: 400 })
    }

    if (new Date() > impulse.expiresAt) {
        return NextResponse.json({ error: 'Impulse expired' }, { status: 400 })
    }

    // Update impulse status
    impulse.status = 'accepted'
    impulse.updatedAt = new Date()
    impulse.releaseTxHash = `mock_release_${impulseId}`

    // Credit recipient (80% of original amount)
    const recipientBalance = userBalances.get(userId) || { USDC: 0, XLM: 0 }
    const recipientAmount = impulse.amount * 0.8
    recipientBalance[impulse.currency] += recipientAmount
    userBalances.set(userId, recipientBalance)

    // Create mutual connection
    const connectionId = `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const connection: Connection = {
        id: connectionId,
        fromUserId: impulse.fromUserId,
        toUserId: impulse.toUserId,
        status: 'accepted',
        createdAt: new Date(),
        updatedAt: new Date(),
        impulseId: impulse.id,
        mutualConnection: true
    }

    connections.set(connectionId, connection)
    impulse.connectionId = connectionId

    impulses.set(impulseId, impulse)

    console.log(`✅ Impulse accepted: ${impulseId}, Connection formed: ${connectionId}`)

    return NextResponse.json({
        success: true,
        impulse,
        connection,
        amountReceived: recipientAmount,
        message: `Impulse accepted! You received ${recipientAmount} ${impulse.currency}`
    })
}

async function handleRejectImpulse(data: { impulseId: string, userId: string }) {
    const { impulseId, userId } = data

    const impulse = impulses.get(impulseId)
    if (!impulse) {
        return NextResponse.json({ error: 'Impulse not found' }, { status: 404 })
    }

    if (impulse.toUserId !== userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    if (impulse.status !== 'pending') {
        return NextResponse.json({ error: 'Impulse not pending' }, { status: 400 })
    }

    // Update impulse status
    impulse.status = 'rejected'
    impulse.updatedAt = new Date()
    impulse.refundTxHash = `mock_refund_${impulseId}`

    // Refund sender (full amount)
    const senderBalance = userBalances.get(impulse.fromUserId) || { USDC: 0, XLM: 0 }
    senderBalance[impulse.currency] += impulse.amount
    userBalances.set(impulse.fromUserId, senderBalance)

    impulses.set(impulseId, impulse)

    console.log(`❌ Impulse rejected: ${impulseId}, Refunded ${impulse.amount} ${impulse.currency}`)

    return NextResponse.json({
        success: true,
        impulse,
        message: 'Impulse rejected, funds refunded to sender'
    })
}

async function handleCreateConnection(data: {
    fromUserId: string
    toUserId: string
}) {
    const { fromUserId, toUserId } = data

    // Create basic connection (no impulse)
    const connectionId = `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const connection: Connection = {
        id: connectionId,
        fromUserId,
        toUserId,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
    }

    connections.set(connectionId, connection)

    console.log(`🔗 Connection request created: ${connectionId}`)

    return NextResponse.json({
        success: true,
        connection,
        message: 'Connection request sent'
    })
}
