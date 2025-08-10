import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        // Simulamos obtener conexiones del usuario
        const connections = [
            {
                id: 1,
                name: "Alice Johnson",
                role: "Smart Contract Developer",
                company: "DeFi Protocol",
                mutualConnections: 5,
                lastInteraction: "2025-08-08",
                status: "online"
            },
            {
                id: 2,
                name: "Bob Smith",
                role: "Blockchain Architect", 
                company: "Web3 Startup",
                mutualConnections: 3,
                lastInteraction: "2025-08-07",
                status: "offline"
            }
        ]
        
        res.status(200).json({ connections, total: connections.length })
    } else if (req.method === 'POST') {
        // Lógica para agregar nueva conexión
        const { userId } = req.body
        res.status(201).json({ 
            message: "Connection request sent",
            userId 
        })
    } else {
        res.status(405).json({ error: 'Method not allowed' })
    }
}
