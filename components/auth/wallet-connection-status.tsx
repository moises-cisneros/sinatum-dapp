'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wallet, AlertCircle, Clock } from 'lucide-react'

export function WalletConnectionStatus() {
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Estado de Wallet
          </h3>
          <Button
            disabled
            size="sm"
            className="bg-gray-400 cursor-not-allowed"
          >
            <Clock className="h-4 w-4 mr-1" />
            Próximamente
          </Button>
        </div>

        <div className="space-y-3">
          {/* Información de desarrollo */}
          <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🚧</div>
              <div>
                <p className="font-medium text-blue-800">Funcionalidad en Desarrollo</p>
                <p className="text-sm text-blue-600">Las wallets se integrarán en la próxima versión</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-blue-500" />
              <Badge variant="outline" className="border-blue-300 text-blue-700">
                Sprint 2
              </Badge>
            </div>
          </div>
        </div>

        {/* Información sobre el roadmap */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-800 mb-2">🗺️ Roadmap de Wallets</h4>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• <strong>Sprint 1:</strong> Autenticación básica con email/Google ✅</li>
            <li>• <strong>Sprint 2:</strong> Integración con MetaMask y wallets externas</li>
            <li>• <strong>Sprint 3:</strong> ProfileNFT y smart contracts</li>
            <li>• <strong>Sprint 4:</strong> Sistema de impulsos con USDC</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
