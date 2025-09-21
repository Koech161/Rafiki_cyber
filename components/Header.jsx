'use client'

import { useState, useEffect } from 'react'

export default function Header({ scrollToSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', section: 'hero' },
    { name: 'About', section: 'about' },
    { name: 'Services', section: 'services' },
    { name: 'Testimonials', section: 'testimonials' },
    { name: 'Contact', section: 'contact' },
  ]

  const handleNavClick = (section) => {
    scrollToSection(section)
    setActiveSection(section)
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/90 backdrop-blur-md border-b border-orange-500/30 shadow-lg shadow-orange-500/10' 
        : 'bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm border-b border-orange-500/20'
    }`}>
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo/Brand */}
        <div 
          className="text-2xl font-bold transition-all duration-500 hover:scale-105 cursor-pointer"
          onClick={() => handleNavClick('hero')}
        >
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
            Rafiki Cyber Café
          </span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6 lg:space-x-8">
          {navItems.map((item) => (
            <li key={item.section}>
              <button
                onClick={() => handleNavClick(item.section)}
                className={`relative py-2 px-1 text-lg transition-all duration-300 group ${
                  activeSection === item.section ? 'text-orange-400' : 'text-gray-300 hover:text-orange-400'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full ${
                  activeSection === item.section ? 'w-full' : ''
                }`}></span>
              </button>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          onClick={() => handleNavClick('contact')}
          className="hidden md:block bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/20"
        >
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-orange-400 focus:outline-none transition-transform duration-300 hover:scale-110"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-8 h-8 relative">
            <span className={`absolute left-0 top-1/2 w-full h-0.5 bg-orange-400 transform transition duration-300 ${
              isMobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
            }`}></span>
            <span className={`absolute left-0 top-1/2 w-full h-0.5 bg-orange-400 transform transition duration-300 ${
              isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}></span>
            <span className={`absolute left-0 top-1/2 w-full h-0.5 bg-orange-400 transform transition duration-300 ${
              isMobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
            }`}></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ${
        isMobileMenuOpen 
          ? 'max-h-96 border-t border-orange-500/20 bg-black/95 backdrop-blur-md' 
          : 'max-h-0'
      }`}>
        <ul className="flex flex-col items-center py-4 space-y-4">
          {navItems.map((item) => (
            <li key={item.section}>
              <button
                onClick={() => handleNavClick(item.section)}
                className={`text-lg py-2 px-4 transition-all duration-300 rounded-lg ${
                  activeSection === item.section 
                    ? 'text-orange-400 bg-orange-500/10' 
                    : 'text-gray-300 hover:text-orange-400 hover:bg-white/5'
                }`}
              >
                {item.name}
              </button>
            </li>
          ))}
          <li className="pt-4">
            <button
              onClick={() => handleNavClick('contact')}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}