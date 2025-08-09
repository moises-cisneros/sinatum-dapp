'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from 'lucide-react'

interface ProfileSearchProps {
  onSearch: (query: string) => void
  onSkillFilter: (skills: string[]) => void
  selectedSkills: string[]
}

const popularSkills = [
  "Solidity", "React", "Node.js", "Python", "JavaScript", "TypeScript",
  "UI/UX", "Figma", "Web3", "DeFi", "NFT", "Smart Contracts",
  "Blockchain", "Ethereum", "Polygon", "Security", "Auditing",
  "Frontend", "Backend", "Full-stack", "DevOps", "AWS", "Docker",
  "GraphQL", "Next.js", "Vue.js", "Angular", "Flutter", "React Native"
]

export function ProfileSearch({ onSearch, onSkillFilter, selectedSkills }: ProfileSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showAllSkills, setShowAllSkills] = useState(false)

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    onSearch(value)
  }

  const handleSkillToggle = (skill: string) => {
    const newSkills = selectedSkills.includes(skill)
      ? selectedSkills.filter(s => s !== skill)
      : [...selectedSkills, skill]

    onSkillFilter(newSkills)
  }

  const clearAllFilters = () => {
    setSearchQuery("")
    onSearch("")
    onSkillFilter([])
  }

  const displayedSkills = showAllSkills ? popularSkills : popularSkills.slice(0, 12)

  return (
    <div className="bg-card rounded-lg p-6 shadow-sm mb-6 border border-border">
      {/* Barra de búsqueda */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar builders por nombre, username o biografía..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowAllSkills(!showAllSkills)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            {showAllSkills ? 'Menos filtros' : 'Más filtros'}
          </Button>
          {(selectedSkills.length > 0 || searchQuery) && (
            <Button
              variant="ghost"
              onClick={clearAllFilters}
              className="flex items-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <X className="h-4 w-4" />
              Limpiar
            </Button>
          )}
        </div>
      </div>

      {/* Filtros de habilidades */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-foreground">
            Filtrar por habilidades
            {selectedSkills.length > 0 && (
              <span className="ml-2 text-primary">({selectedSkills.length} seleccionadas)</span>
            )}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {displayedSkills.map(skill => {
            const isSelected = selectedSkills.includes(skill)
            return (
              <Badge
                key={skill}
                variant={isSelected ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${isSelected
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : 'hover:bg-primary/10 hover:border-primary/50 text-muted-foreground hover:text-foreground'
                  }`}
                onClick={() => handleSkillToggle(skill)}
              >
                {skill}
                {isSelected && <X className="h-3 w-3 ml-1" />}
              </Badge>
            )
          })}
        </div>

        {!showAllSkills && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAllSkills(true)}
            className="mt-2 text-primary hover:text-primary/80"
          >
            Ver todas las habilidades ({popularSkills.length - 12} más)
          </Button>
        )}
      </div>

      {/* Resumen de filtros activos */}
      {(selectedSkills.length > 0 || searchQuery) && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Filtros activos:</span>
            {searchQuery && (
              <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                Búsqueda: "{searchQuery}"
              </Badge>
            )}
            {selectedSkills.length > 0 && (
              <Badge variant="secondary" className="bg-primary/20 text-primary">
                {selectedSkills.length} habilidad{selectedSkills.length !== 1 ? 'es' : ''}
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
