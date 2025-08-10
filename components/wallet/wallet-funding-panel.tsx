'use client'

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    CreditCard,
    Building2,
    Wallet,
    Copy,
    ExternalLink,
    CheckCircle,
    DollarSign,
    Zap
} from 'lucide-react'
import { useToast } from "@/src/hooks/use-toast"

interface WalletFundingPanelProps {
    walletAddress?: string
    balance: {
        USDC: number
        XLM: number
    }
    onBalanceUpdate?: (newBalance: { USDC: number, XLM: number }) => void
}

export function WalletFundingPanel({ walletAddress, balance, onBalanceUpdate }: WalletFundingPanelProps) {
    const [showFundingDialog, setShowFundingDialog] = useState(false)
    const [activeMethod, setActiveMethod] = useState("onramp")
    const [copySuccess, setCopySuccess] = useState(false)
    const { toast } = useToast()

    const handleCopyAddress = async () => {
        if (walletAddress) {
            try {
                await navigator.clipboard.writeText(walletAddress)
                setCopySuccess(true)
                toast({
                    title: "¡Copiado!",
                    description: "Dirección de wallet copiada al portapapeles",
                })
                setTimeout(() => setCopySuccess(false), 2000)
            } catch (err) {
                toast({
                    title: "Error",
                    description: "No se pudo copiar la dirección",
                    variant: "destructive"
                })
            }
        }
    }

    const handleOnRampPurchase = (amount: number) => {
        // Simular compra exitosa - En producción se integraría con MoonPay, Ramp, etc.
        const newBalance = {
            USDC: balance.USDC + amount,
            XLM: balance.XLM
        }
        onBalanceUpdate?.(newBalance)
        toast({
            title: "¡Fondos agregados!",
            description: `Se agregaron ${amount} USDC a tu wallet`,
        })
        setShowFundingDialog(false)
    }

    const fundingMethods = [
        {
            id: "onramp",
            title: "Compra Directa",
            subtitle: "Tarjeta de crédito/débito",
            icon: CreditCard,
            description: "La forma más fácil de comenzar. Compra USDC directamente con tu tarjeta.",
            pros: ["Instantáneo", "No requiere experiencia Web3", "Integrado en Sinatum"],
            color: "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
        },
        {
            id: "exchange",
            title: "Desde Exchange",
            subtitle: "Binance, Coinbase, etc.",
            icon: Building2,
            description: "Transfiere desde tu exchange favorito usando la red Stellar.",
            pros: ["Tarifas bajas", "Mayor control", "Método estándar Web3"],
            color: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
        }
    ]

    const isLowBalance = balance.USDC < 10 && balance.XLM < 20

    return (
        <div className="space-y-4">
            {/* Balance Display with Funding CTA */}
            <Card className={`${isLowBalance ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50/50 dark:bg-yellow-950/20' : ''}`}>
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Wallet className="h-5 w-5" />
                            Balance de Impulsos
                        </div>
                        {isLowBalance && (
                            <Badge variant="outline" className="border-yellow-500 text-yellow-700 dark:text-yellow-400">
                                Balance Bajo
                            </Badge>
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                {balance.USDC}
                            </div>
                            <div className="text-sm text-blue-600/80 dark:text-blue-400/80">USDC</div>
                        </div>
                        <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-4">
                            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                {balance.XLM}
                            </div>
                            <div className="text-sm text-purple-600/80 dark:text-purple-400/80">XLM</div>
                        </div>
                    </div>

                    {isLowBalance && (
                        <div className="bg-yellow-50 dark:bg-yellow-950/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
                            <div className="flex items-center gap-2 mb-2">
                                <Zap className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                    ¡Necesitas más energía!
                                </span>
                            </div>
                            <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-3">
                                Tu balance está bajo. Agrega fondos para enviar impulsos y conectar con builders.
                            </p>
                            <Button
                                size="sm"
                                onClick={() => setShowFundingDialog(true)}
                                className="w-full bg-gradient-web3 hover:opacity-90"
                            >
                                <CreditCard className="mr-2 h-4 w-4" />
                                Añadir Fondos
                            </Button>
                        </div>
                    )}

                    {!isLowBalance && (
                        <Button
                            variant="outline"
                            onClick={() => setShowFundingDialog(true)}
                            className="w-full"
                        >
                            <CreditCard className="mr-2 h-4 w-4" />
                            Añadir Fondos
                        </Button>
                    )}
                </CardContent>
            </Card>

            {/* Funding Methods Dialog */}
            <Dialog open={showFundingDialog} onOpenChange={setShowFundingDialog}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Wallet className="h-5 w-5" />
                            Fondear tu Wallet
                        </DialogTitle>
                    </DialogHeader>

                    <Tabs value={activeMethod} onValueChange={setActiveMethod} className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="onramp">Compra Directa</TabsTrigger>
                            <TabsTrigger value="exchange">Exchange</TabsTrigger>
                        </TabsList>

                        <TabsContent value="onramp" className="space-y-4">
                            <Card className="border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20">
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                                        <CreditCard className="h-5 w-5" />
                                        Compra Directa con Tarjeta
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground">
                                        La forma más fácil de comenzar. Compra USDC directamente con tu tarjeta de crédito o débito.
                                    </p>
                    
                                    <div className="grid grid-cols-3 gap-2">
                                        {[10, 25, 50].map(amount => (
                                            <Button
                                                key={amount}
                                                variant="outline"
                                                onClick={() => handleOnRampPurchase(amount)}
                                                className="border-green-200 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-950/50"
                                            >
                                                <DollarSign className="mr-1 h-3 w-3" />
                                                {amount}
                                            </Button>
                                        ))}
                                    </div>

                                    <div className="text-xs text-muted-foreground space-y-1">
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-3 w-3 text-green-500" />
                                            Instantáneo y seguro
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-3 w-3 text-green-500" />
                                            No requiere experiencia Web3
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-3 w-3 text-green-500" />
                                            Integrado en Sinatum
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border">
                                        <p className="text-xs text-muted-foreground">
                                            🚀 <strong>MVP Demo:</strong> En producción integraremos con MoonPay, Ramp Network o Stripe para transacciones reales.
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="exchange" className="space-y-4">
                            <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                                        <Building2 className="h-5 w-5" />
                                        Transferir desde Exchange
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground">
                                        Transfiere USDC o XLM desde tu exchange favorito usando la red Stellar.
                                    </p>

                                    <div className="space-y-3">
                                        <div>
                                            <Label htmlFor="wallet-address" className="text-sm font-medium">
                                                Tu dirección de Stellar:
                                            </Label>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Input
                                                    id="wallet-address"
                                                    value={walletAddress || "No conectada"}
                                                    readOnly
                                                    className="font-mono text-xs"
                                                />
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={handleCopyAddress}
                                                >
                                                    {copySuccess ? (
                                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="h-4 w-4" />
                                                    )}
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="bg-blue-50 dark:bg-blue-950/50 rounded-lg p-3 space-y-2">
                                            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                                Pasos para transferir:
                                            </h4>
                                            <ol className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                                                <li>1. Abre tu exchange (Binance, Coinbase, etc.)</li>
                                                <li>2. Ve a "Retirar" o "Withdraw"</li>
                                                <li>3. Selecciona USDC o XLM</li>
                                                <li>4. Pega tu dirección de Stellar</li>
                                                <li>5. <strong>Importante:</strong> Selecciona red "Stellar"</li>
                                                <li>6. Confirma la transacción</li>
                                            </ol>
                                        </div>

                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => window.open('https://binance.com', '_blank')}
                                                className="flex-1"
                                            >
                                                <ExternalLink className="mr-1 h-3 w-3" />
                                                Binance
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => window.open('https://coinbase.com', '_blank')}
                                                className="flex-1"
                                            >
                                                <ExternalLink className="mr-1 h-3 w-3" />
                                                Coinbase
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </DialogContent>
            </Dialog>
        </div>
    )
}
