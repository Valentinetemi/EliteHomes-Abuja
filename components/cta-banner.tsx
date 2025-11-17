export default function CTABanner() {
  return (
    <section className="py-20 bg-foreground text-white relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full -ml-48 -mb-48" />

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
          Ready to Schedule an Inspection?
        </h2>
        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
          Let our expert team guide you through the property viewing experience
        </p>

        <a
          href="https://wa.me/2347030297942"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  )
}
