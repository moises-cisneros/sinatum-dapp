'use client'

import AppLayout from "@/components/layout/app-layout"
import { ConnectionsGrid } from "@/components/connections"
import { Users } from 'lucide-react'

export default function MiRedPage() {
    const mockConnections = [
        {
            id: '1',
            name: 'Juan Pérez',
            title: 'Frontend Developer',
            status: 'active',
            mutualConnection: true,
            contactMethods: {
                whatsapp: '+1234567890',
                discord: 'juandev#1234',
                telegram: '@juandev',
                other: 'juan.perez@email.com'
            }
        },
        {
            id: '2',
            name: 'Elena Martín',
            title: 'UI/UX Designer',
            status: 'active',
            mutualConnection: true,
            contactMethods: {
                whatsapp: '+0987654321',
                discord: 'elenadesign#5678',
                telegram: '@elenadesign',
                other: 'elena.martin@designstudio.com'
            }
        }
    ]

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
                        <Users className="h-5 w-5" />
                        Mi Red de Builders
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        Builders conectados contigo. Envíales mensajes y colabora en proyectos.
                    </p>
                    <ConnectionsGrid
                        connections={mockConnections}
                        onSendImpulse={() => { }}
                    />
                </div>
            </div>
        </AppLayout>
    )
}
