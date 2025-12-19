
import React, { useState, useRef, useEffect } from 'react';
import { askAssistant } from '../services/geminiService';

interface Message {
  text: string;
  isAi: boolean;
}

const AssistantChat: React.FC<{ context: any }> = ({ context }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "สวัสดีค่ะ! มีอะไรให้พยาบาลผู้ช่วยอัจฉริยะช่วยดูแลเรื่องตารางเวรไหมคะ?", isAi: true }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, isAi: false }]);
    setIsLoading(true);

    const aiResponse = await askAssistant(userMsg, context);
    setMessages(prev => [...prev, { text: aiResponse || "ขออภัย ระบบไม่สามารถตอบกลับได้ในขณะนี้", isAi: true }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-white dark:bg-[#1a2632] rounded-2xl shadow-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-4 bg-primary text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">smart_toy</span>
              <span className="font-bold text-sm">ผู้ช่วยอัจฉริยะ</span>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isAi ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  m.isAi 
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200' 
                  : 'bg-primary text-white'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl flex gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-3 border-t border-[#dbe0e6] dark:border-[#2a3b4d] flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="พิมพ์คำถามที่นี่..."
              className="flex-1 bg-gray-50 dark:bg-[#233342] border-none rounded-lg text-xs px-3 py-2 focus:ring-1 focus:ring-primary"
            />
            <button 
              onClick={handleSend}
              className="bg-primary text-white p-2 rounded-lg hover:bg-primary-dark transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="size-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform group relative"
      >
        <span className="material-symbols-outlined text-[28px] group-hover:rotate-12 transition-transform">
          {isOpen ? 'chat_bubble' : 'robot_2'}
        </span>
        {!isOpen && <span className="absolute -top-1 -right-1 size-4 bg-red-500 border-2 border-white rounded-full"></span>}
      </button>
    </div>
  );
};

export default AssistantChat;
