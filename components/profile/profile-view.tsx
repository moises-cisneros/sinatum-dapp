'use client'

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Heart, Zap, ExternalLink, Github, Twitter, Globe, Trophy, Users, Calendar, MapPin, Star, Code, Briefcase } from 'lucide-react'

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

interface ProfileViewProps {
  profile: Profile | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProfileView({ profile, open, onOpenChange }: ProfileViewProps) {
  if (!profile) return null

  const mockBadges = [
    { name: "DeFi Pioneer", icon: "🏆", date: "Oct 2024", description: "Completó 5+ proyectos DeFi" },
    { name: "Smart Contract Expert", icon: "🔐", date: "Sep 2024", description: "Auditó 10+ contratos" },
    { name: "Hackathon Winner", icon: "🥇", date: "Aug 2024", description: "1er lugar en ETH Global" },
    { name: "Community Builder", icon: "👥", date: "Jul 2024", description: "Construyó comunidad de 500+ miembros" },
    { name: "Security Auditor", icon: "🛡️", date: "Jun 2024", description: "Encontró vulnerabilidades críticas" }
  ]

  const mockProjects = [
    {
      name: "DeFi Yield Optimizer",
      description: "Protocolo automatizado para maximizar rendimientos en múltiples pools de liquidez",
      tech: ["Solidity", "React", "Node.js"],
      status: "Activo",
      link: "https://github.com/example/defi-optimizer"
    },
    {
      name: "NFT Marketplace",
      description: "Marketplace descentralizado con funciones de subasta y royalties automáticas",
      tech: ["Solidity", "Next.js", "IPFS"],
      status: "Completado",
      link: "https://github.com/example/nft-marketplace"
    },
    {
      name: "DAO Governance Tool",
      description: "Herramienta de votación y propuestas para organizaciones descentralizadas",
      tech: ["Solidity", "TypeScript", "GraphQL"],
      status: "En desarrollo",
      link: "https://github.com/example/dao-governance"
    }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogTitle className="sr-only">
          Perfil de {profile.name}
        </DialogTitle>
        <div className="relative">
          {/* Header con imagen de fondo */}
          <div className="relative h-48 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400">
            <div className="absolute inset-0 bg-black/20" />
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-colors"
              title="Cerrar perfil"
            >
              <ExternalLink className="h-5 w-5" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="relative px-6 pb-6">
            {/* Avatar */}
            <div className="absolute -top-16 left-6">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
                  <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-2xl">{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                {profile.isOnline && (
                  <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end pt-4 gap-3">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Conectar
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                <Zap className="h-4 w-4 mr-2" />
                Enviar Impulso
              </Button>
            </div>

            {/* Basic Info */}
            <div className="mt-16">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                  <p className="text-xl text-gray-600">@{profile.username}</p>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-4 max-w-2xl">{profile.bio}</p>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6">
                {profile.location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Miembro desde {profile.joinedDate}
                </span>
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  {profile.connections} conexiones
                </span>
                <span className="flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  {profile.badges} badges
                </span>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 mb-6">
                <Button variant="ghost" size="sm" className="p-2">
                  <Github className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Globe className="h-5 w-5" />
                </Button>
              </div>

              <Separator className="my-6" />

              {/* Tabs Content */}
              <Tabs defaultValue="skills" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="skills" className="flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Skills & Proyectos
                  </TabsTrigger>
                  <TabsTrigger value="badges" className="flex items-center gap-2">
                    <Trophy className="h-4 w-4" />
                    Badges
                  </TabsTrigger>
                  <TabsTrigger value="activity" className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    Actividad
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="skills" className="space-y-6 mt-6">
                  {/* Skills */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      Habilidades Técnicas
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-purple-50 text-purple-700 hover:bg-purple-100">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Proyectos Destacados
                    </h3>
                    <div className="grid gap-4">
                      {mockProjects.map((project, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900">{project.name}</h4>
                                <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                              </div>
                              <Badge
                                variant={project.status === "Activo" ? "default" : project.status === "Completado" ? "secondary" : "outline"}
                                className="ml-4"
                              >
                                {project.status}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex flex-wrap gap-1">
                                {project.tech.map(tech => (
                                  <Badge key={tech} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                              <Button variant="ghost" size="sm" asChild>
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="badges" className="space-y-4 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockBadges.slice(0, profile.badges).map((badge, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="text-3xl">{badge.icon}</div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">{badge.name}</h4>
                              <p className="text-sm text-gray-600 mt-1">{badge.description}</p>
                              <p className="text-xs text-gray-500 mt-2">{badge.date}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="space-y-4 mt-6">
                  <div className="text-center py-8 text-gray-500">
                    <Star className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Actividad reciente próximamente...</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
