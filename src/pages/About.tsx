import { motion } from 'framer-motion';
import { Users, Award, Shield, Heart } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <main className="pt-24 pb-20 bg-white">
      <SEO 
        title="About Sanju Tours | Sri Lanka Travel Experts" 
        description="Learn about Sanju Tours, backed by 17 years of experience in the Sri Lankan tourism industry. We design customized travel experiences tailored just for you."
      />
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center mb-20">
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/d/1tpo7kfGfoEVtQFVFzqZPKZE5D2md-7Ho" 
            alt="Sri Lanka Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            About Sanju Tours
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            Your trusted local partner for authentic Sri Lankan experiences.
          </motion.p>
        </div>
      </section>

      {/* A Message from the Founder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-brand-900 mb-2">A Message from the Founder</h2>
            <div className="w-16 h-1 bg-accent-500 mb-6"></div>
            <h3 className="text-2xl font-bold text-brand-700 mb-1">Ayubowan!</h3>
            <h4 className="text-xl font-bold text-brand-900 mb-6">Welcome to Sanju Tours</h4>
            
            <p className="text-lg font-medium italic text-slate-800 mb-6 border-l-4 border-accent-500 pl-4">
              "Join SANJU TOURS, backed by 17 years of experience in the tourism industry, and explore the breathtaking beauty of Sri Lanka with us."
            </p>
            
            <p className="text-slate-600 mb-4 leading-relaxed">
              We carefully design each journey according to your personal interests, ensuring a truly customized travel experience. Whether you dream of misty tea plantations, golden beaches, or ancient ruins, we craft an itinerary that speaks to your soul, tailored just for you.
            </p>
            
            <p className="text-slate-600 mb-6 leading-relaxed">
              When you travel with us, your safety and comfort are our highest priorities. Throughout your tour, you will gain meaningful insights into Sri Lanka's rich culture, history, and traditions. We go beyond the guidebooks to show you the real Sri Lanka. You will also enjoy the unforgettable flavors of authentic local cuisine, adding a delicious touch to your journey.
            </p>

            <p className="text-lg font-medium italic text-slate-800 border-l-4 border-accent-500 pl-4">
              "Even after you leave Sri Lanka, the beautiful memories created with SANJU TOURS will remain in your heart for a lifetime."
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-2xl overflow-hidden shadow-xl"
          >
            <img 
              src="https://lh3.googleusercontent.com/d/1CQfT323OZ2Q1B38XcwEOEDzUpqBJ5NzF" 
              alt="Sanju Tours Team" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-900 mb-4">Why Travel With Us</h2>
            <div className="w-24 h-1 bg-accent-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Users size={32} />,
                title: "Local Experts",
                desc: "Deep knowledge of Sri Lanka's hidden gems and culture."
              },
              {
                icon: <Shield size={32} />,
                title: "Safe & Secure",
                desc: "Your safety is our top priority throughout the journey."
              },
              {
                icon: <Heart size={32} />,
                title: "Tailor-Made",
                desc: "Customized itineraries to match your personal interests."
              },
              {
                icon: <Award size={32} />,
                title: "Excellence",
                desc: "Consistently rated 5-stars by our wonderful guests."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform"
              >
                <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
