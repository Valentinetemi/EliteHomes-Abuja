export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Your Trusted Luxury Real Estate Partner
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over 15 years of combined experience, EliteHomes Abuja is committed to providing premium real estate services. We specialize in sourcing, vetting, and showcasing luxury properties that meet the highest standards of quality and elegance.
            </p>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Our dedicated team ensures secure transactions, transparent dealings, and personalized service for every client. We understand that luxury living is not just about properties, it's about lifestyle and investment.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <p className="text-sm text-muted-foreground">Luxury Homes Sold</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">47+</div>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5+</div>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <img
              src="/luxury-abuja-real-estate-office-interior.jpg"
              alt="EliteHomes Office"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
