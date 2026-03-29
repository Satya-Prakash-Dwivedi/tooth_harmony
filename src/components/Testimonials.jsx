import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { text: "I was terrified of dentists all my life. Tooth Harmony changed that completely. The team was so gentle and reassuring!", author: "Priya S.", rating: 5 },
  { text: "Best dental experience I've ever had. Modern equipment, painless procedures, and such a warm atmosphere.", author: "Rahul M.", rating: 5 },
  { text: "My daughter actually looks forward to her dental visits now. The pediatric care here is exceptional.", author: "Anjali K.", rating: 5 },
  { text: "Got my teeth whitened here and the results are amazing. Very professional staff.", author: "Deepak V.", rating: 5 },
  { text: "They explained every step clearly and made sure I was comfortable. Truly patient-first care.", author: "Sneha R.", rating: 5 },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-bg-frost to-primary-light/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="mb-16"
        >
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-4">What Our Patients Say</h3>
          <p className="text-gray-600 font-medium font-sans">Real stories from real smiles</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full px-4"
            >
              <div className="bg-white/80 backdrop-blur-md border border-white p-10 md:p-12 rounded-[2.5rem] shadow-xl inline-block w-full max-w-3xl mx-auto">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                     <Star key={i} className="w-6 h-6 text-accent fill-accent mx-1" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-text-main font-serif italic mb-8 leading-relaxed">
                  "{testimonials[current].text}"
                </p>
                <div className="font-bold text-primary font-sans text-lg">
                  — {testimonials[current].author}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-12 space-x-3 relative z-10">
          {testimonials.map((_, index) => (
            <button 
              key={index} 
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${current === index ? 'w-8 bg-accent' : 'bg-primary/20 hover:bg-primary/40'}`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
