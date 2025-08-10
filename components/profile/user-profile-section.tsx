'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'

interface UserProfileSectionProps {
    userName: string
    userAvatar?: string
    hasProfile: boolean
    onCreateProfile: () => void
}

export function UserProfileSection({
    userName,
    userAvatar,
    hasProfile,
    onCreateProfile
}: UserProfileSectionProps) {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={userAvatar} />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold mb-2 text-foreground">{userName}</h2>

                {!hasProfile ? (
                    <div>
                        <p className="text-muted-foreground mb-4">Completa tu perfil para comenzar a conectar</p>
                        <Button
                            onClick={onCreateProfile}
                            className="bg-gradient-web3 hover:opacity-90"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Completar mi Perfil
                        </Button>
                    </div>
                ) : (
                    <div>
                        <p className="text-muted-foreground mb-4">Tu perfil está activo en la red</p>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                                <div className="text-2xl font-bold text-primary">24</div>
                                <div className="text-sm text-muted-foreground">Conexiones</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-warning">8</div>
                                <div className="text-sm text-muted-foreground">Proyectos</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-success">5</div>
                                <div className="text-sm text-muted-foreground">Colaboraciones</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
