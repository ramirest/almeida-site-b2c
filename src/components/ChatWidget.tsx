"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // tiny pop sound in base64 to ensure it works without external assets
    const audio = new Audio("data:audio/mp3;base64,//NExAAAAANIAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NExAAAAANIAAAAAExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq");
    audioRef.current = audio;

    const timer = setTimeout(() => {
      if (!hasOpened) {
        setIsOpen(true);
        setHasOpened(true);
        // Play sound if browser allows (might be blocked by autoplay policies)
        try {
          audioRef.current?.play().catch(() => {});
        } catch (e) {}
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [hasOpened]);

  const toggleChat = () => {
    if (!isOpen) {
      try {
        audioRef.current?.play().catch(() => {});
      } catch (e) {}
    }
    setIsOpen(!isOpen);
    setHasOpened(true);
  };

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "5516999999999";
    const text = "Olá! Vim pelo site e gostaria de saber mais sobre os projetos de vidro.";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 mb-4 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Almeida Decore</h4>
                  <p className="text-xs text-white/80">Online agora</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1.5 rounded-full transition-colors"
                aria-label="Cerrar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-gray-50 flex-grow">
              <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 text-sm text-gray-700 leading-relaxed max-w-[90%]">
                Olá! Bem-vindo à Almeida Decore. Sou a assistente virtual e estou aqui para agilizar seu atendimento. Como posso ajudar a transformar seu projeto hoje?
              </div>
              <div className="text-[10px] text-gray-400 mt-1 ml-1">{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
            </div>

            {/* Footer Form */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form onSubmit={handleWhatsAppRedirect} className="flex items-center gap-2">
                <input 
                  type="text" 
                  placeholder="Digite sua mensagem..." 
                  className="w-full bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  readOnly
                  onClick={handleWhatsAppRedirect}
                />
                <button 
                  type="submit"
                  className="bg-primary text-white p-2 rounded-full hover:bg-primary-dark transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={toggleChat}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 relative group"
        aria-label="Abrir WhatsApp"
      >
        <span className="absolute flex h-full w-full">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40"></span>
        </span>
        {isOpen ? <X className="w-6 h-6 relative z-10" /> : <MessageCircle className="w-7 h-7 relative z-10" />}
      </button>
    </div>
  );
}
