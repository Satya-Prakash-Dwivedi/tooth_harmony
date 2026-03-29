import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { FaInstagram, FaFacebook } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-bg-frost">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-xl p-8 md:p-16 border border-gray-100"
        >
          <div className="text-center mb-12">
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-4">We'd Love to Hear From You</h3>
            <p className="text-gray-600 font-sans">Reach out to us for any queries or to schedule your next visit.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 mb-12">
             <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-bg-frost transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-primary mb-4">
                  <MapPin className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-text-main text-lg mb-2">Clinic Address</h4>
                <p className="text-gray-600 font-sans">12, Harmony Plaza, MG Road,<br/>Your City — 452001</p>
             </div>

             <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-bg-frost transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-primary mb-4">
                  <Phone className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-text-main text-lg mb-2">Phone</h4>
                <p className="text-gray-600 font-sans">+91 98765 43210</p>
             </div>

             <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-bg-frost transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-primary mb-4">
                  <Mail className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-text-main text-lg mb-2">Email</h4>
                <p className="text-gray-600 font-sans break-all">hello@toothharmonydentalclinic.com</p>
             </div>

             <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-bg-frost transition-transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md text-primary mb-4">
                  <Clock className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-text-main text-lg mb-2">Opening Hours</h4>
                <p className="text-gray-600 font-sans">Mon–Sat: 9:00 AM – 7:00 PM<br/>Sunday: By Appointment</p>
             </div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 border-t border-gray-100 pt-8">
             <a href="#" className="w-14 h-14 bg-bg-frost rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md">
               <FaInstagram className="w-6 h-6" />
             </a>
             <a href="#" className="w-14 h-14 bg-bg-frost rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md">
               <FaFacebook className="w-6 h-6" />
             </a>
             <a href="#" className="w-14 h-14 bg-bg-frost rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-md">
               <MessageCircle className="w-6 h-6" />
             </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
