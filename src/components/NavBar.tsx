import React, { useState } from 'react'

type LinkItem = { label: string; href: string }
const links: LinkItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur border-b border-black/5">
      <nav className="mx-auto max-w-7xl h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2">
          <span className="inline-block h-6 w-6 rounded-full bg-emerald-600" />
          <span className="font-semibold text-emerald-800">Secure House</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="text-gray-700 hover:text-emerald-700">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex h-9 items-center rounded-lg bg-emerald-600 px-4 text-white text-sm font-medium hover:bg-emerald-700"
        >
          Get Started
        </a>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(v => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-black/5"
        >
          <svg
            className={`h-5 w-5 transition-transform ${open ? 'rotate-90' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <ul className="px-4 pb-4 space-y-2">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-gray-800 hover:bg-black/5"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 block rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-medium text-white hover:bg-emerald-700"
            >
              Get Started
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
