'use client'

import { useState, useEffect } from "react"
import { useAuth } from '@/src/providers/auth-provider'
import AppLayout from "@/components/layout/app-layout"
import { EnergyPanel } from "@/components/energy"
import { useConnections as useImpulseConnections } from "@/src/hooks/use-connections"

export default function EnergiaPage() {
    const { user } = useAuth()
    const userId = user?.id || 'mock-user-1'

    const {
        impulses,
        balance,
    } = useImpulseConnections(userId)

    const [localBalance, setLocalBalance] = useState(balance)

    // Update local balance when balance from hook changes
    useEffect(() => {
        setLocalBalance(balance)
    }, [balance])

    // Mock data - Balance siempre disponible para desarrollo
    const effectiveBalance = {
        USDC: localBalance.USDC || 150,
        XLM: localBalance.XLM || 300
    }

    return (
        <AppLayout>
            <EnergyPanel
                balance={effectiveBalance}
                impulses={impulses}
                userId={userId}
                onBalanceUpdate={(newBalance) => {
                    setLocalBalance(newBalance)
                    // TODO: Update balance in blockchain/backend
                }}
            />
        </AppLayout>
    )
}
