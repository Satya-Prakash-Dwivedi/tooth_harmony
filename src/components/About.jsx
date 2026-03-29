import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, UserRound } from 'lucide-react';

const About = () => {
  const credentials = [
    "5+ Years of Clinical Experience",
    "Specialist in Cosmetic Dentistry",
    "Certified Implantologist",
    "Member of Indian Dental Association"
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Image Placeholder */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-md lg:max-w-full"
            >
               <div className="aspect-[3/4] rounded-[2.5rem] bg-gradient-to-tr from-primary to-secondary p-2 shadow-2xl transform -rotate-2">
                 <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center">
                      <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <UserRound className="w-16 h-16 text-primary/60" />
                      </div>
                      <p className="text-gray-400 font-medium">Dr. Kavita Sharma Photo</p>
                    </div>
                    {/* Overlay text on hover */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                       <p className="text-white font-bold text-xl font-serif">Dr. Kavita Sharma</p>
                       <p className="text-white/90 text-sm font-sans">Lead Dentist</p>
                    </div>
                 </div>
               </div>
               
               {/* Decorative blob */}
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full filter blur-2xl -z-10"></div>
            </motion.div>

            {/* Right Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
               <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Meet Our Lead Dentist</h2>
               <h3 className="text-4xl md:text-5xl font-serif text-text-main font-bold mb-2">Dr. Kavita Sharma</h3>
               <p className="text-accent font-semibold text-lg mb-6 tracking-wide font-sans">BDS, MDS — Cosmetic & Restorative Dentistry</p>
               
               <p className="text-gray-600 mb-8 leading-relaxed font-sans text-lg">
                 With over 5 years of experience, Dr. Kavita Sharma has transformed thousands of smiles across the region. Her philosophy is simple — every patient deserves a calm, dignified, and pain-free dental experience. She combines cutting-edge techniques with a genuinely caring approach.
               </p>

               <div className="space-y-4 mb-10">
                 {credentials.map((cred, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="text-primary w-5 h-5 flex-shrink-0" />
                      <span className="font-medium text-gray-700 font-sans">{cred}</span>
                   </div>
                 ))}
               </div>

               <a href="#contact" className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-semibold transition-all">
                 Meet the Team
               </a>
            </motion.div>

         </div>
      </div>
    </section>
  );
};

export default About;
