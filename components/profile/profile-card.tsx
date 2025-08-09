'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Zap, Share2, MapPin, Calendar, ExternalLink, Copy, Check } from 'lucide-react'
import { SendImpulseModal } from "../modals/send-impulse-modal"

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

interface ProfileCardProps {
  profile: Profile
  onProfileSelect: (profile: Profile) => void
}

export function ProfileCard({ profile, onProfileSelect }: ProfileCardProps) {
  const [showImpulseModal, setShowImpulseModal] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [shareStatus, setShareStatus] = useState<'idle' | 'copying' | 'copied'>('idle')

  const handleConnect = async (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsConnecting(true)

    // Simular conexión
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsConnected(true)
    setIsConnecting(false)
  }

  const handleImpulse = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowImpulseModal(true)
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()

    const profileUrl = `${window.location.origin}/profile/${profile.username}`

    // Intentar usar Web Share API solo si está disponible y es seguro
    if (navigator.share && navigator.canShare && window.isSecureContext) {
      try {
        const shareData = {
          title: `${profile.name} en Sinatum`,
          text: profile.bio,
          url: profileUrl
        }

        // Verificar si se puede compartir este contenido
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData)
          return
        }
      } catch (error) {
        // Si falla el Web Share API, usar fallback
        console.log('Web Share API no disponible, usando fallback')
      }
    }

    // Fallback: copiar al portapapeles
    try {
      setShareStatus('copying')
      await navigator.clipboard.writeText(profileUrl)
      setShareStatus('copied')

      // Resetear el estado después de 2 segundos
      setTimeout(() => {
        setShareStatus('idle')
      }, 2000)
    } catch (error) {
      console.error('Error al copiar al portapapeles:', error)
      setShareStatus('idle')

      // Fallback final: mostrar el URL en un alert
      alert(`Perfil de ${profile.name}: ${profileUrl}`)
    }
  }

  const handleCardClick = () => {
    onProfileSelect(profile)
  }

  const getShareIcon = () => {
    switch (shareStatus) {
      case 'copying':
        return <Copy className="h-4 w-4 animate-pulse" />
      case 'copied':
        return <Check className="h-4 w-4 text-green-600" />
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
      <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden bg-white h-[520px] flex flex-col">
        <CardContent className="p-0 flex flex-col h-full">
          {/* Header con info del usuario - Altura fija */}
          <div className="p-4 pb-3 flex-shrink-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="relative flex-shrink-0">
                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {profile.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{profile.name}</h3>
                  <p className="text-sm text-gray-600 truncate">@{profile.username}</p>
                </div>
              </div>

              <Button
                variant={isConnected ? "secondary" : "outline"}
                size="sm"
                onClick={handleConnect}
                disabled={isConnecting}
                className={`flex-shrink-0 ${isConnected ? 'bg-green-50 text-green-700 border-green-200' : ''}`}
              >
                {isConnecting ? (
                  "..."
                ) : isConnected ? (
                  <>
                    <Heart className="h-4 w-4 mr-1 fill-current" />
                    <span className="hidden sm:inline">Conectado</span>
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">Conectar</span>
                  </>
                )}
              </Button>
            </div>

            {/* Metadata - Una sola línea */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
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

          {/* Profile Image - Altura fija */}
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
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                <ExternalLink className="h-4 w-4 text-gray-700" />
              </div>
            </div>
          </div>

          {/* Content - Flex grow para ocupar espacio restante */}
          <div className="p-4 pt-3 flex flex-col flex-1">
            {/* Bio - Altura limitada */}
            <p className="text-sm text-gray-700 mb-3 line-clamp-2 flex-shrink-0">{profile.bio}</p>

            {/* Skills - Altura fija */}
            <div className="flex flex-wrap gap-1 mb-3 flex-shrink-0 min-h-[28px]">
              {profile.skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs bg-purple-50 text-purple-700 hover:bg-purple-100">
                  {skill}
                </Badge>
              ))}
              {profile.skills.length > 3 && (
                <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                  +{profile.skills.length - 3}
                </Badge>
              )}
            </div>

            {/* Spacer para empujar el contenido hacia abajo */}
            <div className="flex-1"></div>

            {/* Stats - Siempre al fondo */}
            <div className="flex items-center justify-between text-sm text-gray-500 mb-3 flex-shrink-0">
              <span>{profile.connections} conexiones</span>
              <span>{profile.badges} badges</span>
              <span>{profile.projects.length} proyectos</span>
            </div>

            {/* Action Buttons - Siempre al fondo */}
            <div className="flex gap-2 flex-shrink-0">
              <Button
                size="sm"
                className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                onClick={handleImpulse}
              >
                <Zap className="h-4 w-4 mr-1" />
                Impulso
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className={`px-3 flex-shrink-0 relative ${shareStatus === 'copied' ? 'border-green-300 bg-green-50' : ''}`}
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
