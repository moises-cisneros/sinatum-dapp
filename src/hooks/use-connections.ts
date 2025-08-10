import { useState, useEffect, useCallback } from 'react'
import { Connection, Impulse } from '@/src/types/connections'

interface UserBalance {
    USDC: number
    XLM: number
}

export function useConnections(userId: string | null) {
    const [connections, setConnections] = useState<Connection[]>([])
    const [impulses, setImpulses] = useState<Impulse[]>([])
    const [balance, setBalance] = useState<UserBalance>({ USDC: 0, XLM: 0 })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchConnections = useCallback(async () => {
        if (!userId) return

        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch(`/api/connections?userId=${userId}&type=connections`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            setConnections(data.connections || [])
        } catch (err) {
            console.error('Error fetching connections:', err)
            setError('Failed to fetch connections')
        } finally {
            setIsLoading(false)
        }
    }, [userId])

    const fetchImpulses = useCallback(async () => {
        if (!userId) return

        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch(`/api/connections?userId=${userId}&type=impulses`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            setImpulses(data.impulses || [])
        } catch (err) {
            console.error('Error fetching impulses:', err)
            setError('Failed to fetch impulses')
        } finally {
            setIsLoading(false)
        }
    }, [userId])

    const fetchBalance = useCallback(async () => {
        if (!userId) return

        try {
            const response = await fetch(`/api/connections?userId=${userId}&type=balance`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            setBalance(data.balance || { USDC: 0, XLM: 0 })
        } catch (err) {
            console.error('Error fetching balance:', err)
            setError('Failed to fetch balance')
        }
    }, [userId])

    const sendImpulse = async (
        toUserId: string,
        amount: number,
        currency: 'USDC' | 'XLM',
        message?: string
    ) => {
        if (!userId) {
            throw new Error('User ID is required')
        }

        try {
            const response = await fetch('/api/connections', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'send_impulse',
                    fromUserId: userId,
                    toUserId,
                    amount,
                    currency,
                    message,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to send impulse')
            }

            const data = await response.json()

            // Refresh balance and impulses
            await Promise.all([fetchBalance(), fetchImpulses()])

            return data
        } catch (err) {
            console.error('Error sending impulse:', err)
            throw err
        }
    }

    const acceptImpulse = async (impulseId: string) => {
        if (!userId) {
            throw new Error('User ID is required')
        }

        try {
            const response = await fetch('/api/connections', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'accept_impulse',
                    impulseId,
                    userId,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to accept impulse')
            }

            const data = await response.json()

            // Refresh all data
            await Promise.all([fetchConnections(), fetchImpulses(), fetchBalance()])

            return data
        } catch (err) {
            console.error('Error accepting impulse:', err)
            throw err
        }
    }

    const rejectImpulse = async (impulseId: string) => {
        if (!userId) {
            throw new Error('User ID is required')
        }

        try {
            const response = await fetch('/api/connections', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'reject_impulse',
                    impulseId,
                    userId,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to reject impulse')
            }

            const data = await response.json()

            // Refresh impulses
            await fetchImpulses()

            return data
        } catch (err) {
            console.error('Error rejecting impulse:', err)
            throw err
        }
    }

    const createConnection = async (toUserId: string) => {
        if (!userId) {
            throw new Error('User ID is required')
        }

        try {
            const response = await fetch('/api/connections', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'create_connection',
                    fromUserId: userId,
                    toUserId,
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to create connection')
            }

            const data = await response.json()

            // Refresh connections
            await fetchConnections()

            return data
        } catch (err) {
            console.error('Error creating connection:', err)
            throw err
        }
    }

    // Initial load
    useEffect(() => {
        if (userId) {
            Promise.all([
                fetchConnections(),
                fetchImpulses(),
                fetchBalance()
            ])
        }
    }, [userId, fetchConnections, fetchImpulses, fetchBalance])

    return {
        // Data
        connections,
        impulses,
        balance,

        // State
        isLoading,
        error,

        // Actions
        sendImpulse,
        acceptImpulse,
        rejectImpulse,
        createConnection,

        // Refresh functions
        refreshConnections: fetchConnections,
        refreshImpulses: fetchImpulses,
        refreshBalance: fetchBalance,
    }
}
