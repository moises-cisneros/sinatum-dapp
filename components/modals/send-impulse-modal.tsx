'use client'

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Zap, DollarSign, Loader2 } from 'lucide-react'

interface Profile {
  id: string
  name: string
  username: string
  bio: string
  skills: string[]
  avatar: string
  badges: number
  connections: number
  projects: string[]
  isOnline: boolean
}

interface SendImpulseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  profile: Profile | null
}

export function SendImpulseModal({ open, onOpenChange, profile }: SendImpulseModalProps) {
  const [amount, setAmount] = useState("2")
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  if (!profile) return null

  const handleSendImpulse = async () => {
    setIsLoading(true)
    
    // Simular transacción usando setTimeout
    await new Promise<void>((resolve) => {
      setTimeout(() => {
        resolve()
      }, 2000)
    })
    
    setIsLoading(false)
    onOpenChange(false)
    setAmount("2")
    setMessage("")
    
    // Mostrar notificación de éxito
    alert("¡Impulso enviado exitosamente!")
  }

  const platformFee = parseFloat(amount) * 0.1
  const recipientAmount = parseFloat(amount) - platformFee

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Enviar Impulso
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Profile Preview */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Avatar className="h-12 w-12">
              <AvatarImage src={profile.avatar || "/placeholder.svg"} />
              <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate">{profile.name}</h4>
              <p className="text-sm text-gray-600 truncate">@{profile.username}</p>
              <div className="flex gap-1 mt-1">
                {profile.skills.slice(0, 2).map(skill => (
                  <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <Label htmlFor="amount">Cantidad (USDC)</Label>
            <div className="relative mt-1">
              <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="amount"
                type="number"
                min="1"
                max="100"
                step="0.5"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-10"
                placeholder="2.00"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {["1", "2", "5", "10"].map(preset => (
                <Button
                  key={preset}
                  variant={amount === preset ? "default" : "outline"}
                  size="sm"
                  onClick={() => setAmount(preset)}
                  className="text-sm"
                >
                  ${preset}
                </Button>
              ))}
            </div>
          </div>

          {/* Fee Breakdown */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
            <div className="flex justify-between mb-1">
              <span>Cantidad total:</span>
              <span className="font-semibold">${amount} USDC</span>
            </div>
            <div className="flex justify-between mb-1 text-gray-600">
              <span>Tarifa de plataforma (10%):</span>
              <span>-${platformFee.toFixed(2)} USDC</span>
            </div>
            <div className="flex justify-between font-semibold text-blue-700 border-t border-blue-200 pt-1">
              <span>{profile.name} recibirá:</span>
              <span>${recipientAmount.toFixed(2)} USDC</span>
            </div>
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message">Mensaje (Opcional)</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="¡Hola! Me encanta tu trabajo en DeFi. Me gustaría conectar contigo para discutir una posible colaboración..."
              className="mt-1 min-h-[60px] resize-none"
              maxLength={300}
            />
            <p className="text-xs text-gray-500 mt-1">{message.length}/300 caracteres</p>
          </div>

          {/* Info */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            <p className="font-semibold mb-1">💡 ¿Qué es un Impulso?</p>
            <p className="text-xs">
              Un Impulso es una forma premium de mostrar tu interés. El destinatario recibe una notificación destacada 
              y una parte del pago, lo que aumenta las posibilidades de respuesta.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleSendImpulse}
              disabled={isLoading || !amount || parseFloat(amount) < 1}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Enviar Impulso
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
