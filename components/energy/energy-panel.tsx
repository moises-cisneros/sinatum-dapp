'use client'

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, TrendingUp } from 'lucide-react'
import { useWallets } from '@/src/providers/auth-provider'
import { WalletFundingPanel } from "@/components/wallet/wallet-funding-panel"

interface EnergyPanelProps {
    balance: {
        USDC: number
        XLM: number
    }
    impulses: any[]
    userId: string
    onBalanceUpdate?: (newBalance: { USDC: number, XLM: number }) => void
}

export function EnergyPanel({ balance, impulses, userId, onBalanceUpdate }: EnergyPanelProps) {
    const { wallets } = useWallets()

    // Get wallet address (full address for funding purposes)
    const walletAddress = wallets && wallets.length > 0 ? wallets[0].address : undefined

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
                    <Zap className="h-5 w-5" />
                    Centro de Energía
                </h2>
                <p className="text-muted-foreground mb-6">
                    Administra tu energía para impulsos y conexiones en la red de builders.
                </p>

                {/* Wallet Funding Panel */}
                <div className="mb-6">
                    <WalletFundingPanel
                        walletAddress={walletAddress}
                        balance={balance}
                        onBalanceUpdate={onBalanceUpdate}
                    />
                </div>

                {/* Historial de Impulsos */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Historial de Impulsos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {impulses.length === 0 ? (
                                <div className="text-center py-8">
                                    <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-foreground mb-2">Sin impulsos aún</h3>
                                    <p className="text-muted-foreground">
                                        Tus impulsos enviados y recibidos aparecerán aquí
                                    </p>
                                </div>
                            ) : (
                                impulses.slice(0, 5).map((impulse, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${impulse.fromUserId === userId ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                                <Zap className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <div className="font-medium">
                                                    {impulse.fromUserId === userId
                                                        ? `Enviado a Builder`
                                                        : `Recibido de Builder`
                                                    }
                                                </div>
                                                <div className="text-sm text-muted-foreground">
                                                    {new Date(impulse.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`font-bold ${impulse.fromUserId === userId ? 'text-red-600' : 'text-green-600'}`}>
                                                {impulse.fromUserId === userId ? '-' : '+'}{impulse.amount} {impulse.currency}
                                            </div>
                                            <Badge variant="outline" className="text-xs">
                                                {impulse.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* MVP Feature Banner */}
                <Card className="border-2 border-dashed border-primary">
                    <CardContent className="p-4 text-center">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                            <Zap className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="font-semibold mb-2">Sistema de Impulsos MVP</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                            Conecta con builders enviando impulsos de energía. Sistema de escrow con Stellar en desarrollo.
                        </p>
                        <Badge variant="outline" className="text-xs">
                            Backend Listo - Integración Blockchain Próximamente
                        </Badge>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
