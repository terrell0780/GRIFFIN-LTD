import React, { useState } from 'react';
import { ShieldCheck, ThumbsUp, Droplet, Thermometer, Wind, Wrench, Clock, Star, ChevronDown, CalendarCheck, Phone } from 'lucide-react';
import { ScrollReveal } from './HelperComponents';

export const TrustSection = () => (
  <section id="about" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">A Legacy of Quality Since 1946</h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            For generations, M. Griffin Ltd. has been the cornerstone of reliable plumbing, heating, and ventilation services in Victoria, BC. We've built our reputation on honest work, technical expertise, and an unwavering commitment to our community.
          </p>
          <div className="space-y-4 mb-8">
            {[
              "Fully Licenced Plumbers & Gas Fitters",
              "Custom Sheet Metal Fabrication",
              "Residential & Commercial Expertise",
              "Trusted by Victoria families for over 75 years"
            ].map((item, i) => (
              <div key={i} className="flex items-start">
                <ShieldCheck className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-blue-100 rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
            alt="Professional plumber at work" 
            className="rounded-3xl shadow-xl object-cover w-full h-[500px]"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center space-x-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <ThumbsUp className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">75+</div>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Years of Trust</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-1 text-left">
    <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
      <Icon className="w-8 h-8 text-blue-600 group-hover:text-white" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">
      {desc}
    </p>
  </div>
);

export const Services = () => {
  const services = [
    {
      icon: Droplet,
      title: "Plumbing Services",
      desc: "Complete residential and commercial plumbing repairs, installations, and emergency services by fully licensed professionals."
    },
    {
      icon: Thermometer,
      title: "Heating Systems",
      desc: "Installation, maintenance, and repair of heating systems ensuring your home stays comfortable during standard Victoria winters."
    },
    {
      icon: Wind,
      title: "Ventilation & HVAC",
      desc: "Expert ventilation services to improve air quality, efficiency, and climate control in your residential or commercial space."
    },
    {
      icon: ShieldCheck,
      title: "Gas Fitting",
      desc: "Certified gas fitting services for appliances, lines, and heating equipment with the highest safety standards."
    },
    {
      icon: Wrench,
      title: "Sheet Metal Fabrication",
      desc: "Custom sheet metal fabrication done in-house for precise, durable ductwork and custom architectural needs."
    },
    {
      icon: Clock,
      title: "Emergency Repairs",
      desc: "Fast, responsive troubleshooting and repair services when you have critical plumbing or heating issues."
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Solutions</h3>
          <p className="text-lg text-slate-600">We bring over seven decades of technical excellence to every job, big or small.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <ScrollReveal key={i}>
              <ServiceCard {...s} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Top Rated in Victoria</h3>
          <div className="flex justify-center items-center gap-1 mt-2">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Robert S.", text: "M. Griffin Ltd has been our go-to plumber since we moved here. They replaced our hot water tank quickly and fairly. It's hard to find honest tradespeople who have been around this long. Highly recommend." },
            { name: "Janet T.", text: "Had an emergency leak on a weekend and they responded promptly. The technician was incredibly professional, identified the issue in minutes, and fixed it right the first time. 5-star service!" },
            { name: "David M.", text: "They handled all the sheet metal and HVAC work for our business renovation. Flawless execution and clearly highly experienced. They are the absolute best in Victoria." }
          ].map((review, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-2xl text-left">
              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"{review.text}"</p>
              <div className="font-bold text-slate-900">- {review.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const faqs = [
    {
      question: "Do you offer 24/7 emergency service?",
      answer: "Yes, we provide 24/7 emergency plumbing and heating services. If you have a critical issue such as a burst pipe, severe leak, or heating failure, call us immediately at (250) 382-5159."
    },
    {
      question: "Are your plumbers licensed and insured?",
      answer: "Absolutely. All our plumbers, gas fitters, and sheet metal fabricators are fully licensed, certified, and insured to handle both residential and commercial projects safely."
    },
    {
      question: "How do you charge for your services?",
      answer: "We provide upfront, transparent pricing. For most standard jobs, we will give you an estimate before work begins. For complex projects, we may bill based on time and materials. Contact us for a detailed quote."
    },
    {
      question: "What areas do you serve?",
      answer: "We proudly serve the entire Greater Victoria region, including Saanich, Oak Bay, Esquimalt, Langford, Colwood, View Royal, Central Saanich, North Saanich, Sidney, Sooke, Metchosin, and the Highlands."
    },
    {
      question: "Do you offer commercial plumbing and HVAC services?",
      answer: "Yes, we have extensive experience in commercial plumbing, heating, ventilation, and custom sheet metal fabrication. We work with businesses of all sizes throughout the Victoria area."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">FAQ</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
          <p className="text-lg text-slate-600">Common questions about our plumbing, heating, and emergency services.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-blue-200 shadow-md' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className={`font-semibold text-lg text-left ${isOpen ? 'text-blue-600' : 'text-slate-900'}`}>
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600 leading-relaxed text-left">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface CTAProps {
  onBookClick: () => void;
}

export const CTA = ({ onBookClick }: CTAProps) => (
  <section className="bg-blue-900 py-20 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs><pattern id="a" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 40V0h40v40H0zm20-20h20v20H20V20z" fill="#ffffff" fillOpacity="1" fillRule="evenodd"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#a)"/>
      </svg>
    </div>
    <div className="relative max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Need Professional Plumbing Services?</h2>
      <p className="text-xl text-blue-100 mb-10">Get in touch with Victoria's most experienced plumbers today.</p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <button onClick={onBookClick} className="flex items-center justify-center px-8 py-4 text-xl font-bold rounded-full text-white bg-blue-600 hover:bg-blue-500 transition-all w-full sm:w-auto shadow-xl ring-2 ring-white/20">
          <CalendarCheck className="w-6 h-6 mr-3 text-white" />
          Book an Appointment
        </button>
        <a href="tel:2503825159" className="flex items-center justify-center px-8 py-4 text-xl font-bold rounded-full text-blue-900 bg-white hover:bg-slate-100 transition-all w-full sm:w-auto shadow-xl">
          <Phone className="w-6 h-6 mr-3 text-blue-600" />
          (250) 382-5159
        </a>
      </div>
    </div>
  </section>
);
