'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Zap, ExternalLink } from 'lucide-react'
import { SendImpulseModal } from "../modals/send-impulse-modal"
import { ProfileDetailModal } from "../modals/profile-detail-modal"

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

const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "Ana García",
    username: "anadev",
    bio: "Full-stack developer especializada en DeFi y smart contracts. Construyendo el futuro financiero descentralizado.",
    skills: ["Solidity", "React", "Node.js", "DeFi"],
    avatar: "/female-developer.png",
    badges: 8,
    connections: 156,
    projects: ["DeFi Protocol", "NFT Marketplace", "DAO Governance"],
    isOnline: true
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    username: "carlosui",
    bio: "UI/UX Designer con pasión por crear experiencias Web3 intuitivas. Diseño que conecta usuarios con blockchain.",
    skills: ["Figma", "UI/UX", "Web3 Design", "Prototyping"],
    avatar: "/male-designer.png",
    badges: 5,
    connections: 89,
    projects: ["Wallet Interface", "DApp Design System", "NFT Gallery"],
    isOnline: false
  },
  {
    id: "3",
    name: "Sofia Chen",
    username: "sofiachain",
    bio: "Blockchain architect y consultora. Ayudo a empresas a integrar tecnología blockchain de manera efectiva.",
    skills: ["Blockchain", "Architecture", "Consulting", "Ethereum"],
    avatar: "/asian-female-blockchain.png",
    badges: 12,
    connections: 234,
    projects: ["Enterprise Blockchain", "Supply Chain DApp", "Token Economics"],
    isOnline: true
  },
  {
    id: "4",
    name: "Miguel Torres",
    username: "miguelweb3",
    bio: "Smart contract auditor y security researcher. Especializado en encontrar vulnerabilidades en protocolos DeFi.",
    skills: ["Security", "Auditing", "Solidity", "Formal Verification"],
    avatar: "/male-security-expert.png",
    badges: 15,
    connections: 178,
    projects: ["Protocol Audit", "Security Tools", "Bug Bounty"],
    isOnline: true
  },
  {
    id: "5",
    name: "Isabella Rodriguez",
    username: "isanft",
    bio: "NFT artist y creative technologist. Explorando la intersección entre arte, tecnología y comunidad.",
    skills: ["NFT", "Digital Art", "Community", "Creative Tech"],
    avatar: "/female-nft-artist.png",
    badges: 7,
    connections: 312,
    projects: ["NFT Collection", "Art Platform", "Creator Tools"],
    isOnline: false
  },
  {
    id: "6",
    name: "David Kim",
    username: "daviddefi",
    bio: "DeFi protocol developer y yield farming strategist. Construyendo herramientas para maximizar rendimientos.",
    skills: ["DeFi", "Yield Farming", "Protocol Design", "Mathematics"],
    avatar: "/asian-male-defi-developer.png",
    badges: 10,
    connections: 145,
    projects: ["Yield Optimizer", "Liquidity Protocol", "Farming Tools"],
    isOnline: true
  }
]

export function ProfileGallery() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
  const [showImpulseModal, setShowImpulseModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)

  const handleSendImpulse = (profile: Profile) => {
    setSelectedProfile(profile)
    setShowImpulseModal(true)
  }

  const handleViewProfile = (profile: Profile) => {
    setSelectedProfile(profile)
    setShowProfileModal(true)
  }

  const handleConnect = (profileId: string) => {
    // Lógica para enviar conexión gratuita
    console.log("Enviando conexión a:", profileId)
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProfiles.map((profile) => (
          <Card key={profile.id} className="hover:shadow-lg transition-shadow duration-200 overflow-hidden">
            <CardContent className="p-0">
              {/* Header con avatar y estado */}
              <div className="relative p-6 bg-gradient-to-br from-purple-50 to-blue-50">
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                      <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    {profile.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Badge variant="secondary" className="text-xs">
                      {profile.badges} badges
                    </Badge>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg">{profile.name}</h3>
                  <p className="text-sm text-gray-600">@{profile.username}</p>
                </div>
              </div>

              {/* Bio y skills */}
              <div className="p-6 pt-4">
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{profile.bio}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {profile.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {profile.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{profile.skills.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{profile.connections} conexiones</span>
                  <span>{profile.projects.length} proyectos</span>
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleConnect(profile.id)}
                  >
                    <Heart className="h-4 w-4 mr-1" />
                    Conectar
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    onClick={() => handleSendImpulse(profile)}
                  >
                    <Zap className="h-4 w-4 mr-1" />
                    Impulso
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewProfile(profile)}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modales */}
      <SendImpulseModal
        open={showImpulseModal}
        onOpenChange={setShowImpulseModal}
        profile={selectedProfile}
      />

      <ProfileDetailModal
        open={showProfileModal}
        onOpenChange={setShowProfileModal}
        profile={selectedProfile}
      />
    </>
  )
}
