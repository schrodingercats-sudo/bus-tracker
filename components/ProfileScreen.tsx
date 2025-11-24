import React from 'react';
import { User, HelpCircle, LogOut, ChevronRight, Edit3, Mail } from './ui/Icons';
import { Screen } from '../types';

interface ProfileScreenProps {
  onLogout: () => void;
  onNavigate: (screen: Screen) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout, onNavigate }) => {
  const menuItems = [
    { 
      icon: User, 
      label: 'Personal Information', 
      sub: 'Edit your details',
      action: () => onNavigate(Screen.PERSONAL_INFO)
    },
    { 
      icon: HelpCircle, 
      label: 'Help & Support', 
      sub: 'FAQs, Contact Us',
      action: () => onNavigate(Screen.HELP_SUPPORT)
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-8 pb-28 px-6 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Title */}
        <h1 className="text-2xl font-bold text-white mb-6">Profile</h1>

        {/* User Card */}
        <div className="bg-surface relative overflow-hidden rounded-[35px] p-6 mb-8 shadow-float group">
            {/* Background Gradient Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

            <div className="flex items-center gap-5 relative z-10">
                <div className="relative">
                    <div className="w-20 h-20 rounded-full p-[2px] bg-gradient-to-br from-primary to-purple-800">
                        <img 
                            src="https://picsum.photos/seed/user/200" 
                            alt="Profile" 
                            className="w-full h-full rounded-full object-cover border-4 border-surface" 
                        />
                    </div>
                    <button 
                      onClick={() => onNavigate(Screen.PERSONAL_INFO)}
                      className="absolute bottom-0 right-0 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center border-2 border-surface shadow-lg hover:scale-110 transition-transform"
                    >
                        <Edit3 size={12} />
                    </button>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-black">Alexa Mornis</h2>
                    <div className="flex items-center gap-1.5 text-gray-500 mt-1">
                        <Mail size={14} />
                        <span className="text-sm">alexa.m@example.com</span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Parent
                        </span>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Verified
                        </span>
                    </div>
                </div>
            </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[#1A1B23] rounded-[24px] p-4 flex flex-col items-center justify-center border border-white/5">
                <span className="text-2xl font-bold text-white mb-1">1</span>
                <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Bus Tracked</span>
            </div>
            <div className="bg-[#1A1B23] rounded-[24px] p-4 flex flex-col items-center justify-center border border-white/5">
                <span className="text-2xl font-bold text-white mb-1">12</span>
                <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Notifications</span>
            </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-3">
            {menuItems.map((item, index) => (
                <button 
                    key={index}
                    onClick={item.action}
                    className="w-full bg-[#1A1B23] hover:bg-[#20212b] rounded-[24px] p-4 flex items-center justify-between group transition-all duration-300 border border-transparent hover:border-white/5 animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-300 group-hover:bg-primary group-hover:text-white transition-colors">
                            <item.icon size={20} />
                        </div>
                        <div className="text-left">
                            <p className="text-white font-semibold text-base">{item.label}</p>
                            <p className="text-gray-500 text-xs">{item.sub}</p>
                        </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:translate-x-1 transition-transform">
                        <ChevronRight size={16} />
                    </div>
                </button>
            ))}

            {/* Logout */}
            <button 
                onClick={onLogout}
                className="w-full mt-6 bg-transparent border border-red-500/30 rounded-[24px] p-4 flex items-center justify-center gap-2 group hover:bg-red-500/10 transition-colors animate-slide-up"
                style={{ animationDelay: '300ms' }}
            >
                <LogOut size={20} className="text-red-500" />
                <span className="text-red-500 font-semibold">Log Out</span>
            </button>
        </div>

      </div>
    </div>
  );
};

export default ProfileScreen;