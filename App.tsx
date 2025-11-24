import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import TrackScreen from './components/TrackScreen';
import LoginScreen from './components/LoginScreen';
import ProfileScreen from './components/ProfileScreen';
import NotificationScreen from './components/NotificationScreen';
import BusDetailsScreen from './components/BusDetailsScreen';
import PersonalInfoScreen from './components/PersonalInfoScreen';
import HelpSupportScreen from './components/HelpSupportScreen';
import BottomNav from './components/BottomNav';
import { Screen } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <Dashboard onNavigate={setCurrentScreen} />;
      case Screen.TRACK:
        return <TrackScreen onBack={() => setCurrentScreen(Screen.HOME)} onDetails={() => setCurrentScreen(Screen.BUS_DETAILS)} />;
      case Screen.BUS_DETAILS:
        return <BusDetailsScreen onBack={() => setCurrentScreen(Screen.TRACK)} />;
      case Screen.PROFILE:
        return <ProfileScreen 
                  onLogout={() => setIsLoggedIn(false)} 
                  onNavigate={setCurrentScreen} 
               />;
      case Screen.PERSONAL_INFO:
        return <PersonalInfoScreen onBack={() => setCurrentScreen(Screen.PROFILE)} />;
      case Screen.HELP_SUPPORT:
        return <HelpSupportScreen onBack={() => setCurrentScreen(Screen.PROFILE)} />;
      case Screen.NOTIFICATIONS:
        return <NotificationScreen onBack={() => setCurrentScreen(Screen.HOME)} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  // Map view should not scroll, others should
  const isScrollable = currentScreen !== Screen.TRACK;

  // Screens where bottom nav should be hidden
  const hideBottomNav = [
    Screen.NOTIFICATIONS, 
    Screen.BUS_DETAILS, 
    Screen.PERSONAL_INFO, 
    Screen.HELP_SUPPORT
  ].includes(currentScreen);

  return (
    <div className="h-[100dvh] w-full bg-background relative text-white selection:bg-primary selection:text-white flex flex-col overflow-hidden">
      {/* Main Content Area - Scrollable Container */}
      <main className={`flex-1 w-full relative ${isScrollable ? 'overflow-y-auto overflow-x-hidden scroll-smooth' : 'overflow-hidden'}`}>
        {renderScreen()}
      </main>

      {/* Sticky Bottom Navigation - Centered Floating Dock */}
      {/* Now visible on TRACK screen as well, but hidden on DETAILS and other nested screens */}
      {!hideBottomNav && (
        <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
};

export default App;