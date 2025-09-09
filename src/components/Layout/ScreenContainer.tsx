// src/components/Layout/ScreenContainer.tsx
import React from 'react'
import { Hyperspeed } from '@appletosolutions/reactbits' // or your chosen background

export default function ScreenContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-neutral-900">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Hyperspeed speed={0.5} density={0.8} />
      </div>
      <div className="relative z-0">{children}</div>
    </div>
  )
}
