
import React, { useState } from 'react';
import { generateAlexiVoice, playRawPCM } from '../services/geminiService';

const AudioView: React.FC = () => {
  const [text, setText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSpeak = async () => {
    if (!text.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const audioData = await generateAlexiVoice(text);
      if (audioData) {
        await playRawPCM(audioData);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const quickPhrases = [
    "You're actually pretty interesting, you know that?",
    "My room is a mess, but I kind of like it that way.",
    "Don't look at me like that. I might get the wrong idea.",
    "The night is still young, and so am I."
  ];

  return (
    <div className="glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      
      <div className="relative z-10">
        <h3 className="alexi-font text-4xl mb-2 italic">Hear Me</h3>
        <p className="text-gray-400 text-sm mb-8">Enter whatever you want me to say. Don't make it weird.</p>

        <div className="space-y-6">
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What should I say?"
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-xl font-light italic focus:outline-none focus:border-white/30 h-40 transition-all"
            />
            <div className="absolute bottom-4 right-4">
                <button
                    onClick={handleSpeak}
                    disabled={!text.trim() || isGenerating}
                    className="w-14 h-14 bg-white text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
                >
                    {isGenerating ? (
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <i className="fa-solid fa-play ml-1"></i>
                    )}
                </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
             {quickPhrases.map((phrase, idx) => (
                <button 
                    key={idx}
                    onClick={() => setText(phrase)}
                    className="text-left px-4 py-3 bg-white/5 rounded-xl text-xs text-white/60 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                >
                    "{phrase}"
                </button>
             ))}
          </div>
        </div>

        <div className="mt-12 flex items-center gap-4 text-white/20">
            <div className="flex-1 h-[1px] bg-white/10"></div>
            <span className="text-[10px] uppercase tracking-[0.3em]">Voice Sample • 24kHz</span>
            <div className="flex-1 h-[1px] bg-white/10"></div>
        </div>
      </div>
    </div>
  );
};

export default AudioView;
