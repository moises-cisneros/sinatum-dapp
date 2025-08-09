'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Bell, Check, User, Heart, MessageCircle, UserPlus, Award, Zap, Trophy, Users, X } from 'lucide-react'

interface NotificationsPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const mockNotifications = [
  {
    id: "1",
    type: "impulse",
    from: {
      name: "Carlos Mendoza",
      username: "carlosui",
      avatar: "/male-designer.png"
    },
    message: "Te ha enviado un impulso de $5 USDC",
    amount: 4.5,
    time: "Hace 2 horas",
    isNew: true
  },
  {
    id: "2",
    type: "connection",
    from: {
      name: "Sofia Chen",
      username: "sofiachain",
      avatar: "/asian-female-blockchain.png"
    },
    message: "Quiere conectar contigo",
    time: "Hace 4 horas",
    isNew: true
  },
  {
    id: "3",
    type: "badge",
    message: "Has obtenido el badge 'DeFi Pioneer'",
    time: "Hace 1 día",
    isNew: false
  },
  {
    id: "4",
    type: "team",
    from: {
      name: "Miguel Torres",
      username: "miguelweb3",
      avatar: "/male-security-expert.png"
    },
    message: "Te ha invitado a unirte al equipo 'Protocol Audit'",
    time: "Hace 2 días",
    isNew: false
  }
]

export function NotificationsPanel({ open, onOpenChange }: NotificationsPanelProps) {
  const handleAcceptConnection = (notificationId: string) => {
    console.log("Aceptando conexión:", notificationId)
  }

  const handleRejectConnection = (notificationId: string) => {
    console.log("Rechazando conexión:", notificationId)
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "impulse":
        return <Zap className="h-5 w-5 text-yellow-500" />
      case "connection":
        return <Heart className="h-5 w-5 text-red-500" />
      case "badge":
        return <Trophy className="h-5 w-5 text-purple-500" />
      case "team":
        return <Users className="h-5 w-5 text-blue-500" />
      default:
        return <Heart className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Notificaciones
            <Badge variant="secondary" className="ml-2">
              {mockNotifications.filter(n => n.isNew).length} nuevas
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {mockNotifications.map((notification, index) => (
            <div key={notification.id}>
              <Card className={`${notification.isNew ? 'border-purple-200 bg-purple-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      {notification.from ? (
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={notification.from.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {notification.from.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          {getNotificationIcon(notification.type)}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {getNotificationIcon(notification.type)}
                        {notification.isNew && (
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        )}
                      </div>

                      <p className="text-sm font-medium mb-1">
                        {notification.from && (
                          <span className="font-semibold">{notification.from.name} </span>
                        )}
                        {notification.message}
                      </p>

                      {notification.amount && (
                        <p className="text-sm text-green-600 font-medium mb-2">
                          +${notification.amount} USDC recibidos
                        </p>
                      )}

                      <p className="text-xs text-gray-500">{notification.time}</p>

                      {/* Action buttons for connection requests */}
                      {notification.type === "connection" && (
                        <div className="flex gap-2 mt-3">
                          <Button
                            size="sm"
                            onClick={() => handleAcceptConnection(notification.id)}
                            className="flex-1"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Aceptar
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRejectConnection(notification.id)}
                            className="flex-1"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Rechazar
                          </Button>
                        </div>
                      )}

                      {/* Action button for team invitations */}
                      {notification.type === "team" && (
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" className="flex-1">
                            Ver Equipo
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {index < mockNotifications.length - 1 && <Separator className="my-2" />}
            </div>
          ))}

          {mockNotifications.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No tienes notificaciones nuevas</p>
            </div>
          )}
        </div>

        <div className="flex justify-center pt-4">
          <Button variant="ghost" size="sm" className="text-purple-600">
            Marcar todas como leídas
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
