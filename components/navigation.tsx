'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl md:text-2xl font-serif font-bold text-foreground">
              EliteHomes Abuja
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="#properties" className="text-foreground hover:text-primary transition-colors">
              Properties
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/message/LUXURYREALESTATE"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:shadow-lg transition-shadow"
            >
              Book Inspection
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-muted">
            <Link href="#home" className="block py-2 text-foreground hover:text-primary">
              Home
            </Link>
            <Link href="#properties" className="block py-2 text-foreground hover:text-primary">
              Properties
            </Link>
            <Link href="#about" className="block py-2 text-foreground hover:text-primary">
              About
            </Link>
            <Link href="#contact" className="block py-2 text-foreground hover:text-primary">
              Contact
            </Link>
            <a
              href="https://wa.me/message/LUXURYREALESTATE"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium text-center hover:shadow-lg transition-shadow"
            >
              Book Inspection
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
