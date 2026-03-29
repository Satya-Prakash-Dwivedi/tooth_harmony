import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star, Shield, Award, SmilePlus, Stethoscope, PlayCircle } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-bg-frost to-primary-light">
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-secondary opacity-40 rounded-full mix-blend-multiply filter blur-2xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-primary opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-float-delayed"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-primary/20 backdrop-blur-sm mb-6 shadow-sm">
              <Star className="text-accent w-4 h-4 fill-accent" />
              <span className="text-sm font-medium text-primary">India's Top Rated Dental Clinic</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-text-main leading-[1.1] mb-6">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent italic pr-2">Perfect Smile</span><br /> Starts Here
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-gray-700 mb-8 max-w-lg leading-relaxed font-sans">
              Compassionate, modern dental care designed around you. Book your visit today and experience dentistry done differently.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <a href="#book" className="flex justify-center items-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <Calendar size={20} />
                Book an Appointment
              </a>
              <a href="#services" className="flex justify-center items-center gap-2 bg-white/80 hover:bg-white text-primary border-2 border-primary/20 hover:border-primary px-8 py-4 rounded-full font-semibold transition-all">
                Explore Services
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image/Graphic area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-[4/5] w-full max-w-md mx-auto xl:max-w-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[3rem] transform rotate-3 scale-105 opacity-20 animate-pulse"></div>
              
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[6px] border-white flex items-center justify-center min-h-[400px] group">
                 <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10 transition-opacity duration-700 group-hover:opacity-0 pointer-events-none"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10 pointer-events-none"></div>
                 <img src="/hero-bg.png" alt="Modern Dental Clinic" className="absolute inset-0 w-full h-full object-cover object-center transform transition-transform duration-1000 group-hover:scale-105" />
                 
                 {/* Floating Play Button overlay for extra premium feel */}
                 <motion.div
                   whileHover={{ scale: 1.1 }}
                   whileTap={{ scale: 0.95 }} 
                   className="relative z-20 w-20 h-20 bg-white/90 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center cursor-pointer text-primary hover:text-accent transition-colors border border-white/50"
                 >
                   <PlayCircle className="w-10 h-10" strokeWidth={1.5} />
                 </motion.div>
              </div>

              {/* Floating Stat Badges */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -left-6 md:-left-12 top-1/4 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float"
              >
                <div className="bg-primary/10 p-2.5 rounded-full">
                  <Award className="text-primary w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg leading-tight font-sans">5+ Years</p>
                  <p className="text-xs text-gray-600 font-medium">Experience</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -right-4 md:-right-10 bottom-1/4 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float-delayed"
              >
                <div className="bg-accent/10 p-2.5 rounded-full">
                  <Shield className="text-accent w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg leading-tight font-sans">100%</p>
                  <p className="text-xs text-gray-600 font-medium">Painless</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
