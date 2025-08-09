'use client'

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, Zap, ExternalLink, MoreHorizontal, Clock } from 'lucide-react'

interface Post {
  id: string
  author: {
    id: string
    name: string
    username: string
    avatar: string
    isVerified: boolean
  }
  content: string
  image?: string
  type: 'project' | 'achievement' | 'thought' | 'collaboration'
  timestamp: string
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  tags: string[]
}

const mockPosts: Post[] = [
  {
    id: "1",
    author: {
      id: "1",
      name: "Ana García",
      username: "anadev",
      avatar: "/female-developer.png",
      isVerified: true
    },
    content: "¡Acabo de lanzar mi nuevo protocolo DeFi! 🚀 Después de 6 meses de desarrollo, finalmente está live en mainnet. Permite yield farming automatizado con rebalanceo inteligente. ¿Qué opinan?",
    image: "/defi-protocol-screenshot.png",
    type: "project",
    timestamp: "Hace 2 horas",
    likes: 47,
    comments: 12,
    shares: 8,
    isLiked: false,
    tags: ["DeFi", "Solidity", "Yield Farming"]
  },
  {
    id: "2",
    author: {
      id: "2",
      name: "Carlos Mendoza",
      username: "carlosui",
      avatar: "/male-designer.png",
      isVerified: true
    },
    content: "Reflexión del día: El diseño UX en Web3 no se trata solo de hacer interfaces bonitas, sino de hacer que la complejidad blockchain sea invisible para el usuario final. Cada clic debe sentirse familiar, aunque por detrás esté pasando magia descentralizada ✨",
    type: "thought",
    timestamp: "Hace 4 horas",
    likes: 23,
    comments: 7,
    shares: 15,
    isLiked: true,
    tags: ["UI/UX", "Web3 Design", "User Experience"]
  },
  {
    id: "3",
    author: {
      id: "3",
      name: "Sofia Chen",
      username: "sofiachain",
      avatar: "/asian-female-blockchain.png",
      isVerified: true
    },
    content: "🎉 ¡Increíble! Nuestro equipo acaba de completar la auditoría de seguridad para el protocolo de @anadev. Encontramos y solucionamos 3 vulnerabilidades menores. El código está sólido y listo para producción. Felicidades Ana! 👏",
    type: "achievement",
    timestamp: "Hace 6 horas",
    likes: 31,
    comments: 5,
    shares: 3,
    isLiked: false,
    tags: ["Security", "Audit", "Blockchain"]
  },
  {
    id: "4",
    author: {
      id: "4",
      name: "Miguel Torres",
      username: "miguelweb3",
      avatar: "/male-security-expert.png",
      isVerified: true
    },
    content: "Buscando un frontend developer con experiencia en React y Web3 para un proyecto de NFT marketplace. El proyecto ya tiene funding y el smart contract está auditado. ¿Alguien interesado? 🔍",
    type: "collaboration",
    timestamp: "Hace 8 horas",
    likes: 18,
    comments: 24,
    shares: 12,
    isLiked: false,
    tags: ["React", "NFT", "Frontend", "Job"]
  },
  {
    id: "5",
    author: {
      id: "5",
      name: "Isabella Rodriguez",
      username: "isanft",
      avatar: "/female-nft-artist.png",
      isVerified: true
    },
    content: "Mi nueva colección NFT 'Digital Dreams' ya está disponible! 🎨 Cada pieza representa la intersección entre arte tradicional y tecnología blockchain. Gracias a todos los que me ayudaron con el smart contract y la metadata en IPFS.",
    image: "/nft-collection-preview.png",
    type: "project",
    timestamp: "Hace 12 horas",
    likes: 89,
    comments: 18,
    shares: 25,
    isLiked: true,
    tags: ["NFT", "Digital Art", "IPFS"]
  }
]

interface SocialFeedPostsProps {
  onProfileClick: (userId: string) => void
}

export function SocialFeedPosts({ onProfileClick }: SocialFeedPostsProps) {
  const [posts, setPosts] = useState(mockPosts)

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        : post
    ))
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'project':
        return '🚀'
      case 'achievement':
        return '🏆'
      case 'thought':
        return '💭'
      case 'collaboration':
        return '🤝'
      default:
        return '📝'
    }
  }

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case 'project':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'achievement':
        return 'bg-green-50 text-green-700 border-green-200'
      case 'thought':
        return 'bg-purple-50 text-purple-700 border-purple-200'
      case 'collaboration':
        return 'bg-orange-50 text-orange-700 border-orange-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {posts.map((post) => (
        <Card key={post.id} className="hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-0">
            {/* Header del post */}
            <div className="p-4 pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => onProfileClick(post.author.id)}
                    className="relative"
                  >
                    <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                      <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    {post.author.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 border-2 border-white rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => onProfileClick(post.author.id)}
                        className="font-semibold text-gray-900 hover:text-purple-600 transition-colors"
                      >
                        {post.author.name}
                      </button>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getPostTypeColor(post.type)}`}
                      >
                        {getPostTypeIcon(post.type)} {post.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>@{post.author.username}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" className="p-2">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Contenido del post */}
            <div className="px-4 pb-3">
              <p className="text-gray-800 leading-relaxed mb-3">{post.content}</p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Imagen del post */}
            {post.image && (
              <div className="px-4 pb-3">
                <div className="relative overflow-hidden rounded-lg bg-gray-100">
                  <img 
                    src={post.image || "/placeholder.svg?height=300&width=500&query=project screenshot"}
                    alt="Post content"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                  />
                  <div className="absolute top-3 right-3">
                    <Button size="sm" variant="secondary" className="bg-white/90 backdrop-blur-sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Acciones del post */}
            <div className="px-4 py-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-2 transition-colors ${
                      post.isLiked 
                        ? 'text-red-500 hover:text-red-600' 
                        : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                    <Share2 className="h-5 w-5" />
                    <span className="text-sm font-medium">{post.shares}</span>
                  </button>
                </div>
                
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                >
                  <Zap className="h-4 w-4 mr-1" />
                  Impulso
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Load more */}
      <div className="text-center py-8">
        <Button variant="outline" className="px-8">
          Cargar más posts...
        </Button>
      </div>
    </div>
  )
}
