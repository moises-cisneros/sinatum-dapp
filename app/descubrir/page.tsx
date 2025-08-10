'use client'

import AppLayout from "@/components/layout/app-layout"
import { EnhancedSocialFeed } from "@/components/social"

export default function DescubrirPage() {
    return (
        <AppLayout>
            <div className="space-y-6">
                <EnhancedSocialFeed
                    onProfileSelect={() => { }}
                    onSendImpulse={() => { }}
                />
            </div>
        </AppLayout>
    )
}
