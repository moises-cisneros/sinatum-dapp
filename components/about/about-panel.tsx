'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info } from 'lucide-react'

export function AboutPanel() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Acerca de Sinatum
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-2">¿Qué es Sinatum?</h3>
                            <p className="text-muted-foreground">
                                Sinatum es una plataforma descentralizada que conecta builders, desarrolladores y creadores
                                en el ecosistema Web3. Facilita la colaboración, el intercambio de recursos y la construcción
                                de proyectos innovadores.
                            </p>
                        </div>

                        <div className="grid gap-4">
                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Nuestra Misión</h4>
                                <p className="text-sm text-muted-foreground">
                                    Democratizar el acceso a la construcción Web3 y crear una red global de builders colaborativos.
                                </p>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Características Principales</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Red social descentralizada para builders</li>
                                    <li>• Sistema de impulsos para colaboración</li>
                                    <li>• Perfiles verificados y conexiones de confianza</li>
                                    <li>• Integración con wallets Web3</li>
                                </ul>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Versión</h4>
                                <p className="text-sm text-muted-foreground">
                                    Beta v1.0.0 - Construido con ❤️ para la comunidad Web3
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
