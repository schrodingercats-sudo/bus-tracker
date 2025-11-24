import React from 'react';
import { Home, MapPin, User } from './ui/Icons';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: Screen.HOME, icon: Home, label: 'Home' },
    { id: Screen.TRACK, icon: MapPin, label: 'Track' },
    { id: Screen.PROFILE, icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50 p-4 pb-6">
      <nav className="glass-panel-dark w-full rounded-[30px] border border-white/10 shadow-float px-2 py-2 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative flex items-center justify-center gap-2 px-6 py-3 rounded-[24px] transition-all duration-300 ${
                isActive 
                  ? 'bg-primary text-white shadow-glow w-auto flex-grow-[0.5]' 
                  : 'text-gray-400 hover:text-white w-14'
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <span className="text-sm font-semibold whitespace-nowrap animate-fade-in">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomNav;