'use client'

import { useEffect, useState } from 'react'

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const services = [
    {
      title: 'Government Services',
      description: 'Streamlined assistance with KRA, SHA, NTSA, E-citizen, NSSF, ETIMS, Good Conduct, Passport, TSC, and more.',
      icon: '📜',
      features: ['KRA Services', 'E-citizen', 'NTSA', 'Passport']
    },
    {
      title: 'Academic Services',
      description: 'Support for KUCCPS, Computer Training, University Application, Academic Writing, Research, CV & Cover Letter, and more.',
      icon: '🎓',
      features: ['KUCCPS', 'CV Writing', 'Research', 'Applications']
    },
    {
      title: 'Graphic Design',
      description: 'Professional logo design, business cards, and branding solutions tailored to your vision.',
      icon: '🎨',
      features: ['Logo Design', 'Business Cards', 'Branding', 'Marketing Materials']
    },
    {
      title: 'Online Applications',
      description: 'Expert help with university applications, government services, job applications, and academic services.',
      icon: '🌐',
      features: ['Job Applications', 'University Apps', 'Government Forms', 'Online Submissions']
    },
    {
      title: 'Computer Training',
      description: 'Master essential computer skills with our expert-led training sessions, from basic IT literacy to advanced software applications.',
      icon: '🖥️',
      features: ['Basic IT Skills', 'Software Training', 'Office Suite', 'Specialized Apps']
    },
    {
      title: 'Website Creation',
      description: 'Professional website development, domain registration, and SEO optimization for businesses and individuals.',
      icon: '💻',
      features: ['Web Development', 'Domain Registration', 'SEO', 'E-commerce']
    },
  ]

  return (
    <section id="services" className="py-20 relative overflow-hidden bg-gradient-to-b from-black to-gray-900">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-pulse"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className={`text-xl text-gray-400 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Comprehensive digital solutions tailored to meet your personal and business needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-b from-white/5 to-white/0 p-6 rounded-2xl border border-orange-500/20 hover:border-orange-500/40 transition-all duration-500 backdrop-blur-sm hover:shadow-2xl hover:shadow-orange-500/10 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon container with glow effect */}
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center text-2xl transform group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-orange-500/30">
                  {service.icon}
                </div>
                <div className="absolute inset-0 bg-orange-500 rounded-xl blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 text-center group-hover:text-orange-400 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-5 text-center">
                {service.description}
              </p>
              
              {/* Features list */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-400">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* Hover effect line */}
              <div className="w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 mt-4 mx-auto group-hover:w-16 transition-all duration-300"></div>
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-gray-400 mb-6">Need something not listed here?</p>
          <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/20">
            Contact Us for Custom Solutions
          </button>
        </div>
      </div>
    </section>
  )
}