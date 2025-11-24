import React, { useEffect, useState } from 'react';
import { AppView } from '../types';
import { QUOTES } from '../constants';

interface DashboardProps {
  onViewChange: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewChange }) => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="h-full overflow-y-auto p-6 space-y-8">
      {/* Quote Card */}
      <div className="bg-white/50 p-8 rounded-2xl shadow-sm border border-zen-200 mt-4">
        <p className="font-serif text-xl text-zen-800 text-center italic leading-relaxed">
          "{quote}"
        </p>
        <div className="mt-4 flex justify-center">
          <div className="h-1 w-12 bg-zen-400 rounded-full"></div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => onViewChange(AppView.TIMER)}
          className="bg-zen-600 text-zen-50 p-6 rounded-xl shadow-lg hover:bg-zen-700 transition-all transform hover:scale-[1.02] flex items-center justify-between group"
        >
          <div>
            <h3 className="font-serif text-lg font-bold">开始冥想</h3>
            <p className="text-zen-200 text-sm mt-1">开启每日修行</p>
          </div>
          <span className="text-2xl group-hover:translate-x-1 transition-transform">🧘</span>
        </button>

        <button 
          onClick={() => onViewChange(AppView.CHAT)}
          className="bg-zen-500 text-zen-50 p-6 rounded-xl shadow-lg hover:bg-zen-600 transition-all transform hover:scale-[1.02] flex items-center justify-between group"
        >
          <div>
            <h3 className="font-serif text-lg font-bold">叩问禅师</h3>
            <p className="text-zen-100 text-sm mt-1">寻求指引与智慧</p>
          </div>
          <span className="text-2xl group-hover:translate-x-1 transition-transform">💭</span>
        </button>
        
        <button 
          onClick={() => onViewChange(AppView.ANALYZE)}
          className="bg-zen-400 text-zen-900 p-6 rounded-xl shadow-lg hover:bg-zen-500 hover:text-white transition-all transform hover:scale-[1.02] flex items-center justify-between group"
        >
          <div>
            <h3 className="font-serif text-lg font-bold">慧眼识图</h3>
            <p className="text-zen-800 group-hover:text-zen-100 text-sm mt-1">识别经文或造像</p>
          </div>
          <span className="text-2xl group-hover:translate-x-1 transition-transform">👁️</span>
        </button>
      </div>

      <div className="text-center text-zen-400 text-sm mt-8">
        <p>日日是好日。</p>
      </div>
    </div>
  );
};

export default Dashboard;