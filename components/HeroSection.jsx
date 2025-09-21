'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function HeroSection({ scrollToSection }){
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-gradient-to-br from-gray-900 to-black"
    >
      {/* Futuristic background elements */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-orange-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-ping"></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-10 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Animated title with gradient */}
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
            Rafiki
          </span>{' '}
          <span className="text-white">Cyber Café</span>
        </h1>
        
        {/* Tagline with improved typography */}
        <p
          className={`text-xl md:text-2xl mb-10 text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Your One-Stop Digital Solutions Hub
        </p>
        
        {/* Services highlights */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {['Printing', 'Photocopy', 'Online Applications', 'Web Development'].map((service, index) => (
            <span key={index} className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full text-orange-300 border border-orange-500/30">
              {service}
            </span>
          ))}
        </div>
        
        {/* Hero image with modern frame */}
        <div className={`relative mx-auto mb-12 max-w-4xl transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="relative rounded-xl overflow-hidden border border-orange-500/30 shadow-2xl shadow-orange-500/20">
            <Image 
              src={'/hero-img.png'} 
              alt='Modern cyber cafe with people working' 
              width={800} 
              height={500} 
              className="w-full h-auto"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
          
          {/* Floating elements around image */}
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-orange-500 rounded-full animate-bounce"></div>
          <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-orange-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* CTA button with hover effects */}
        <button
          onClick={() => scrollToSection('cta')}
          className="group relative bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50"
        >
          <span className="relative z-10">Visit Us Today</span>
          {/* Button shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 group-hover:animate-shine overflow-hidden rounded-full"></div>
        </button>
        
        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-orange-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}