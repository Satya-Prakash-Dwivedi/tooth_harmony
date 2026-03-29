import React from 'react';
import { Phone, Mail, MapPin, Activity } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-8 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1 */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-serif font-bold text-white flex items-center gap-2">
                <Activity className="w-8 h-8 text-white" /> Tooth Harmony
              </span>
            </a>
            <p className="text-primary-light/80 mb-6 font-sans max-w-sm leading-relaxed">
              Compassionate, modern dental care designed around you. Your smile is our priority.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-3 font-sans">
              <li><a href="#home" className="text-primary-light/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="text-primary-light/80 hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="text-primary-light/80 hover:text-white transition-colors">About</a></li>
              <li><a href="#testimonials" className="text-primary-light/80 hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-primary-light/80 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#book" className="text-accent hover:text-accent-hover transition-colors font-medium">Book Appointment</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-serif">Contact Info</h4>
            <ul className="space-y-4 font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-light/80 leading-tight">12, Harmony Plaza, MG Road, Your City — 452001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-primary-light/80">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-primary-light/80">hello@toothharmony.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-light/60 text-sm font-sans">
            © 2025 Tooth Harmony Dental Clinic. All rights reserved.
          </p>
          <p className="text-primary-light/60 text-sm font-sans">
            Designed with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
