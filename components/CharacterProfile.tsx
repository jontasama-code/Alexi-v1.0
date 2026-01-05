
import React from 'react';

const CharacterProfile: React.FC = () => {
  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden mb-6 group">
      <img 
        src="https://picsum.photos/seed/alexi-goth/1200/800" 
        alt="Alexi" 
        className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
      <div className="absolute bottom-6 left-6 text-left">
        <h1 className="alexi-font text-5xl md:text-7xl font-light italic text-white mb-2 tracking-tight">Alexi</h1>
        <p className="text-gray-400 text-sm uppercase tracking-[0.2em] font-medium flex items-center gap-2">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            Live from the void
        </p>
      </div>
      <div className="absolute top-6 right-6 flex flex-col items-end">
        <div className="text-xs text-white/40 bg-black/40 px-2 py-1 backdrop-blur-md rounded border border-white/10 mb-2">
            RAW FLASH PORTRAIT
        </div>
      </div>
    </div>
  );
};

export default CharacterProfile;
