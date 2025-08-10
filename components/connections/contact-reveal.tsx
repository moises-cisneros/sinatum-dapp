'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    MessageCircle,
    Phone,
    Mail,
    Twitter,
    Linkedin,
    ExternalLink,
    Copy,
    CheckCircle2,
    Users,
    Shield
} from 'lucide-react'
import { ContactInfo } from '@/src/types/connections'

interface ContactRevealProps {
    contactInfo: ContactInfo
    partnerName: string
    connectionDate: Date
    isMutualConnection: boolean
}

export function ContactReveal({
    contactInfo,
    partnerName,
    connectionDate,
    isMutualConnection
}: ContactRevealProps) {
    const [copiedField, setCopiedField] = useState<string | null>(null)

    const handleCopy = async (text: string, fieldKey: string) => {
        try {
            await navigator.clipboard.writeText(text)
            setCopiedField(fieldKey)
            setTimeout(() => setCopiedField(null), 2000)
        } catch (err) {
            console.error('Error copying to clipboard:', err)
        }
    }

    const handleExternalLink = (platform: string, value: string) => {
        let url = ''

        switch (platform) {
            case 'telegram':
                url = value.startsWith('@') ? `https://t.me/${value.slice(1)}` : `https://t.me/${value}`
                break
            case 'whatsapp':
                url = value.startsWith('wa.me') ? `https://${value}` : value
                break
            case 'email':
                url = `mailto:${value}`
                break
            case 'twitter':
                url = value.startsWith('@') ? `https://twitter.com/${value.slice(1)}` : `https://twitter.com/${value}`
                break
            case 'linkedin':
                url = value.startsWith('http') ? value : `https://${value}`
                break
            default:
                return
        }

        window.open(url, '_blank', 'noopener,noreferrer')
    }

    const contactFields = [
        {
            key: 'telegram',
            label: 'Telegram',
            icon: MessageCircle,
            color: 'text-blue-500',
            bgColor: 'bg-blue-50 dark:bg-blue-950',
            borderColor: 'border-blue-200 dark:border-blue-800'
        },
        {
            key: 'discord',
            label: 'Discord',
            icon: MessageCircle,
            color: 'text-indigo-500',
            bgColor: 'bg-indigo-50 dark:bg-indigo-950',
            borderColor: 'border-indigo-200 dark:border-indigo-800'
        },
        {
            key: 'whatsapp',
            label: 'WhatsApp',
            icon: Phone,
            color: 'text-green-500',
            bgColor: 'bg-green-50 dark:bg-green-950',
            borderColor: 'border-green-200 dark:border-green-800'
        },
        {
            key: 'email',
            label: 'Email',
            icon: Mail,
            color: 'text-red-500',
            bgColor: 'bg-red-50 dark:bg-red-950',
            borderColor: 'border-red-200 dark:border-red-800'
        },
        {
            key: 'twitter',
            label: 'Twitter/X',
            icon: Twitter,
            color: 'text-sky-500',
            bgColor: 'bg-sky-50 dark:bg-sky-950',
            borderColor: 'border-sky-200 dark:border-sky-800'
        },
        {
            key: 'linkedin',
            label: 'LinkedIn',
            icon: Linkedin,
            color: 'text-blue-700',
            bgColor: 'bg-blue-50 dark:bg-blue-950',
            borderColor: 'border-blue-200 dark:border-blue-800'
        }
    ]

    const availableContacts = contactFields.filter(
        field => contactInfo[field.key as keyof ContactInfo]
    )

    if (!isMutualConnection) {
        return (
            <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950">
                <CardContent className="flex items-center gap-3 p-6">
                    <Shield className="h-5 w-5 text-amber-600" />
                    <div>
                        <p className="font-medium text-amber-800 dark:text-amber-200">
                            Información de contacto protegida
                        </p>
                        <p className="text-sm text-amber-700 dark:text-amber-300">
                            Forma una conexión mutua con {partnerName} para ver su información de contacto
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    if (availableContacts.length === 0) {
        return (
            <Card className="border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950">
                <CardContent className="flex items-center gap-3 p-6">
                    <MessageCircle className="h-5 w-5 text-gray-500" />
                    <div>
                        <p className="font-medium text-gray-700 dark:text-gray-300">
                            Sin información de contacto
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {partnerName} no ha configurado canales de contacto
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            {/* Header de conexión exitosa */}
            <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
                <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                            <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="font-medium text-green-800 dark:text-green-200">
                                ¡Conexión Exitosa con {partnerName}!
                            </p>
                            <p className="text-sm text-green-700 dark:text-green-300">
                                Conectados desde {connectionDate.toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Información de contacto */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-primary" />
                        Información de Contacto de {partnerName}
                    </CardTitle>
                    <CardDescription>
                        Esta información es privada y solo visible para ti por su conexión mutua
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {availableContacts.map((field) => {
                        const value = contactInfo[field.key as keyof ContactInfo]
                        if (!value) return null

                        const Icon = field.icon
                        const isCopied = copiedField === field.key

                        return (
                            <Card key={field.key} className={`${field.borderColor} ${field.bgColor}`}>
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Icon className={`h-4 w-4 ${field.color}`} />
                                            <div>
                                                <p className="font-medium text-sm">{field.label}</p>
                                                <p className="text-sm text-muted-foreground">{value}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            {/* Botón copiar */}
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleCopy(value, field.key)}
                                                className="h-8 w-8 p-0"
                                            >
                                                {isCopied ? (
                                                    <CheckCircle2 className="h-3 w-3 text-green-500" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                            </Button>

                                            {/* Botón abrir */}
                                            {(field.key !== 'discord') && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleExternalLink(field.key, value)}
                                                    className="h-8 w-8 p-0"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </CardContent>
            </Card>

            {/* Recordatorio de privacidad */}
            <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
                <CardContent className="p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                        <span className="font-medium">Recordatorio:</span> Esta información es confidencial.
                        Úsala solo para colaboraciones profesionales y respeta la privacidad de {partnerName}.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
