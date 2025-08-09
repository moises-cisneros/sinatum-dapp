'use client'

import { useState, useEffect } from "react"
import { useAuth, useWallets } from '@/src/providers/auth-provider'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Home, Compass, Bell, User, Plus, Users } from 'lucide-react'
import { EnhancedSocialFeed } from "@/components/social"
import { CreateProfileModal } from "@/components/modals"
import { ConnectionRequestsPanel } from "@/components/layout"
import { ProfileView } from "@/components/profile"
import { ConnectionProvider, useConnections } from "@/src/providers/connection-context"
import { AuthButton } from "@/components/auth"
import { ThemeToggle } from "@/components/layout/theme-toggle"

function DashboardContent() {
  const { ready, authenticated, user } = useAuth()
  const { wallets } = useWallets()
  const { unreadRequestsCount } = useConnections()

  const [activeTab, setActiveTab] = useState("home")
  const [showCreateProfile, setShowCreateProfile] = useState(false)
  const [showConnectionRequests, setShowConnectionRequests] = useState(false)
  const [selectedProfile, setSelectedProfile] = useState<any>(null)
  const [hasProfile, setHasProfile] = useState(false)

  // Redirigir si no está autenticado
  useEffect(() => {
    if (ready && !authenticated && typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }, [ready, authenticated])

  if (!ready) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-gradient-web3 rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <p className="text-muted-foreground">Cargando Sinatum...</p>
        </div>
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-gradient-web3 rounded-lg flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-foreground">Acceso Requerido</h2>
          <p className="text-muted-foreground mb-6">
            Necesitas iniciar sesión para acceder al dashboard de Sinatum.
          </p>
          <AuthButton />
        </div>
      </div>
    )
  }

  const userName = user?.google?.name || user?.email?.address || 'Usuario'
  const userAvatar = undefined // TODO: Add profile picture support

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="space-y-6">
            <EnhancedSocialFeed onProfileSelect={setSelectedProfile} />
          </div>
        )
      case "explore":
        return (
          <div className="space-y-6">
            <EnhancedSocialFeed onProfileSelect={setSelectedProfile} />
          </div>
        )
      case "connections":
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <Users className="h-5 w-5" />
                Gestión de Conexiones
              </h2>
              <p className="text-muted-foreground mb-6">
                Administra tus solicitudes de conexión y construye tu red profesional.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <h3 className="font-semibold text-primary mb-2">Solicitudes Pendientes</h3>
                  <div className="text-2xl font-bold text-primary mb-1">{unreadRequestsCount}</div>
                  <p className="text-sm text-primary/80">Nuevas solicitudes por revisar</p>
                </div>

                <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                  <h3 className="font-semibold text-success mb-2">Conexiones Activas</h3>
                  <div className="text-2xl font-bold text-success mb-1">12</div>
                  <p className="text-sm text-success/80">Builders en tu red</p>
                </div>
              </div>

              <Button
                onClick={() => setShowConnectionRequests(true)}
                className="w-full bg-gradient-web3 hover:opacity-90"
              >
                <Bell className="mr-2 h-4 w-4" />
                Ver Solicitudes de Conexión
                {unreadRequestsCount > 0 && (
                  <Badge variant="secondary" className="ml-2 bg-background text-primary">
                    {unreadRequestsCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        )
      case "profile":
        return (
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarImage src={userAvatar || "/placeholder.svg"} />
                <AvatarFallback>{userName?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold mb-2 text-foreground">{userName || 'Tu Perfil'}</h2>
              {!hasProfile ? (
                <div>
                  <p className="text-muted-foreground mb-4">Completa tu perfil para comenzar a conectar</p>
                  <Button
                    onClick={() => setShowCreateProfile(true)}
                    className="bg-gradient-web3 hover:opacity-90"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Completar mi Perfil
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-muted-foreground mb-4">Tu perfil está activo en la red</p>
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
              )}
            </div>
          </div>
        )
      default:
        return <EnhancedSocialFeed onProfileSelect={setSelectedProfile} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="md:hidden bg-card border-b border-border sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-web3 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold text-gradient-web3">
              Sinatum
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <AuthButton />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-card border-r border-border">
          <div className="flex items-center h-16 px-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-web3 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gradient-web3">
                Sinatum
              </span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            <button
              onClick={() => setActiveTab("home")}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeTab === "home"
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
              <Home className="mr-3 h-5 w-5" />
              Inicio
            </button>

            <button
              onClick={() => setActiveTab("explore")}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeTab === "explore"
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
              <Compass className="mr-3 h-5 w-5" />
              Explorar
            </button>

            <button
              onClick={() => setActiveTab("connections")}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeTab === "connections"
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
              <Users className="mr-3 h-5 w-5" />
              Conexiones
              {unreadRequestsCount > 0 && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadRequestsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setShowConnectionRequests(!showConnectionRequests)}
              className="w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors text-muted-foreground hover:bg-muted hover:text-foreground relative"
            >
              <Bell className="mr-3 h-5 w-5" />
              Notificaciones
              {unreadRequestsCount > 0 && (
                <span className="ml-auto bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadRequestsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${activeTab === "profile"
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
              <User className="mr-3 h-5 w-5" />
              Mi Perfil
            </button>
          </nav>

          <div className="p-4 border-t border-border">
            <div className="flex justify-center mb-4">
              <ThemeToggle />
            </div>
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={userAvatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {userName?.[0]?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {userName || 'Usuario'}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Miembro de Sinatum
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:ml-64 flex-1">
          <div className="max-w-6xl mx-auto px-4 py-6">
            {!hasProfile && (
              <div className="fixed top-20 md:top-6 right-6 max-w-sm bg-card border border-border rounded-lg p-4 shadow-lg z-50 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-web3 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <h3 className="font-semibold text-foreground text-sm">Completa tu perfil</h3>
                  </div>
                </div>
                <p className="text-muted-foreground text-xs mb-3">
                  Crea tu perfil para conectar con otros builders
                </p>
                <Button
                  size="sm"
                  onClick={() => setShowCreateProfile(true)}
                  className="w-full bg-gradient-web3 hover:opacity-90 text-xs h-8"
                >
                  <Plus className="mr-1 h-3 w-3" />
                  Crear Perfil
                </Button>
              </div>
            )}

            {renderContent()}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40">
          <div className="grid grid-cols-5 h-16">
            <button
              onClick={() => setActiveTab("home")}
              className={`flex flex-col items-center justify-center space-y-1 ${activeTab === "home" ? "text-primary" : "text-muted-foreground"
                }`}
            >
              <Home className="h-5 w-5" />
              <span className="text-xs">Inicio</span>
            </button>

            <button
              onClick={() => setActiveTab("explore")}
              className={`flex flex-col items-center justify-center space-y-1 ${activeTab === "explore" ? "text-primary" : "text-muted-foreground"
                }`}
            >
              <Compass className="h-5 w-5" />
              <span className="text-xs">Explorar</span>
            </button>

            <button
              onClick={() => setActiveTab("connections")}
              className={`flex flex-col items-center justify-center space-y-1 relative ${activeTab === "connections" ? "text-primary" : "text-muted-foreground"
                }`}
            >
              <Users className="h-5 w-5" />
              <span className="text-xs">Conexiones</span>
              {unreadRequestsCount > 0 && (
                <span className="absolute top-1 right-4 bg-destructive text-destructive-foreground text-xs rounded-full w-3 h-3 flex items-center justify-center">
                  {unreadRequestsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setShowConnectionRequests(!showConnectionRequests)}
              className="flex flex-col items-center justify-center space-y-1 text-muted-foreground relative"
            >
              <Bell className="h-5 w-5" />
              <span className="text-xs">Notificaciones</span>
              {unreadRequestsCount > 0 && (
                <span className="absolute top-1 right-4 bg-destructive text-destructive-foreground text-xs rounded-full w-3 h-3 flex items-center justify-center">
                  {unreadRequestsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("profile")}
              className={`flex flex-col items-center justify-center space-y-1 ${activeTab === "profile" ? "text-primary" : "text-muted-foreground"
                }`}
            >
              <User className="h-5 w-5" />
              <span className="text-xs">Perfil</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Modals */}
      <CreateProfileModal
        open={showCreateProfile}
        onOpenChange={setShowCreateProfile}
        onProfileCreated={() => setHasProfile(true)}
      />

      <ConnectionRequestsPanel
        open={showConnectionRequests}
        onOpenChange={setShowConnectionRequests}
      />

      {selectedProfile && (
        <ProfileView
          profile={selectedProfile}
          open={!!selectedProfile}
          onOpenChange={() => setSelectedProfile(null)}
        />
      )}
    </div>
  )
}

export default function Dashboard() {
  return (
    <ConnectionProvider>
      <DashboardContent />
    </ConnectionProvider>
  )
}
