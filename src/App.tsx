import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveGuides from './components/InteractiveGuides';
import RiskAssessment from './components/RiskAssessment';
import HealthyHabits from './components/HealthyHabits';
import ReminderScheduler from './components/ReminderScheduler';
import ResourceGallery from './components/ResourceGallery';
import GallerySection from './components/GallerySection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Reveal from './components/Reveal';
import { ShieldAlert, ArrowUp } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [selectedCategory, setSelectedCategory] = useState<'breast' | 'prostate'>('breast');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Monitor scroll positioning to update active navigation links in navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset for navbar height
      
      const sections = ['inicio', 'guias', 'chequeo', 'habitos', 'recordatorios', 'recursos'];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section === 'recordatorios' ? 'recordatorios' : section);
            break;
          }
        }
      }

      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const targetId = sectionId === 'recordatorios' ? 'recordatorios' : sectionId === 'calculadora' ? 'chequeo' : sectionId;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(targetId);
    }
  };

  const handleSelectCategory = (category: 'breast' | 'prostate') => {
    setSelectedCategory(category);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-bento-bg text-slate-800 font-sans selection:bg-brand-teal/20 selection:text-brand-teal-hover">
      
      {/* 1. Navbar */}
      <Navbar onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* Main Container */}
      <main className="space-y-0">
        
        {/* 2. Hero Section */}
        <Hero 
          onScrollToSection={handleScrollToSection} 
          onSelectGuideCategory={handleSelectCategory} 
        />

        {/* 3. Interactive Health Guides */}
        <Reveal>
          <InteractiveGuides
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
        </Reveal>

        {/* 4. Risk Assessment Assessment Wizard */}
        <Reveal>
          <RiskAssessment />
        </Reveal>

        {/* 5. Healthy Habits */}
        <Reveal>
          <HealthyHabits />
        </Reveal>

        {/* 5.5. Gallery Section */}
        <Reveal>
          <GallerySection />
        </Reveal>

        {/* 6. Reminder Scheduler */}
        <Reveal>
          <div id="recordatorios">
            <ReminderScheduler />
          </div>
        </Reveal>

        {/* 7. Campaign Resources and Partnerships */}
        <Reveal>
          <ResourceGallery />
        </Reveal>

      </main>

      {/* Interactive Footer */}
      <footer className="bg-canvas-pink dark:bg-slate-950 border-t-4 border-pink-soft py-12" id="site-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">

            {/* Logo & Description Left */}
            <div className="md:col-span-8 text-left space-y-4">
              <div className="flex items-center space-x-3" id="footer-logo-container">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden">
                  <img
                    src="/images/trixo-logo.png"
                    alt="Trixo Solutions Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-heading font-bold text-2xl tracking-tight text-magenta-deep dark:text-pink-soft">
                  TRIXO<span className="text-teal-brand font-light ml-1">Salud</span>
                </span>
              </div>

              <p className="font-body text-sm text-slate-700 dark:text-slate-300 max-w-md leading-relaxed">
                En <strong>Trixo Solutions</strong>, el bienestar de nuestro equipo es prioridad. Juntos combatimos el cáncer fomentando hábitos saludables y autoexámenes tempranos para salvar vidas.
              </p>

              <p className="font-body text-xs text-slate-600 dark:text-slate-400">
                © 2026 <strong>Trixo Solutions</strong>. Todos los derechos reservados.
              </p>
            </div>

            {/* Links Column Right */}
            <div className="md:col-span-4 text-left md:text-right flex flex-col space-y-3 font-body text-sm text-slate-700 dark:text-slate-300">
              <span className="font-heading font-bold text-magenta-deep dark:text-pink-soft text-xs uppercase tracking-wider block mb-2">
                Enlaces de Interés
              </span>

              <button
                onClick={() => handleScrollToSection('inicio')}
                className="hover:text-rosa-primary dark:hover:text-rosa-primary transition-all duration-brand text-left md:text-right cursor-pointer smooth-transition"
                id="footer-link-inicio"
              >
                Inicio
              </button>
              <button
                onClick={() => handleScrollToSection('guias')}
                className="hover:text-rosa-primary dark:hover:text-rosa-primary transition-all duration-brand text-left md:text-right cursor-pointer smooth-transition"
                id="footer-link-guias"
              >
                Guías de Salud
              </button>
              <button
                onClick={() => handleScrollToSection('chequeo')}
                className="hover:text-teal-brand dark:hover:text-teal-brand transition-all duration-brand text-left md:text-right cursor-pointer smooth-transition"
                id="footer-link-chequeo"
              >
                Evaluación de Riesgo
              </button>
              <button
                onClick={() => handleScrollToSection('recursos')}
                className="hover:text-teal-brand dark:hover:text-teal-brand transition-all duration-brand text-left md:text-right cursor-pointer smooth-transition"
                id="footer-link-recursos"
              >
                Recursos
              </button>

              <div className="pt-3 border-t border-pink-soft dark:border-slate-700 flex md:justify-end gap-6 text-xs text-slate-600 dark:text-slate-400">
                <a href="#site-footer" className="hover:text-magenta-deep dark:hover:text-pink-soft smooth-transition transition-colors">Privacidad</a>
                <a href="#site-footer" className="hover:text-magenta-deep dark:hover:text-pink-soft smooth-transition transition-colors">Términos</a>
              </div>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t-2 border-pink-soft dark:border-slate-800 pt-8">
            {/* Credits and Health Advisory */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Health Advisory */}
              <div className="space-y-2">
                <h4 className="text-magenta-deep dark:text-pink-soft text-xs font-bold uppercase tracking-widest font-heading flex items-center gap-1">
                  <ShieldAlert className="w-4 h-4 text-rosa-primary" />
                  Consejo de Salud
                </h4>
                <p className="text-slate-700 dark:text-slate-400 text-xs font-body leading-relaxed">
                  Ninguna información digital puede ni debe sustituir el diagnóstico definitivo de un oncólogo, ginecólogo o urólogo calificado. Ante cualquier duda o anomalía persistente detectada, acude de inmediato a tu clínica u hospital de cabecera.
                </p>
              </div>

              {/* Design Credit */}
              <div className="space-y-2 text-left md:text-right">
                <p className="text-slate-700 dark:text-slate-400 text-xs font-body">
                  Diseño y Desarrollo: <span className="font-heading font-bold text-magenta-deep dark:text-pink-soft">Dani Brenes Design</span>
                </p>
                <p className="text-slate-600 dark:text-slate-500 text-[10px] font-heading">
                  Creado con Rigor Clínico y Empatía
                </p>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Action: Back to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 p-3 rounded-full bg-rosa-primary text-white shadow-lg hover:bg-[#D6156B] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer z-40"
          title="Subir al inicio"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

    </div>
  );
}
