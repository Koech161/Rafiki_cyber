'use client'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/About'
import ServicesSection from '@/components/Service'
import ContactSection from '@/components/Contact'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TestimonialsSection from '@/components/Testimonial'
import { useState } from 'react'

export default function Home() {
   const [activeSection, setActiveSection] = useState('hero')

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setActiveSection(section)
  }
  return (
    <main className="">
      <Header scrollToSection={scrollToSection} />
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection/>
      <Footer />
    </main>
  );
}
