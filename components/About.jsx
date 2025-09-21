'use client'

import { useEffect, useState } from 'react'

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
            About Rafiki Cyber Café
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <span className="w-3 h-3 bg-orange-500 rounded-full mr-3 animate-pulse"></span>
                Your Digital Solutions Hub
              </h3>
              <p className="text-lg text-gray-300 mb-6">
                Rafiki Cyber Café is your one-stop hub for cutting-edge digital services and a futuristic community experience. From high-speed internet to professional services like photocopying, printing, KRA PIN registration, online applications, and website development, we deliver seamless and affordable solutions tailored to your needs.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <span className="w-3 h-3 bg-orange-500 rounded-full mr-3 animate-pulse"></span>
                State-of-the-Art Facility
              </h3>
              <p className="text-lg text-gray-300">
                Located in the heart of the city, our state-of-the-art facility combines top-tier technology with a vibrant, welcoming atmosphere. Whether you're a student, professional, or entrepreneur, Rafiki Cyber Café is here to empower your digital journey.
              </p>
            </div>
            
            {/* Stats section */}
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-orange-500/20">
                <div className="text-3xl font-bold text-orange-400">500+</div>
                <div className="text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-orange-500/20">
                <div className="text-3xl font-bold text-orange-400">15+</div>
                <div className="text-gray-400">Services</div>
              </div>
            </div>
          </div>
          
          <div
            className={`relative transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative group">
              {/* Main image with futuristic frame */}
              <div className="relative rounded-xl overflow-hidden border border-orange-500/30 shadow-2xl shadow-orange-500/10">
                <img 
                  src='/cyber-about.jpeg' 
                  alt='Modern cyber cafe interior with people working' 
                  className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-orange-400 rounded-full animate-ping"></div>
              
              {/* Tech badge */}
              <div className="absolute bottom-6 left-6 bg-gradient-to-r from-orange-500 to-amber-500 text-white py-2 px-4 rounded-lg backdrop-blur-sm">
                Since 2020
              </div>
            </div>
            
            {/* Service highlights around the image */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {['Printing', 'Web Design', 'KRA Services', 'Applications'].map((service, index) => (
                <span key={index} className="px-3 py-1 bg-orange-500/10 text-orange-300 text-sm rounded-full border border-orange-500/20">
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}