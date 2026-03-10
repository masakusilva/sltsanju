import { ArrowRight, Map, Shield, Heart, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedAndWhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Featured Package */}
          <div>
            <h2 className="text-4xl font-bold text-brand-900 mb-2">Featured Package</h2>
            <div className="w-16 h-1 bg-accent-500 mb-6"></div>
            
            <div className="flex justify-between items-center mb-6">
              <p className="text-slate-600">Our most popular itinerary.</p>
              <Link to="/tours" className="text-brand-600 font-bold flex items-center gap-1 hover:text-brand-700 transition-colors">
                View All <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
              <div className="relative h-64">
                <img 
                  src="https://i.imgur.com/wV11nti.jpeg" 
                  alt="Essence of Sri Lanka" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Culture
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-brand-900 mb-3">Essence of Sri Lanka</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>7 Days</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag size={16} />
                    <span>From $350</span>
                  </div>
                </div>
                <p className="text-slate-600 mb-6 text-base">
                  Experience the cultural triangle and the sacred city of Kandy in this immersive 7-day journey.
                </p>
                <Link 
                  to="/tours/1"
                  className="block text-center w-full py-3 border border-brand-600 text-brand-600 font-bold rounded-lg hover:bg-brand-50 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Why Choose Us? */}
          <div>
            <h2 className="text-4xl font-bold text-brand-900 mb-2">Why Choose Us?</h2>
            <div className="w-16 h-1 bg-accent-500 mb-6"></div>
            <p className="text-slate-600 mb-6">Your trusted local partner.</p>

            <div className="relative rounded-xl overflow-hidden mb-8 shadow-sm">
              <img 
                src="https://copilot.microsoft.com/c/api/conversations/shares/ARCnYQiDhtdoin1SHswTh/preview" 
                alt="Sanju Tours" 
                className="w-full h-auto max-h-[600px] object-contain bg-slate-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-white font-bold text-lg">Sanju & Happy Tours</span>
              </div>
            </div>

            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
              We are not just a travel agency; we are your local friends in Sri Lanka. Our deep 
              understanding of the island's culture, geography, and hidden gems ensures you see the real 
              Sri Lanka, not just the tourist spots.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center">
                  <Map size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Expert Local Knowledge</h4>
                  <p className="text-sm text-slate-600">Our guides are certified and locals who know every corner.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Safe & Secure Travel</h4>
                  <p className="text-sm text-slate-600">Your safety is our priority. 24/7 support throughout your trip.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Tailor-Made Experiences</h4>
                  <p className="text-sm text-slate-600">We customize every itinerary to match your personal interests.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
