import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const isHomePage = location.pathname === '/';
  const navIsSolid = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Check on mount and route change
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Tours', 
      href: '/tours',
      dropdown: [
        { name: 'All Tours', href: '/tours' },
        { name: 'Destinations', href: '/destinations' },
        { name: 'Plan Trip', href: '/plan-trip' }
      ]
    },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        navIsSolid ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden p-1 shadow-sm">
                <img 
                  src="https://lh3.googleusercontent.com/d/1hdpL7I7TZhENJxLOcdULZXopgypUhWWY" 
                  alt="Sanju Tours Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className={cn(
                "font-sans font-bold text-xl tracking-wide hidden sm:block uppercase",
                navIsSolid ? "text-logo-blue" : "text-white"
              )}>
                Sanju Tours
              </span>
            </Link>

            {/* Contact Info (Desktop Only) */}
            <div className={cn(
              "hidden lg:flex items-center gap-6 font-medium",
              navIsSolid ? "text-slate-600" : "text-white/90"
            )}>
              <a href="tel:+94767436437" className="flex items-center gap-2 hover:text-brand-500 transition-colors">
                <Phone size={16} />
                <span>+94 76 743 6437</span>
              </a>
              <a href="mailto:infosanjutours@gmail.com" className="flex items-center gap-2 hover:text-brand-500 transition-colors">
                <Mail size={16} />
                <span>infosanjutours@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.name} className="relative group">
                  <Link
                    to={link.href}
                    className={cn(
                      'font-medium transition-colors hover:text-brand-500 flex items-center gap-1 py-4',
                      navIsSolid ? 'text-slate-700' : 'text-white'
                    )}
                  >
                    {link.name} <ChevronDown size={14} />
                  </Link>
                  <div className="absolute left-0 top-full w-48 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden flex flex-col">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="px-4 py-3 text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'font-medium transition-colors hover:text-brand-500 py-4',
                    navIsSolid ? 'text-slate-700' : 'text-white'
                  )}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'p-2 rounded-md',
                navIsSolid ? 'text-slate-700' : 'text-white'
              )}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <div className="space-y-1">
                    <Link
                      to={link.href}
                      className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    <div className="pl-4 space-y-1 border-l-2 border-slate-100 ml-4">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="block px-3 py-2 text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-slate-50 rounded-md"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50 rounded-md"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 pb-2 border-t border-slate-100 mt-4">
              <a href="tel:+94767436437" className="flex items-center px-3 py-2 text-slate-600 hover:text-brand-600 transition-colors">
                <Phone size={18} className="mr-2" />
                <span>+94 76 743 6437</span>
              </a>
              <a href="mailto:infosanjutours@gmail.com" className="flex items-center px-3 py-2 text-slate-600 hover:text-brand-600 transition-colors">
                <Mail size={18} className="mr-2" />
                <span>infosanjutours@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
