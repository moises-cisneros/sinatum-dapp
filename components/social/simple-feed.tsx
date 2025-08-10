'use client'

import { EnhancedProfileCard } from "../profile/enhanced-profile-card"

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
        joinedDate: "Enero 2024",
        location: "Barcelona, España"
    },
    {
        id: "3",
        name: "Sofia Chen",
        username: "sofiachain",
        bio: "Blockchain architect y consultora. Ayudo a empresas a integrar tecnología blockchain de manera efectiva y escalable.",
        skills: ["Blockchain Architecture", "Enterprise Solutions", "Consulting", "Strategy", "Ethereum"],
        avatar: "/asian-female-blockchain.png",
        badges: 12,
        connections: 234,
        projects: ["Enterprise Blockchain", "Consulting Platform", "Integration Tools"],
        isOnline: true,
        profileImage: "/profile-card-3.png",
        joinedDate: "Febrero 2024",
        location: "Londres, Reino Unido"
    },
    {
        id: "7",
        name: "Emma Thompson",
        username: "emmaweb3",
        bio: "Marketing Web3 specialist y community builder. Ayudo a proyectos blockchain a construir comunidades sólidas y estrategias de crecimiento.",
        skills: ["Marketing Web3", "Community Building", "Social Media", "Content Strategy", "Growth Hacking"],
        avatar: "/professional-woman-marketing.png",
        badges: 6,
        connections: 203,
        projects: ["Community Growth", "Marketing Campaign", "Brand Strategy"],
        isOnline: true,
        profileImage: "/marketing-workspace.png",
        joinedDate: "Septiembre 2023",
        location: "Londres, Reino Unido"
    },
    {
        id: "8",
        name: "Alex Johnson",
        username: "alexdev",
        bio: "Full-stack developer con experiencia en React, Python y arquitectura de sistemas. Especializado en aplicaciones escalables y APIs robustas.",
        skills: ["React", "Python", "Node.js", "AWS", "Docker", "GraphQL"],
        avatar: "/professional-man-developer.png",
        badges: 9,
        connections: 167,
        projects: ["E-commerce Platform", "API Gateway", "Microservices"],
        isOnline: false,
        profileImage: "/developer-workspace.png",
        joinedDate: "Agosto 2023",
        location: "Toronto, Canadá"
    }
]

interface SimpleFeedProps {
    onProfileSelect: (profile: Profile) => void
    onSendImpulse?: (profile: Profile) => void
}

export function SimpleFeed({ onProfileSelect, onSendImpulse }: SimpleFeedProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockProfiles.map((profile) => (
                    <EnhancedProfileCard
                        key={profile.id}
                        profile={profile}
                        onProfileSelect={onProfileSelect}
                        onSendImpulse={onSendImpulse}
                    />
                ))}
            </div>

            <div className="text-center py-8">
                <button className="text-primary hover:text-primary/80 font-medium">
                    Ver más builders en la red...
                </button>
            </div>
        </div>
    )
}
