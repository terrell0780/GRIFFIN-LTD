import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Clock, Phone, Menu, X, Award, Star, ShieldCheck, CalendarCheck } from 'lucide-react';

export const TopBar = () => (
  <div className="bg-slate-900 text-slate-300 py-2 px-4 md:px-8 text-sm flex-col md:flex-row justify-between items-center hidden md:flex">
    <div className="flex items-center space-x-6">
      <a href="mailto:mgriffinltd@shaw.ca" className="flex items-center hover:text-white transition-colors">
        <Mail className="w-4 h-4 mr-2" /> mgriffinltd@shaw.ca
      </a>
      <div className="flex items-center">
        <MapPin className="w-4 h-4 mr-2" /> Unit #120 - 2333 Government St, Victoria, BC
      </div>
    </div>
    <div className="flex items-center space-x-2">
      <Clock className="w-4 h-4 mr-1" /> <span>Emergency Services Available</span>
    </div>
  </div>
);

interface HeaderProps {
  onBookClick: () => void;
}

export const Header = ({ onBookClick }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <div className="text-3xl font-extrabold tracking-tight text-blue-900 flex flex-col text-left">
            <span className="leading-none">M. GRIFFIN LTD.</span>
            <span className="text-xs font-semibold text-blue-600 tracking-widest mt-1 uppercase">Since 1946</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About Us</a>
          <a href="#services" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Services</a>
          <a href="#reviews" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Reviews</a>
          <button onClick={onBookClick} className="flex items-center text-blue-600 border border-blue-200 bg-blue-50 px-6 py-2.5 rounded-full font-semibold hover:bg-blue-100 transition-all shadow-sm transform hover:-translate-y-0.5 pointer-events-auto">
            Book Now
          </button>
          <a href="tel:2503825159" className="flex items-center bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5">
            <Phone className="w-4 h-4 mr-2" />
            (250) 382-5159
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation menu">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 flex flex-col p-4 space-y-4">
          <a onClick={() => setMobileMenuOpen(false)} href="#about" className="text-slate-750 font-medium p-2 text-left">About Us</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#services" className="text-slate-750 font-medium p-2 text-left">Services</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#reviews" className="text-slate-750 font-medium p-2 text-left">Reviews</a>
          <div className="flex flex-col gap-2 pt-2">
            <button onClick={() => { setMobileMenuOpen(false); onBookClick(); }} className="flex justify-center items-center text-blue-600 border border-blue-200 bg-blue-50 px-4 py-3 rounded-lg font-semibold w-full">
              Book Now
            </button>
            <a onClick={() => setMobileMenuOpen(false)} href="tel:2503825159" className="flex justify-center items-center bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold w-full">
              <Phone className="w-5 h-5 mr-2" /> (250) 382-5159
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

interface HeroProps {
  onBookClick: () => void;
}

export const Hero = ({ onBookClick }: HeroProps) => (
  <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
    <div className="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop" 
        alt="Plumbing work background" 
        className="w-full h-full object-cover animate-fade-in"
      />
      <div className="absolute inset-0 bg-slate-900/75 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-full">
      <div className="max-w-2xl text-white text-left">
        <div className="inline-flex items-center space-x-2 bg-blue-600/20 text-blue-200 border border-blue-500/30 px-3 py-1 rounded-full text-sm font-medium mb-6">
          <Award className="w-4 h-4 text-blue-400" />
          <span>Serving Victoria, BC Since 1946</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Victoria's Trusted <span className="text-blue-400">Plumbing & Heating</span> Experts
        </h1>
        <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl leading-relaxed">
          Top-rated, fully licensed plumbers, gas fitters, and sheet metal fabricators dedicated to quality workmanship for over 75 years.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={onBookClick} className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg hover:shadow-blue-500/25">
             <CalendarCheck className="w-5 h-5 mr-2" />
             Book Online
          </button>
          <a href="tel:2503825159" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all">
            <Phone className="w-5 h-5 mr-2" />
            (250) 382-5159
          </a>
        </div>
        
        <div className="mt-10 flex items-center space-x-6 text-sm font-medium text-slate-300">
          <div className="flex items-center">
            <div className="flex text-yellow-400 mr-2">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            5-Star Service
          </div>
          <div className="flex items-center border-l border-slate-600 pl-6">
            <ShieldCheck className="w-5 h-5 mr-2 text-blue-400" />
            Licensed & Insured
          </div>
        </div>
      </div>
    </div>
  </section>
);
