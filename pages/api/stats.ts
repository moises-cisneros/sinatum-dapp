import { NextApiRequest, NextApiResponse } from 'next'

// Simulación de datos de estadísticas
export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        const stats = {
            totalUsers: 2847,
            totalProjects: 1203,
            totalImpulsesSent: 2400000,
            totalCountries: 156,
            activeUsersThisWeek: 892,
            newUsersToday: 23,
            topSkills: [
                { skill: "Solidity", count: 1204 },
                { skill: "React", count: 1891 },
                { skill: "Node.js", count: 1456 },
                { skill: "Web3.js", count: 987 },
                { skill: "TypeScript", count: 1678 }
            ],
            usersByExperience: {
                junior: 1123,
                mid: 1045,
                senior: 567,
                expert: 112
            }
        }
        
        res.status(200).json(stats)
    } else {
        res.status(405).json({ error: 'Method not allowed' })
    }
}
