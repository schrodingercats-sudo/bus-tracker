import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, MapPin, Mail, Lock, Eye, EyeOff, ChevronRight } from './ui/Icons';

interface LoginScreenProps {
  onLogin: () => void;
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.52 12.29C23.52 11.43 23.44 10.71 23.3 10H12V14.51H18.47C18.18 15.99 17.25 17.24 15.84 18.15V21.16H19.7C21.96 19.11 23.52 16.06 23.52 12.29Z" fill="#4285F4"/>
    <path d="M12 24C15.24 24 17.96 22.92 19.7 21.16L15.84 18.15C14.76 18.88 13.38 19.32 12 19.32C8.87 19.32 6.22 17.21 5.27 14.36H1.26V17.47C3.06 21.03 6.74 23.48 10.98 23.48H12" fill="#34A853"/>
    <path d="M5.27 14.36C5.03 13.64 4.89 12.87 4.89 12.08C4.89 11.29 5.03 10.52 5.27 9.8V6.69H1.26C0.46 8.28 0 10.12 0 12.08C0 14.04 0.46 15.88 1.26 17.47L5.27 14.36Z" fill="#FBBC05"/>
    <path d="M12 4.84C13.76 4.84 15.34 5.45 16.58 6.63L20.06 3.15C17.96 1.18 15.24 0 12 0C7.76 0 4.08 2.45 2.28 6.01L6.29 9.12C7.24 6.27 9.89 4.16 12 4.16V4.84Z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.05 13.9C17.07 11.26 19.26 9.87 19.36 9.81C18.15 8.08 16.27 7.82 15.63 7.79C13.98 7.62 12.4 8.73 11.56 8.73C10.7 8.73 9.38 7.79 7.97 7.81C5.87 7.84 3.95 9.04 2.87 10.91C0.68 14.73 2.31 20.37 4.43 23.42C5.46 24.91 6.68 26.59 8.3 26.53C9.87 26.47 10.46 25.54 12.37 25.54C14.26 25.54 14.82 26.53 16.48 26.5C18.17 26.47 19.23 24.94 20.25 23.44C20.94 22.42 21.23 21.93 21.72 20.84C21.67 20.81 17.02 18.62 17.05 13.9ZM15.38 5.22C16.1 4.35 16.59 3.14 16.44 1.94C15.35 1.98 14.03 2.66 13.25 3.58C12.55 4.38 11.94 5.61 12.1 6.8C13.3 6.89 14.65 6.09 15.38 5.22Z"/>
  </svg>
);

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'onboarding' | 'login'>('onboarding');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Swipe State
  const [swipeX, setSwipeX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const swipeContainerRef = useRef<HTMLDivElement>(null);

  // Handle step transition
  const handleGetStarted = () => {
    setStep('login');
  };

  // Swipe Logic
  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
        if (!isSwiping || !swipeContainerRef.current) return;
        
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const rect = swipeContainerRef.current.getBoundingClientRect();
        // Handle size is 52px (h-16 = 64px, p-1.5 = 6px, so 64 - 12 = 52px)
        const handleSize = 52;
        const padding = 6;
        const maxDrag = rect.width - handleSize - (padding * 2);
        
        // Calculate position relative to start of drag area
        let x = clientX - rect.left - padding - (handleSize/2);
        
        // Clamp
        x = Math.max(0, Math.min(x, maxDrag));
        setSwipeX(x);
    };

    const handleEnd = () => {
        if (!isSwiping) return;
        setIsSwiping(false);
        if (!swipeContainerRef.current) return;
        
        const rect = swipeContainerRef.current.getBoundingClientRect();
        const handleSize = 52;
        const padding = 6;
        const maxDrag = rect.width - handleSize - (padding * 2);
        
        if (swipeX > maxDrag * 0.65) { // 65% threshold
             setSwipeX(maxDrag);
             setTimeout(() => {
                 handleGetStarted();
             }, 200);
        } else {
            setSwipeX(0); // Snap back
        }
    };

    if (isSwiping) {
        window.addEventListener('touchmove', handleMove);
        window.addEventListener('touchend', handleEnd);
        window.addEventListener('mousemove', handleMove);
        window.addEventListener('mouseup', handleEnd);
    }
    
    return () => {
        window.removeEventListener('touchmove', handleMove);
        window.removeEventListener('touchend', handleEnd);
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('mouseup', handleEnd);
    };
  }, [isSwiping, swipeX]);

  const handleSwipeStart = (e: React.MouseEvent | React.TouchEvent) => {
      setIsSwiping(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0C15] flex items-center justify-center overflow-hidden relative font-sans">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-0 w-full h-[60%] bg-gradient-to-b from-[#4C1D95]/30 to-transparent blur-[100px] pointer-events-none" />
      
      {/* Main Container */}
      <div className="w-full max-w-[400px] h-screen sm:h-[850px] sm:rounded-[45px] bg-[#0D0E16] relative flex flex-col overflow-hidden shadow-2xl sm:border-[8px] sm:border-[#1A1B23] box-content">
        
        {/* Phone Notch (Visual Only) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-[#000] rounded-b-[16px] z-50 hidden sm:block"></div>

        {/* VIEW 1: ONBOARDING */}
        <div className={`absolute inset-0 flex flex-col transition-all duration-500 ease-in-out ${step === 'onboarding' ? 'opacity-100 translate-y-0 z-20' : 'opacity-0 -translate-y-20 z-0 pointer-events-none'}`}>
          
          {/* Top Section: Radar / Hero */}
          <div className="flex-1 relative flex items-center justify-center pt-20">
            {/* Abstract Logo Center */}
            <div className="z-20 relative animate-fade-in">
              <div className="w-24 h-24 bg-[#7C3AED] rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(124,58,237,0.6)] rotate-3 border border-white/20">
                 <MapPin size={48} className="text-white -rotate-3" fill="currentColor" />
              </div>
            </div>

            {/* Concentric Radar Rings */}
            <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
               <div className="absolute w-[280px] h-[280px] rounded-full border border-white/[0.03] animate-pulse-slow"></div>
               <div className="absolute w-[400px] h-[400px] rounded-full border border-white/[0.03]"></div>
               <div className="absolute w-[550px] h-[550px] rounded-full border border-white/[0.02]"></div>
               <div className="absolute w-[750px] h-[750px] rounded-full border border-white/[0.02] border-dashed opacity-30"></div>
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D0E16]/50 to-[#0D0E16]"></div>
            </div>
          </div>

          {/* Bottom Card Section */}
          <div className="relative z-10 bg-[#11121C] rounded-t-[40px] p-8 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/5">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-3xl font-bold text-white leading-tight mb-3 mt-2">
                Smart School Bus<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#DDD6FE]">Tracking System</span>
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[90%] mb-8">
                Real-time location updates, advanced safety monitoring, and AI-powered insights.
              </p>

              <div className="flex items-center gap-2 mb-8">
                <div className="w-6 h-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700/50"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700/50"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-700/50"></div>
              </div>

              {/* Desktop Button (Click) - Hidden on Mobile/Tablet */}
              <button 
                onClick={handleGetStarted}
                className="hidden lg:flex group w-full h-16 rounded-[32px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] p-1.5 items-center transition-all duration-300 hover:shadow-[0_0_25px_rgba(124,58,237,0.4)] active:scale-[0.98]"
              >
                <div className="h-full aspect-square rounded-full bg-[#0D0E16] flex items-center justify-center group-hover:bg-[#13141E] transition-colors border border-white/10 relative shadow-inner">
                   <ArrowRight className="text-white relative z-10 transition-transform duration-300 group-hover:translate-x-1" size={22} strokeWidth={2.5} />
                </div>
                <span className="flex-1 text-white font-semibold text-lg text-center pr-14 tracking-wide">
                  Get Started
                </span>
              </button>

              {/* Mobile/Tablet Swipe Slider - Hidden on Desktop */}
              <div 
                ref={swipeContainerRef}
                className="lg:hidden relative w-full h-16 rounded-[32px] bg-[#1A1B26] border border-white/5 shadow-inner p-1.5 flex items-center justify-center overflow-hidden touch-none"
              >
                {/* Text Background */}
                <div 
                  className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300"
                  style={{ opacity: Math.max(0, 1 - (swipeX / 100)) }}
                >
                  <span className="text-white/50 font-semibold text-lg animate-pulse flex items-center gap-1">
                    Swipe to Get Started
                    <div className="flex">
                      <ChevronRight size={14} className="text-white/30 animate-fade-in" />
                      <ChevronRight size={14} className="text-white/30 -ml-2 animate-fade-in" style={{ animationDelay: '100ms' }} />
                      <ChevronRight size={14} className="text-white/30 -ml-2 animate-fade-in" style={{ animationDelay: '200ms' }} />
                    </div>
                  </span>
                </div>

                {/* Draggable Handle */}
                <div 
                  className="absolute left-1.5 top-1.5 bottom-1.5 w-[52px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] z-10 cursor-grab active:cursor-grabbing"
                  style={{ 
                    transform: `translateX(${swipeX}px)`, 
                    transition: isSwiping ? 'none' : 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)'
                  }}
                  onMouseDown={handleSwipeStart}
                  onTouchStart={handleSwipeStart}
                >
                  <ArrowRight className="text-white" size={24} />
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* VIEW 2: LOGIN FORM */}
        <div className={`absolute inset-0 bg-[#0D0E16] flex flex-col p-6 pt-12 transition-all duration-500 ease-in-out ${step === 'login' ? 'opacity-100 translate-y-0 z-20' : 'opacity-0 translate-y-20 z-0'}`}>
          
          {/* Back Button (Optional) */}
          <button onClick={() => setStep('onboarding')} className="absolute top-6 left-6 text-gray-500 hover:text-white transition-colors z-50">
            <ArrowRight className="rotate-180" size={24} />
          </button>

          {/* Header */}
          <div className="mt-8 mb-8 text-center animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="w-16 h-16 bg-[#7C3AED] rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.4)] mx-auto mb-6 rotate-3 border border-white/20">
               <MapPin size={32} className="text-white -rotate-3" fill="currentColor" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Sign In To Your Account</h1>
            <p className="text-gray-400 text-sm">Access real-time tracking & explore features.</p>
          </div>

          {/* Form */}
          <div className="flex-1 flex flex-col gap-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
            
            {/* Email Field */}
            <div className="group">
              <label className="text-gray-300 text-xs font-semibold ml-4 mb-2 block">Email</label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#7C3AED] transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alma.lawson@example.com"
                  className="w-full h-14 bg-[#1E1F29] rounded-[24px] pl-14 pr-6 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 transition-all border border-transparent focus:border-[#7C3AED]/30"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="group">
              <label className="text-gray-300 text-xs font-semibold ml-4 mb-2 block">Password</label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#7C3AED] transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full h-14 bg-[#1E1F29] rounded-[24px] pl-14 pr-14 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 transition-all border border-transparent focus:border-[#7C3AED]/30"
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button 
              onClick={onLogin}
              className="w-full h-14 rounded-[28px] bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white font-bold text-base mt-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] active:scale-[0.98] transition-all"
            >
              Sign In
            </button>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between px-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-5 h-5 rounded-full border-2 border-gray-600 group-hover:border-[#7C3AED] flex items-center justify-center transition-colors">
                  {/* Simulate checked state visually for demo */}
                  <div className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] opacity-0 group-hover:opacity-50"></div>
                </div>
                <span className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors">Remember me</span>
              </label>
              <button className="text-[#7C3AED] text-xs font-semibold hover:text-[#9F7AEA] transition-colors">
                Forgot password?
              </button>
            </div>

            {/* Divider */}
            <div className="relative h-px bg-gray-800 my-2">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0D0E16] px-3 text-gray-500 text-xs">Or</span>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-col gap-3">
              <button onClick={onLogin} className="w-full h-14 rounded-[28px] bg-[#1E1F29] border border-transparent hover:border-gray-700 flex items-center justify-center gap-3 text-white text-sm font-medium transition-all hover:bg-[#252632]">
                <GoogleIcon />
                Sign in with Google
              </button>
              <button onClick={onLogin} className="w-full h-14 rounded-[28px] bg-[#1E1F29] border border-transparent hover:border-gray-700 flex items-center justify-center gap-3 text-white text-sm font-medium transition-all hover:bg-[#252632]">
                <AppleIcon />
                Continue with Apple
              </button>
            </div>

            {/* Footer */}
            <p className="text-center text-gray-500 text-xs mt-auto pb-2">
              Don't have an account? <button className="text-[#7C3AED] font-bold hover:underline">Sign up</button>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginScreen;