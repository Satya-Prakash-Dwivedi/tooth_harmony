import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Stethoscope, Sparkles, HeartPulse, SmilePlus, ShieldCheck, Baby } from 'lucide-react';

const services = [
  {
    icon: <Stethoscope size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'General Dentistry',
    description: 'Routine check-ups, cleanings, and fillings to keep your teeth healthy.',
  },
  {
    icon: <Sparkles size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, confident smile.',
  },
  {
    icon: <HeartPulse size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'Dental Implants',
    description: 'Permanent, natural-looking solutions to replace missing teeth.',
  },
  {
    icon: <SmilePlus size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'Orthodontics & Braces',
    description: 'Straighten your smile with modern braces or Invisalign options.',
  },
  {
    icon: <ShieldCheck size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'Root Canal Therapy',
    description: 'Pain-free root canal procedures with advanced techniques.',
  },
  {
    icon: <Baby size={28} className="text-primary group-hover:text-accent transition-colors duration-500" />,
    title: 'Pediatric Dentistry',
    description: 'Gentle, friendly dental care specially designed for children.',
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold tracking-wide uppercase text-sm mb-3 font-sans"
          >
            What We Offer
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-6"
          >
            Comprehensive dental care tailored to every smile
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-bg-frost hover:bg-primary rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group cursor-pointer"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-500">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-text-main group-hover:text-white mb-3 font-sans transition-colors duration-500">{service.title}</h4>
              <p className="text-gray-600 group-hover:text-white/90 mb-6 leading-relaxed font-sans transition-colors duration-500">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
