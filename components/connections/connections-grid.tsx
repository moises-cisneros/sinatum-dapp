'use client'

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Zap, MessageSquare, AlertCircle } from 'lucide-react'
import { ContactBuilderModal } from "@/components/builders/contact-builder-modal"
import { hasContactMethods } from "@/lib/contact-utils"

interface Connection {
    id: string
    name: string
    title: string
    status: string
    mutualConnection: boolean
    contactMethods?: {
        whatsapp?: string
        discord?: string
        telegram?: string
        other?: string
    }
}

interface ConnectionsGridProps {
    connections: Connection[]
    onSendImpulse: (profile: any) => void
}

export function ConnectionsGrid({ connections, onSendImpulse }: ConnectionsGridProps) {
    const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null)
    const [showContactModal, setShowContactModal] = useState(false)

    const handleContactBuilder = (connection: Connection) => {
        setSelectedConnection(connection)
        setShowContactModal(true)
    }

    const hasContactInfo = (connection: Connection) => {
        return connection.contactMethods && hasContactMethods(connection.contactMethods)
    }
    if (connections.length === 0) {
        return (
            <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Sin conexiones aún</h3>
                <p className="text-muted-foreground mb-4">
                    Conéctate con builders enviando impulsos desde el Feed o Explorar
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            {connections.map((connection) => (
                <div key={connection.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors gap-3">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarFallback>{connection.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-medium">{connection.name}</div>
                            <div className="text-sm text-muted-foreground">{connection.title}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                        <Badge variant="default" className="shrink-0">Conectado</Badge>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 sm:flex-none"
                            onClick={() => handleContactBuilder(connection)}
                            disabled={!hasContactInfo(connection)}
                        >
                            {hasContactInfo(connection) ? (
                                <MessageSquare className="h-3 w-3 mr-1" />
                            ) : (
                                <AlertCircle className="h-3 w-3 mr-1 text-muted-foreground" />
                            )}
                            <span className="hidden sm:inline">
                                {hasContactInfo(connection) ? 'Mensaje' : 'Sin contacto'}
                            </span>
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 sm:flex-none"
                            onClick={() => {
                                const profile = {
                                    id: connection.id,
                                    name: connection.name,
                                    username: connection.name.toLowerCase().replace(' ', ''),
                                    bio: connection.title,
                                    skills: [],
                                    avatar: '',
                                    badges: 5,
                                    connections: 100,
                                    projects: [],
                                    isOnline: true,
                                    profileImage: '',
                                    joinedDate: '2024',
                                    location: ''
                                }
                                onSendImpulse(profile)
                            }}
                        >
                            <Zap className="h-3 w-3 mr-1" />
                            <span className="hidden sm:inline">Impulso</span>
                        </Button>
                    </div>
                </div>
            ))}

            {/* Contact Builder Modal */}
            {selectedConnection && (
                <ContactBuilderModal
                    open={showContactModal}
                    onOpenChange={setShowContactModal}
                    builderName={selectedConnection.name}
                    builderTitle={selectedConnection.title}
                    contactMethods={selectedConnection.contactMethods || {}}
                />
            )}
        </div>
    )
}
