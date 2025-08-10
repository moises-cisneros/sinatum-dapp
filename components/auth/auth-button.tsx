'use client'

import { useAuth } from '@/src/providers/auth-provider'
import { Button } from '@/components/ui/button'

export function AuthButton() {
  const {
    ready,
    authenticated,
    login
  } = useAuth()

  const handleLogin = async () => {
    try {
      console.log('🚀 Iniciando login directo...')
      await login()
      console.log('✅ Login exitoso, redirigiendo a /home...')
      // Redirigir a /home después del login exitoso
      setTimeout(() => {
        window.location.href = '/home'
      }, 100)
    } catch (error) {
      console.error('Error during login:', error)
    }
  }

  if (!ready) {
    return (
      <Button disabled className="bg-gradient-web3 opacity-50">
        Preparando...
      </Button>
    )
  }

  if (!authenticated) {
    return (
      <Button
        onClick={handleLogin}
        className="bg-gradient-web3 hover:glow-web3 transition-all duration-300"
      >
        Unirse
      </Button>
    )
  }

  // Si ya está autenticado, mostrar botón para ir a home
  return (
    <Button
      onClick={() => window.location.href = '/home'}
      className="bg-gradient-web3 hover:glow-web3 transition-all duration-300"
    >
      Unirse
    </Button>
  )
}
