import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronRight, Map, ShieldCheck, Clock, Gauge, Activity, X, Navigation as NavIcon } from './ui/Icons';
import SimulatedMap from './SimulatedMap';
import { Screen } from '../types';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
}

interface BusResult {
  id: number;
  route: string;
  status: 'Active' | 'Maintenance' | 'Idle';
  eta: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [speed, setSpeed] = useState<number>(0);
  const [gpsActive, setGpsActive] = useState<boolean>(false);
  
  // Search State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBuses, setFilteredBuses] = useState<BusResult[]>([]);

  // Generate Bus Data (1-70)
  const allBuses: BusResult[] = Array.from({ length: 70 }, (_, i) => {
    const id = i + 1;
    // Mock statuses
    const r = Math.random();
    let status: 'Active' | 'Maintenance' | 'Idle' = 'Active';
    if (r > 0.85) status = 'Maintenance';
    else if (r > 0.75) status = 'Idle';

    return {
      id,
      route: `Route ${100 + id} - ${['North', 'South', 'East', 'West'][id % 4]} Campus`,
      status,
      eta: `${Math.floor(Math.random() * 20) + 5} min`
    };
  });

  // Filter logic
  useEffect(() => {
    if (!searchTerm) {
      setFilteredBuses([]);
      return;
    }
    const results = allBuses.filter(bus => 
      bus.id.toString().includes(searchTerm)
    );
    setFilteredBuses(results);
  }, [searchTerm]);

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      console.log('Geolocation not supported');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setGpsActive(true);
        const speedKmh = position.coords.speed ? Math.round(position.coords.speed * 3.6) : 0;
        setSpeed(speedKmh);
      },
      (error) => {
        console.error('Error watching position:', error);
        setGpsActive(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const handleBusSelect = (busId: number) => {
    console.log(`Selected Bus ${busId}`);
    setIsSearchOpen(false);
    onNavigate(Screen.TRACK);
  };

  return (
    <div className="min-h-screen pt-8 px-6 bg-background pb-32 relative">
      
      {/* SEARCH OVERLAY */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-[#0D0D0D]/95 backdrop-blur-xl flex flex-col animate-fade-in">
          <div className="p-6 max-w-2xl mx-auto w-full flex-1 flex flex-col">
            <div className="flex items-center gap-4 mb-8 pt-4">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={20}/>
                    <input 
                        autoFocus
                        type="text"
                        inputMode="numeric"
                        placeholder="Search Bus Number (1-70)..."
                        className="w-full h-14 bg-[#1E1F29] rounded-2xl pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5 transition-all"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                <button 
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchTerm('');
                    }}
                    className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors shrink-0"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto pb-20 space-y-3 pr-2">
                {searchTerm === '' ? (
                  <div className="text-center mt-20 text-gray-500">
                    <Search size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Enter a bus number to track</p>
                  </div>
                ) : filteredBuses.length === 0 ? (
                  <div className="text-center mt-20 text-gray-500">
                    <p>No buses found matching "{searchTerm}"</p>
                  </div>
                ) : (
                  filteredBuses.map((bus, idx) => (
                    <button 
                      key={bus.id}
                      onClick={() => handleBusSelect(bus.id)}
                      className="w-full bg-[#1A1B23] p-4 rounded-[20px] flex items-center justify-between group hover:bg-[#252632] transition-all border border-white/5 hover:border-primary/30 animate-slide-up"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg ${
                          bus.status === 'Active' ? 'bg-primary' : 'bg-gray-700'
                        }`}>
                          {bus.id}
                        </div>
                        <div className="text-left">
                          <h3 className="text-white font-bold">{bus.route}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`w-2 h-2 rounded-full ${
                              bus.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 
                              bus.status === 'Maintenance' ? 'bg-red-500' : 'bg-yellow-500'
                            }`}></span>
                            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{bus.status}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         {bus.status === 'Active' && (
                           <div className="text-right hidden sm:block">
                             <p className="text-[10px] text-gray-400 uppercase font-bold">ETA</p>
                             <p className="text-primary font-bold">{bus.eta}</p>
                           </div>
                         )}
                         <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-white transition-colors">
                           <ChevronRight size={16} />
                         </div>
                      </div>
                    </button>
                  ))
                )}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 animate-slide-up" style={{ animationDelay: '0ms' }}>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
                <img src="https://picsum.photos/seed/user/200" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background"></div>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Morning,</p>
              <h1 className="text-white text-xl font-bold">Alexa Mornis</h1>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <Search size={20} />
            </button>
            <button 
              onClick={() => onNavigate(Screen.NOTIFICATIONS)}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            </button>
          </div>
        </header>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Status */}
          <div 
            className="col-span-1 lg:col-span-1 bg-surface rounded-[30px] p-5 flex flex-col justify-between h-40 lg:h-auto shadow-lg animate-slide-up hover:scale-[1.02] transition-transform cursor-pointer group"
            style={{ animationDelay: '100ms' }}
          >
            <div className="flex justify-between items-start">
               <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-black">
                  <ShieldCheck size={20} />
               </div>
            </div>
            <div>
               <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">Status</span>
               <h3 className="text-black text-sm lg:text-base font-bold mt-1 leading-tight">All systems normal</h3>
            </div>
          </div>

          {/* Card 2: Speed Widget */}
          <div 
            className="col-span-1 lg:col-span-1 bg-primary rounded-[30px] p-5 flex flex-col justify-between h-40 lg:h-auto shadow-glow animate-slide-up hover:scale-[1.02] transition-transform group relative overflow-hidden"
            style={{ animationDelay: '150ms' }}
          >
             <div className="absolute -right-6 -top-6 opacity-20 transform rotate-12">
                <Gauge size={100} strokeWidth={1} />
             </div>

             <div className="flex justify-between items-start relative z-10">
               <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-md">
                  <Activity size={20} />
               </div>
               {gpsActive && (
                 <div className="flex items-center gap-1 bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                   <span className="text-[8px] font-bold text-white/80 uppercase">GPS</span>
                 </div>
               )}
            </div>
            <div className="relative z-10 mt-auto">
               <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider">Current Speed</span>
               <div className="flex items-baseline gap-1 mt-1">
                 <h3 className="text-white text-4xl font-bold leading-none tracking-tight">
                   {speed}
                 </h3>
                 <span className="text-sm font-medium text-white/60">km/h</span>
               </div>
            </div>
          </div>

          {/* Card 3: Track School Bus */}
          <div 
            onClick={() => onNavigate(Screen.TRACK)}
            className="col-span-2 lg:col-span-2 bg-surface rounded-[30px] p-5 shadow-lg animate-slide-up group hover:shadow-xl transition-all cursor-pointer overflow-hidden relative flex flex-col min-h-[14rem]"
            style={{ animationDelay: '200ms' }}
          >
            <div className="flex justify-between items-center mb-4">
               <div>
                  <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Real-time</span>
                  <h3 className="text-black text-xl font-bold mt-1">Track School Bus</h3>
               </div>
               <div className="w-12 h-12 rounded-full bg-secondary group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center text-black">
                  <Map size={24} />
               </div>
            </div>
            
            <div className="h-40 lg:h-48 w-full rounded-[20px] overflow-hidden relative mt-auto border border-gray-100">
              <SimulatedMap isMini={true} />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
              
              <button className="absolute bottom-3 right-3 bg-black text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg group-hover:scale-105 transition-transform">
                Open Map
              </button>
            </div>
          </div>

          {/* Card 4: Drop-offs Info */}
          <div 
            className="col-span-2 lg:col-span-4 bg-white/5 border border-white/10 rounded-[30px] p-5 animate-slide-up hover:bg-white/10 transition-colors"
            style={{ animationDelay: '300ms' }}
          >
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-black font-bold text-lg shrink-0">
                  12
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-lg">Kids Onboard</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={14} className="text-gray-400"/>
                    <span className="text-gray-400 text-xs">Next stop in 5 mins</span>
                  </div>
                </div>
                <div className="h-10 w-[1px] bg-white/10"></div>
                <div className="pl-2">
                   <span className="text-white font-bold text-lg block">3</span>
                   <span className="text-gray-400 text-xs">Stops left</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;