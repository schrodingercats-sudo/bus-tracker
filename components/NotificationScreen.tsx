import React, { useState } from 'react';
import { ChevronLeft, Trash2, Bell, AlertTriangle, Info, CheckCircle2 } from './ui/Icons';

interface NotificationScreenProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const NotificationScreen: React.FC<NotificationScreenProps> = ({ onBack }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'warning',
      title: 'Bus Delayed',
      message: 'Bus 54 is experiencing heavy traffic on Main St. ETA delayed by 10 mins.',
      time: '2 mins ago',
      read: false,
    },
    {
      id: '2',
      type: 'success',
      title: 'Arrived at School',
      message: 'Alex has been safely dropped off at Springfield Elementary.',
      time: '1 hour ago',
      read: true,
    },
    {
      id: '3',
      type: 'info',
      title: 'Subscription Renewed',
      message: 'Your monthly subscription has been successfully renewed.',
      time: 'Yesterday',
      read: true,
    },
    {
      id: '4',
      type: 'info',
      title: 'System Update',
      message: 'The app will undergo maintenance tonight at 2:00 AM.',
      time: '2 days ago',
      read: true,
    }
  ]);

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
      case 'success': return <CheckCircle2 size={20} className="text-green-500" />;
      default: return <Info size={20} className="text-primary" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-amber-500/10 border-amber-500/20';
      case 'success': return 'bg-green-500/10 border-green-500/20';
      default: return 'bg-primary/10 border-primary/20';
    }
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-24 px-6 relative animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">Notifications</h1>
        <button 
          onClick={clearAll}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto space-y-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500 animate-slide-up">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <Bell size={32} className="opacity-50" />
            </div>
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map((notif, index) => (
            <div 
              key={notif.id}
              className={`relative overflow-hidden rounded-[24px] p-5 border transition-all duration-300 animate-slide-up group ${
                notif.read ? 'bg-surface border-transparent opacity-80' : 'bg-[#1A1B23] border-primary/30 shadow-float'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${getBgColor(notif.type)}`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-bold text-base ${notif.read ? 'text-gray-300' : 'text-white'}`}>
                      {notif.title}
                    </h3>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              </div>
              {!notif.read && (
                <div className="absolute top-6 right-5 w-2 h-2 rounded-full bg-primary shadow-glow"></div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationScreen;