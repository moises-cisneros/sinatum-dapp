'use client'

import AppLayout from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MessageCircle, Mail, Phone, HelpCircle } from 'lucide-react'
import Link from "next/link"

export default function AyudaPage() {
    return (
        <AppLayout>
            <div className="min-h-full">
                <div className="max-w-4xl mx-auto space-y-6">
                    {/* Page Header */}
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/home" className="flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Volver
                            </Link>
                        </Button>
                        <div className="space-y-1">
                            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                                <HelpCircle className="h-8 w-8" />
                                Ayuda y Soporte
                            </h1>
                            <p className="text-muted-foreground">
                                ¿Necesitas ayuda? Aquí tienes los recursos disponibles para resolver tus dudas.
                            </p>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Preguntas Frecuentes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="border-l-4 border-primary pl-4 py-2">
                                    <h3 className="font-semibold text-lg mb-2">¿Cómo funciona el sistema de impulsos?</h3>
                                    <p className="text-muted-foreground">
                                        Los impulsos son una forma de conectar con otros builders. Puedes enviar impulsos para mostrar interés en colaborar.
                                        Cada impulso consume energía de tu balance, y cuando alguien acepta tu impulso, se establece una conexión mutua.
                                    </p>
                                </div>

                                <div className="border-l-4 border-primary pl-4 py-2">
                                    <h3 className="font-semibold text-lg mb-2">¿Cómo puedo editar mi perfil?</h3>
                                    <p className="text-muted-foreground">
                                        Ve a la sección "Perfil" en el menú lateral para editar tu información personal y métodos de contacto.
                                        Puedes agregar tu título profesional, ubicación, descripción y hasta 8 métodos de contacto diferentes.
                                    </p>
                                </div>

                                <div className="border-l-4 border-primary pl-4 py-2">
                                    <h3 className="font-semibold text-lg mb-2">¿Qué son los métodos de contacto privados?</h3>
                                    <p className="text-muted-foreground">
                                        Solo los builders conectados contigo pueden ver tus métodos de contacto (WhatsApp, Discord, Telegram, etc.).
                                        Esto protege tu privacidad y evita spam, asegurando que solo personas con interés genuino puedan contactarte.
                                    </p>
                                </div>

                                <div className="border-l-4 border-primary pl-4 py-2">
                                    <h3 className="font-semibold text-lg mb-2">¿Cómo puedo obtener más energía?</h3>
                                    <p className="text-muted-foreground">
                                        Puedes obtener energía a través del panel de "Energía" donde encontrarás opciones para recargar tu balance
                                        usando servicios de intercambio o rampas de entrada (on-ramp). También recibes energía cuando otros builders
                                        aceptan tus impulsos.
                                    </p>
                                </div>

                                <div className="border-l-4 border-primary pl-4 py-2">
                                    <h3 className="font-semibold text-lg mb-2">¿Es seguro conectar mi wallet?</h3>
                                    <p className="text-muted-foreground">
                                        Sinatum utiliza estándares Web3 seguros y solo solicita permisos de lectura para mostrar tu balance.
                                        Nunca almacenamos tus claves privadas y todas las transacciones requieren tu aprobación explícita.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>¿Aún necesitas ayuda?</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-6">
                                ¿No encontraste lo que buscabas? Nuestro equipo está aquí para ayudarte.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Card className="text-center p-4">
                                    <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
                                    <h4 className="font-semibold mb-1">Email</h4>
                                    <p className="text-sm text-muted-foreground mb-2">Respuesta en 24-48 horas</p>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href="mailto:soporte@sinatum.app">soporte@sinatum.app</a>
                                    </Button>
                                </Card>

                                <Card className="text-center p-4">
                                    <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                                    <h4 className="font-semibold mb-1">Discord</h4>
                                    <p className="text-sm text-muted-foreground mb-2">Comunidad activa 24/7</p>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href="https://discord.gg/BNfK9fnSve" target="_blank" rel="noopener noreferrer">
                                            Unirse al Discord
                                        </a>
                                    </Button>
                                </Card>

                                <Card className="text-center p-4">
                                    <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                                    <h4 className="font-semibold mb-1">Twitter/X</h4>
                                    <p className="text-sm text-muted-foreground mb-2">Actualizaciones y noticias</p>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href="https://twitter.com/cisn3ronauta" target="_blank" rel="noopener noreferrer">
                                            @cisn3ronauta
                                        </a>
                                    </Button>
                                </Card>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Acciones Rápidas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Button variant="outline" className="justify-start h-auto p-4" asChild>
                                    <Link href="/perfil">
                                        <div className="text-left">
                                            <div className="font-semibold">Completar mi perfil</div>
                                            <div className="text-sm text-muted-foreground">Mejora tu visibilidad ante otros builders</div>
                                        </div>
                                    </Link>
                                </Button>

                                <Button variant="outline" className="justify-start h-auto p-4" asChild>
                                    <Link href="/energia">
                                        <div className="text-left">
                                            <div className="font-semibold">Recargar energía</div>
                                            <div className="text-sm text-muted-foreground">Obtén más energía para enviar impulsos</div>
                                        </div>
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    )
}
