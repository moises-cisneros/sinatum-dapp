export interface SinatumUser {
    // Datos de Privy (identificador único)
    privyId: string

    // Perfil de Sinatum
    username?: string
    bio?: string
    location?: string
    website?: string
    skills: string[]

    // Web3 Profile
    profileNftAddress?: string
    reputation: number
    totalProjects: number

    // Social Features
    followers: number
    following: number
    connections: string[] // Array de privyIds

    // Professional Info
    experience: 'junior' | 'mid' | 'senior' | 'expert'
    specialties: ('frontend' | 'backend' | 'blockchain' | 'design' | 'product')[]
    hourlyRate?: number
    availability: 'available' | 'busy' | 'not-available'

    // Timestamps
    createdAt: Date
    updatedAt: Date
    lastActiveAt: Date
}

export interface SinatumProject {
    id: string
    creatorPrivyId: string
    title: string
    description: string
    technologies: string[]
    status: 'planning' | 'active' | 'completed' | 'paused'
    collaborators: string[] // Array de privyIds
    repositoryUrl?: string
    liveUrl?: string
    createdAt: Date
    updatedAt: Date
}
