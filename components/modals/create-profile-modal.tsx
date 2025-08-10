'use client'

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, X, Upload, Loader2 } from 'lucide-react'

interface CreateProfileModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onProfileCreated: () => void
}

const availableSkills = [
  "Solidity", "React", "Node.js", "Python", "JavaScript", "TypeScript",
  "UI/UX", "Figma", "Web3", "DeFi", "NFT", "Smart Contracts",
  "Blockchain", "Ethereum", "Polygon", "Security", "Auditing",
  "Frontend", "Backend", "Full-stack", "DevOps", "AWS"
]

export function CreateProfileModal({ open, onOpenChange, onProfileCreated }: CreateProfileModalProps) {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    github: "",
    twitter: "",
    website: "",
    skills: [] as string[]
  })

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }))
  }

  const handleCreateProfile = async () => {
    setIsLoading(true)

    try {
      // Simular proceso de creación del NFT usando setTimeout
      await new Promise<void>((resolve) => {
        setTimeout(() => {
          resolve()
        }, 3000)
      })

      // Guardar el perfil en localStorage
      if (typeof window !== 'undefined') {
        const profileData = {
          ...formData,
          createdAt: new Date().toISOString(),
          completed: true
        }
        localStorage.setItem('user_profile', JSON.stringify(profileData))
      }

      setIsLoading(false)
      onProfileCreated()
      onOpenChange(false)
      setStep(1)
      setFormData({
        name: "",
        bio: "",
        github: "",
        twitter: "",
        website: "",
        skills: []
      })
    } catch (error) {
      console.error('Error creating profile:', error)
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Crear tu Perfil NFT
          </DialogTitle>
        </DialogHeader>

        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-web3 opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-12 w-12 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Información Básica</h3>
              <p className="text-gray-600">Completa tu perfil para crear tu identidad única en Web3</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <Label htmlFor="bio">Biografía *</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Cuéntanos sobre ti, tu experiencia y qué te apasiona construir..."
                  className="min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="github">GitHub</Label>
                  <Input
                    id="github"
                    value={formData.github}
                    onChange={(e) => setFormData(prev => ({ ...prev, github: e.target.value }))}
                    placeholder="https://github.com/tuusuario"
                  />
                </div>
                <div>
                  <Label htmlFor="twitter">Twitter</Label>
                  <Input
                    id="twitter"
                    value={formData.twitter}
                    onChange={(e) => setFormData(prev => ({ ...prev, twitter: e.target.value }))}
                    placeholder="https://twitter.com/tuusuario"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="website">Sitio Web</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                  placeholder="https://tusitio.com"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={() => setStep(2)}
                disabled={!formData.name || !formData.bio}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Siguiente: Habilidades
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Selecciona tus Habilidades</h3>
              <p className="text-gray-600">Elige las tecnologías y áreas en las que tienes experiencia</p>
            </div>

            <div>
              <Label>Habilidades Seleccionadas ({formData.skills.length})</Label>
              <div className="flex flex-wrap gap-2 mt-2 min-h-[40px] p-3 border rounded-md bg-muted">
                {formData.skills.length === 0 ? (
                  <span className="text-gray-400 text-sm">Selecciona al menos 3 habilidades</span>
                ) : (
                  formData.skills.map(skill => (
                    <Badge key={skill} variant="default" className="bg-purple-600">
                      {skill}
                      <button
                        onClick={() => handleSkillToggle(skill)}
                        className="ml-1 hover:bg-purple-700 rounded-full p-0.5"
                        aria-label={`Remove ${skill} skill`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))
                )}
              </div>
            </div>

            <div>
              <Label>Habilidades Disponibles</Label>
              <div className="flex flex-wrap gap-2 mt-2 max-h-48 overflow-y-auto p-3 border rounded-md">
                {availableSkills
                  .filter(skill => !formData.skills.includes(skill))
                  .map(skill => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="cursor-pointer hover:bg-purple-50 hover:border-purple-300"
                      onClick={() => handleSkillToggle(skill)}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      {skill}
                    </Badge>
                  ))}
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                Anterior
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={formData.skills.length < 3}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Siguiente: Vista Previa
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Vista Previa de tu Perfil</h3>
              <p className="text-gray-600">Así se verá tu perfil NFT en la red</p>
            </div>

            {/* Preview Card */}
            <div className="border-2 border-dashed border-border rounded-lg p-6 bg-muted/50">
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                  <AvatarImage src="/profile-preview.png" />
                  <AvatarFallback>{formData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{formData.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{formData.bio}</p>
                  <div className="flex flex-wrap gap-1">
                    {formData.skills.slice(0, 4).map(skill => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {formData.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{formData.skills.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">🎉 ¡Casi listo!</h4>
              <p className="text-blue-800 text-sm">
                Al crear tu perfil, acuñarás un NFT único que será tu identidad verificable en Web3.
                Este proceso cuesta aproximadamente $0.50 en gas fees.
              </p>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                Anterior
              </Button>
              <Button
                onClick={handleCreateProfile}
                disabled={isLoading}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creando NFT...
                  </>
                ) : (
                  "Crear mi Perfil NFT"
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
