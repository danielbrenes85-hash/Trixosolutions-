import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isHovering, setIsHovering] = useState(false);

  const whatsappNumber = '50670259649'; // Número de WhatsApp oficial de Trixo Solutions
  const message = encodeURIComponent('Hola, tengo preguntas sobre la Campaña Rosa y Salud Integral de Trixo Solutions.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center group"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* WhatsApp Button - Floating Bubble with Official Colors */}
      <div className="relative">
        {/* Animated pulse background - Rosa Vibrante gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-rosa-primary to-teal-brand rounded-full blur-lg transition-opacity duration-300 ${
            isHovering ? 'opacity-100 dark:opacity-80' : 'opacity-0'
          }`}
        />

        {/* Main Button - WhatsApp Green with Rosa accent on hover */}
        <div
          className={`relative w-16 h-16 bg-gradient-to-br from-[#25D366] to-[#20BA63] dark:from-[#25D366] dark:to-[#1fa855] rounded-full shadow-2xl dark:shadow-xl flex items-center justify-center cursor-pointer transition-all duration-200 border-2 border-white dark:border-slate-800 ${
            isHovering ? 'shadow-lg shadow-rosa-primary/50 dark:shadow-rosa-primary/30 scale-110' : ''
          }`}
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </div>

        {/* Tooltip - appears on hover */}
        <div
          className={`absolute bottom-20 right-0 bg-magenta-deep text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-heading font-bold shadow-lg dark:shadow-xl transition-all duration-200 pointer-events-none ${
            isHovering ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
          }`}
        >
          Enviar Mensaje
          <div className="absolute -bottom-1 right-3 w-2 h-2 bg-magenta-deep transform rotate-45" />
        </div>

        {/* Animated pulse ring - Rosa Vibrante */}
        <div
          className={`absolute inset-0 rounded-full border-2 border-rosa-primary transition-all duration-500 ${
            isHovering ? 'scale-125 opacity-100' : 'scale-100 opacity-50 animate-pulse'
          }`}
          style={{
            animation: isHovering ? 'none' : 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}
        />
      </div>
    </a>
  );
}
