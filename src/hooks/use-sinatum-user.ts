'use client'

import { usePrivy, useWallets } from '@privy-io/react-auth'
import { useEffect, useState } from 'react'
import { SinatumUser } from '@/src/types/user'

// Este hook combina datos de Privy con la base de datos
export function useSinatumUser() {
    const { user: privyUser, authenticated, ready } = usePrivy()
    const { wallets } = useWallets()
    const [sinatumUser, setSinatumUser] = useState<SinatumUser | null>(null)
    const [loading, setLoading] = useState(false)

    // Función para crear/actualizar usuario en la base de datos
    const syncUserToDatabase = async (privyUser: any) => {
        if (!privyUser) return null

        try {
            setLoading(true)

            const response = await fetch('/api/users/sync', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    privyId: privyUser.id,
                    email: privyUser.email?.address,
                    googleData: privyUser.google,
                    wallets: wallets.map(w => ({
                        address: w.address,
                        chainId: w.chainId,
                        walletClientType: w.walletClientType
                    }))
                })
            })

            if (response.ok) {
                const userData = await response.json()
                setSinatumUser(userData)
                return userData
            }
        } catch (error) {
            console.error('Error syncing user to database:', error)
        } finally {
            setLoading(false)
        }

        return null
    }

    // Sincronizar cuando el usuario se autentica
    useEffect(() => {
        if (authenticated && privyUser && ready) {
            syncUserToDatabase(privyUser)
        } else if (!authenticated) {
            setSinatumUser(null)
        }
    }, [authenticated, privyUser, ready, wallets])

    return {
        // Datos de Privy (autenticación)
        privyUser,
        authenticated,
        ready,
        wallets,

        // Datos de Sinatum (tu aplicación)
        sinatumUser,
        loading,

        // Funciones útiles
        refreshUser: () => syncUserToDatabase(privyUser),
        isNewUser: sinatumUser?.createdAt &&
            new Date().getTime() - new Date(sinatumUser.createdAt).getTime() < 60000, // Nuevo si se registró hace menos de 1 min
    }
}
