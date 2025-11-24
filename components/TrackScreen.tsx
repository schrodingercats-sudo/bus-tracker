import React, { useState, useEffect } from 'react';
import { Phone, Navigation, MapPin, Clock, ChevronLeft } from './ui/Icons';
import SimulatedMap from './SimulatedMap';

interface TrackScreenProps {
  onBack: () => void;
  onDetails: () => void;
}

const TrackScreen: React.FC<TrackScreenProps> = ({ onBack, onDetails }) => {
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    // Trigger entrance animations slightly after mount
    setTimeout(() => setShowCards(true), 100);
  }, []);

  return (
    <div className="relative h-full w-full bg-[#EAEAEA] overflow-hidden">
      {/* Full Screen Map */}
      <div className="absolute inset-0 z-0">
        <SimulatedMap />
      </div>

      {/* Top Overlay: Back Button & Bus Info */}
      <div 
        className={`absolute top-6 left-0 right-0 z-10 transition-all duration-500 ease-out pointer-events-none ${
          showCards ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        }`}
      >
        {/* Container */}
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-start w-full pointer-events-auto">
          
          {/* Combined Back Button & Bus Info Pill */}
          <button 
            onClick={onBack}
            className="group glass-panel p-2 pr-6 rounded-full flex items-center gap-3 shadow-float hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            {/* Back Arrow Area */}
            <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-black group-hover:bg-white transition-colors">
              <ChevronLeft size={20} className="mr-0.5" />
            </div>

            {/* Divider */}
            <div className="h-8 w-px bg-gray-300/50"></div>

            {/* Bus Info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-glow">
                54
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider group-hover:text-primary transition-colors">Go Back</p>
                <p className="text-black text-sm font-bold leading-none">Route 04</p>
              </div>
            </div>
          </button>

          <div className="flex gap-3">
            <button className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary shadow-float hover:scale-105 active:scale-95 transition-transform">
              <Phone size={20} fill="currentColor" className="opacity-20" />
              <Phone size={20} className="absolute" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Card: Metrics & ETA */}
      {/* Adjusted bottom position to bottom-28 to clear the BottomNav */}
      <div 
        className={`absolute bottom-28 left-0 right-0 z-10 transition-all duration-500 delay-100 ease-out pointer-events-none ${
          showCards ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="px-4 pointer-events-auto">
          <div className="bg-surface rounded-[35px] p-6 shadow-float w-full max-w-lg mx-auto">
            
            {/* Main ETA Row */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-[20px] bg-primary/10 overflow-hidden flex items-center justify-center">
                   <img src="https://busgif.edgeone.app/Bus_carga_trackMile.gif" alt="Bus Animation" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Arriving In</p>
                  <h2 className="text-4xl font-bold text-primary tracking-tight">15<span className="text-xl ml-1 text-black">min</span></h2>
                </div>
              </div>
              <button 
                onClick={onDetails}
                className="bg-black text-white px-5 py-3 rounded-2xl font-semibold text-sm hover:opacity-80 transition-opacity"
              >
                Details
              </button>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gray-100 mb-6"></div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2">
              {/* Stat 1 */}
              <div className="flex flex-col items-center justify-center p-2">
                <div className="mb-2 text-gray-300">
                  <MapPin size={20} />
                </div>
                <span className="text-black font-bold text-lg">3</span>
                <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Drops Left</span>
              </div>

              {/* Stat 2 (Middle Bordered) */}
              <div className="flex flex-col items-center justify-center p-2 border-x border-gray-100">
                <div className="mb-2 text-gray-300">
                  <Clock size={20} />
                </div>
                <span className="text-black font-bold text-lg">4:20</span>
                <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Total Time</span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col items-center justify-center p-2">
                <div className="mb-2 text-gray-300">
                  <Navigation size={20} />
                </div>
                <span className="text-black font-bold text-lg">5.2</span>
                <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">km Away</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default TrackScreen;