'use client'

import Link from 'next/link'

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full h-screen bg-cover bg-center pt-20"
      style={{
        backgroundImage: 'url(/hero-luxury-abuja.jpg)',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 text-balance leading-tight animate-fade-up">
          Discover Luxury Living in Abuja
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl text-balance animate-fade-up animation-delay-200">
          Premium apartments, duplexes & smart homes
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-400">
          <Link
            href="#properties"
            className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            View Properties
          </Link>
          <a
            href="https://wa.me/2347030297942"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-white text-white font-medium rounded-md hover:bg-white/10 transition-all duration-300"
          >
            Book Inspection
          </a>
        </div>
      </div>
    </section>
  )
}

// Add animation styles
const styles = `
  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fade-up {
    animation: fadeUp 0.6s ease-out forwards;
  }

  .animation-delay-200 {
    animation-delay: 0.2s;
  }

  .animation-delay-400 {
    animation-delay: 0.4s;
  }
`
