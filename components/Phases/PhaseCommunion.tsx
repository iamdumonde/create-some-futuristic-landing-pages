import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';
import { createChatSession } from '../../services/geminiService';
import { Message } from '../../types';
import { Chat } from "@google/genai";

interface PhaseCommunionProps {
  onNext: () => void;
}

const PhaseCommunion: React.FC<PhaseCommunionProps> = ({ onNext }) => {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const session = createChatSession();
    setChatSession(session);

    // Initial greeting
    setMessages([{
      id: 'init',
      sender: 'ENTITY',
      text: "Je suis le Gardien du Protocole. Je détiens la connaissance concernant l'Architecte (IAMDUMONDE). Que souhaitez-vous savoir sur sa vision, ses compétences ou ses origines ?",
      timestamp: Date.now()
    }]);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !chatSession) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'USER',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const result = await chatSession.sendMessage({ message: userMsg.text });
      const responseText = result.text || "Le signal est faible... veuillez reformuler.";
      
      const entityMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ENTITY',
        text: responseText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, entityMsg]);
    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-3xl z-10 flex flex-col h-[60vh]"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-alien text-cyan-400 mb-2">COMMUNION AVEC L'ENTITÉ</h2>
        <p className="text-xs text-gray-500 font-code">CONNEXION QUANTIQUE ÉTABLIE. LATENCE: 0.0ms</p>
      </div>

      <div className="flex-1 overflow-y-auto bg-black/40 border border-white/10 rounded-sm p-4 mb-4 backdrop-blur-sm space-y-4 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
        
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, x: msg.sender === 'USER' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${msg.sender === 'USER' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start max-w-[80%] ${msg.sender === 'USER' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
              <div className={`p-2 rounded-full ${msg.sender === 'USER' ? 'bg-cyan-900/50 text-cyan-400' : 'bg-purple-900/50 text-purple-400'}`}>
                {msg.sender === 'USER' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-3 text-sm md:text-base rounded-sm font-code leading-relaxed ${
                msg.sender === 'USER' 
                  ? 'bg-cyan-950/30 text-cyan-100 border-r-2 border-cyan-600' 
                  : 'bg-purple-950/30 text-purple-100 border-l-2 border-purple-600'
              }`}>
                {msg.text}
              </div>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-2 text-purple-400 text-xs font-code pl-12 animate-pulse">
            <span>L'entité formule une réponse...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="relative flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Interrogez le système..."
          className="flex-1 bg-black/60 border border-white/20 p-3 pl-4 text-white font-code focus:outline-none focus:border-cyan-500 transition-colors"
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isTyping}
          className="bg-cyan-900/50 px-6 border border-cyan-700 text-cyan-400 hover:bg-cyan-800/50 transition-colors disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>

      <div className="mt-6 flex justify-center">
        <button 
          onClick={onNext} 
          className="text-xs text-gray-500 hover:text-white underline transition-colors font-code uppercase tracking-widest"
        >
          Sauter la communion et initier la transmission
        </button>
      </div>
    </motion.div>
  );
};

export default PhaseCommunion;