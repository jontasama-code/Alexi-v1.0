
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAlexi } from '../services/geminiService';
import { Message } from '../types';

const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Finally you're here. I was starting to get bored in this room... What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithAlexi(input, messages.map(m => ({ role: m.role, text: m.text })));
      if (response) {
        setMessages(prev => [...prev, { role: 'model', text: response }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Ugh, my signal is trash. Try again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] glass-panel rounded-2xl overflow-hidden">
      <div className="p-4 border-bottom border-white/10 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
                <img src="https://picsum.photos/seed/alexi-thumb/100/100" className="object-cover w-full h-full" alt="Alexi" />
            </div>
            <div>
                <span className="font-bold text-sm tracking-wide">ALEXI</span>
                <span className="text-[10px] block text-green-500 opacity-80 uppercase tracking-widest font-bold">Online</span>
            </div>
        </div>
        <i className="fa-solid fa-ellipsis-vertical text-white/40"></i>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-white text-black font-medium' 
                : 'bg-white/10 text-white/90 border border-white/5'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 px-4 py-3 rounded-2xl flex gap-1">
              <div className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce delay-75"></div>
              <div className="w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-black/40 backdrop-blur-md">
        <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10 focus-within:border-white/30 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Talk to me..."
            className="flex-1 bg-transparent border-none outline-none px-3 py-2 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="w-10 h-10 flex items-center justify-center bg-white text-black rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            <i className="fa-solid fa-arrow-up text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
