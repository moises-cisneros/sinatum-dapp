'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    Zap,
    Clock,
    CheckCircle2,
    XCircle,
    DollarSign,
    MessageCircle,
    AlertCircle,
    Timer,
    User
} from 'lucide-react'
import { Impulse, ImpulseStatus } from '@/src/types/connections'

interface ImpulseNotificationProps {
    impulses: Impulse[]
    onAcceptImpulse: (impulseId: string) => Promise<void>
    onRejectImpulse: (impulseId: string) => Promise<void>
    loading?: boolean
}

export function ImpulseNotifications({
    impulses,
    onAcceptImpulse,
    onRejectImpulse,
    loading = false
}: ImpulseNotificationProps) {
    const [processingIds, setProcessingIds] = useState<Set<string>>(new Set())

    const handleAccept = async (impulseId: string) => {
        setProcessingIds(prev => new Set([...prev, impulseId]))
        try {
            await onAcceptImpulse(impulseId)
        } finally {
            setProcessingIds(prev => {
                const newSet = new Set(prev)
                newSet.delete(impulseId)
                return newSet
            })
        }
    }

    const handleReject = async (impulseId: string) => {
        setProcessingIds(prev => new Set([...prev, impulseId]))
        try {
            await onRejectImpulse(impulseId)
        } finally {
            setProcessingIds(prev => {
                const newSet = new Set(prev)
                newSet.delete(impulseId)
                return newSet
            })
        }
    }

    const getStatusColor = (status: ImpulseStatus) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
            case 'accepted': return 'bg-green-100 text-green-800 border-green-200'
            case 'rejected': return 'bg-red-100 text-red-800 border-red-200'
            case 'expired': return 'bg-gray-100 text-gray-800 border-gray-200'
            case 'refunded': return 'bg-blue-100 text-blue-800 border-blue-200'
        }
    }

    const getStatusIcon = (status: ImpulseStatus) => {
        switch (status) {
            case 'pending': return Clock
            case 'accepted': return CheckCircle2
            case 'rejected': return XCircle
            case 'expired': return Timer
            case 'refunded': return DollarSign
        }
    }

    const formatTimeRemaining = (expiresAt: Date) => {
        const now = new Date()
        const remaining = expiresAt.getTime() - now.getTime()

        if (remaining <= 0) return 'Expirado'

        const hours = Math.floor(remaining / (1000 * 60 * 60))
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))

        if (hours > 0) {
            return `${hours}h ${minutes}m restantes`
        } else {
            return `${minutes}m restantes`
        }
    }

    const pendingImpulses = impulses.filter(impulse => impulse.status === 'pending')
    const pastImpulses = impulses.filter(impulse => impulse.status !== 'pending')

    if (impulses.length === 0) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                    <Zap className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                        Sin impulsos recibidos
                    </h3>
                    <p className="text-sm text-muted-foreground text-center">
                        Cuando otros builders te envíen impulsos, aparecerán aquí
                    </p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-6">
            {/* Pending Impulses */}
            {pendingImpulses.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-amber-600" />
                            Impulsos Pendientes
                        </h3>
                        <Badge variant="destructive">{pendingImpulses.length}</Badge>
                    </div>

                    {pendingImpulses.map((impulse) => {
                        const isProcessing = processingIds.has(impulse.id)
                        const StatusIcon = getStatusIcon(impulse.status)
                        const timeRemaining = formatTimeRemaining(impulse.expiresAt)
                        const isExpired = new Date() > impulse.expiresAt

                        return (
                            <Card key={impulse.id} className="border-2 border-primary/20 bg-primary/5">
                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-12 w-12">
                                                <AvatarImage src={`/api/avatar/${impulse.fromUserId}`} />
                                                <AvatarFallback>
                                                    <User className="h-6 w-6" />
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <CardTitle className="text-lg">Builder #{impulse.fromUserId.slice(-6)}</CardTitle>
                                                <CardDescription>te ha enviado un impulso</CardDescription>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="flex items-center gap-1 text-lg font-bold text-primary">
                                                <DollarSign className="h-4 w-4" />
                                                {impulse.amount} {impulse.currency}
                                            </div>
                                            <div className={`text-xs px-2 py-1 rounded-full ${isExpired ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {timeRemaining}
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    {impulse.message && (
                                        <Card className="bg-muted/20">
                                            <CardContent className="p-4">
                                                <div className="flex items-start gap-2">
                                                    <MessageCircle className="h-4 w-4 text-muted-foreground mt-0.5" />
                                                    <p className="text-sm">{impulse.message}</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    )}

                                    {/* Payout breakdown */}
                                    <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                                        <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-2">
                                            Si aceptas la conexión:
                                        </p>
                                        <div className="space-y-1 text-sm text-green-700 dark:text-green-300">
                                            <div className="flex justify-between">
                                                <span>Recibirás:</span>
                                                <span className="font-bold">{(impulse.amount * 0.8).toFixed(2)} {impulse.currency}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Comisión plataforma:</span>
                                                <span>{(impulse.amount * 0.2).toFixed(2)} {impulse.currency}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    {!isExpired && (
                                        <div className="flex gap-3">
                                            <Button
                                                variant="outline"
                                                onClick={() => handleReject(impulse.id)}
                                                disabled={isProcessing}
                                                className="flex-1"
                                            >
                                                <XCircle className="h-4 w-4 mr-2" />
                                                {isProcessing ? 'Procesando...' : 'Rechazar'}
                                            </Button>
                                            <Button
                                                onClick={() => handleAccept(impulse.id)}
                                                disabled={isProcessing}
                                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                            >
                                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                                {isProcessing ? 'Procesando...' : `Aceptar (+${(impulse.amount * 0.8).toFixed(2)} ${impulse.currency})`}
                                            </Button>
                                        </div>
                                    )}

                                    {isExpired && (
                                        <div className="p-3 bg-red-50 dark:bg-red-950 rounded-lg text-center">
                                            <p className="text-sm text-red-700 dark:text-red-300">
                                                Este impulso ha expirado. Los fondos serán devueltos automáticamente al emisor.
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

            {/* Past Impulses */}
            {pastImpulses.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        Historial de Impulsos
                    </h3>

                    <div className="space-y-3">
                        {pastImpulses.slice(0, 5).map((impulse) => {
                            const StatusIcon = getStatusIcon(impulse.status)

                            return (
                                <Card key={impulse.id} className="bg-muted/20">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarFallback className="text-xs">
                                                        <User className="h-4 w-4" />
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium text-sm">Builder #{impulse.fromUserId.slice(-6)}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {impulse.createdAt.toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className="font-medium text-sm">
                                                    {impulse.amount} {impulse.currency}
                                                </span>
                                                <Badge className={getStatusColor(impulse.status)}>
                                                    <StatusIcon className="h-3 w-3 mr-1" />
                                                    {impulse.status === 'accepted' ? 'Aceptado' :
                                                        impulse.status === 'rejected' ? 'Rechazado' :
                                                            impulse.status === 'expired' ? 'Expirado' : 'Reembolsado'}
                                                </Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}

                        {pastImpulses.length > 5 && (
                            <Button variant="outline" className="w-full">
                                Ver todos los impulsos ({pastImpulses.length - 5} más)
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
