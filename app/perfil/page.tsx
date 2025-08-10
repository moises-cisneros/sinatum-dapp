'use client'

import { useState, useEffect } from "react"
import { useAuth } from '@/src/providers/auth-provider'
import AppLayout from "@/components/layout/app-layout"
import { UserProfile } from "@/components/profile"
import { CreateProfileModal } from "@/components/modals"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'

export default function PerfilPage() {
    const { user } = useAuth()
    const [showCreateProfile, setShowCreateProfile] = useState(false)
    const [hasProfile, setHasProfile] = useState(() => {
        if (typeof window !== 'undefined') {
            // Verificar si existe perfil completo en localStorage
            const savedProfile = localStorage.getItem('user_profile')
            if (savedProfile) {
                try {
                    const profileInfo = JSON.parse(savedProfile)
                    return profileInfo.completed === true
                } catch (error) {
                    console.error('Error loading profile:', error)
                }
            }
        }
        return false
    })

    const userName = user?.google?.name || user?.email?.address || 'Usuario'
    const userAvatar = undefined // TODO: Add profile picture support

    // Verificar perfil en localStorage cuando cambia
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedProfile = localStorage.getItem('user_profile')
            if (savedProfile) {
                try {
                    const profileInfo = JSON.parse(savedProfile)
                    setHasProfile(profileInfo.completed === true)
                } catch (error) {
                    console.error('Error checking profile:', error)
                    setHasProfile(false)
                }
            }
        }
    }, [])

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto">
                {!hasProfile && (
                    <div className="mb-6 bg-card border border-border rounded-lg p-4 shadow-sm">
                        <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-gradient-web3 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs font-bold">!</span>
                                </div>
                                <h3 className="font-semibold text-foreground text-sm">Completa tu perfil</h3>
                            </div>
                        </div>
                        <p className="text-muted-foreground text-xs mb-3">
                            Crea tu perfil para conectar con otros builders
                        </p>
                        <Button
                            size="sm"
                            onClick={() => setShowCreateProfile(true)}
                            className="w-full bg-gradient-web3 hover:opacity-90 text-xs h-8"
                        >
                            <Plus className="mr-1 h-3 w-3" />
                            Crear Perfil
                        </Button>
                    </div>
                )}

                <UserProfile
                    userName={userName}
                    userAvatar={userAvatar}
                    hasProfile={hasProfile}
                    onCreateProfile={() => setShowCreateProfile(true)}
                    onUpdateProfile={(updatedData: any) => {
                        console.log('Profile updated:', updatedData)
                        // TODO: Save to blockchain/backend
                        if (!hasProfile) {
                            setHasProfile(true)
                        }
                    }}
                />

                {/* Modals */}
                {showCreateProfile && (
                    <CreateProfileModal
                        open={showCreateProfile}
                        onOpenChange={setShowCreateProfile}
                        onProfileCreated={() => {
                            setShowCreateProfile(false)
                            setHasProfile(true)
                        }}
                    />
                )}
            </div>
        </AppLayout>
    )
}
