'use client'

import { useEffect, useState } from 'react'

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  useEffect(() => {
    // Trigger animation on mount for a futuristic entrance
    setTimeout(() => setIsVisible(true), 100)
    
    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      quote: "Rafiki Cyber Café at Ziwa Center is my go-to for KRA PIN registration and gaming. The fast internet and friendly vibe make it the best spot in town!",
      name: "Wanjiku Mwangi",
      role: "Student, Ziwa Technical Institute",
      initials: "WM",
      rating: 5
    },
    {
      quote: "I got my website developed by Rafiki Cyber Café, and their team in Ziwa Center delivered beyond expectations. Affordable and professional service!",
      name: "Kiptoo Cheruiyot",
      role: "Small Business Owner, Ziwa Center",
      initials: "KC",
      rating: 5
    },
    {
      quote: "The academic services here saved me during my university applications. The staff helped me navigate KUCCPS seamlessly. Highly recommended!",
      name: "Amina Ochieng",
      role: "University Applicant",
      initials: "AO",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-grid-white/[0.05] bg-[size:60px_60px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
              What Our Clients Say
            </span>
          </h2>
          <p className={`text-xl text-gray-400 max-w-2xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gradient-to-b from-white/5 to-white/0 p-8 rounded-2xl border border-orange-500/20 backdrop-blur-sm transition-all duration-500 transform ${
                activeTestimonial === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute inset-0'
              } ${isVisible ? 'translate-y-0' : 'translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Rating stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-xl text-gray-300 italic text-center mb-8 relative">
                <svg className="w-8 h-8 text-orange-500/30 absolute -left-2 -top-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                "{testimonial.quote}"
                <svg className="w-8 h-8 text-orange-500/30 absolute -right-2 -bottom-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </p>
              
              <div className="flex items-center justify-center">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg shadow-orange-500/30">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-bold text-white text-lg">{testimonial.name}</p>
                  <p className="text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeTestimonial === index ? 'bg-orange-500 w-8' : 'bg-gray-600'
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-gray-400 mb-6">Are you a satisfied customer?</p>
          <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/20">
            Share Your Experience
          </button>
        </div>
      </div>
    </section>
  )
}