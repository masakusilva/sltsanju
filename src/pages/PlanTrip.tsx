import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Map, Calendar, Users, Hotel, Car, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';

export default function PlanTrip() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const destinations = [
    'Colombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala National Park', 
    'Sigiriya', 'Galle', 'Mirissa', 'Trincomalee', 'Anuradhapura',
    'Polonnaruwa', 'Dambulla', 'Udawalawe', 'Arugam Bay', 'Bentota'
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());
    
    // Handle multiple checkboxes for destinations
    data.destinations = formData.getAll('destinations');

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
        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit inquiry');
      }
    } catch (error: any) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please try again later.');
    }
  };

  return (
    <main className="pt-20 pb-20 bg-slate-50 min-h-screen">
      <SEO 
        title="Plan Your Sri Lanka Trip | Sanju Tours" 
        description="Tell us about your dream Sri Lankan vacation, and our experts will craft the perfect custom itinerary just for you."
      />
      {/* Hero Section */}
      <div className="bg-brand-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1546708973-c339543602f5?auto=format&fit=crop&q=80" 
            alt="Sri Lanka Map" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Plan Your Custom Trip</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Tell us about your dream Sri Lankan vacation, and our experts will craft the perfect itinerary just for you.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-slate-100"
        >
          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Inquiry Received!</h2>
              <p className="text-lg text-slate-600 max-w-md mx-auto mb-8">
                Thank you for choosing Sanju Tours. We have received your inquiry and will get back to you with a customized itinerary within 24 hours.
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-xl transition-all"
              >
                Plan Another Trip
              </button>
            </div>
          ) : (
            <form className="space-y-8" onSubmit={handleSubmit}>
              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3">
                  <AlertCircle className="shrink-0" />
                  <p>{errorMessage}</p>
                </div>
              )}
              
              {/* Personal Details */}
            <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-6 flex items-center gap-2">
                <Users className="text-accent-500" /> Personal Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Phone / WhatsApp</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Country of Origin</label>
                  <input 
                    type="text" 
                    name="country"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="e.g. United Kingdom"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Trip Details */}
            <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-6 flex items-center gap-2">
                <Calendar className="text-accent-500" /> Trip Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Arrival Date</label>
                  <input 
                    type="date" 
                    name="arrivalDate"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Departure Date</label>
                  <input 
                    type="date" 
                    name="departureDate"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Number of Adults</label>
                  <input 
                    type="number" 
                    name="adults"
                    min="1"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="2"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-2">Number of Children (Under 12)</label>
                  <input 
                    type="number" 
                    name="children"
                    min="0"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Preferences */}
            <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-6 flex items-center gap-2">
                <Hotel className="text-accent-500" /> Preferences
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Hotel size={16} /> Accommodation Type
                  </label>
                  <select name="accommodation" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all bg-white">
                    <option value="">Select preference...</option>
                    <option value="budget">Budget / Guesthouses</option>
                    <option value="standard">Standard (3 Star)</option>
                    <option value="luxury">Luxury (4-5 Star / Boutique)</option>
                    <option value="mixed">Mixed</option>
                    <option value="own">I will book my own accommodation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                    <Car size={16} /> Vehicle Preference
                  </label>
                  <select name="vehicle" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all bg-white">
                    <option value="">Select preference...</option>
                    <option value="car">Car (1-3 pax)</option>
                    <option value="van">Micro Van (4-6 pax)</option>
                    <option value="minicoach">Mini Coach (7-15 pax)</option>
                    <option value="coach">Large Coach (16+ pax)</option>
                  </select>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Destinations */}
            <div>
              <h2 className="text-2xl font-bold text-brand-900 mb-6 flex items-center gap-2">
                <Map className="text-accent-500" /> Places You Want to Visit
              </h2>
              <p className="text-slate-500 mb-4">Select the destinations you are most interested in visiting.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {destinations.map((dest) => (
                  <label key={dest} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      name="destinations"
                      value={dest}
                      className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                    />
                    <span className="text-slate-700 group-hover:text-brand-600 transition-colors">{dest}</span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Additional Info */}
            <div>
              <label className="block font-medium text-slate-700 mb-2">Special Requirements / Message</label>
              <textarea 
                name="message"
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-none"
                placeholder="Tell us about any specific interests (e.g., wildlife, culture, beaches), dietary requirements, or special occasions you're celebrating..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] shadow-md text-lg"
              >
                {status === 'loading' ? (
                  <>Processing... <Loader2 className="animate-spin" size={20} /></>
                ) : (
                  <>Submit Trip Request <Send size={20} /></>
                )}
              </button>
              <p className="text-center text-slate-500 mt-4">
                We will get back to you within 24 hours with a customized itinerary and quote.
              </p>
            </div>

          </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
