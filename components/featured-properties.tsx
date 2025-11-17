'use client'

import Image from 'next/image'
import Link from 'next/link'

interface Property {
  id: number
  title: string
  price: string
  location: string
  image: string
}

const properties: Property[] = [
  {
    id: 1,
    title: '4-Bedroom Smart Duplex',
    price: '₦450,000,000',
    location: 'Guzape, Abuja',
    image: '/luxury-duplex-exterior.jpg',
  },
  {
    id: 2,
    title: 'Luxury Penthouse Apartment',
    price: '₦380,000,000',
    location: 'Wuse 2, Abuja',
    image: '/luxury-penthouse-bedroom.png',
  },
  {
    id: 3,
    title: '3-Bedroom Modern Apartment',
    price: '₦250,000,000',
    location: 'Maitama, Abuja',
    image: '/modern-apartment-living-room.png',
  },
  {
    id: 4,
    title: 'Premium Land Plot',
    price: '₦120,000,000',
    location: 'Katampe, Abuja',
    image: '/residential-land-plot-abuja.jpg',
  },
  {
    id: 5,
    title: '5-Bedroom Mansion',
    price: '₦650,000,000',
    location: 'Asokoro, Abuja',
    image: '/luxury-mansion-exterior.jpg',
  },
  {
    id: 6,
    title: 'Smart Home Apartment',
    price: '₦320,000,000',
    location: 'Guzape, Abuja',
    image: '/smart-home-technology-apartment.jpg',
  },
]

export default function FeaturedProperties() {
  return (
    <section id="properties" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked collection of premium properties in Abuja
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                  {property.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{property.location}</p>

                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold text-primary">{property.price}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:shadow-lg transition-shadow">
                    View Details
                  </button>
                  <a
                    href="https://wa.me/2347030297942"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors flex items-center justify-center"
                    title="Request Inspection"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.169-4.989 6.336-4.989 11.079 0 1.71.301 3.39.885 5.005L1.54 23.5l5.119-1.346c1.518.853 3.237 1.303 5.032 1.303 5.487 0 9.955-4.467 9.955-9.954 0-2.654-.975-5.148-2.75-7.141-1.776-1.992-4.144-3.09-6.655-3.09zM19.6 9.927c0 .55-.045 1.076-.131 1.585-.34 2.140-1.544 4.110-3.29 5.436-.971.743-2.093 1.237-3.329 1.473.302-.301.593-.621.86-.96.591-.759 1.14-1.546 1.627-2.345.476-.768.897-1.548 1.256-2.329.38-.837.721-1.725 1.01-2.632.276-.877.506-1.776.688-2.677zm0-3.926c-.04.166-.09.334-.152.502-.285.826-.677 1.622-1.178 2.366a9.82 9.82 0 01-.873 1.209c-.288.333-.588.649-.898.949l.01.01.001-.001a9.87 9.87 0 013.09-4.035z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
