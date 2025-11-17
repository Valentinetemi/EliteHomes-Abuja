'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'

const officeLocations = [
  {
    name: 'Maitama Office',
    address: '123 Diplomatic Drive, Maitama, Abuja',
    phone: '+234 (0) 701 234 5678',
    email: 'maitama@elitehomes.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.7328906428347!2d7.4167!3d9.0765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104b6e8b0b0b0b0b%3A0x0!2sMaitama%2C%20Abuja!5e0!3m2!1sen!2sng!4v1234567890'
  },
  {
    name: 'Ikoyi Office',
    address: '456 Victoria Island Avenue, Ikoyi, Lagos',
    phone: '+234 (0) 701 987 6543',
    email: 'ikoyi@elitehomes.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2741881571346!2d3.6367!3d6.7673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b0b0b0b0b0b%3A0x0!2sIkoyi%2C%20Lagos!5e0!3m2!1sen!2sng!4v1234567890'
  },
  {
    name: 'Lekki Office',
    address: '789 Admiralty Road, Lekki, Lagos',
    phone: '+234 (0) 701 555 4321',
    email: 'lekki@elitehomes.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.8885924953!2d3.5842!3d6.4567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9b0b0b0b0b0b%3A0x0!2sLekki%2C%20Lagos!5e0!3m2!1sen!2sng!4v1234567890'
  }
]

export default function ContactMapSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [activeOffice, setActiveOffice] = useState(0)

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-20 text-center animate-fade-up">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            Get in <span className="text-accent">Touch</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Connect with our luxury real estate experts across multiple locations in Nigeria
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Form */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-10 border border-accent/10 hover:border-accent/30 transition-all duration-300">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-8">Send us a Message</h3>

              {submitted && (
                <div className="mb-6 p-4 bg-accent/10 border border-accent rounded-lg flex items-start gap-3 animate-fade-up">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-accent font-semibold">Message Sent</p>
                    <p className="text-sm text-foreground/70 mt-1">
                      Thank you for reaching out. We'll respond within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      placeholder="+234 701 234 5678"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    placeholder="Property Inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                    placeholder="Tell us about your property needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

          {/* Map and Offices */}
          <div className="space-y-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-96 border border-accent/10">
              <iframe
                src={officeLocations[activeOffice].mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Office Cards */}
            <div className="space-y-4">
              {officeLocations.map((office, index) => (
                <div
                  key={index}
                  onClick={() => setActiveOffice(index)}
                  className={`p-5 rounded-lg border-2 transition-all cursor-pointer group ${
                    activeOffice === index
                      ? 'border-accent bg-accent/5'
                      : 'border-neutral-200 bg-white hover:border-accent/30'
                  }`}
                >
                  <h4 className={`font-semibold mb-3 transition-colors ${
                    activeOffice === index ? 'text-accent' : 'text-foreground'
                  }`}>
                    {office.name}
                  </h4>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-foreground/70 leading-snug">{office.address}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                      <a href={`tel:${office.phone}`} className="text-foreground/70 hover:text-accent transition-colors">
                        {office.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="text-foreground/70 hover:text-accent transition-colors">
                        {office.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                      <p className="text-foreground/70">{office.hours}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
