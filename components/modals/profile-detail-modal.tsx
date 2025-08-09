'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Heart, Zap, ExternalLink, Github, Twitter, Globe, Trophy, Users, Calendar } from 'lucide-react'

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

interface ProfileDetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  profile: Profile | null
}

export function ProfileDetailModal({ open, onOpenChange, profile }: ProfileDetailModalProps) {
  if (!profile) return null

  const mockBadges = [
    { name: "DeFi Pioneer", icon: "🏆", date: "Oct 2024" },
    { name: "Smart Contract Expert", icon: "🔐", date: "Sep 2024" },
    { name: "Hackathon Winner", icon: "🥇", date: "Aug 2024" },
    { name: "Community Builder", icon: "👥", date: "Jul 2024" },
    { name: "Security Auditor", icon: "🛡️", date: "Jun 2024" }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Perfil Completo</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="relative">
            <div className="h-32 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 rounded-lg"></div>
            <div className="absolute -bottom-8 left-6">
              <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                <AvatarFallback>{profile.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              {profile.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <p className="text-gray-600">@{profile.username}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {profile.connections} conexiones
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    {profile.badges} badges
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Miembro desde Oct 2023
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Heart className="h-4 w-4 mr-1" />
                  Conectar
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600">
                  <Zap className="h-4 w-4 mr-1" />
                  Impulso
                </Button>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{profile.bio}</p>

            {/* Skills */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Habilidades</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map(skill => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Enlaces</h3>
              <div className="flex gap-4">
                <Button variant="ghost" size="sm" className="p-2">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Globe className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Separator />

            {/* Projects */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Proyectos Destacados</h3>
              <div className="grid gap-3">
                {profile.projects.map((project, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{project}</h4>
                          <p className="text-sm text-gray-600">Proyecto colaborativo • 2024</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Badges */}
            <div>
              <h3 className="font-semibold mb-3">Badges Obtenidos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mockBadges.slice(0, profile.badges).map((badge, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{badge.icon}</div>
                        <div>
                          <h4 className="font-medium">{badge.name}</h4>
                          <p className="text-sm text-gray-600">{badge.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
