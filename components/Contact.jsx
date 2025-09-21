'use client'

import { useEffect, useState } from 'react'

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', message: '' })
  }

  const contactInfo = [
    {
      type: 'Phone',
      value: '+254 757 250 486',
      icon: '📞',
      href: 'tel:+254757250486',
      description: 'Call us directly'
    },
    {
      type: 'WhatsApp',
      value: '+254 757 250 486',
      icon: '💬',
      href: 'https://wa.me/+254757250486',
      description: 'Message us on WhatsApp'
    },
    {
      type: 'Email',
      value: 'contact@rafikicybercafe.com',
      icon: '📧',
      href: 'mailto:contact@rafikicybercafe.com',
      description: 'Send us an email'
    },
    {
      type: 'Location',
      value: 'Ziwa Center',
      icon: '📍',
      href: 'https://maps.google.com/?q=Ziwa+Center,Nairobi,Kenya',
      description: 'Visit our cyber cafe'
    },
  ]

  const businessHours = [
    { day: 'Monday - Friday', hours: '8:00 AM - 8:00 PM' },
    { day: 'Saturday', hours: 'Closed' },
    { day: 'Sunday', hours: '10:00 AM - 4:00 PM' },
  ]

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-gradient-to-b from-black to-gray-900">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-pulse"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h2>
          <p
            className={`text-xl text-gray-400 mb-8 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Visit us at Ziwa Center or reach out via phone, WhatsApp, or email to experience our futuristic cyber café services.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <span className="w-3 h-3 bg-orange-500 rounded-full mr-3 animate-pulse"></span>
              Contact Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-b from-white/5 to-white/0 p-6 rounded-2xl border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-orange-500/10"
                >
                  <div className="text-4xl mb-4 text-orange-400 group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {info.type}
                  </h3>
                  <p className="text-gray-400 mb-2">{info.value}</p>
                  <p className="text-sm text-gray-500">{info.description}</p>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-b from-white/5 to-white/0 p-6 rounded-2xl border border-orange-500/20 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="w-3 h-3 bg-orange-500 rounded-full mr-3 animate-pulse"></span>
                Business Hours
              </h3>
              <div className="space-y-3">
                {businessHours.map((time, index) => (
                  <div key={index} className="flex justify-between text-gray-400">
                    <span>{time.day}</span>
                    <span className={`${time.hours !== "Closed" ? "text-orange-400" :"text-red-500 font-bold uppercase" }`}>{time.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

         
        </div>

        {/* Additional CTA Buttons */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-gray-400 mb-6">Prefer a more direct approach?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/20">
              Book a Spot Now
            </button>
            <button className="border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-black font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}