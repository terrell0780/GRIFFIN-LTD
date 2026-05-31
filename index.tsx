import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  Phone, 
  Mail, 
  MapPin, 
} from 'lucide-react';

import { BookingModal } from './components/BookingModal';
import { ScrollToTop, TrustBanner } from './components/HelperComponents';
import { TopBar, Header, Hero } from './components/HeroAndNav';
import { TrustSection, Services, Testimonials, FAQ, CTA } from './components/LandingSections';
import { InteractiveServiceAreas } from './components/InteractiveServiceAreas';
import { ChatWidget } from './components/ChatWidget';

const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
          <div className="sm:col-span-2">
            <div className="text-2xl font-bold text-white mb-4 flex flex-col">
              <span className="leading-none">M. GRIFFIN LTD.</span>
              <span className="text-xs font-semibold text-blue-500 tracking-widest mt-1 uppercase">Since 1946</span>
            </div>
            <p className="text-slate-500 mb-6 max-w-md">
              Providing top-quality plumbing, heating, and ventilation services to Victoria, BC for over 75 years.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                <span>Unit #120 - 2333 Government St<br />Victoria, BC V8T 4P4</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <span>Office: <a href="tel:2503825159" className="text-white hover:text-blue-400 font-medium">(250) 382-5159</a></span>
              </li>
              <li className="flex items-center text-slate-500">
                <span className="w-5 h-5 mr-3 flex-shrink-0 flex items-center justify-center font-bold text-blue-500" style={{ fontSize: '10px' }}>FAX</span>
                <span>(250) 382-2515</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <a href="mailto:mgriffinltd@shaw.ca" className="hover:text-white transition-colors">mgriffinltd@shaw.ca</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Plumbing Services</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Heating & HVAC</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Sheet Metal</a></li>
            </ul>
          </div>
        </div>

        <div className="h-80 lg:h-auto min-h-[300px] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-slate-900 flex flex-col relative">
          <iframe 
            width="100%" 
            height="100%" 
            style={{ border: 0, position: 'absolute', inset: 0 }} 
            loading="lazy" 
            allowFullScreen 
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=M.+Griffin+Ltd,+2333+Government+St,+Victoria,+BC&output=embed"
          ></iframe>
        </div>
      </div>
      
      <div className="pt-12 mb-10 border-t border-slate-800 text-sm">
        <h4 className="text-white font-semibold mb-4 text-center sm:text-left">Areas We Serve in Greater Victoria</h4>
        <div className="flex flex-wrap justify-center sm:justify-start gap-2">
          {[
            "Victoria", "Saanich", "Oak Bay", "Esquimalt", 
            "Langford", "Colwood", "View Royal", "Central Saanich", 
            "North Saanich", "Sidney", "Sooke", "Metchosin",
            "Highlands"
          ].map((area) => (
            <span key={area} className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-400 rounded-full text-xs hover:text-slate-200 hover:border-slate-500 transition-colors">
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>&copy; {new Date().getFullYear()} M. Griffin Ltd. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Serving Victoria, British Columbia</p>
      </div>
    </div>
  </footer>
);

const App = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="font-sans text-slate-900 antialiased selection:bg-blue-200 selection:text-blue-900">
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <TopBar />
      <Header onBookClick={() => setIsBookingModalOpen(true)} />
      <main>
        <Hero onBookClick={() => setIsBookingModalOpen(true)} />
        <TrustBanner />
        <TrustSection />
        <Services />
        <Testimonials />
        <FAQ />
        <CTA onBookClick={() => setIsBookingModalOpen(true)} />
        <InteractiveServiceAreas onBookClick={() => setIsBookingModalOpen(true)} />
      </main>
      <Footer />
      <ChatWidget onBookClick={() => setIsBookingModalOpen(true)} />
      <ScrollToTop />
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<React.StrictMode><App /></React.StrictMode>);
}
