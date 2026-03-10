import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Clock, Globe, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/submit-trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send message');
      }
    } catch (error: any) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again later.');
    }
  };

  return (
    <main className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEO 
        title="Contact Sanju Tours | Get in Touch" 
        description="Contact Sanju Tours to plan your perfect Sri Lankan adventure. We are available 24/7 to assist you with tour inquiries, custom itineraries, and airport transfers."
      />
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center mb-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?auto=format&fit=crop&q=80" 
            alt="Contact Us" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            Get in touch with us to plan your perfect Sri Lankan adventure.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Get In Touch</h2>
              <p className="text-slate-600 mb-8">
                Whether you're ready to book your tour or just have a few questions, we'd love to hear from you. Our team is available 24/7 to assist you.
              </p>
            </div>

            <div className="space-y-6">
              <a href="https://wa.me/94767436437" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group hover:bg-slate-100 p-3 -ml-3 rounded-2xl transition-all cursor-pointer">
                <div className="p-3 bg-brand-100 text-brand-700 rounded-xl shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Phone / WhatsApp</p>
                  <p className="text-slate-600 group-hover:text-brand-600 transition-colors">+94 76 743 6437</p>
                </div>
              </a>
              
              <a href="mailto:infosanjutours@gmail.com" className="flex items-start gap-4 group hover:bg-slate-100 p-3 -ml-3 rounded-2xl transition-all cursor-pointer">
                <div className="p-3 bg-brand-100 text-brand-700 rounded-xl shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Email</p>
                  <p className="text-slate-600 group-hover:text-brand-600 transition-colors">infosanjutours@gmail.com</p>
                </div>
              </a>
              
              <a href="https://maps.app.goo.gl/VeGDEQVc3KijZR8aA" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group hover:bg-slate-100 p-3 -ml-3 rounded-2xl transition-all cursor-pointer">
                <div className="p-3 bg-brand-100 text-brand-700 rounded-xl shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Location</p>
                  <p className="text-slate-600 group-hover:text-brand-600 transition-colors">Near Colombo Airport, Minuwangoda, Sri Lanka</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-100 text-brand-700 rounded-xl shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">Business Hours</p>
                  <p className="text-slate-600">24/7 Available for inquiries</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                  <p className="text-slate-600 mb-8">
                    Thank you for contacting Sanju Tours. We have received your message and will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-xl transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h3>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {status === 'error' && (
                      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
                        <AlertCircle className="shrink-0" />
                        <p>{errorMessage}</p>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-bold text-slate-700 uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                        <input
                          type="tel"
                          name="phoneNumber"
                          placeholder="+1 234 567 8900"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-bold text-slate-700 uppercase tracking-wider">Subject</label>
                        <select 
                          name="subject"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all appearance-none bg-slate-50 focus:bg-white"
                        >
                          <option>Tour Inquiry</option>
                          <option>Custom Itinerary</option>
                          <option>Airport Transfer</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-slate-700 uppercase tracking-wider">Message</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your travel plans, dates, number of people, etc..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] shadow-md"
                    >
                      {status === 'loading' ? (
                        <>Sending... <Loader2 className="animate-spin" size={20} /></>
                      ) : (
                        <>Send Message <Send size={20} /></>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-4 rounded-3xl shadow-lg border border-slate-100 h-[450px] flex flex-col"
        >
          <div className="flex justify-between items-center mb-4 px-4 pt-2">
            <h3 className="text-xl font-bold text-slate-900">Our Location</h3>
            <a 
              href="https://maps.app.goo.gl/VeGDEQVc3KijZR8aA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-600 font-bold hover:text-brand-700 text-sm flex items-center gap-1"
            >
              Get Directions <Globe size={16} />
            </a>
          </div>
          <div className="flex-grow w-full rounded-2xl overflow-hidden bg-slate-100">
            <iframe 
              src="https://www.google.com/maps?q=Sanju+Tours,+Sri+Lanka&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Sanju Tours Location"
            ></iframe>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
