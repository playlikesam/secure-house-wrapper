// src/components/Nav/NavbarMount.tsx (optional wrapper if you prefer)
import React from 'react'
import CardNav from './CardNav'
import logo from '../../assets/logo.svg'

const items = [
  { label: 'About', bgColor: '#0D0716', textColor: '#fff',
    links: [{ label: 'Company', ariaLabel: 'About Company', href: '#about' },
            { label: 'Careers', ariaLabel: 'About Careers', href: '#careers' }] },
  { label: 'Projects', bgColor: '#170D27', textColor: '#fff',
    links: [{ label: 'Featured', ariaLabel: 'Featured Projects', href: '#projects' },
            { label: 'Case Studies', ariaLabel: 'Project Case Studies', href: '#cases' }] },
  { label: 'Contact', bgColor: '#271E37', textColor: '#fff',
    links: [{ label: 'Email', ariaLabel: 'Email us', href: '#contact' },
            { label: 'Twitter', ariaLabel: 'Twitter', href: 'https://x.com' },
            { label: 'LinkedIn', ariaLabel: 'LinkedIn', href: 'https://linkedin.com' }] },
]

export default function NavbarMount() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <CardNav
        logo={logo}
        logoAlt="Secure House"
        items={items}
        baseColor="#ffffff"
        menuColor="#000000"
        buttonBgColor="#111111"
        buttonTextColor="#ffffff"
        ease="power3.out"
      />
    </div>
  )
}
