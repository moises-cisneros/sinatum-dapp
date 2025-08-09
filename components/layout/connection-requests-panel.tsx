'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check, X, Clock, Users } from 'lucide-react'
import { useConnections } from '../../src/providers/connection-context'

interface ConnectionRequestsPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ConnectionRequestsPanel({ open, onOpenChange }: ConnectionRequestsPanelProps) {
  const {
    connectionRequests,
    acceptConnectionRequest,
    rejectConnectionRequest,
    unreadRequestsCount
  } = useConnections()

  const pendingRequests = connectionRequests.filter(r => r.status === 'pending')

  const handleAccept = async (requestId: string) => {
    await acceptConnectionRequest(requestId)
  }

  const handleReject = async (requestId: string) => {
    await rejectConnectionRequest(requestId)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Solicitudes de Conexión
            </span>
            {unreadRequestsCount > 0 && (
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                {unreadRequestsCount} nuevas
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {pendingRequests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">No hay solicitudes pendientes</p>
              <p className="text-sm">Las nuevas solicitudes de conexión aparecerán aquí</p>
            </div>
          ) : (
            pendingRequests.map((request, index) => (
              <div key={request.id}>
                <Card className="border-purple-200 bg-purple-50">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={request.fromUser.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {request.fromUser.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="h-4 w-4 text-purple-500" />
                          <Badge variant="outline" className="border-purple-300 text-purple-700 text-xs">
                            Nueva solicitud
                          </Badge>
                        </div>

                        <p className="text-sm font-medium mb-1">
                          <span className="font-semibold">{request.fromUser.name}</span> quiere conectar contigo
                        </p>

                        <p className="text-xs text-gray-600 mb-2">@{request.fromUser.username}</p>

                        {request.fromUser.skills && request.fromUser.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {request.fromUser.skills.slice(0, 3).map(skill => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {request.fromUser.skills.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{request.fromUser.skills.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}

                        <p className="text-xs text-gray-500 mb-3">
                          {new Date(request.createdAt).toLocaleDateString('es-ES', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleAccept(request.id)}
                            className="flex-1 bg-green-600 hover:bg-green-700"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Aceptar
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReject(request.id)}
                            className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Rechazar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {index < pendingRequests.length - 1 && <Separator className="my-2" />}
              </div>
            ))
          )}

          {/* Solicitudes procesadas recientemente */}
          {connectionRequests.filter(r => r.status !== 'pending').length > 0 && (
            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Procesadas recientemente</h4>
              {connectionRequests
                .filter(r => r.status !== 'pending')
                .slice(0, 3)
                .map(request => (
                  <div key={request.id} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 mb-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={request.fromUser.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {request.fromUser.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{request.fromUser.name}</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${request.status === 'accepted'
                          ? 'border-green-300 text-green-700'
                          : 'border-red-300 text-red-700'
                          }`}
                      >
                        {request.status === 'accepted' ? 'Aceptada' : 'Rechazada'}
                      </Badge>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="flex justify-center pt-4">
          <Button variant="ghost" size="sm" className="text-purple-600">
            Ver historial completo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
