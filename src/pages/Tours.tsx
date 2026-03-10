import { motion } from 'framer-motion';
import { Clock, Tag, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { tours } from '../data/tours';
import SEO from '../components/SEO';

export default function Tours() {
  return (
    <main className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <SEO 
        title="Tour Packages | Sanju Tours Sri Lanka" 
        description="Explore our carefully crafted tour packages in Sri Lanka. From cultural heritage to wildlife safaris and pristine beaches, find your perfect itinerary."
      />
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center mb-20">
        <div className="absolute inset-0">
          <img 
            src="https://i.imgur.com/J8XiMH8.jpg" 
            alt="Sri Lanka Tours" 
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
            Our Tour Packages
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            Discover the perfect itinerary for your Sri Lankan adventure.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-900 mb-4">Explore Our Tours</h2>
          <div className="w-24 h-1 bg-accent-500 mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            From cultural heritage to wildlife safaris and pristine beaches, we have carefully crafted packages to suit every traveler. All our tours can be customized to your preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 transition-transform hover:-translate-y-2 duration-300 flex flex-col"
            >
              <div className="relative h-64">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {tour.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-brand-900 mb-3">{tour.title}</h3>
                
                <div className="flex items-center gap-4 text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-brand-600" />
                    <span className="font-medium">{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag size={16} className="text-brand-600" />
                    <span className="font-medium">{tour.price}</span>
                  </div>
                </div>
                
                <p className="text-slate-600 mb-6 flex-grow">
                  {tour.description}
                </p>
                
                <div className="mb-6">
                  <div className="flex items-start gap-2 text-slate-500">
                    <MapPin size={16} className="text-brand-600 mt-0.5 shrink-0" />
                    <span className="leading-tight">{tour.destinations.join(' • ')}</span>
                  </div>
                </div>
                
                <Link 
                  to={`/tours/${tour.id}`}
                  className="w-full py-3 bg-brand-50 text-brand-700 font-bold rounded-xl hover:bg-brand-600 hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  View Details <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
