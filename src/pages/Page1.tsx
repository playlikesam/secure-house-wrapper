// src/pages/Page1.tsx
import React from 'react'
import HeroText from '../components/Hero/HeroText'
import { SplitText } from '@appletosolutions/reactbits'

export default function Page1() {
  return (
    <section id="home" className="relative pt-28 md:pt-32"> {/* space for navbar */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="min-h-[70vh] grid place-items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <HeroText />
            </div>
            <div className="lg:col-span-5 text-center lg:text-left">
              <SplitText
                text="Control doors, sensors, and scenes from anywhere."
                className="text-gray-200 text-lg"
              />
              <p className="mt-3 text-gray-300">
                Installations with encrypted access, activity logs, and automation routines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
