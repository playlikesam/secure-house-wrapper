// src/components/Hero/HeroText.tsx
import React from 'react'

export default function HeroText() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-emerald-900">
        Smart Locks & Home Automation
      </h1>
      <p className="text-base md:text-lg text-gray-600 max-w-prose">
        Robust security, seamless access, and peace of mind for every home.
      </p>
    </div>
  )
}
