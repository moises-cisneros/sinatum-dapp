'use client'

import { useState } from "react"
import { ProfileCard } from "../profile/profile-card"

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

const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "Ana García",
    username: "anadev",
    bio: "Full-stack developer especializada en DeFi y smart contracts. Construyendo el futuro financiero descentralizado con pasión por la innovación.",
    skills: ["Solidity", "React", "Node.js", "DeFi", "TypeScript", "Web3"],
    avatar: "/female-developer.png",
    badges: 8,
    connections: 156,
    projects: ["DeFi Protocol", "NFT Marketplace", "DAO Governance"],
    isOnline: true,
    profileImage: "/profile-card-1.png",
    joinedDate: "Marzo 2024",
    location: "Madrid, España"
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    username: "carlosui",
    bio: "UI/UX Designer con pasión por crear experiencias Web3 intuitivas. Diseño que conecta usuarios con blockchain de manera natural.",
    skills: ["Figma", "UI/UX", "Web3 Design", "Prototyping", "Design Systems"],
    avatar: "/male-designer.png",
    badges: 5,
    connections: 89,
    projects: ["Wallet Interface", "DApp Design System", "NFT Gallery"],
    isOnline: false,
    profileImage: "/profile-card-2.png",
    joinedDate: "Febrero 2024",
    location: "Barcelona, España"
  },
  {
    id: "3",
    name: "Sofia Chen",
    username: "sofiachain",
    bio: "Blockchain architect y consultora. Ayudo a empresas a integrar tecnología blockchain de manera efectiva y escalable.",
    skills: ["Blockchain", "Architecture", "Consulting", "Ethereum", "Polygon"],
    avatar: "/asian-female-blockchain.png",
    badges: 12,
    connections: 234,
    projects: ["Enterprise Blockchain", "Supply Chain DApp", "Token Economics"],
    isOnline: true,
    profileImage: "/profile-card-3.png",
    joinedDate: "Enero 2024",
    location: "Singapur"
  },
  {
    id: "4",
    name: "Miguel Torres",
    username: "miguelweb3",
    bio: "Smart contract auditor y security researcher. Especializado en encontrar vulnerabilidades en protocolos DeFi y NFT.",
    skills: ["Security", "Auditing", "Solidity", "Formal Verification", "Penetration Testing"],
    avatar: "/male-security-expert.png",
    badges: 15,
    connections: 178,
    projects: ["Protocol Audit", "Security Tools", "Bug Bounty"],
    isOnline: true,
    profileImage: "/profile-card-4.png",
    joinedDate: "Diciembre 2023",
    location: "Ciudad de México"
  },
  {
    id: "5",
    name: "Isabella Rodriguez",
    username: "isanft",
    bio: "NFT artist y creative technologist. Explorando la intersección entre arte, tecnología y comunidad en el metaverso.",
    skills: ["NFT", "Digital Art", "Community", "Creative Tech", "3D Design"],
    avatar: "/female-nft-artist.png",
    badges: 7,
    connections: 312,
    projects: ["NFT Collection", "Art Platform", "Creator Tools"],
    isOnline: false,
    profileImage: "/profile-card-5.png",
    joinedDate: "Noviembre 2023",
    location: "Buenos Aires, Argentina"
  },
  {
    id: "6",
    name: "David Kim",
    username: "daviddefi",
    bio: "DeFi protocol developer y yield farming strategist. Construyendo herramientas para maximizar rendimientos de manera segura.",
    skills: ["DeFi", "Yield Farming", "Protocol Design", "Mathematics", "Quantitative Analysis"],
    avatar: "/asian-male-defi-developer.png",
    badges: 10,
    connections: 145,
    projects: ["Yield Optimizer", "Liquidity Protocol", "Farming Tools"],
    isOnline: true,
    profileImage: "/profile-card-6.png",
    joinedDate: "Octubre 2023",
    location: "Seúl, Corea del Sur"
  }
]

interface SocialFeedProps {
  onProfileSelect: (profile: Profile) => void
}

export function SocialFeed({ onProfileSelect }: SocialFeedProps) {
  return (
    <div className="space-y-6">
      {/* Grid uniforme en lugar de masonry */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            onProfileSelect={onProfileSelect}
          />
        ))}
      </div>

      {/* Load more */}
      <div className="text-center py-8">
        <button className="text-purple-600 hover:text-purple-700 font-medium">
          Cargar más builders...
        </button>
      </div>
    </div>
  )
}
