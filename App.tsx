import React, { useState } from 'react';
import { AppView } from './types';
import Navigation from './components/Navigation.tsx'; // 修复：添加 .tsx 扩展名
import Dashboard from './components/Dashboard.tsx';   // 修复：添加 .tsx 扩展名
import ChatBot from './components/ChatBot.tsx';       // 修复：添加 .tsx 扩展名
import ImageAnalyzer from './components/ImageAnalyzer.tsx'; // 修复：添加 .tsx 扩展名
import Timer from './components/Timer.tsx';           // 修复：添加 .tsx 扩展名

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onViewChange={setCurrentView} />;
      case AppView.CHAT:
        return <ChatBot />;
      case AppView.ANALYZE:
        return <ImageAnalyzer />;
      case AppView.TIMER:
        return <Timer />;
      default:
        return <Dashboard onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-zen-100 text-zen-900 font-sans flex flex-col">
      <header className="bg-zen-800 text-zen-50 p-4 shadow-md relative z-10">
        <h1 className="text-2xl font-serif text-center tracking-wider">ZenFlow 禅流</h1>
      </header>
        
      <main className="flex-grow overflow-hidden relative">
        {renderView()}
      </main>

      <Navigation currentView={currentView} onViewChange={setCurrentView} />
    </div>
  );
};

export default App;
