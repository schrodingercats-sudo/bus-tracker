import React, { useState } from 'react';
import { ChevronLeft, User, Mail, Phone, MapPin, Edit3 } from './ui/Icons';

interface PersonalInfoScreenProps {
  onBack: () => void;
}

const PersonalInfoScreen: React.FC<PersonalInfoScreenProps> = ({ onBack }) => {
  const [name, setName] = useState('Alexa Mornis');
  const [email, setEmail] = useState('alexa.m@example.com');
  const [phone, setPhone] = useState('+1 (555) 000-1234');
  const [address, setAddress] = useState('123 Maple Street, Springfield');

  const handleSave = () => {
    // Mock save action
    onBack();
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-24 px-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 max-w-2xl mx-auto">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">Personal Info</h1>
        <div className="w-10"></div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full p-[2px] bg-gradient-to-br from-primary to-purple-800">
              <img 
                src="https://picsum.photos/seed/user/200" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover border-4 border-background" 
              />
            </div>
            <button className="absolute bottom-1 right-1 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-background shadow-lg hover:scale-110 transition-transform">
              <Edit3 size={14} />
            </button>
          </div>
          <p className="mt-4 text-gray-400 text-sm">Tap to change profile picture</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors">
                <User size={20} />
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-14 bg-[#1A1B23] rounded-2xl pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5 focus:border-primary/30 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors">
                <Mail size={20} />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 bg-[#1A1B23] rounded-2xl pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5 focus:border-primary/30 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Phone Number</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors">
                <Phone size={20} />
              </div>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-14 bg-[#1A1B23] rounded-2xl pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5 focus:border-primary/30 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Address</label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors">
                <MapPin size={20} />
              </div>
              <input 
                type="text" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full h-14 bg-[#1A1B23] rounded-2xl pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-white/5 focus:border-primary/30 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button 
          onClick={handleSave}
          className="w-full h-14 mt-10 rounded-full bg-gradient-to-r from-primary to-[#6D28D9] text-white font-bold text-base shadow-glow hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] active:scale-[0.98] transition-all"
        >
          Save Changes
        </button>

      </div>
    </div>
  );
};

export default PersonalInfoScreen;