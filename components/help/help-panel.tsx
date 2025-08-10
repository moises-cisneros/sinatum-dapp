'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HelpCircle } from 'lucide-react'

export function HelpPanel() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <HelpCircle className="h-5 w-5" />
                        Ayuda y Soporte
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold mb-2">¿Necesitas ayuda?</h3>
                            <p className="text-muted-foreground mb-4">
                                Estamos aquí para ayudarte a aprovechar al máximo Sinatum.
                            </p>
                        </div>

                        <div className="grid gap-4">
                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Documentación</h4>
                                <p className="text-sm text-muted-foreground mb-2">
                                    Guías completas sobre cómo usar la plataforma
                                </p>
                                <Button variant="outline" size="sm">Ver Docs</Button>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Comunidad</h4>
                                <p className="text-sm text-muted-foreground mb-2">
                                    Únete a nuestra comunidad de builders
                                </p>
                                <Button variant="outline" size="sm">Unirse</Button>
                            </div>

                            <div className="p-4 bg-muted rounded-lg">
                                <h4 className="font-medium mb-2">Contacto Directo</h4>
                                <p className="text-sm text-muted-foreground mb-2">
                                    ¿Tienes una pregunta específica? Contáctanos
                                </p>
                                <Button variant="outline" size="sm">Contactar</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
