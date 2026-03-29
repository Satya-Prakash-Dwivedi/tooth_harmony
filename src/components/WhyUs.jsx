import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const CountUp = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const endValue = parseInt(end, 10);
      if (start === endValue) return;
      const duration = 2000;
      const totalSteps = Math.min(endValue, 60); 
      const increment = Math.ceil(endValue / totalSteps);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= endValue) {
          setCount(endValue);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, duration / totalSteps);
      
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const WhyUs = () => {
  const points = [
    "State-of-the-art equipment",
    "Experienced & certified dental team",
    "Relaxing, anxiety-free environment",
    "Flexible appointment scheduling",
    "Affordable treatment plans",
    "Child-friendly and family care"
  ];

  return (
    <section id="why-us" className="py-24 bg-primary-light/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">
              Why Choose Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-8 leading-tight">
              Why Patients Trust <span className="text-primary italic">Tooth Harmony</span>
            </h3>

            <div className="space-y-4 mb-10">
              {points.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle2 className="text-accent w-6 h-6 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">{point}</span>
                </motion.div>
              ))}
            </div>
            
            <a href="#book" className="inline-block bg-primary hover:bg-[#0a5c5f] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              Book Your Consultation
            </a>
          </motion.div>

          {/* Right Content / Stats */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Circular decorative layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              
              <div className="bg-white p-8 rounded-[2rem] shadow-xl border-t-4 border-accent transform sm:translate-y-12 transition-transform hover:-translate-y-2 duration-300">
                <div className="text-4xl font-serif font-bold text-primary mb-2">
                  <CountUp end="2000" suffix="+" />
                </div>
                <p className="text-gray-600 font-medium">Smiles Transformed</p>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-xl border-t-4 border-primary transition-transform hover:-translate-y-2 duration-300">
                <div className="text-4xl font-serif font-bold text-accent mb-2">
                  <CountUp end="98" suffix="%" />
                </div>
                <p className="text-gray-600 font-medium">Patient Satisfaction</p>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-xl border-t-4 border-secondary sm:col-span-2 sm:w-2/3 sm:mx-auto transform sm:translate-y-6 transition-transform hover:-translate-y-2 duration-300">
                <div className="text-4xl font-serif font-bold text-primary mb-2">
                  <CountUp end="5" suffix="+" />
                </div>
                <p className="text-gray-600 font-medium">Years of Excellence</p>
              </div>

            </div>

            {/* Blob behind */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary opacity-30 rounded-full blur-3xl -z-10"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
