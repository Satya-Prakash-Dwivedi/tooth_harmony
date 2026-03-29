import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import About from './components/About';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-bg-frost text-text-main font-sans selection:bg-primary-light selection:text-primary overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary transform origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <About />
        <BookingForm />
        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hello!%20I%20would%20like%20to%20book%20an%20appointment.`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-14 h-14 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 z-50 hidden md:flex"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a 
           href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}?text=Hello!%20I%20would%20like%20to%20book%20an%20appointment.`} 
           target="_blank" 
           rel="noopener noreferrer"
           className="absolute -top-16 right-4 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
           <FaWhatsapp className="w-8 h-8" />
        </a>
        <a href={`tel:+${import.meta.env.VITE_WHATSAPP_NUMBER}`} className="flex-1 flex justify-center items-center gap-2 py-4 text-primary font-bold bg-white active:bg-gray-50 transition-colors">
          <Phone className="w-5 h-5" /> Call Now
        </a>
        <div className="w-px bg-gray-200"></div>
        <a href="#book" className="flex-1 flex justify-center items-center gap-2 py-4 text-white font-bold bg-accent active:bg-accent-hover transition-colors">
          <Calendar className="w-5 h-5" /> Book Now
        </a>
      </div>

    </div>
  );
}

export default App;
