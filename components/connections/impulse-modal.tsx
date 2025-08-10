'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import {
    Zap,
    Shield,
    Clock,
    ArrowRight,
    Wallet,
    DollarSign,
    AlertCircle,
    CheckCircle2
} from 'lucide-react'

interface ImpulseModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    recipientName: string
    recipientId: string
    onSendImpulse: (impulseData: {
        amount: number
        currency: 'USDC' | 'XLM'
        message?: string
        recipientId: string
    }) => Promise<void>
    userBalance?: {
        USDC: number
        XLM: number
    }
}

type ImpulsePreset = {
    amount: number
    currency: 'USDC' | 'XLM'
    label: string
    popular: boolean
}

const IMPULSE_PRESETS: ImpulsePreset[] = [
    { amount: 5, currency: 'USDC', label: 'Conexión Builder', popular: true },
    { amount: 10, currency: 'USDC', label: 'Colaboración Pro', popular: false },
    { amount: 25, currency: 'USDC', label: 'Proyecto Prioritario', popular: false },
    { amount: 50, currency: 'USDC', label: 'Partnership Elite', popular: false }
]

export function ImpulseModal({
    open,
    onOpenChange,
    recipientName,
    recipientId,
    onSendImpulse,
    userBalance = { USDC: 0, XLM: 0 }
}: ImpulseModalProps) {
    const [selectedPreset, setSelectedPreset] = useState<ImpulsePreset>(IMPULSE_PRESETS[0])
    const [customAmount, setCustomAmount] = useState('')
    const [useCustomAmount, setUseCustomAmount] = useState(false)
    const [selectedCurrency, setSelectedCurrency] = useState<'USDC' | 'XLM'>('USDC')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [step, setStep] = useState<'configure' | 'confirm' | 'processing'>('configure')

    const getFinalAmount = () => {
        if (useCustomAmount && customAmount) {
            return parseFloat(customAmount)
        }
        return selectedPreset.amount
    }

    const getRecipientAmount = () => {
        const totalAmount = getFinalAmount()
        return totalAmount * 0.8 // 80% para el receptor
    }

    const getPlatformFee = () => {
        const totalAmount = getFinalAmount()
        return totalAmount * 0.2 // 20% para la plataforma
    }

    const hasEnoughBalance = () => {
        const requiredAmount = getFinalAmount()
        return userBalance[selectedCurrency] >= requiredAmount
    }

    const handleSend = async () => {
        setIsLoading(true)
        setStep('processing')

        try {
            await onSendImpulse({
                amount: getFinalAmount(),
                currency: selectedCurrency,
                message: message.trim() || undefined,
                recipientId
            })

            // Reset form
            setStep('configure')
            setMessage('')
            setUseCustomAmount(false)
            setCustomAmount('')
            onOpenChange(false)
        } catch (error) {
            console.error('Error sending impulse:', error)
            setStep('confirm')
        } finally {
            setIsLoading(false)
        }
    }

    const renderConfigureStep = () => (
        <div className="space-y-6">
            {/* Recipient info */}
            <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded-full">
                            <Zap className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium">Enviar Impulso a</p>
                            <p className="text-lg font-bold text-primary">{recipientName}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Amount selection */}
            <div className="space-y-4">
                <Label className="text-base font-medium">Cantidad del Impulso</Label>

                {/* Presets */}
                <div className="grid grid-cols-2 gap-3">
                    {IMPULSE_PRESETS.map((preset, index) => (
                        <Button
                            key={index}
                            variant={selectedPreset === preset && !useCustomAmount ? "default" : "outline"}
                            onClick={() => {
                                setSelectedPreset(preset)
                                setSelectedCurrency(preset.currency)
                                setUseCustomAmount(false)
                            }}
                            className="h-auto p-4 flex flex-col items-center gap-1"
                        >
                            <div className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4" />
                                <span className="font-bold">{preset.amount} {preset.currency}</span>
                                {preset.popular && <Badge variant="secondary" className="text-xs">Popular</Badge>}
                            </div>
                            <span className="text-xs opacity-75">{preset.label}</span>
                        </Button>
                    ))}
                </div>

                {/* Custom amount */}
                <div className="space-y-3">
                    <Button
                        variant={useCustomAmount ? "default" : "outline"}
                        onClick={() => setUseCustomAmount(!useCustomAmount)}
                        className="w-full"
                    >
                        Cantidad Personalizada
                    </Button>

                    {useCustomAmount && (
                        <div className="space-y-3 p-4 border rounded-lg bg-muted/20">
                            <div className="flex gap-2">
                                <Button
                                    size="sm"
                                    variant={selectedCurrency === 'USDC' ? 'default' : 'outline'}
                                    onClick={() => setSelectedCurrency('USDC')}
                                >
                                    USDC
                                </Button>
                                <Button
                                    size="sm"
                                    variant={selectedCurrency === 'XLM' ? 'default' : 'outline'}
                                    onClick={() => setSelectedCurrency('XLM')}
                                >
                                    XLM
                                </Button>
                            </div>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={customAmount}
                                    onChange={(e) => setCustomAmount(e.target.value)}
                                    className="pl-10"
                                    step="0.01"
                                    min="1"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Balance check */}
            <Card className={`border-2 ${hasEnoughBalance() ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950' : 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950'}`}>
                <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${hasEnoughBalance() ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                            <Zap className={`h-4 w-4 ${hasEnoughBalance() ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                        </div>
                        <div className="flex-1">
                            <p className={`font-medium ${hasEnoughBalance() ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                                Energía de Red: {userBalance[selectedCurrency]} {selectedCurrency}
                            </p>
                            <p className={`text-sm ${hasEnoughBalance() ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                                {hasEnoughBalance() ? 'Energía suficiente para el impulso' : `Necesitas ${getFinalAmount()} ${selectedCurrency} más`}
                            </p>
                        </div>
                        {hasEnoughBalance() && (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                        )}
                        {!hasEnoughBalance() && (
                            <AlertCircle className="h-5 w-5 text-red-600" />
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Message */}
            <div className="space-y-2">
                <Label htmlFor="message">Mensaje (Opcional)</Label>
                <Textarea
                    id="message"
                    placeholder="Hola! Me interesa colaborar contigo en..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    maxLength={200}
                />
                <p className="text-xs text-muted-foreground">
                    {message.length}/200 caracteres
                </p>
            </div>

            <Button
                onClick={() => setStep('confirm')}
                className="w-full h-12 text-base"
                disabled={!hasEnoughBalance() || getFinalAmount() < 1}
            >
                Continuar <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
        </div>
    )

    const renderConfirmStep = () => (
        <div className="space-y-6">
            {/* Summary */}
            <Card className="border-primary/20">
                <CardContent className="p-6 space-y-4">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold">Confirmar Impulso de Red</h3>
                        <p className="text-muted-foreground">Revisa los detalles de tu impulso antes de conectar</p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span>Para:</span>
                            <span className="font-medium">{recipientName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Cantidad Total:</span>
                            <span className="font-bold text-primary">{getFinalAmount()} {selectedCurrency}</span>
                        </div>
                        <div className="border-t pt-2 space-y-2 text-sm">
                            <div className="flex justify-between text-green-600">
                                <span>Recibirá {recipientName}:</span>
                                <span>{getRecipientAmount().toFixed(2)} {selectedCurrency}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Comisión Sinatum:</span>
                                <span>{getPlatformFee().toFixed(2)} {selectedCurrency}</span>
                            </div>
                        </div>
                    </div>

                    {message && (
                        <div className="p-3 bg-muted/20 rounded-lg">
                            <p className="text-sm font-medium mb-1">Mensaje:</p>
                            <p className="text-sm text-muted-foreground">"{message}"</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Security info */}
            <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="space-y-2 text-sm">
                            <p className="font-medium text-blue-800 dark:text-blue-200">
                                Seguridad del Escrow
                            </p>
                            <ul className="text-blue-700 dark:text-blue-300 space-y-1">
                                <li>• Los fondos se guardan en un contrato inteligente seguro</li>
                                <li>• {recipientName} tiene 48 horas para aceptar la conexión</li>
                                <li>• Si no acepta, recibirás un reembolso completo</li>
                                <li>• Solo se liberan los fondos cuando ambos aceptan</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep('configure')} className="flex-1">
                    Atrás
                </Button>
                <Button onClick={handleSend} className="flex-1 h-12" disabled={isLoading}>
                    {isLoading ? 'Enviando...' : `Enviar ${getFinalAmount()} ${selectedCurrency}`}
                </Button>
            </div>
        </div>
    )

    const renderProcessingStep = () => (
        <div className="text-center space-y-6 py-8">
            <div className="animate-spin mx-auto">
                <Zap className="h-12 w-12 text-primary" />
            </div>
            <div>
                <h3 className="text-lg font-semibold mb-2">Activando Impulso de Red...</h3>
                <p className="text-muted-foreground">
                    Confirmando tu impulso en la blockchain. Esto puede tomar unos segundos.
                </p>
            </div>
        </div>
    )

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5 text-primary" />
                        Impulso de Red
                    </DialogTitle>
                    <DialogDescription>
                        Envía un impulso de energía para conectar de manera prioritaria con {recipientName} y establecer una colaboración directa
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-4">
                    {step === 'configure' && renderConfigureStep()}
                    {step === 'confirm' && renderConfirmStep()}
                    {step === 'processing' && renderProcessingStep()}
                </div>
            </DialogContent>
        </Dialog>
    )
}
