import { HeartPulse, Calendar, LayoutGrid, Heart, Sparkles } from 'lucide-react';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onScrollToSection, activeSection }: NavbarProps) {
  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: HeartPulse },
    { id: 'guias', label: 'Guías de Salud', icon: LayoutGrid },
    { id: 'chequeo', label: 'Evaluación de Riesgo', icon: Sparkles },
    { id: 'habitos', label: 'Estilo de Vida', icon: Heart },
    { id: 'recordatorios', label: 'Recordatorios', icon: Calendar },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-bento-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => onScrollToSection('inicio')}
          className="flex items-center space-x-3 cursor-pointer group"
          id="navbar-logo"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden">
            <img
              src="/images/trixo-logo.png"
              alt="Trixo Solutions Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-heading font-bold text-2xl tracking-tight text-magenta-deep flex items-center">
              TRIXO<span className="text-teal-brand font-light ml-1">Salud</span>
            </span>
            <div className="text-[10px] font-heading tracking-wider text-rosa-primary font-bold uppercase leading-none">
              Prevención Activa
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1" id="navbar-navigation">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScrollToSection(item.id)}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-semibold smooth-transition ${
                  isActive
                    ? 'bg-rosa-primary/10 text-rosa-primary border border-pink-soft'
                    : 'text-slate-600 hover:text-magenta-deep hover:bg-canvas-pink'
                }`}
                id={`nav-link-${item.id}`}
              >
                <IconComponent className={`w-4 h-4 ${isActive ? 'text-rosa-primary' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3" id="navbar-cta-container">
          <button
            onClick={() => onScrollToSection('chequeo')}
            className="btn-brand-primary flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-md"
            id="navbar-cta-btn"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            Haz tu Chequeo
          </button>
        </div>
      </div>
    </header>
  );
}
