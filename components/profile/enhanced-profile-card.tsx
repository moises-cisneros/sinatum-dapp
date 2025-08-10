'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Zap, Share2, MapPin, Calendar, ExternalLink, Copy, Check, UserCheck, Clock, UserPlus } from 'lucide-react'
import { SendImpulseModal } from "../modals/send-impulse-modal"
import { useConnections } from '../../src/providers/connection-context'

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
  profileImage: string
  joinedDate: string
  location?: string
}

interface EnhancedProfileCardProps {
  profile: Profile
  onProfileSelect: (profile: Profile) => void
  onSendImpulse?: (profile: Profile) => void
}

export function EnhancedProfileCard({ profile, onProfileSelect, onSendImpulse }: EnhancedProfileCardProps) {
  const [showImpulseModal, setShowImpulseModal] = useState(false)
  const [shareStatus, setShareStatus] = useState<'idle' | 'copying' | 'copied'>('idle')
  const [isConnecting, setIsConnecting] = useState(false)

  const {
    sendConnectionRequest,
    getConnectionStatus,
    isConnected
  } = useConnections()

  const connectionStatus = getConnectionStatus(profile.id)

  const handleConnect = async (e: React.MouseEvent) => {
    e.stopPropagation()

    if (connectionStatus !== 'none') return

    setIsConnecting(true)

    try {
      await sendConnectionRequest(profile.id, profile)
      // Simular delay de red usando setTimeout
      await new Promise<void>((resolve) => {
        setTimeout(() => {
          resolve()
        }, 1000)
      })
    } catch (error) {
      console.error('Error al enviar solicitud:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleImpulse = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onSendImpulse) {
      onSendImpulse(profile)
    } else {
      // Fallback to internal modal
      setShowImpulseModal(true)
    }
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()

    const profileUrl = `${window.location.origin}/profile/${profile.username}`

    if (navigator.share && navigator.canShare && window.isSecureContext) {
      try {
        const shareData = {
          title: `${profile.name} en Sinatum`,
          text: profile.bio,
          url: profileUrl
        }

        if (navigator.canShare(shareData)) {
          await navigator.share(shareData)
          return
        }
      } catch (error) {
        console.log('Web Share API no disponible, usando fallback')
      }
    }

    try {
      setShareStatus('copying')
      await navigator.clipboard.writeText(profileUrl)
      setShareStatus('copied')

      setTimeout(() => {
        setShareStatus('idle')
      }, 2000)
    } catch (error) {
      console.error('Error al copiar al portapapeles:', error)
      setShareStatus('idle')
      alert(`Perfil de ${profile.name}: ${profileUrl}`)
    }
  }

  const handleCardClick = () => {
    onProfileSelect(profile)
  }

  const getConnectionButton = () => {
    switch (connectionStatus) {
      case 'connected':
        return (
          <Button
            variant="secondary"
            size="sm"
            className="flex-shrink-0 bg-success/10 text-success border-success/20 cursor-default"
            disabled
          >
            <UserCheck className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Conectado</span>
          </Button>
        )
      case 'sent':
        return (
          <Button
            variant="outline"
            size="sm"
            className="flex-shrink-0 bg-warning/10 text-warning border-warning/20 cursor-default"
            disabled
          >
            <Clock className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Enviada</span>
          </Button>
        )
      case 'pending':
        return (
          <Button
            variant="outline"
            size="sm"
            className="flex-shrink-0 bg-accent/10 text-accent border-accent/20"
            onClick={handleConnect}
          >
            <UserPlus className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Responder</span>
          </Button>
        )
      default:
        return (
          <Button
            variant="outline"
            size="sm"
            onClick={handleConnect}
            disabled={isConnecting}
            className="flex-shrink-0"
          >
            {isConnecting ? (
              "..."
            ) : (
              <>
                <Heart className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Conectar</span>
              </>
            )}
          </Button>
        )
    }
  }

  const getShareIcon = () => {
    switch (shareStatus) {
      case 'copying':
        return <Copy className="h-4 w-4 animate-pulse" />
      case 'copied':
        return <Check className="h-4 w-4 text-success" />
      default:
        return <Share2 className="h-4 w-4" />
    }
  }

  const getShareText = () => {
    switch (shareStatus) {
      case 'copying':
        return 'Copiando...'
      case 'copied':
        return '¡Copiado!'
      default:
        return ''
    }
  }

  return (
    <>
      <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden bg-card border-border h-[520px] flex flex-col">
        <CardContent className="p-0 flex flex-col h-full">
          {/* Header con info del usuario */}
          <div className="p-4 pb-3 flex-shrink-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="relative flex-shrink-0">
                  <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {profile.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success border-2 border-background rounded-full"></div>
                  )}
                  {connectionStatus === 'connected' && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-success border-2 border-background rounded-full flex items-center justify-center">
                      <UserCheck className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{profile.name}</h3>
                  <p className="text-sm text-muted-foreground truncate">@{profile.username}</p>
                </div>
              </div>

              {getConnectionButton()}
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              {profile.location && (
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{profile.location}</span>
                </span>
              )}
              <span className="flex items-center gap-1 flex-shrink-0">
                <Calendar className="h-3 w-3" />
                {profile.joinedDate}
              </span>
            </div>
          </div>

          {/* Profile Image */}
          <div
            className="relative overflow-hidden group-hover:scale-105 transition-transform duration-300 flex-shrink-0 h-[200px]"
            onClick={handleCardClick}
          >
            <img
              src={profile.profileImage || "/placeholder.svg?height=200&width=300&query=professional profile card"}
              alt={`Perfil de ${profile.name}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-background/90 backdrop-blur-sm rounded-full p-2 border border-border">
                <ExternalLink className="h-4 w-4 text-foreground" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 pt-3 flex flex-col flex-1">
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-shrink-0">{profile.bio}</p>

            <div className="flex flex-wrap gap-1 mb-3 flex-shrink-0 min-h-[28px]">
              {profile.skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs bg-primary/10 text-primary hover:bg-primary/20">
                  {skill}
                </Badge>
              ))}
              {profile.skills.length > 3 && (
                <Badge variant="secondary" className="text-xs bg-muted text-muted-foreground">
                  +{profile.skills.length - 3}
                </Badge>
              )}
            </div>

            <div className="flex-1"></div>

            <div className="flex items-center justify-between text-sm text-muted-foreground mb-3 flex-shrink-0">
              <span>{profile.connections} conexiones</span>
              <span>{profile.badges} badges</span>
              <span>{profile.projects.length} proyectos</span>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              <Button
                size="sm"
                className="flex-1 bg-gradient-web3-alt hover:opacity-90 text-white"
                onClick={handleImpulse}
              >
                <Zap className="h-4 w-4 mr-1" />
                Impulso
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className={`px-3 flex-shrink-0 relative ${shareStatus === 'copied' ? 'border-success bg-success/10' : ''}`}
                title={getShareText() || 'Compartir perfil'}
              >
                {getShareIcon()}
                {shareStatus !== 'idle' && (
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {getShareText()}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <SendImpulseModal
        open={showImpulseModal}
        onOpenChange={setShowImpulseModal}
        profile={profile}
      />
    </>
  )
}
