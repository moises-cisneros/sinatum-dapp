'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface ConnectionRequest {
  id: string
  fromUserId: string
  toUserId: string
  fromUser: {
    id: string
    name: string
    username: string
    avatar: string
    skills: string[]
  }
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: string
}

interface Connection {
  id: string
  userId1: string
  userId2: string
  createdAt: string
}

interface ConnectionContextType {
  connections: Connection[]
  connectionRequests: ConnectionRequest[]
  sentRequests: ConnectionRequest[]
  sendConnectionRequest: (toUserId: string, toUser: any) => Promise<void>
  acceptConnectionRequest: (requestId: string) => Promise<void>
  rejectConnectionRequest: (requestId: string) => Promise<void>
  isConnected: (userId: string) => boolean
  hasRequestPending: (userId: string) => boolean
  getConnectionStatus: (userId: string) => 'none' | 'pending' | 'connected' | 'sent'
  unreadRequestsCount: number
}

const ConnectionContext = createContext<ConnectionContextType | undefined>(undefined)

export function ConnectionProvider({ children }: { children: ReactNode }) {
  const [connections, setConnections] = useState<Connection[]>([])
  const [connectionRequests, setConnectionRequests] = useState<ConnectionRequest[]>([])
  const [sentRequests, setSentRequests] = useState<ConnectionRequest[]>([])

  // Cargar datos iniciales
  useEffect(() => {
    const savedConnections = localStorage.getItem('sinatum-connections')
    const savedRequests = localStorage.getItem('sinatum-connection-requests')
    const savedSentRequests = localStorage.getItem('sinatum-sent-requests')

    if (savedConnections) {
      setConnections(JSON.parse(savedConnections))
    }
    if (savedRequests) {
      setConnectionRequests(JSON.parse(savedRequests))
    }
    if (savedSentRequests) {
      setSentRequests(JSON.parse(savedSentRequests))
    }
  }, [])

  // Guardar en localStorage cuando cambien los datos
  useEffect(() => {
    localStorage.setItem('sinatum-connections', JSON.stringify(connections))
  }, [connections])

  useEffect(() => {
    localStorage.setItem('sinatum-connection-requests', JSON.stringify(connectionRequests))
  }, [connectionRequests])

  useEffect(() => {
    localStorage.setItem('sinatum-sent-requests', JSON.stringify(sentRequests))
  }, [sentRequests])

  const sendConnectionRequest = async (toUserId: string, toUser: any) => {
    const currentUser = JSON.parse(localStorage.getItem('sinatum-user') || '{}')
    
    const newRequest: ConnectionRequest = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      fromUserId: currentUser.id,
      toUserId,
      fromUser: {
        id: currentUser.id,
        name: currentUser.name,
        username: currentUser.email.split('@')[0],
        avatar: currentUser.avatar || '/placeholder.svg',
        skills: ['React', 'TypeScript'] // Mock skills
      },
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    // Agregar a solicitudes enviadas
    setSentRequests(prev => [...prev, newRequest])

    // Simular que se envía al destinatario
    setConnectionRequests(prev => [...prev, newRequest])
  }

  const acceptConnectionRequest = async (requestId: string) => {
    const request = connectionRequests.find(r => r.id === requestId)
    if (!request) return

    // Crear conexión
    const newConnection: Connection = {
      id: Math.random().toString(36).substr(2, 9),
      userId1: request.fromUserId,
      userId2: request.toUserId,
      createdAt: new Date().toISOString()
    }

    setConnections(prev => [...prev, newConnection])

    // Actualizar estado de la solicitud
    setConnectionRequests(prev => 
      prev.map(r => r.id === requestId ? { ...r, status: 'accepted' } : r)
    )

    // Remover de solicitudes pendientes después de un delay
    setTimeout(() => {
      setConnectionRequests(prev => prev.filter(r => r.id !== requestId))
    }, 2000)
  }

  const rejectConnectionRequest = async (requestId: string) => {
    setConnectionRequests(prev => 
      prev.map(r => r.id === requestId ? { ...r, status: 'rejected' } : r)
    )

    // Remover de solicitudes pendientes después de un delay
    setTimeout(() => {
      setConnectionRequests(prev => prev.filter(r => r.id !== requestId))
    }, 2000)
  }

  const isConnected = (userId: string): boolean => {
    const currentUser = JSON.parse(localStorage.getItem('sinatum-user') || '{}')
    return connections.some(conn => 
      (conn.userId1 === currentUser.id && conn.userId2 === userId) ||
      (conn.userId2 === currentUser.id && conn.userId1 === userId)
    )
  }

  const hasRequestPending = (userId: string): boolean => {
    const currentUser = JSON.parse(localStorage.getItem('sinatum-user') || '{}')
    return connectionRequests.some(req => 
      req.fromUserId === currentUser.id && req.toUserId === userId && req.status === 'pending'
    ) || sentRequests.some(req => 
      req.fromUserId === currentUser.id && req.toUserId === userId && req.status === 'pending'
    )
  }

  const getConnectionStatus = (userId: string): 'none' | 'pending' | 'connected' | 'sent' => {
    if (isConnected(userId)) return 'connected'
    if (hasRequestPending(userId)) return 'sent'
    
    const currentUser = JSON.parse(localStorage.getItem('sinatum-user') || '{}')
    const hasPendingRequest = connectionRequests.some(req => 
      req.fromUserId === userId && req.toUserId === currentUser.id && req.status === 'pending'
    )
    
    if (hasPendingRequest) return 'pending'
    return 'none'
  }

  const unreadRequestsCount = connectionRequests.filter(r => r.status === 'pending').length

  return (
    <ConnectionContext.Provider value={{
      connections,
      connectionRequests,
      sentRequests,
      sendConnectionRequest,
      acceptConnectionRequest,
      rejectConnectionRequest,
      isConnected,
      hasRequestPending,
      getConnectionStatus,
      unreadRequestsCount
    }}>
      {children}
    </ConnectionContext.Provider>
  )
}

export function useConnections() {
  const context = useContext(ConnectionContext)
  if (context === undefined) {
    throw new Error('useConnections must be used within a ConnectionProvider')
  }
  return context
}
