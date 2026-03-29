import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Stethoscope, Smile } from 'lucide-react';

const steps = [
  {
    icon: <Calendar className="w-8 h-8 text-white" />,
    title: "Book an Appointment",
    description: "Choose a time that suits you online or by phone.",
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-white" />,
    title: "Visit & Consultation",
    description: "Meet our team, discuss your concerns, get a full dental checkup.",
  },
  {
    icon: <Smile className="w-8 h-8 text-white" />,
    title: "Get Your Perfect Smile",
    description: "Receive your personalized treatment and walk out confident.",
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-4"
          >
            Your Journey to a <span className="text-primary italic">Perfect Smile</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 font-medium font-sans text-lg"
          >
            Simple steps to get started
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1 bg-gray-100 rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              className="h-full bg-accent rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.3 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mb-6 relative z-10">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[360deg]">
                    {step.icon}
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-primary mb-3 font-sans">{step.title}</h4>
                <p className="text-gray-600 font-sans leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
