import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Tag, MapPin, Check, ArrowLeft, Calendar, Shield, Map } from 'lucide-react';
import { tours } from '../data/tours';

export default function TourDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const tour = tours.find(t => t.id === Number(id));

  if (!tour) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold text-brand-900 mb-4">Tour Not Found</h1>
        <p className="text-slate-600 mb-8">The tour you are looking for does not exist or has been removed.</p>
        <button 
          onClick={() => navigate('/tours')}
          className="bg-brand-600 text-white px-6 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={20} /> Back to All Tours
        </button>
      </div>
    );
  }

  return (
    <main className="pt-20 bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end pb-16">
        <div className="absolute inset-0">
          <img 
            src={tour.image} 
            alt={tour.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Link to="/tours" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors font-medium">
            <ArrowLeft size={20} /> Back to Tours
          </Link>
          
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {tour.category}
            </span>
            <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Clock size={14} /> {tour.duration}
            </span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            {tour.title}
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-2 text-white/90 text-lg"
          >
            <MapPin size={20} className="text-accent-400" />
            <span>{tour.destinations.join(' • ')}</span>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview */}
            <section>
              <h2 className="text-3xl font-bold text-brand-900 mb-6">Tour Overview</h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                {tour.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4">
                    <Clock size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Duration</h4>
                  <p className="text-slate-600">{tour.duration}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4">
                    <Map size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Destinations</h4>
                  <p className="text-slate-600">{tour.destinations.length} Locations</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4">
                    <Shield size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Tour Type</h4>
                  <p className="text-slate-600">Private Guided</p>
                </div>
              </div>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-3xl font-bold text-brand-900 mb-6">Tour Highlights</h2>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 bg-accent-100 text-accent-600 rounded-full p-1 flex-shrink-0">
                        <Check size={16} />
                      </div>
                      <span className="text-slate-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Itinerary */}
            <section>
              <h2 className="text-3xl font-bold text-brand-900 mb-6">Itinerary</h2>
              <div className="space-y-6">
                {tour.itinerary.map((day, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                        {day.day}
                      </div>
                      {index !== tour.itinerary.length - 1 && (
                        <div className="w-0.5 h-full bg-slate-200 mt-4"></div>
                      )}
                    </div>
                    <div className="pb-4">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Day {day.day}: {day.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Right Column: Sidebar / Booking */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
              <div className="mb-6 pb-6 border-b border-slate-100">
                <p className="text-slate-500 uppercase tracking-wider font-bold mb-2">Starting from</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-brand-600">{tour.price.replace('From ', '')}</span>
                  <span className="text-slate-500 mb-1">/ person</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-slate-700">
                  <Calendar className="text-brand-500" size={20} />
                  <span>Flexible Dates</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <Shield className="text-brand-500" size={20} />
                  <span>No hidden fees</span>
                </div>
              </div>

              <Link 
                to="/contact" 
                className="w-full block text-center bg-brand-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
              >
                Inquire Now
              </Link>
              
              <p className="text-center text-slate-500 mt-4">
                Need a custom itinerary? We can tailor this tour to your preferences.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
