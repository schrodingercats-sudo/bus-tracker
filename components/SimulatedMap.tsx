import React, { useEffect, useState } from 'react';

interface SimulatedMapProps {
  isMini?: boolean;
}

const SimulatedMap: React.FC<SimulatedMapProps> = ({ isMini = false }) => {
  const [busProgress, setBusProgress] = useState(0);

  // Animate the bus along the path
  useEffect(() => {
    const interval = setInterval(() => {
      setBusProgress((prev) => (prev + 0.2) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`w-full h-full bg-[#EAEAEA] relative overflow-hidden ${isMini ? 'rounded-[20px]' : ''}`}>
      {/* Abstract Map Roads */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 600">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E1E1E1" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Main Road */}
        <path 
          d="M 50 650 Q 150 400 200 300 T 350 50" 
          fill="none" 
          stroke="white" 
          strokeWidth="40" 
          strokeLinecap="round"
        />
        <path 
          d="M 50 650 Q 150 400 200 300 T 350 50" 
          fill="none" 
          stroke="#5D3BFF" 
          strokeWidth="6" 
          strokeDasharray="12 12"
          className="opacity-50"
        />
        
        {/* Secondary Roads */}
        <path d="M -50 400 L 450 500" stroke="white" strokeWidth="25" />
        <path d="M 200 300 L 400 400" stroke="white" strokeWidth="20" />
      </svg>

      {/* Map Markers */}
      
      {/* Static Child/Destination Marker */}
      <div className="absolute top-[10%] right-[12%] transform translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
         <div className="w-12 h-12 bg-white rounded-full p-1 shadow-xl z-10">
            <img 
              src="https://picsum.photos/100/100" 
              alt="Child" 
              className="w-full h-full rounded-full object-cover border-2 border-primary" 
            />
         </div>
         <div className="bg-white px-3 py-1 rounded-full mt-2 shadow-md text-xs font-bold text-gray-800 whitespace-nowrap">
            School
         </div>
      </div>

      {/* Moving Bus Marker */}
      {/* Simulating movement along a bezier curve approximately */}
      <div 
        className="absolute z-20 transition-all duration-75 ease-linear shadow-2xl"
        style={{
          // Simple interpolation for demo purposes matching the SVG path roughly
          // Path: M 50 650 Q 150 400 200 300 T 350 50
          // This is a rough estimation of the path for the div
          left: `${15 + (busProgress * 0.7)}%`,
          bottom: `${10 + (busProgress * 0.8)}%`,
        }}
      >
        <div className="relative">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-glow transform -rotate-45 border-4 border-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6v6" />
              <path d="M15 6v6" />
              <path d="M2 12h19.6" />
              <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.34-.1-2-1-2h-3.6c-1 0-2 .36-2 1v5Z" />
              <path d="M6 12v5" />
              <path d="M22 17v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-4c0-1.1.9-2 2-2h4.6" />
              <path d="M6 18H4" />
            </svg>
          </div>
          {/* Radar ripple effect */}
          <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20"></div>
        </div>
      </div>
      
    </div>
  );
};

export default SimulatedMap;