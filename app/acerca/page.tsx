'use client'

import AppLayout from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Users, Zap, Shield, Globe, Heart, Lightbulb, Rocket } from 'lucide-react'
import Link from "next/link"

export default function AcercaPage() {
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
                                <Heart className="h-8 w-8" />
                                Acerca de Sinatum
                            </h1>
                            <p className="text-muted-foreground">
                                Conectando builders Web3 de manera privada y segura.
                            </p>
                        </div>
                    </div>

                    {/* Mission Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Rocket className="h-6 w-6" />
                                Nuestra Misión
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-lg leading-relaxed">
                                <strong>Sinatum</strong> es una plataforma que conecta builders, desarrolladores y creadores del ecosistema Web3
                                de forma privada y segura. Creemos que las mejores colaboraciones nacen cuando las personas adecuadas
                                se encuentran en el momento correcto.
                            </p>
                            <p className="text-muted-foreground">
                                A diferencia de las redes sociales tradicionales, Sinatum protege tu privacidad manteniendo tus métodos
                                de contacto ocultos hasta que estableces una conexión mutua con otro builder.
                            </p>
                        </CardContent>
                    </Card>

                    {/* Features Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Lightbulb className="h-6 w-6" />
                                Características Principales
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Shield className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Privacidad Primero</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Tus métodos de contacto solo son visibles para builders conectados contigo.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Zap className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Sistema de Impulsos</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Envía impulsos para mostrar interés en colaborar con otros builders.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Red de Builders</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Descubre y conecta con desarrolladores, diseñadores y creadores Web3.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Globe className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Web3 Native</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Integración completa con wallets y tecnologías blockchain.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Heart className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Comunidad Auténtica</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Un espacio libre de bots y spam, solo builders reales.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Rocket className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold mb-1">Fácil de Usar</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Interfaz intuitiva diseñada para que te enfoques en conectar.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Vision Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Nuestra Visión</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="leading-relaxed">
                                Imaginamos un futuro donde los builders Web3 pueden encontrarse y colaborar sin las fricciones
                                de las plataformas tradicionales. Un espacio donde la privacidad no se sacrifica por la conectividad,
                                y donde las mejores ideas pueden florecer a través de colaboraciones auténticas.
                            </p>
                            <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                                <p className="text-sm italic">
                                    "En Sinatum, no vendemos tu atención ni tus datos. Nuestro único objetivo es ayudarte a
                                    encontrar a las personas correctas para construir el futuro descentralizado juntos."
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Technology Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Tecnología</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                Sinatum está construido con tecnologías modernas y estándares Web3:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="secondary">React</Badge>
                                <Badge variant="secondary">Next.js</Badge>
                                <Badge variant="secondary">TypeScript</Badge>
                                <Badge variant="secondary">Tailwind CSS</Badge>
                                <Badge variant="secondary">Web3</Badge>
                                <Badge variant="secondary">Privy Auth</Badge>
                                <Badge variant="secondary">Wallet Connect</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contact Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Contáctanos</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                ¿Tienes preguntas, sugerencias o quieres colaborar con nosotros?
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Button variant="outline" asChild>
                                    <a href="mailto:moisescisnerosdl@gmail.com">moisescisnerosdl@gmail.com</a>
                                </Button>
                                <Button variant="outline" asChild>
                                    <a href="https://twitter.com/cisn3ronauta" target="_blank" rel="noopener noreferrer">
                                        Twitter/X
                                    </a>
                                </Button>
                                <Button variant="outline" asChild>
                                    <a href="https://discord.gg/BNfK9fnSve" target="_blank" rel="noopener noreferrer">
                                        Discord
                                    </a>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Join Us Section */}
                    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
                        <CardContent className="text-center p-8">
                            <h3 className="text-xl font-bold mb-2">¿Listo para conectar con builders increíbles?</h3>
                            <p className="text-muted-foreground mb-4">
                                Únete a la comunidad de builders Web3 más privada y auténtica.
                            </p>
                            <Button asChild>
                                <Link href="/descubrir">
                                    Descubrir Builders
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    )
}
