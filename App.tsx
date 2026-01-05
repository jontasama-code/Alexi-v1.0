
import React, { useState } from 'react';
import { AppTab } from './types';
import CharacterProfile from './components/CharacterProfile';
import ChatView from './components/ChatView';
import VisionView from './components/VisionView';
import AudioView from './components/AudioView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CHAT);

  return (
    <div className="min-h-screen pb-24 md:pb-8">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded font-bold text-xs">A</div>
            <span className="alexi-font text-2xl tracking-tight">Alexi <span className="text-white/40 italic">v1.0</span></span>
        </div>
        <nav className="hidden md:flex gap-8">
            <button 
                onClick={() => setActiveTab(AppTab.CHAT)}
                className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === AppTab.CHAT ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
            >
                Chat
            </button>
            <button 
                onClick={() => setActiveTab(AppTab.VISION)}
                className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === AppTab.VISION ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
            >
                Vision
            </button>
            <button 
                onClick={() => setActiveTab(AppTab.AUDIO)}
                className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === AppTab.AUDIO ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
            >
                Audio
            </button>
        </nav>
        <div className="flex items-center gap-4">
             <div className="text-[10px] text-white/40 font-mono hidden sm:block">GEN-3-PRO CONNECTED</div>
             <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <CharacterProfile />
        
        <div className="mt-8">
            {activeTab === AppTab.CHAT && <ChatView />}
            {activeTab === AppTab.VISION && <VisionView />}
            {activeTab === AppTab.AUDIO && <AudioView />}
        </div>
      </main>

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 h-16 glass-panel rounded-2xl flex items-center justify-around px-4 z-50 border border-white/10 shadow-2xl">
        <button 
            onClick={() => setActiveTab(AppTab.CHAT)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.CHAT ? 'text-white scale-110' : 'text-white/40'}`}
        >
            <i className="fa-solid fa-message text-lg"></i>
            <span className="text-[10px] uppercase font-bold tracking-tighter">Talk</span>
        </button>
        <button 
            onClick={() => setActiveTab(AppTab.VISION)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.VISION ? 'text-white scale-110' : 'text-white/40'}`}
        >
            <i className="fa-solid fa-eye text-lg"></i>
            <span className="text-[10px] uppercase font-bold tracking-tighter">See</span>
        </button>
        <button 
            onClick={() => setActiveTab(AppTab.AUDIO)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === AppTab.AUDIO ? 'text-white scale-110' : 'text-white/40'}`}
        >
            <i className="fa-solid fa-microphone text-lg"></i>
            <span className="text-[10px] uppercase font-bold tracking-tighter">Hear</span>
        </button>
      </div>

      {/* Decorative footer elements */}
      <footer className="max-w-4xl mx-auto px-6 mt-16 pb-12 opacity-20 text-[10px] uppercase tracking-[0.5em] text-center pointer-events-none">
        Authenticity over everything • No synthetic perfection
      </footer>
    </div>
  );
};

export default App;
