import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { view: AppView.DASHBOARD, label: '首页', icon: 'home' },
    { view: AppView.TIMER, label: '修行', icon: 'timer' },
    { view: AppView.CHAT, label: '问禅', icon: 'record_voice_over' }, 
    { view: AppView.ANALYZE, label: '慧眼', icon: 'visibility' }, 
  ];

  return (
    <nav className="bg-zen-200 border-t border-zen-300 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onViewChange(item.view)}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
              currentView === item.view ? 'text-zen-800 bg-zen-300/50' : 'text-zen-600 hover:bg-zen-200'
            }`}
          >
            <span className="material-icons-outlined text-2xl mb-1" style={{ fontFamily: 'sans-serif', fontSize: '24px' }}>
               {item.icon === 'home' && '🏠'}
               {item.icon === 'timer' && '🧘'}
               {item.icon === 'record_voice_over' && '💭'}
               {item.icon === 'visibility' && '👁️'}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;