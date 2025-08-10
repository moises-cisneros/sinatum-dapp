'use client'

import AppLayout from "@/components/layout/app-layout"
import { SimpleFeed } from "@/components/social/simple-feed"

export default function HomePage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <SimpleFeed
          onProfileSelect={() => {}}
          onSendImpulse={() => {}}
        />
      </div>
    </AppLayout>
  )
}
