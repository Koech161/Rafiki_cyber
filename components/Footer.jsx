'use client'

import { useEffect, useState } from 'react'

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const services = [
    { name: 'Printing & Photocopy', href: '#services' },
    { name: 'Government Services', href: '#services' },
    { name: 'Academic Services', href: '#services' },
    { name: 'Website Development', href: '#services' },
    { name: 'Graphic Design', href: '#services' },
    { name: 'Computer Training', href: '#services' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ]

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: '📘' },
    { name: 'WhatsApp', href: '#', icon: '💬' },
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'Twitter', href: '#', icon: '🐦' },
  ]

  const contactInfo = [
    { type: 'Phone', value: '+254 123 456 789', href: 'tel:+254123456789' },
    { type: 'Email', value: 'contact@rafikicybercafe.com', href: 'mailto:contact@rafikicybercafe.com' },
    { type: 'Address', value: 'Ziwa Center, Nairobi, Kenya', href: 'https://maps.google.com/?q=Ziwa+Center,Nairobi,Kenya' },
  ]

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-black pt-16 pb-8 border-t border-orange-500/20">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
                Rafiki Cyber Café
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Your one-stop digital solutions hub providing cutting-edge services with a futuristic approach.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/5 border border-orange-500/20 rounded-full flex items-center justify-center text-orange-400 hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-110"
                  aria-label={social.name}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
              <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="w-1 h-1 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
              <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="w-1 h-1 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
              <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 animate-pulse"></span>
              Contact Info
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-start">
                  <a
                    href={info.href}
                    className="text-gray-400 hover:text-orange-400 transition-colors duration-300 group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="font-medium text-white group-hover:text-orange-400 transition-colors duration-300">
                      {info.type}:
                    </div>
                    <div>{info.value}</div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p
              className={`text-gray-500 mb-4 md:mb-0 transition-all duration-1000 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              &copy; 2025 Rafiki Cyber Café. All rights reserved.
            </p>
            
            <div
              className={`flex flex-wrap justify-center space-x-6 text-gray-400 transition-all duration-1000 delay-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="hover:text-orange-400 transition-colors duration-300 mb-2 md:mb-0"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-110 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Back to top"
        >
          ↑
        </button>
      </div>
    </footer>
  )
}