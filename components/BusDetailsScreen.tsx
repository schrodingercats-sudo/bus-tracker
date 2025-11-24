import React from 'react';
import { ChevronLeft, Phone, Star, ShieldCheck, MapPin, Clock, Navigation, AlertTriangle } from './ui/Icons';

interface BusDetailsScreenProps {
  onBack: () => void;
}

const BusDetailsScreen: React.FC<BusDetailsScreenProps> = ({ onBack }) => {
  const stops = [
    { time: '07:30 AM', name: 'Central Station', status: 'completed' },
    { time: '07:45 AM', name: 'Maple Street', status: 'completed' },
    { time: '08:00 AM', name: 'Oak Avenue', status: 'current' },
    { time: '08:15 AM', name: 'West High School', status: 'upcoming' },
    { time: '08:30 AM', name: 'North Campus', status: 'upcoming' },
  ];

  return (
    <div className="min-h-screen bg-background pt-8 pb-24 px-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">Bus Details</h1>
        <div className="w-10"></div> {/* Spacer for alignment */}
      </div>

      {/* Driver Card */}
      <div className="bg-[#1A1B23] rounded-[30px] p-6 mb-6 border border-white/5 shadow-float">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/50">
              <img src="https://picsum.photos/seed/driver/200" alt="Driver" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">John Anderson</h2>
              <div className="flex items-center gap-1 text-primary mt-1">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold">4.9</span>
                <span className="text-xs text-gray-500 ml-1">(128 reviews)</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">ID: #D-8842</p>
            </div>
          </div>
          <button className="w-12 h-12 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center hover:bg-green-500/20 transition-colors">
            <Phone size={20} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-black/20 rounded-2xl p-3 flex flex-col items-center justify-center">
            <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Bus Number</span>
            <span className="text-white font-bold text-lg">54</span>
          </div>
          <div className="bg-black/20 rounded-2xl p-3 flex flex-col items-center justify-center">
            <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider mb-1">Plate No.</span>
            <span className="text-white font-bold text-lg">KS-293-YT</span>
          </div>
        </div>
      </div>

      {/* Vehicle Info */}
      <div className="mb-8">
        <h3 className="text-white font-bold mb-4">Vehicle Status</h3>
        {/* Horizontal Scroll Container: -mx-6 allows it to scroll edge-to-edge on mobile */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory">
           
           <div className="min-w-[140px] bg-surface rounded-[24px] p-4 flex flex-col gap-3 snap-start">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                 <ShieldCheck size={20} />
              </div>
              <div>
                 <p className="text-black font-bold">Safety</p>
                 <p className="text-gray-500 text-xs">All checks passed</p>
              </div>
           </div>

           <div className="min-w-[140px] bg-[#1A1B23] rounded-[24px] p-4 flex flex-col gap-3 border border-white/5 snap-start">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 text-primary flex items-center justify-center">
                 <Navigation size={20} />
              </div>
              <div>
                 <p className="text-white font-bold">GPS</p>
                 <p className="text-gray-500 text-xs">Signal Strong</p>
              </div>
           </div>

           <div className="min-w-[140px] bg-[#1A1B23] rounded-[24px] p-4 flex flex-col gap-3 border border-white/5 snap-start">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center">
                 <Clock size={20} />
              </div>
              <div>
                 <p className="text-white font-bold">Delay</p>
                 <p className="text-gray-500 text-xs">On Time</p>
              </div>
           </div>

           <div className="min-w-[140px] bg-[#1A1B23] rounded-[24px] p-4 flex flex-col gap-3 border border-white/5 snap-start">
              <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
                 <AlertTriangle size={20} />
              </div>
              <div>
                 <p className="text-white font-bold">Last Service</p>
                 <p className="text-gray-500 text-xs">2 Days ago</p>
              </div>
           </div>
           
           {/* Spacer to allow scrolling past last item slightly */}
           <div className="w-2 shrink-0"></div>
        </div>
      </div>

      {/* Route Timeline */}
      <div>
        <h3 className="text-white font-bold mb-4">Route Timeline</h3>
        <div className="bg-[#1A1B23] rounded-[30px] p-6 border border-white/5 relative">
          
          {/* Vertical Line */}
          <div className="absolute left-[3.25rem] top-8 bottom-8 w-0.5 bg-gray-700"></div>

          <div className="space-y-8 relative">
            {stops.map((stop, index) => (
              <div key={index} className="flex items-center gap-4 relative z-10">
                <span className={`text-xs font-medium w-12 text-right ${stop.status === 'completed' ? 'text-gray-500' : stop.status === 'current' ? 'text-primary' : 'text-white'}`}>
                  {stop.time}
                </span>
                
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  stop.status === 'completed' ? 'bg-gray-700 border-gray-700' :
                  stop.status === 'current' ? 'bg-primary border-primary shadow-[0_0_10px_rgba(124,58,237,0.5)]' :
                  'bg-[#1A1B23] border-gray-500'
                }`}>
                  {stop.status === 'completed' && <div className="w-2 h-2 rounded-full bg-black/50"></div>}
                  {stop.status === 'current' && <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>}
                </div>

                <div className={`flex-1 p-3 rounded-xl transition-colors ${stop.status === 'current' ? 'bg-primary/10 border border-primary/20' : ''}`}>
                  <p className={`text-sm font-bold ${stop.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                    {stop.name}
                  </p>
                  {stop.status === 'current' && (
                    <span className="text-[10px] text-primary font-bold uppercase tracking-wider mt-1 block">Live Location</span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
};

export default BusDetailsScreen;