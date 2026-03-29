import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, Calendar as CalendarIcon } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import 'react-day-picker/style.css';

const BookingForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: null,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleServiceSelect = (service) => {
    setFormData({ ...formData, service });
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.service) {
      alert("Please select a service.");
      return;
    }
    if (!formData.date) {
      alert("Please select a preferred date.");
      return;
    }
    
    // Construct email payload
    const emailData = {
      sender: { name: "Tooth Harmony Website", email: import.meta.env.VITE_SENDER_EMAIL },
      to: [{ email: import.meta.env.VITE_OWNER_EMAIL, name: "Clinic Owner" }],
      subject: `New Appointment Request from ${formData.name}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #0D7377;">New Appointment Request</h2>
          <p>Hello,</p>
          <p>You have received a new appointment request from your website. Here are the details:</p>
          <ul>
            <li><strong>Patient Name:</strong> ${formData.name}</li>
            <li><strong>Phone Number:</strong> ${formData.phone}</li>
            <li><strong>Requested Service:</strong> ${formData.service}</li>
            <li><strong>Preferred Date:</strong> ${formData.date ? format(formData.date, 'PPPP') : ''}</li>
          </ul>
          ${formData.message ? `<p><strong>Additional Message:</strong><br/>${formData.message}</p>` : ''}
          <p>Please reach out to the patient to confirm their appointment.</p>
          <p>Best regards,<br/>Tooth Harmony Automated System</p>
        </div>
      `
    };

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': import.meta.env.VITE_BREVO_API_KEY,
          'content-type': 'application/json'
        },
        body: JSON.stringify(emailData)
      });
      
      const responseData = await response.json().catch(() => "No JSON response body");
      console.log("Brevo API Response Status:", response.status);
      console.log("Brevo API Response Data:", responseData);
      
      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setFormData({ name: '', phone: '', service: '', date: null, message: '' });
      } else {
        console.error("Failed to send email");
        alert("Failed to send your request. Please check API configuration or try calling us directly.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Error sending your request. Please try calling us directly.");
    }
  };

  const inputClasses = "block w-full px-4 pt-6 pb-2 text-text-main bg-white border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all peer";
  const labelClasses = "absolute text-gray-500 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-primary font-sans";

  return (
    <section id="book" className="py-24 bg-gradient-to-br from-primary to-[#0f1f37] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent opacity-10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white font-bold mb-4">Ready for Your Best Smile?</h2>
            <p className="text-primary-light font-medium text-lg font-sans">Book your appointment in seconds</p>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 50 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl relative"
          >
            <AnimatePresence>
              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-primary mb-2">Thank you!</h3>
                  <p className="text-gray-600 text-lg font-sans">We've received your request and will confirm your appointment shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="relative">
                  <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className={inputClasses} placeholder=" " />
                  <label htmlFor="name" className={labelClasses}>Full Name</label>
                </div>

                <div className="relative">
                  <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className={inputClasses} placeholder=" " />
                  <label htmlFor="phone" className={labelClasses}>Phone Number</label>
                </div>

                <div className="relative">
                  <div 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`${inputClasses} cursor-pointer min-h-[60px] flex items-center border-[1.5px] border-gray-100 hover:border-gray-200 bg-white`}
                  >
                    <span className={`block truncate mt-1 ${!formData.service ? 'opacity-0' : 'opacity-100 text-text-main font-semibold'}`}>
                      {formData.service || '_'}
                    </span>
                  </div>
                  <label className={`absolute text-gray-500 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 font-sans pointer-events-none transition-all ${!formData.service && !isDropdownOpen ? 'scale-100 translate-y-0 text-base' : 'text-primary font-medium'}`}>
                    Select Service
                  </label>
                  <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-5 h-5 mt-1 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-primary' : ''}`} />

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden py-3"
                      >
                        {['General Dentistry', 'Teeth Whitening', 'Dental Implants', 'Orthodontics & Braces', 'Root Canal Therapy', 'Pediatric Dentistry'].map((service) => (
                          <div 
                            key={service}
                            onClick={() => handleServiceSelect(service)}
                            className="px-6 py-3 hover:bg-primary-light/30 cursor-pointer text-gray-700 hover:text-primary transition-all font-medium flex items-center justify-between group"
                          >
                            <span className="group-hover:translate-x-1 transition-transform">{service}</span>
                            {formData.service === service && <CheckCircle2 className="w-5 h-5 text-accent" />}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <div 
                    onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                    className={`${inputClasses} cursor-pointer min-h-[60px] flex items-center border-[1.5px] border-gray-100 hover:border-gray-200 bg-white`}
                  >
                    <span className={`block truncate mt-1 ${!formData.date ? 'opacity-0' : 'opacity-100 text-text-main font-semibold'}`}>
                      {formData.date ? format(formData.date, 'PPP') : '_'}
                    </span>
                  </div>
                  <label className={`absolute text-gray-500 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 font-sans pointer-events-none transition-all ${!formData.date && !isDatePickerOpen ? 'scale-100 translate-y-0 text-base' : 'text-primary font-medium'}`}>
                    Preferred Date (e.g. {format(new Date(), 'dd/MM/yyyy')})
                  </label>
                  <CalendarIcon className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-5 h-5 mt-1 transition-colors duration-300 ${isDatePickerOpen ? 'text-primary' : 'text-gray-400'}`} />

                  <AnimatePresence>
                    {isDatePickerOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden p-4 right-0 md:-left-16 origin-top"
                      >
                        <DayPicker
                          mode="single"
                          selected={formData.date}
                          onSelect={(date) => {
                            if (date) {
                              setFormData({ ...formData, date });
                              setIsDatePickerOpen(false);
                            }
                          }}
                          disabled={[{ before: new Date() }]}
                          modifiersClassNames={{
                            selected: "bg-primary text-white hover:bg-primary font-bold shadow-md",
                            today: "font-bold text-accent"
                          }}
                          className="!m-0 p-2 font-sans"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
              
              <div className="relative text-left">
                <textarea name="message" id="message" rows="4" value={formData.message} onChange={handleChange} className={inputClasses} placeholder=" "></textarea>
                <label htmlFor="message" className={labelClasses}>Message (Optional)</label>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-accent/20"
              >
                Book Appointment
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
