import React, { useState, useEffect, useRef } from 'react';
import { ChevronUp, Award, ShieldCheck, Flame } from 'lucide-react';

// Subtle scroll-reveal animation handler employing IntersectionObserver
export const ScrollReveal = ({ children }: { children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-98'
      }`}
    >
      {children}
    </div>
  );
};

// Fixed scroll-to-top button appearing when the user scrolls down more than 500px
export const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-[26px] right-28 z-40 p-3.5 bg-white hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-600 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center animate-in fade-in zoom-in-75 duration-205"
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-5 h-5 stroke-[2.5]" />
    </button>
  );
};

// Credibility credentials strip displaying official local partner standards
export const TrustBanner = () => {
  return (
    <div className="bg-slate-50 border-y border-slate-200/80 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          {/* BBB Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-4 pb-6 md:pb-0">
            <div className="w-14 h-14 bg-white rounded-xl border border-blue-200 flex items-center justify-center shadow-sm flex-shrink-0">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
            <div className="mt-3 sm:mt-0 text-center sm:text-left">
              <div className="font-extrabold text-slate-900 flex items-center justify-center sm:justify-start space-x-1">
                <span className="text-blue-950 font-sans tracking-tight text-lg">BBB</span>
                <span className="text-emerald-500 text-xs px-1.5 py-0.5 bg-emerald-50 border border-emerald-250 rounded font-bold uppercase">A+ Rating</span>
              </div>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Accredited Local Business</p>
            </div>
          </div>

          {/* WorkSafeBC Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-4 py-6 md:py-0 md:px-6">
            <div className="w-14 h-14 bg-white rounded-xl border border-orange-200 flex items-center justify-center shadow-sm flex-shrink-0">
              <ShieldCheck className="w-8 h-8 text-orange-600" />
            </div>
            <div className="mt-3 sm:mt-0 text-center sm:text-left">
              <h4 className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
                WorkSafeBC <span className="text-orange-500 font-bold text-xs py-0.5 px-1.5 bg-orange-50 border border-orange-200 rounded ml-1 uppercase">Certified</span>
              </h4>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Full Liability & Worker Coverage</p>
            </div>
          </div>

          {/* FortisBC Trade Ally */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-4 pt-6 md:pt-0">
            <div className="w-14 h-14 bg-white rounded-xl border border-cyan-200 flex items-center justify-center shadow-sm flex-shrink-0">
              <Flame className="w-8 h-8 text-cyan-600" />
            </div>
            <div className="mt-3 sm:mt-0 text-center sm:text-left">
              <h4 className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
                FortisBC <span className="text-cyan-600 font-bold text-xs py-0.5 px-1.5 bg-cyan-50 border border-cyan-200 rounded ml-1 uppercase">Trade Ally</span>
              </h4>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Approved Gas & Energy Partner</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
