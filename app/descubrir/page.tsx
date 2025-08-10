'use client'

import { useState } from "react"
import AppLayout from "@/components/layout/app-layout"
import { EnhancedSocialFeed } from "@/components/social"
import { ProfileDetailModal } from "@/components/modals/profile-detail-modal"
import { SendImpulseModal } from "@/components/modals/send-impulse-modal"

interface Profile {
    id: string
    name: string
    username: string
    bio: string
    skills: string[]
    avatar: string
    badges: number
    connections: number
    projects: string[]
    isOnline: boolean
    profileImage?: string
    joinedDate?: string
    location?: string
}

export default function DescubrirPage() {
    const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null)
    const [showProfileModal, setShowProfileModal] = useState(false)
    const [showImpulseModal, setShowImpulseModal] = useState(false)

    const handleProfileSelect = (profile: Profile) => {
        setSelectedProfile(profile)
        setShowProfileModal(true)
    }

    const handleSendImpulse = (profile: Profile) => {
        setSelectedProfile(profile)
        setShowImpulseModal(true)
    }

    return (
        <AppLayout>
            <div className="space-y-6">
                <EnhancedSocialFeed
                    onProfileSelect={handleProfileSelect}
                    onSendImpulse={handleSendImpulse}
                />
                
                {/* Modals */}
                <ProfileDetailModal
                    open={showProfileModal}
                    onOpenChange={setShowProfileModal}
                    profile={selectedProfile}
                />
                
                <SendImpulseModal
                    open={showImpulseModal}
                    onOpenChange={setShowImpulseModal}
                    profile={selectedProfile}
                />
            </div>
        </AppLayout>
    )
}
