import { ArrowRight, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImage from '../assets/sanjutourshomepagehero.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Sanju Tours Sri Lanka"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 hero-gradient" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex-grow flex flex-col justify-start pt-[2vh] md:pt-[5vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
            <span className="block">Discover the Beauty of</span>
            <span className="block text-accent-500 mt-[25vh] sm:mt-[30vh] md:mt-[35vh] lg:mt-[40vh]">Sri Lanka</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-slate-100">
            With <span className="font-bold text-logo-blue-light">Sanju Tours</span> <br />
            A journey to Paradise - Memories with Lifetime
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/tours"
              className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all transform hover:scale-105"
            >
              Explore Tours <ArrowRight size={20} />
            </Link>
            <Link
              to="/plan-trip"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              Plan My Trip
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Quick Info at the bottom */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 mt-12 md:mt-16 lg:mt-[10vh]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-800"
        >
          <a 
            href="https://wa.me/94767436437"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100 md:border-r md:border-slate-100"
          >
            <div className="p-3 bg-brand-50 rounded-lg text-brand-600">
              <Phone size={28} />
            </div>
            <div className="text-left">
              <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">My Tel. / WhatsApp No.</p>
              <p className="font-bold text-xl">+94 76 743 6437</p>
            </div>
          </a>
          <a 
            href="mailto:infosanjutours@gmail.com"
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-slate-100"
          >
            <div className="p-3 bg-brand-50 rounded-lg text-brand-600">
              <Mail size={28} />
            </div>
            <div className="text-left">
              <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Email Address</p>
              <p className="font-bold text-xl break-all">infosanjutours@gmail.com</p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
