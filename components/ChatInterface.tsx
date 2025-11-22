import React, { useState, useRef, useEffect } from 'react';
import { Message, Sender } from '../types';
import * as GeminiService from '../services/geminiService';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Start game on mount
  useEffect(() => {
    const initGame = async () => {
      setIsLoading(true);
      const introText = await GeminiService.startChat();
      addMessage(introText, Sender.Bot);
      setIsLoading(false);
    };
    initGame();
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (text: string, sender: Sender) => {
    const newMessage: Message = {
      id: Date.now().toString() + Math.random().toString(),
      text,
      sender,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const text = inputValue;
    setInputValue('');
    addMessage(text, Sender.User);
    setIsLoading(true);

    const response = await GeminiService.sendMessage(text);
    addMessage(response, Sender.Bot);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#050510] relative overflow-hidden">
      {/* Overlay UI Elements (Decor) */}
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#050510] to-transparent z-10 pointer-events-none"></div>

      {/* Header */}
      <div className="z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 glass-panel">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
             <span className="text-xl">🤖</span>
          </div>
          <div>
            <h2 className="font-tech text-white text-lg tracking-wide">ASTRO-LINK</h2>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
               <span className="text-xs text-blue-200 font-mono">ONLINE // 120FPS</span>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs font-mono text-blue-300">
           <span>CPU: 98%</span>
           <span>MEM: 64TB</span>
           <button className="px-3 py-1 border border-blue-500/30 rounded hover:bg-blue-500/20">PAUSE</button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 z-10 scroll-smooth"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex w-full ${msg.sender === Sender.User ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`
              max-w-[85%] md:max-w-[70%] 
              p-4 md:p-6 rounded-2xl text-base md:text-lg leading-relaxed shadow-xl
              transform transition-all duration-300 hover:scale-[1.01]
              ${msg.sender === Sender.User 
                ? 'bg-white text-blue-900 rounded-br-none' 
                : 'bg-[#003791] text-white rounded-bl-none border border-blue-400/20'}
            `}>
              {msg.sender === Sender.Bot && (
                 <div className="text-xs font-mono text-blue-300 mb-2 opacity-70">ASTRO BOT</div>
              )}
              <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start w-full">
             <div className="bg-[#003791] p-4 rounded-2xl rounded-bl-none border border-blue-400/20 flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
             </div>
          </div>
        )}
        
        {/* Spacer for bottom input */}
        <div className="h-24"></div>
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full p-4 z-30">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-full"></div>
          <div className="relative glass-panel rounded-full p-2 flex items-center gap-2 shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-white/20">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Command Astro..."
              disabled={isLoading}
              className="flex-1 bg-transparent border-none outline-none text-white px-6 py-3 placeholder-blue-300/50 font-medium"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className={`
                p-4 rounded-full transition-all duration-300 flex items-center justify-center
                ${!inputValue.trim() || isLoading 
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_15px_#2563eb]'}
              `}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;