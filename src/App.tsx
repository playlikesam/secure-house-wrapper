// src/App.tsx
import './index.css'
import Threads from './components/Threads'
import CardNav, { type CardNavItem } from './components/CardNav'
import SplitText from './components/SplitText'
import logoUrl from './assets/react.svg'

function App() {
  const items: CardNavItem[] = [
    {
      label: 'About',
      bgColor: '#0D0716',
      textColor: '#fff',
      links: [
        { label: 'Company', ariaLabel: 'About Company', href: '#about' },
        { label: 'Careers', ariaLabel: 'About Careers', href: '#careers' },
      ],
    },
    {
      label: 'Projects',
      bgColor: '#170D27',
      textColor: '#fff',
      links: [
        { label: 'Featured', ariaLabel: 'Featured Projects', href: '#projects' },
        { label: 'Case Studies', ariaLabel: 'Project Case Studies', href: '#cases' },
      ],
    },
    {
      label: 'Contact',
      bgColor: '#271E37',
      textColor: '#fff',
      links: [
        { label: 'Email', ariaLabel: 'Email us', href: '#contact' },
        { label: 'Twitter', ariaLabel: 'Twitter', href: 'https://x.com' },
        { label: 'LinkedIn', ariaLabel: 'LinkedIn', href: 'https://linkedin.com' },
      ],
    },
  ]

  const handleAnimationComplete = () => {
    console.log('All letters have animated!')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0b0a11' }}>
      {/* Hero container: background + overlayed content */}
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        {/* Background animation fills container */}
        <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={true}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Navbar over background */}
        <div className="absolute inset-x-0 top-0 z-20">
          <CardNav
            logo={logoUrl}
            logoAlt="Secure House"
            items={items}
            baseColor="#fff"
            menuColor="#000"
            buttonBgColor="#111"
            buttonTextColor="#fff"
            ease="power3.out"
          />
        </div>

        {/* Foreground hero content centered */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <SplitText
            text="Smart Locks & Home Automation"
            className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            tag="h1"
            onLetterAnimationComplete={handleAnimationComplete}
          />

          <p className="mt-4 text-white/80 text-base md:text-lg max-w-2xl">
            Robust security, seamless access, and peace of mind for every home.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex items-center gap-6">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-medium text-black shadow-sm transition-colors hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white/75 backdrop-blur-sm transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Optional extra dark space below to prove no white gap */}
      <div className="h-24 bg-[#0b0a11]" />
    </div>
  )
}

export default App
