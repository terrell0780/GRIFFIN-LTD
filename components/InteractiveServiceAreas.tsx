import React, { useState } from 'react';
import { MapPin, Clock, Sparkles, Check, Phone, Droplet, Thermometer, Wind, Flame } from 'lucide-react';

interface InteractiveServiceAreasProps {
  onBookClick: () => void;
}

export const InteractiveServiceAreas = ({ onBookClick }: InteractiveServiceAreasProps) => {
  const REGIONS = [
    {
      id: 'core',
      name: 'Core Victoria & Saanich',
      areas: ['Downtown Victoria', 'Saanich', 'Oak Bay', 'Esquimalt', 'View Royal'],
      dispatchTime: '20 - 40 minutes',
      status: 'High Availability',
      emergency: '24/7 Priority Dispatch',
      recentJob: 'Water heater replacement on Beach Drive (Oak Bay)',
      description: 'Our primary service core. Multiple trucks are stationed across Saanich and downtown Victoria for rapid residential and commercial emergency response.'
    },
    {
      id: 'west',
      name: 'West Shore',
      areas: ['Langford', 'Colwood', 'Metchosin', 'Highlands'],
      dispatchTime: '30 - 50 minutes',
      status: 'Active Patrol',
      emergency: '24/7 Priority Dispatch',
      recentJob: 'Custom drainage line repair in Langford',
      description: 'Rapidly growing family communities. Our West Shore team handles plumbing installations, HVAC ventilation setups, and active gas furnace fittings.'
    },
    {
      id: 'peninsula',
      name: 'The Peninsula',
      areas: ['Sidney', 'Central Saanich', 'North Saanich'],
      dispatchTime: '40 - 60 minutes',
      status: 'Scheduled Daily',
      emergency: 'Same-Day / Scheduled Priority',
      recentJob: 'Commercial kitchen gas fitting install in Sidney',
      description: 'Serving residential homes, farms, and waterfront commercial sites. Daily scheduled maintenance sweeps are conducted across Brentwood Bay, Sidney, and North Saanich.'
    },
    {
      id: 'south',
      name: 'Sooke & Outlying',
      areas: ['Sooke', 'East Sooke', 'Otter Point'],
      dispatchTime: 'By Appointment / Same-Day',
      status: 'Scheduled Bi-Daily',
      emergency: 'Scheduled Urgent Response',
      recentJob: 'Whole-house pipe retrofitting in Sooke',
      description: 'Providing sturdy plumbing, drainage, septic hookup inspections, and custom heating systems for Sooke and forest residential properties.'
    }
  ];

  const JOB_TYPES = [
    {
      id: 'plumbing',
      name: 'Plumbing Works',
      icon: Droplet,
      color: 'text-blue-500 bg-blue-50 border-blue-200',
      capabilities: [
        'Burst Pipe & Structural Leak Repairs',
        'Hot Water Tank & Tankless Heater Upgrades',
        'Drain Cleaning, Hydro-Jetting & Sewer CCTV Inspections',
        'Fixture Upgrades (Residential Bath & Kitchen Renovations)'
      ],
      commonInRegion: 'Highly requested in Core Victoria & Oak Bay heritage homes due to old piping networks.'
    },
    {
      id: 'heating',
      name: 'Heating & Boiler Systems',
      icon: Thermometer,
      color: 'text-orange-500 bg-orange-50 border-orange-200',
      capabilities: [
        'High-Efficiency Boiler Installation & Radiator Balancing',
        'Gas Furnace Maintenance, Tuning & Complete Replacements',
        'Heat Pump Retrofits for Victoria Climate Solutions',
        'Hydronic Baseboard Heating Design and Layout'
      ],
      commonInRegion: 'Heavy demand during autumn months in Sidney and North Saanich waterfront residences.'
    },
    {
      id: 'hvac',
      name: 'HVAC & Ventilation',
      icon: Wind,
      color: 'text-emerald-500 bg-emerald-50 border-emerald-200',
      capabilities: [
        'Mechanical Energy Recovery Ventilation (ERV/HRV)',
        'Custom Ductwork and Sheet Metal Supply Routing',
        'Kitchen Exhaust Canopy Systems (Commercial Industrial Inspections)',
        'Aero-Comfort Air Conditioning & Central Zoning Controls'
      ],
      commonInRegion: 'Extensively installed during commercial updates in Downtown Victoria and Langford developments.'
    },
    {
      id: 'gas',
      name: 'Gas Fitting & Fabrication',
      icon: Flame,
      color: 'text-amber-500 bg-amber-50 border-amber-200',
      capabilities: [
        'Certified Gas Main Line Extension & Connections',
        'Appliance Installation (Dryers, Range Tops, Outdoor Firetables)',
        'In-House Custom Sheet Metal Flashing & Drainage Chutes',
        'Emergency Gas Smell Detection & Safe Regulator Shutoffs'
      ],
      commonInRegion: 'Pre-fabricated and loaded directly from our custom 2333 Government St, Victoria shop.'
    }
  ];

  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [selectedJob, setSelectedJob] = useState(JOB_TYPES[0]);

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-850">
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-sm font-medium mb-4">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>Greater Victoria Service Coverage</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Interactive Service Directory
          </h2>
          <p className="text-lg text-slate-400">
            Select a region and service category below to view dispatch times, regional specialties, and available licensed specialists.
          </p>
        </div>

        {/* Region selector tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {REGIONS.map((region) => {
            const isSelected = selectedRegion.id === region.id;
            return (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region)}
                className={`p-4 rounded-xl text-left border transition-all duration-300 ${
                  isSelected 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20 scale-[1.02]' 
                    : 'bg-slate-800/55 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-blue-300 mb-1">
                  Region
                </span>
                <span className="font-bold text-sm md:text-base block">
                  {region.name}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  📍 {region.areas.length} Areas
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Workspace card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-slate-800/30 border border-slate-750 p-6 md:p-10 rounded-3xl backdrop-blur-md">
          
          {/* Main Selected Region Specs & Localised List */}
          <div className="lg:col-span-1 space-y-6 text-left">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center mb-2">
                <MapPin className="w-6 h-6 mr-2 text-blue-500" />
                {selectedRegion.name}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {selectedRegion.description}
              </p>
            </div>

            <div className="border-t border-slate-700/60 pt-4 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Average Response:</span>
                <span className="font-semibold text-blue-300 flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-blue-400" />
                  {selectedRegion.dispatchTime}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Coverage Status:</span>
                <span className="px-2 py-0.5 bg-green-500/10 text-green-400 border border-green-500/25 rounded-md text-xs font-semibold">
                  {selectedRegion.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Emergency Protocol:</span>
                <span className="font-semibold text-red-400">
                  {selectedRegion.emergency}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-700/60 pt-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Municipalities Covered
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedRegion.areas.map((area) => (
                  <span key={area} className="px-2.5 py-1 bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors rounded-lg text-xs font-medium text-slate-300">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {selectedRegion.recentJob && (
              <div className="p-4 bg-blue-950/40 border border-blue-900/40 rounded-2xl">
                <div className="flex items-center space-x-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span>Recent Area Task</span>
                </div>
                <p className="text-xs text-slate-300 italic">
                  "{selectedRegion.recentJob}"
                </p>
              </div>
            )}
          </div>

          {/* Job / Category details */}
          <div className="lg:col-span-2 flex flex-col space-y-6 lg:border-l lg:border-slate-700/60 lg:pl-8 text-left">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Filter Dispatch Capabilities By Job Type
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {JOB_TYPES.map((job) => {
                  const isSelected = selectedJob.id === job.id;
                  const Icon = job.icon;
                  return (
                    <button
                      key={job.id}
                      onClick={() => setSelectedJob(job)}
                      className={`py-3 px-2.5 rounded-xl border flex flex-col items-center text-center transition-all duration-300 ${
                        isSelected 
                          ? 'bg-blue-600 text-white border-blue-500 scale-105 shadow-md shadow-blue-500/10' 
                          : 'bg-slate-800/40 text-slate-300 border-slate-700 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-1" />
                      <span className="text-xs font-bold font-sans">
                        {job.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-6">
              <div className="flex items-center space-x-3">
                <div className={`p-2.5 rounded-xl border ${selectedJob.color}`}>
                  <selectedJob.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-white">
                    {selectedJob.name}
                  </h4>
                  <p className="text-xs text-blue-400 font-medium">
                    Licensed & Insured Local Crew
                  </p>
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Qualified Capabilities (Tested & Certified)
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedJob.capabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center space-x-2 italic">
                <span>💡</span>
                <span>{selectedJob.commonInRegion}</span>
              </div>
            </div>

            {/* Quick scheduling actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-800/40 rounded-2xl border border-slate-700/60 text-sm">
              <div className="text-center sm:text-left">
                <p className="font-bold text-white">
                  Need {selectedJob.name.replace(' Works', '')} support in {selectedRegion.name.split(' ')[0]}?
                </p>
                <p className="text-xs text-slate-400">
                  Ready. We have expert vans stationed near you.
                </p>
              </div>
              <div className="flex space-x-2 flex-shrink-0 w-full sm:w-auto">
                <button 
                  onClick={onBookClick}
                  className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-md text-xs"
                >
                  Book Dispatch
                </button>
                <a 
                  href="tel:2503825159"
                  className="flex-1 sm:flex-initial bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-5 py-2.5 rounded-xl font-bold transition-all text-xs text-center flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call (250) 382-5159</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
