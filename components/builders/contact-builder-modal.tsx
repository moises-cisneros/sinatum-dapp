'use client'

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare, MessageCircle, Send, Mail, ExternalLink } from 'lucide-react'
import { useToast } from "@/src/hooks/use-toast"

interface ContactMethod {
    whatsapp?: string
    discord?: string
    telegram?: string
    other?: string
}

interface ContactBuilderModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    builderName: string
    builderTitle: string
    builderAvatar?: string
    contactMethods: ContactMethod
}

export function ContactBuilderModal({
    open,
    onOpenChange,
    builderName,
    builderTitle,
    builderAvatar,
    contactMethods
}: ContactBuilderModalProps) {
    const [selectedMethod, setSelectedMethod] = useState<string>('')
    const { toast } = useToast()

    const handleContact = (method: string, contact: string) => {
        let url = ''
        let label = ''

        switch (method) {
            case 'whatsapp':
                url = `https://wa.me/${contact.replace(/\D/g, '')}`
                label = 'WhatsApp'
                break
            case 'discord':
                // Discord no tiene URL directa, copiamos el username
                navigator.clipboard.writeText(contact)
                toast({
                    title: "Username copiado",
                    description: `Usuario de Discord "${contact}" copiado al portapapeles`,
                })
                onOpenChange(false)
                return
            case 'telegram':
                url = `https://t.me/${contact.replace('@', '')}`
                label = 'Telegram'
                break
            case 'other':
                if (contact.includes('@')) {
                    url = `mailto:${contact}`
                    label = 'Email'
                } else {
                    // Si no es email, copiamos el contacto
                    navigator.clipboard.writeText(contact)
                    toast({
                        title: "Contacto copiado",
                        description: `"${contact}" copiado al portapapeles`,
                    })
                    onOpenChange(false)
                    return
                }
                break
        }

        if (url) {
            window.open(url, '_blank')
            toast({
                title: `Abriendo ${label}`,
                description: `Te estamos redirigiendo a ${label} para contactar con ${builderName}`,
            })
            onOpenChange(false)
        }
    }

    const getMethodIcon = (method: string) => {
        switch (method) {
            case 'whatsapp':
                return <MessageCircle className="h-4 w-4" />
            case 'discord':
                return <MessageSquare className="h-4 w-4" />
            case 'telegram':
                return <Send className="h-4 w-4" />
            case 'other':
                return <Mail className="h-4 w-4" />
            default:
                return <MessageSquare className="h-4 w-4" />
        }
    }

    const getMethodLabel = (method: string) => {
        switch (method) {
            case 'whatsapp':
                return 'WhatsApp'
            case 'discord':
                return 'Discord'
            case 'telegram':
                return 'Telegram'
            case 'other':
                return 'Otro contacto'
            default:
                return method
        }
    }

    const getMethodColor = (method: string) => {
        switch (method) {
            case 'whatsapp':
                return 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700'
            case 'discord':
                return 'bg-indigo-100 text-indigo-800 border-indigo-300 hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-200 dark:border-indigo-700'
            case 'telegram':
                return 'bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700'
            case 'other':
                return 'bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600'
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200'
        }
    }

    const availableMethods = Object.entries(contactMethods).filter(([_, value]) => value && value.trim() !== '')

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                        <MessageSquare className="h-5 w-5" />
                        Contactar Builder
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Builder Info */}
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                        <Avatar>
                            <AvatarImage src={builderAvatar} />
                            <AvatarFallback>{builderName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-semibold">{builderName}</h3>
                            <p className="text-sm text-muted-foreground">{builderTitle}</p>
                        </div>
                        <Badge variant="default" className="ml-auto">Conectado</Badge>
                    </div>

                    {/* Contact Methods */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-muted-foreground">
                            Elige cómo contactar:
                        </h4>

                        {availableMethods.length === 0 ? (
                            <div className="text-center py-4 text-muted-foreground text-sm">
                                Este builder no ha configurado métodos de contacto aún.
                            </div>
                        ) : (
                            <div className="grid gap-2">
                                {availableMethods.map(([method, contact]) => (
                                    <Button
                                        key={method}
                                        variant="outline"
                                        onClick={() => handleContact(method, contact)}
                                        className={`justify-between h-auto p-4 ${getMethodColor(method)}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            {getMethodIcon(method)}
                                            <div className="text-left">
                                                <div className="font-medium">
                                                    {getMethodLabel(method)}
                                                </div>
                                                <div className="text-xs opacity-70">
                                                    {method === 'discord' ? 'Copiar usuario' :
                                                        method === 'whatsapp' ? 'Abrir chat' :
                                                            method === 'telegram' ? 'Abrir chat' :
                                                                contact.includes('@') ? 'Enviar email' : 'Copiar contacto'}
                                                </div>
                                            </div>
                                        </div>
                                        <ExternalLink className="h-4 w-4" />
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info Footer */}
                    <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
                        💡 <strong>Tip:</strong> Los métodos de contacto son configurados por cada builder en su perfil.
                        El chat integrado de Sinatum estará disponible pronto.
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
