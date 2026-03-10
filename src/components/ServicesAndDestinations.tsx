import { ArrowRight, Plane, Map, Building2, Car } from 'lucide-react';
import { Link } from 'react-router-dom';
import sigiriyaImage from '../assets/sigiriya.png';

export default function ServicesAndDestinations() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Our Services */}
          <div>
            <h2 className="text-4xl font-bold text-brand-900 mb-2">Our Services</h2>
            <div className="w-16 h-1 bg-accent-500 mb-6"></div>
            <p className="text-slate-600 mb-8">Comprehensive travel solutions for a seamless journey.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Service 1 */}
              <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-accent-500 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                  <Plane size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Airport Transfers</h3>
                <p className="text-base text-slate-600">
                  Reliable and comfortable pickup and drop-off services to and from Bandaranaike International Airport.
                </p>
              </div>

              {/* Service 2 */}
              <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-accent-500 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                  <Map size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Private Guided Tours</h3>
                <p className="text-base text-slate-600">
                  Explore Sri Lanka with our knowledgeable, English-speaking certified guides.
                </p>
              </div>

              {/* Service 3 */}
              <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-accent-500 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                  <Building2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Hotel Booking</h3>
                <p className="text-base text-slate-600">
                  We partner with the best hotels, resorts, and villas to get you exclusive rates.
                </p>
              </div>

              {/* Service 4 */}
              <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-accent-500 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center mb-4">
                  <Car size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-2">Chauffeur Services</h3>
                <p className="text-base text-slate-600">
                  Rent a luxury vehicle with a professional driver for your entire stay.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Popular Destinations */}
          <div>
            <h2 className="text-4xl font-bold text-brand-900 mb-2">Popular Destinations</h2>
            <div className="w-16 h-1 bg-accent-500 mb-6"></div>
            
            <div className="flex justify-between items-center mb-8">
              <p className="text-slate-600">Explore the must-visit places in Sri Lanka.</p>
              <Link to="/destinations" className="text-brand-600 font-bold flex items-center gap-1 hover:text-brand-700 transition-colors">
                See All <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Destination 1 */}
              <Link to="/destinations" className="relative h-48 rounded-xl overflow-hidden group cursor-pointer block">
                <img 
                  src={sigiriyaImage} 
                  alt="Sigiriya" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-xl">Sigiriya</span>
                </div>
              </Link>

              {/* Destination 2 */}
              <Link to="/destinations" className="relative h-48 rounded-xl overflow-hidden group cursor-pointer block">
                <img 
                  src="https://images.unsplash.com/photo-1625736300986-6e533819204e?auto=format&fit=crop&q=80" 
                  alt="Kandy" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-xl">Kandy</span>
                </div>
              </Link>

              {/* Destination 3 */}
              <Link to="/destinations" className="relative h-48 rounded-xl overflow-hidden group cursor-pointer block">
                <img 
                  src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80" 
                  alt="Nuwara Eliya" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-xl">Nuwara Eliya</span>
                </div>
              </Link>

              {/* Destination 4 */}
              <Link to="/destinations" className="relative h-48 rounded-xl overflow-hidden group cursor-pointer block">
                <img 
                  src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&q=80" 
                  alt="Ella" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-xl">Ella</span>
                </div>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
