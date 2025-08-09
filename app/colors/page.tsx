'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"

export default function ColorsPage() {
    const colorCards = [
        {
            name: "Primary (Electric Purple)",
            className: "bg-primary text-primary-foreground",
            description: "Main brand color for Web3 identity"
        },
        {
            name: "Accent (Cyber Cyan)",
            className: "bg-accent text-accent-foreground",
            description: "Highlight color for interactive elements"
        },
        {
            name: "Success (Mint Green)",
            className: "bg-success text-success-foreground",
            description: "Blockchain operations and success states"
        },
        {
            name: "Warning (Neon Orange)",
            className: "bg-warning text-warning-foreground",
            description: "Attention and warning states"
        }
    ]

    const web3Colors = [
        { name: "Web3 Purple", className: "bg-web3-purple" },
        { name: "Web3 Cyan", className: "bg-web3-cyan" },
        { name: "Web3 Mint", className: "bg-web3-mint" },
        { name: "Web3 Orange", className: "bg-web3-orange" },
        { name: "Web3 Pink", className: "bg-web3-pink" },
        { name: "Web3 Blue", className: "bg-web3-blue" }
    ]

    return (
        <div className="min-h-screen bg-background text-foreground p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gradient-web3 mb-2">
                            Paleta de Colores Web3
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Diseñada especialmente para builders y desarrolladores Web3
                        </p>
                    </div>
                    <ThemeToggle />
                </div>

                {/* Main Color Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {colorCards.map((color, index) => (
                        <Card key={index} className={`${color.className} border-none`}>
                            <CardHeader>
                                <CardTitle className="text-xl">{color.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="opacity-90">{color.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Web3 Color Palette */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Paleta Web3 Completa</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {web3Colors.map((color, index) => (
                                <div key={index} className="text-center">
                                    <div className={`${color.className} h-24 rounded-lg mb-2 border border-border`}></div>
                                    <p className="text-sm text-muted-foreground">{color.name}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Gradient Examples */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Gradientes Web3</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="h-24 bg-gradient-web3 rounded-lg flex items-center justify-center text-white font-semibold">
                            Gradiente Principal (Purple → Cyan)
                        </div>
                        <div className="h-24 bg-gradient-web3-alt rounded-lg flex items-center justify-center text-white font-semibold">
                            Gradiente Alternativo (Mint → Blue)
                        </div>
                    </CardContent>
                </Card>

                {/* Interactive Elements */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Elementos Interactivos</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-3">
                            <Button variant="default">Primary Button</Button>
                            <Button variant="secondary">Secondary Button</Button>
                            <Button variant="outline">Outline Button</Button>
                            <Button variant="ghost">Ghost Button</Button>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Badge variant="default">Default Badge</Badge>
                            <Badge variant="secondary">Secondary Badge</Badge>
                            <Badge variant="outline">Outline Badge</Badge>
                            <Badge variant="destructive">Error Badge</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Special Effects */}
                <Card>
                    <CardHeader>
                        <CardTitle>Efectos Especiales Web3</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-wrap gap-4">
                            <div className="glow-web3 bg-card p-4 rounded-lg border border-web3-purple/20">
                                <p className="text-center">Glow Effect Purple</p>
                            </div>
                            <div className="glow-web3-cyan bg-card p-4 rounded-lg border border-web3-cyan/20">
                                <p className="text-center">Glow Effect Cyan</p>
                            </div>
                            <div className="border-gradient-web3 p-4 rounded-lg">
                                <p className="text-center">Gradient Border</p>
                            </div>
                        </div>

                        <div className="animate-pulse-glow bg-card p-6 rounded-lg border border-web3-purple/20">
                            <p className="text-center text-gradient-web3 font-semibold">
                                Texto con Gradiente Animado
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Footer */}
                <div className="mt-12 text-center">
                    <p className="text-muted-foreground">
                        🚀 Diseñado para la próxima generación de builders Web3
                    </p>
                </div>
            </div>
        </div>
    )
}
