'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings } from 'lucide-react'

export function SettingsPanel() {
    return (
        <div className="min-h-full">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Page Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
                    <p className="text-muted-foreground">
                        Personaliza tu experiencia en Sinatum
                    </p>
                </div>

                {/* Settings Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="h-5 w-5" />
                            Configuración General
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="text-muted-foreground">
                                Panel de configuración en desarrollo...
                            </div>
                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Próximas funcionalidades:</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Configuración de notificaciones</li>
                                    <li>• Privacidad del perfil</li>
                                    <li>• Preferencias de conexión</li>
                                    <li>• Configuración de wallet</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
