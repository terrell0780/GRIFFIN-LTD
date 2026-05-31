import React, { useState } from 'react';
import { X, ShieldCheck, CalendarCheck } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in duration-200 text-slate-900">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="p-8 text-left">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Sent!</h3>
              <p className="text-slate-600 mb-8">We've received your service request and will contact you shortly to confirm your appointment details.</p>
              <button 
                onClick={() => { setSubmitted(false); onClose(); }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors w-full shadow-md"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center space-x-3 mb-2">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                  <CalendarCheck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Request Service</h3>
              </div>
              <p className="text-slate-600 mb-6 text-sm">Fill out the form below to request an appointment. For immediate emergencies, please call <a href="tel:2503825159" className="text-blue-600 font-semibold hover:underline">(250) 382-5159</a>.</p>
              
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">First Name</label>
                    <input required type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Last Name</label>
                    <input required type="text" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Phone Number</label>
                    <input required type="tel" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" placeholder="(250) 555-0123" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Email Address</label>
                    <input required type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Service Needed</label>
                    <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900">
                      <option>General Plumbing</option>
                      <option>Heating System</option>
                      <option>Ventilation / HVAC</option>
                      <option>Gas Fitting</option>
                      <option>Emergency Service</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Preferred Date</label>
                    <input type="date" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 pointer-events-none">Message / Details</label>
                  <textarea rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-slate-50 focus:bg-white transition-colors text-slate-900" placeholder="Please describe the issue..." />
                </div>
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-md mt-4 flex justify-center items-center">
                  Request Appointment
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
