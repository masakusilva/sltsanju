import { Star, Quote, ThumbsUp, ExternalLink } from 'lucide-react';

export default function TrustedByTravelers() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-900 mb-4">Trusted by Travelers</h2>
          <div className="w-24 h-1 bg-accent-500 mx-auto mb-6"></div>
          <p className="text-slate-600">Read what our guests say about their journey with us.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: TripAdvisor */}
          <div className="flex flex-col h-full">
            {/* TripAdvisor Header */}
            <div className="mb-8">
              <img 
                src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg" 
                alt="Tripadvisor" 
                className="h-10 mb-3"
                referrerPolicy="no-referrer"
              />
              <div className="flex items-center gap-2">
                <div className="flex text-[#00aa6c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-sm text-slate-600 font-medium">Excellent</span>
              </div>
            </div>

            {/* TripAdvisor Reviews */}
            <div className="space-y-6 flex-grow">
              {/* Review 1 */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 relative">
                <Quote className="absolute top-6 right-6 text-slate-100" size={40} />
                <div className="flex text-[#00aa6c] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <h4 className="text-lg font-bold text-brand-900 mb-3 relative z-10">Unforgettable 10 Days</h4>
                <p className="text-slate-600 text-base italic mb-6 relative z-10">
                  "Sanju is not just a driver but a fantastic guide. He showed us hidden waterfalls and the best local food spots. His driving is very safe!"
                </p>
                <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-4">
                  <span className="font-bold text-brand-900">James & Sarah</span>
                  <span className="text-slate-400">October 2024 • United Kingdom</span>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 relative">
                <Quote className="absolute top-6 right-6 text-slate-100" size={40} />
                <div className="flex text-[#00aa6c] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <h4 className="text-lg font-bold text-brand-900 mb-3 relative z-10">Perfect Family Trip</h4>
                <p className="text-slate-600 text-base italic mb-6 relative z-10">
                  "We traveled with our two kids and Sanju was so patient and helpful. The van was always clean and comfortable. Highly recommended for families."
                </p>
                <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-4">
                  <span className="font-bold text-brand-900">Elena Rossi</span>
                  <span className="text-slate-400">September 2024 • Italy</span>
                </div>
              </div>
            </div>

            {/* TripAdvisor Link */}
            <div className="mt-8">
              <a 
                href="https://www.tripadvisor.com/Attraction_Review-g11999643-d12385117-Reviews-Sanju_Tours-Minuwangoda_Western_Province.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#00aa6c] font-bold hover:text-[#008a58] transition-colors"
              >
                Read all reviews on TripAdvisor <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Right Column: Facebook */}
          <div className="flex flex-col h-full">
            {/* Facebook Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#1877F2] rounded-full flex items-center justify-center text-white font-bold text-2xl">
                f
              </div>
              <div>
                <h3 className="text-2xl font-bold text-brand-900">Facebook</h3>
                <div className="flex items-center gap-2">
                  <div className="flex text-[#1877F2]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600 font-medium">5.0 Rating</span>
                </div>
              </div>
            </div>

            {/* Facebook Reviews */}
            <div className="space-y-6 flex-grow">
              {/* Review 1 */}
              <div className="bg-slate-100 rounded-xl p-6 relative">
                <ThumbsUp className="absolute top-6 right-6 text-blue-200" size={24} fill="currentColor" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold shadow-sm">
                    C
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Chathurika Perera</h4>
                    <p className="text-blue-600 text-xs">recommends Sanju Tours</p>
                  </div>
                </div>
                <p className="text-slate-600 text-base italic">
                  "We had an amazing time with Sanju Tours! The vehicle was super comfortable and the driving was very safe. Highly recommended for anyone visiting Sri Lanka."
                </p>
              </div>

              {/* Review 2 */}
              <div className="bg-slate-100 rounded-xl p-6 relative">
                <ThumbsUp className="absolute top-6 right-6 text-blue-200" size={24} fill="currentColor" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold shadow-sm">
                    J
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">John Peterson</h4>
                    <p className="text-blue-600 text-xs">recommends Sanju Tours</p>
                  </div>
                </div>
                <p className="text-slate-600 text-base italic">
                  "Sanju is an excellent guide. He knows all the history and the best places to eat. Thank you for making our Sri Lanka trip so special!"
                </p>
              </div>
            </div>

            {/* Facebook Link */}
            <div className="mt-8">
              <a 
                href="https://web.facebook.com/SRILANKACHAUFFEURS/?_rdc=1&_rdr#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1877F2] font-bold hover:text-[#166fe5] transition-colors"
              >
                Visit Facebook Page <ExternalLink size={16} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
