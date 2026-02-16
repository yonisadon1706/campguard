
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'DASHBOARD' as View, label: 'בית', icon: 'home' },
    { id: 'HISTORY' as View, label: 'היסטוריה', icon: 'history' },
    { id: 'PROFILE' as View, label: 'פרופיל', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface-dark/95 backdrop-blur-lg border-t border-border-dark px-6 pb-8 pt-3 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            currentView === item.id ? 'text-primary scale-110' : 'text-accent-purple/50'
          }`}
        >
          <span className={`material-symbols-outlined text-2xl ${currentView === item.id ? 'fill-icon' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[10px] font-bold">{item.label}</span>
          {currentView === item.id && <div className="w-1 h-1 bg-primary rounded-full mt-0.5"></div>}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
