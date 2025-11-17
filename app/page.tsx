import Navigation from '@/components/navigation'
import HeroSection from '@/components/hero-section'
import FeaturedProperties from '@/components/featured-properties'
import PropertySearch from '@/components/property-search'
import AboutSection from '@/components/about-section'
import TestimonialsSection from '@/components/testimonials-section'
import CTABanner from '@/components/cta-banner'
import Footer from '@/components/footer'
import ContactMapSection from '@/components/contact-map-section'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navigation />
      <HeroSection />
      <PropertySearch />
      <FeaturedProperties />
      <AboutSection />
      <TestimonialsSection />
      <CTABanner />
      <ContactMapSection />
      <Footer />
    </main>
  )
}
