'use client'

import { useState } from 'react'

export default function PropertySearch() {
  const [filters, setFilters] = useState({
    keyword: '',
    type: 'all',
    location: 'all',
    priceRange: [0, 1000000000],
  })

  const handleSearch = () => {
    console.log('Search filters:', filters)
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-secondary rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Find Your Dream Home</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Keyword Input */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Search Keyword
              </label>
              <input
                type="text"
                placeholder="e.g., Smart Home"
                value={filters.keyword}
                onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                className="w-full px-4 py-2 border border-muted rounded-md bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Property Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-4 py-2 border border-muted rounded-md bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="duplex">Duplex</option>
                <option value="land">Land</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Location
              </label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="w-full px-4 py-2 border border-muted rounded-md bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Locations</option>
                <option value="wuse">Wuse</option>
                <option value="maitama">Maitama</option>
                <option value="guzape">Guzape</option>
                <option value="katampe">Katampe</option>
                <option value="asokoro">Asokoro</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="w-full px-6 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:shadow-lg transition-shadow"
              >
                Search
              </button>
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Price Range: ₦{(filters.priceRange[0] / 1000000).toFixed(0)}M - ₦{(filters.priceRange[1] / 1000000).toFixed(0)}M
            </label>
            <input
              type="range"
              min="0"
              max="1000000000"
              step="50000000"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  priceRange: [filters.priceRange[0], parseInt(e.target.value)],
                })
              }
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
