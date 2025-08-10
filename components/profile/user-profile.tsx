'use client'

import { useState, useEffect } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Plus,
    Camera,
    Edit,
    MessageCircle,
    Phone,
    Mail,
    Globe,
    MapPin} from 'lucide-react'

interface UserProfileProps {
    userName: string
    userAvatar?: string
    hasProfile: boolean
    onCreateProfile: () => void
    onUpdateProfile: (data: any) => void
}

export function UserProfile({
    userName,
    userAvatar,
    hasProfile,
    onCreateProfile,
    onUpdateProfile
}: UserProfileProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [profileData, setProfileData] = useState({
        name: userName,
        bio: '',
        title: '',
        location: '',
        website: '',
        email: '',
        phone: '',
        whatsapp: '',
        telegram: '',
        discord: '',
        twitter: '',
        github: '',
        linkedin: ''
    })

    // Cargar datos del perfil desde localStorage al montar el componente
    useEffect(() => {
        if (typeof window !== 'undefined' && hasProfile) {
            const savedProfile = localStorage.getItem('user_profile')
            if (savedProfile) {
                try {
                    const profileInfo = JSON.parse(savedProfile)
                    setProfileData(prevData => ({
                        ...prevData,
                        ...profileInfo,
                        name: profileInfo.name || userName
                    }))
                } catch (error) {
                    console.error('Error loading profile from localStorage:', error)
                }
            }
        }
    }, [hasProfile, userName])

    const handleSave = () => {
        // Guardar en localStorage
        if (typeof window !== 'undefined') {
            const profileToSave = {
                ...profileData,
                completed: true,
                updatedAt: new Date().toISOString()
            }
            localStorage.setItem('user_profile', JSON.stringify(profileToSave))
        }
        
        onUpdateProfile(profileData)
        setIsEditing(false)
    }

    const contactOptions = [
        { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, placeholder: '+1 234 567 8900' },
        { key: 'telegram', label: 'Telegram', icon: MessageCircle, placeholder: '@usuario' },
        { key: 'discord', label: 'Discord', icon: MessageCircle, placeholder: 'usuario#1234' },
        { key: 'email', label: 'Email', icon: Mail, placeholder: 'usuario@ejemplo.com' },
        { key: 'phone', label: 'Teléfono', icon: Phone, placeholder: '+1 234 567 8900' },
        { key: 'twitter', label: 'Twitter/X', icon: Globe, placeholder: '@usuario' },
        { key: 'github', label: 'GitHub', icon: Globe, placeholder: 'usuario' },
        { key: 'linkedin', label: 'LinkedIn', icon: Globe, placeholder: 'usuario' },
    ]

    if (!hasProfile) {
        return (
            <div className="min-h-full">
                <div className="max-w-2xl mx-auto space-y-6">
                    {/* Page Header */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">Mi Perfil</h1>
                        <p className="text-muted-foreground">
                            Crea tu perfil para conectar con otros builders
                        </p>
                    </div>

                    <Card>
                    <CardContent className="p-6 text-center">
                        <Avatar className="h-24 w-24 mx-auto mb-4">
                            <AvatarImage src={userAvatar} />
                            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h2 className="text-2xl font-bold mb-2 text-foreground">{userName}</h2>
                        <p className="text-muted-foreground mb-4">Completa tu perfil para comenzar a conectar</p>
                        <Button
                            onClick={onCreateProfile}
                            className="bg-gradient-web3 hover:opacity-90"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Completar mi Perfil
                        </Button>
                    </CardContent>
                </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-full">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Page Header */}
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Mi Perfil</h1>
                    <p className="text-muted-foreground">
                        Gestiona tu información personal y métodos de contacto
                    </p>
                </div>

                {/* Profile Header */}
                <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        <div className="relative">
                            <Avatar className="h-32 w-32">
                                <AvatarImage src={userAvatar} />
                                <AvatarFallback className="text-2xl">{userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <Button
                                size="sm"
                                variant="outline"
                                className="absolute -bottom-2 -right-2 rounded-full p-2"
                                onClick={() => {/* TODO: Implement photo upload */ }}
                            >
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-foreground">{profileData.name}</h1>
                                    {profileData.title && (
                                        <p className="text-lg text-muted-foreground">{profileData.title}</p>
                                    )}
                                    {profileData.location && (
                                        <p className="text-sm text-muted-foreground flex items-center mt-1">
                                            <MapPin className="h-4 w-4 mr-1" />
                                            {profileData.location}
                                        </p>
                                    )}
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => setIsEditing(!isEditing)}
                                >
                                    <Edit className="h-4 w-4 mr-2" />
                                    {isEditing ? 'Cancelar' : 'Editar'}
                                </Button>
                            </div>

                            {profileData.bio && (
                                <p className="text-muted-foreground mb-4">{profileData.bio}</p>
                            )}

                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <div className="text-2xl font-bold text-primary">24</div>
                                    <div className="text-sm text-muted-foreground">Conexiones</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-warning">8</div>
                                    <div className="text-sm text-muted-foreground">Proyectos</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-success">5</div>
                                    <div className="text-sm text-muted-foreground">Colaboraciones</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Profile Form */}
            {isEditing && (
                <Card>
                    <CardHeader>
                        <CardTitle>Información Personal</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="name">Nombre</Label>
                                <Input
                                    id="name"
                                    value={profileData.name}
                                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="title">Título/Profesión</Label>
                                <Input
                                    id="title"
                                    placeholder="Frontend Developer"
                                    value={profileData.title}
                                    onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="bio">Biografía</Label>
                            <Textarea
                                id="bio"
                                placeholder="Cuéntanos sobre ti..."
                                value={profileData.bio}
                                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="location">Ubicación</Label>
                                <Input
                                    id="location"
                                    placeholder="Madrid, España"
                                    value={profileData.location}
                                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="website">Sitio Web</Label>
                                <Input
                                    id="website"
                                    placeholder="https://miportfolio.com"
                                    value={profileData.website}
                                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Contact Options */}
            {isEditing && (
                <Card>
                    <CardHeader>
                        <CardTitle>Opciones de Contacto</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {contactOptions.map((option) => (
                                <div key={option.key}>
                                    <Label htmlFor={option.key} className="flex items-center gap-2">
                                        <option.icon className="h-4 w-4" />
                                        {option.label}
                                    </Label>
                                    <Input
                                        id={option.key}
                                        placeholder={option.placeholder}
                                        value={profileData[option.key as keyof typeof profileData]}
                                        onChange={(e) => setProfileData({ ...profileData, [option.key]: e.target.value })}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            <Button variant="outline" onClick={() => setIsEditing(false)}>
                                Cancelar
                            </Button>
                            <Button onClick={handleSave} className="bg-gradient-web3 hover:opacity-90">
                                Guardar Cambios
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Contact Information Display */}
            {!isEditing && hasProfile && (
                <Card>
                    <CardHeader>
                        <CardTitle>Información de Contacto</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {contactOptions.map((option) => {
                                const value = profileData[option.key as keyof typeof profileData]
                                if (!value) return null

                                return (
                                    <div key={option.key} className="flex items-center gap-3 p-3 border rounded-lg">
                                        <option.icon className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <div className="text-sm font-medium">{option.label}</div>
                                            <div className="text-sm text-muted-foreground">{value}</div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>
            )}
            </div>
        </div>
    )
}
