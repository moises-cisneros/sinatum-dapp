import { NextRequest, NextResponse } from 'next/server'
import { SinatumUser } from '@/src/types/user'

// Simulación de base de datos en memoria
const users = new Map<string, SinatumUser>()

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { privyId, email, googleData, wallets } = body

        if (!privyId) {
            return NextResponse.json({ error: 'privyId is required' }, { status: 400 })
        }

        // Verificar si el usuario ya existe
        let user = users.get(privyId)

        if (!user) {
            // Crear nuevo usuario
            user = {
                privyId,
                username: generateUsername(email || googleData?.email),
                bio: '',
                location: '',
                website: '',
                skills: [],
                reputation: 0,
                totalProjects: 0,
                followers: 0,
                following: 0,
                connections: [],
                experience: 'junior',
                specialties: [],
                availability: 'available',
                createdAt: new Date(),
                updatedAt: new Date(),
                lastActiveAt: new Date()
            }

            users.set(privyId, user)
            console.log(`🚀 Nuevo usuario creado: ${privyId}`)
        } else {
            // Actualizar usuario existente
            user.lastActiveAt = new Date()
            user.updatedAt = new Date()
            users.set(privyId, user)
            console.log(`🔄 Usuario actualizado: ${privyId}`)
        }

        return NextResponse.json(user)
    } catch (error) {
        console.error('Error in user sync:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url)
    const privyId = searchParams.get('privyId')

    if (!privyId) {
        return NextResponse.json({ error: 'privyId is required' }, { status: 400 })
    }

    const user = users.get(privyId)

    if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json(user)
}

// Función auxiliar para generar username único
function generateUsername(email?: string): string {
    if (email) {
        const baseUsername = email.split('@')[0].toLowerCase()
        return `${baseUsername}_${Math.random().toString(36).substring(2, 8)}`
    }
    return `builder_${Math.random().toString(36).substring(2, 10)}`
}
