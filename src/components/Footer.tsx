import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

// TikTok icon since it's not in lucide-react by default
function TikTokIcon({ size = 24, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#14532d] text-white pt-20 pb-10 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Social */}
          <div className="space-y-6 flex flex-col items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center overflow-hidden p-1.5 shadow-sm">
                <img 
                  src="https://lh3.googleusercontent.com/d/1hdpL7I7TZhENJxLOcdULZXopgypUhWWY" 
                  alt="Sanju Tours Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-sans font-bold text-xl tracking-wide uppercase">
                Sanju Tours
              </span>
            </Link>
            <p className="text-white/80 text-base leading-relaxed max-w-xs">
              Friendly Local Driver-Guide with 17+ Years of Experience, Ensuring Safe, Comfortable & Unforgettable Journeys.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a href="https://web.facebook.com/SRILANKACHAUFFEURS/?_rdc=1&_rdr#" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://www.instagram.com/accounts/login/?next=%2Fbestdriversrilanka&source=omni_redirect" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://www.tiktok.com/@sanju.tours?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <TikTokIcon size={16} />
              </a>
              <a href="https://x.com/sanjutours" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Twitter size={16} />
              </a>
              <a href="https://youtube.com/@srilankandrivers1094/videos" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center">
            <h4 className="font-bold text-xl mb-6">Quick Links</h4>
            <div className="w-12 h-0.5 bg-white/20 mb-6 -mt-4 mx-auto"></div>
            <ul className="space-y-3 text-white/80 text-base">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Tours</Link></li>
              <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
              <li><Link to="/plan-trip" className="hover:text-white transition-colors">Plan Trip</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><a href="https://chauffeurdetaxiausrilanka.blogspot.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Travel Blog</a></li>
              <li><Link to="/#admin" className="hover:text-white transition-colors">Admin Login</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col items-center">
            <h4 className="font-bold text-xl mb-6">Contact Info</h4>
            <div className="w-12 h-0.5 bg-white/20 mb-6 -mt-4 mx-auto"></div>
            <ul className="space-y-4 text-white/80 text-base">
              <li>
                <a href="tel:+94767436437" className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                  <Phone size={18} className="text-[#F59E0B] flex-shrink-0" />
                  <span>+94 76 743 6437</span>
                </a>
              </li>
              <li>
                <a href="mailto:infosanjutours@gmail.com" className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                  <Mail size={18} className="text-[#F59E0B] flex-shrink-0" />
                  <span>infosanjutours@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/VeGDEQVc3KijZR8aA" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 hover:text-white transition-colors text-center">
                  <MapPin size={18} className="text-[#F59E0B] flex-shrink-0" />
                  <span className="max-w-[200px]">Near Colombo Airport, Minuwangoda, Sri Lanka</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col items-center">
            <h4 className="font-bold text-xl mb-6">Newsletter</h4>
            <div className="w-12 h-0.5 bg-white/20 mb-6 -mt-4 mx-auto"></div>
            <p className="text-white/80 text-base mb-4">Subscribe for travel tips and exclusive offers.</p>
            <form className="flex flex-col gap-3 w-full max-w-xs">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/10 border border-white/20 rounded px-4 py-2.5 text-base focus:outline-none focus:border-white/50 text-white placeholder:text-white/50 text-center"
              />
              <button className="bg-[#F59E0B] hover:bg-[#d97706] text-slate-900 font-bold px-4 py-2.5 rounded transition-colors text-base">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-xs">
            © {new Date().getFullYear()} Sanju Tours. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/60 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <button
            onClick={scrollToTop}
            className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
