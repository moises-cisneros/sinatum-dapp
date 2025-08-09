'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Shield, Users, Code, Wallet, Star, ChevronRight } from 'lucide-react'
import { AuthButton } from "@/components/auth"
import { ThemeToggle } from "@/components/layout/theme-toggle"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-web3 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-gradient-web3">
                Sinatum
              </span>
              <div className="text-xs text-muted-foreground -mt-1">Web3 Builders Network</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#builders" className="text-muted-foreground hover:text-foreground transition-colors">
              Para Builders
            </a>
            <a href="#empresas" className="text-muted-foreground hover:text-foreground transition-colors">
              Para Empresas
            </a>
            <a href="#como-funciona" className="text-muted-foreground hover:text-foreground transition-colors">
              Cómo Funciona
            </a>
          </nav>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <AuthButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <Badge className="bg-primary/20 text-primary border-primary/30 px-4 py-2">
              🚀 La red profesional del futuro descentralizado
            </Badge>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight text-foreground">
            Donde los{' '}
            <span className="text-gradient-web3">
              Builders Web3
            </span>
            {' '}se conectan
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            La primera red social donde tu reputación on-chain importa. Conecta con desarrolladores, diseñadores y visionarios que están construyendo el futuro descentralizado.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <AuthButton />
            <Button size="lg" variant="outline" className="text-lg px-8 py-4">
              <Code className="mr-2 h-5 w-5" />
              Ver Builders
            </Button>
          </div>

          {/* Theme Demo Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-web3 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Comunidad</h3>
                <p className="text-muted-foreground">Conecta con builders de todo el mundo</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border glow-web3">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-web3-alt rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Impulsos</h3>
                <p className="text-muted-foreground">Impulsa proyectos con tokens</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Reputación</h3>
                <p className="text-muted-foreground">Tu historial on-chain cuenta</p>
              </CardContent>
            </Card>
          </div>

          {/* Social Proof */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">2,847</div>
              <div className="text-muted-foreground">Builders Activos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">1,203</div>
              <div className="text-muted-foreground">Proyectos Lanzados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">$2.4M</div>
              <div className="text-muted-foreground">En Impulsos Enviados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-warning mb-2">156</div>
              <div className="text-muted-foreground">Países</div>
            </div>
          </div>
        </div>
      </section>

      {/* Para Builders Section */}
      <section id="builders" className="relative py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Construido por Builders,{' '}
              <span className="text-primary">para Builders</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No más LinkedIn genérico. Aquí tu experiencia en Solidity, tus contribuciones a protocolos DeFi y tus NFTs hablan por ti.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-card border-border backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-card-foreground">Identidad Verificable</h3>
                <p className="text-muted-foreground mb-6">
                  Tu perfil NFT es tu identidad on-chain. Conecta tus wallets, muestra tus contribuciones y construye tu reputación verificable.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Perfil NFT único y transferible</li>
                  <li>• Conexión con múltiples wallets</li>
                  <li>• Historial de contribuciones on-chain</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-card-foreground">Impulsos Monetizados</h3>
                <p className="text-muted-foreground mb-6">
                  Recibe USDC por tu expertise. Los builders pueden enviarte impulsos monetarios para colaboraciones prioritarias.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Recibe USDC por consultas</li>
                  <li>• Prioriza colaboraciones valiosas</li>
                  <li>• Monetiza tu conocimiento Web3</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-success/20 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-success" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-card-foreground">Red Global Web3</h3>
                <p className="text-muted-foreground mb-6">
                  Conecta con builders de Ethereum, Polygon, Solana y más. Encuentra tu próximo co-founder o equipo de desarrollo.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Builders de todos los ecosistemas</li>
                  <li>• Matching por habilidades técnicas</li>
                  <li>• Colaboraciones cross-chain</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Para Empresas Section */}
      <section id="empresas" className="relative py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              <span className="text-accent">Empresas Web3</span> encuentran talento real
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Olvídate de CVs inflados. Aquí ves el código real, los protocolos auditados y las contribuciones verificables de cada builder.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="text-left p-6 bg-card/50 rounded-2xl border border-border">
                <Wallet className="h-12 w-12 text-warning mb-4" />
                <h3 className="text-xl font-bold mb-3 text-card-foreground">Talento Verificado On-Chain</h3>
                <p className="text-muted-foreground">
                  Cada builder tiene su historial de contribuciones verificable en blockchain. No más entrevistas técnicas innecesarias.
                </p>
              </div>

              <div className="text-left p-6 bg-card/50 rounded-2xl border border-border">
                <Star className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-card-foreground">Impulsos Directos</h3>
                <p className="text-muted-foreground">
                  Envía impulsos monetarios para captar la atención de los mejores builders. Tu propuesta llega directamente a su wallet.
                </p>
              </div>
            </div>

            <Button size="lg" className="bg-gradient-web3 hover:opacity-90 text-primary-foreground text-lg px-8 py-4">
              Encontrar Builders
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="relative py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Simple, pero <span className="text-primary">poderoso</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Tres pasos para conectar con la élite de builders Web3
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/2">
                  <div className="bg-gradient-web3 w-12 h-12 rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                    1
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Crea tu Perfil NFT</h3>
                  <p className="text-muted-foreground text-lg">
                    Conecta tus wallets, sube tu trabajo y acuña tu identidad profesional como NFT. Tu reputación te sigue a cualquier plataforma.
                  </p>
                </div>
                <div className="w-full md:w-1/2 bg-card/50 rounded-2xl p-8 border border-border">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-web3 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Shield className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-muted-foreground">Perfil NFT Verificado</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="w-full md:w-1/2">
                  <div className="bg-gradient-web3-alt w-12 h-12 rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                    2
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Descubre y Conecta</h3>
                  <p className="text-muted-foreground text-lg">
                    Explora builders por tecnología, experiencia y proyectos. Envía conexiones gratuitas o impulsos monetarios para colaboraciones premium.
                  </p>
                </div>
                <div className="w-full md:w-1/2 bg-card/50 rounded-2xl p-8 border border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary/20 rounded-lg p-3 text-center">
                      <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Conexiones</p>
                    </div>
                    <div className="bg-warning/20 rounded-lg p-3 text-center">
                      <Zap className="h-6 w-6 text-warning mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Impulsos</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/2">
                  <div className="bg-gradient-to-r from-success to-primary w-12 h-12 rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">
                    3
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Construye tu Legado</h3>
                  <p className="text-muted-foreground text-lg">
                    Cada colaboración, cada proyecto exitoso se registra on-chain. Tu reputación crece y se vuelve tu activo más valioso.
                  </p>
                </div>
                <div className="w-full md:w-1/2 bg-card/50 rounded-2xl p-8 border border-border">
                  <div className="text-center">
                    <div className="flex justify-center space-x-2 mb-4">
                      <div className="w-4 h-4 bg-success rounded-full"></div>
                      <div className="w-4 h-4 bg-accent rounded-full"></div>
                      <div className="w-4 h-4 bg-primary rounded-full"></div>
                      <div className="w-4 h-4 bg-warning rounded-full"></div>
                    </div>
                    <p className="text-muted-foreground">Reputación On-Chain</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-20 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              El futuro es <span className="text-primary">descentralizado</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Únete a los builders que ya están construyendo la próxima generación de internet. Tu lugar en la historia Web3 te está esperando.
            </p>
            <AuthButton />
            <p className="text-sm text-muted-foreground mt-6">
              Gratis para builders • Premium para empresas • Powered by blockchain
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-border bg-secondary/10 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-web3 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-foreground">Sinatum</span>
                  <div className="text-xs text-muted-foreground -mt-1">Web3 Builders Network</div>
                </div>
              </div>
              <p className="text-muted-foreground">
                La red profesional donde tu reputación on-chain es tu mayor activo.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Builders</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Crear Perfil NFT</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Explorar Red</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Recibir Impulsos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Empresas</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Encontrar Talento</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Enviar Impulsos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Enterprise</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Comunidad</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Sinatum. Construido por builders, para builders.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
