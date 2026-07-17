import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, HeartPulse, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  onSelectGuideCategory: (category: 'breast' | 'prostate') => void;
}

const PARALLAX_IMAGE = '/images/awareness_hero_1784066917838.jpg';
const HERO_OVERLAY_IMAGE = '/images/imagen hero.png';

export default function Hero({ onScrollToSection, onSelectGuideCategory }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  // Lightweight parallax: translate the background layer at a fraction of scroll speed.
  useEffect(() => {
    let ticking = false;

    const applyParallax = () => {
      if (bgRef.current) {
        const offset = window.scrollY * 0.35;
        bgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.15)`;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    applyParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectCategoryAndScroll = (category: 'breast' | 'prostate') => {
    onSelectGuideCategory(category);
    onScrollToSection('guias');
  };

  return (
    <section id="inicio" className="relative">

      {/* Parallax Banner with Hero Image */}
      <div className="relative min-h-[88vh] flex items-center overflow-hidden bg-magenta-deep">
        <div
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url(${PARALLAX_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Gradient overlay for legibility + brand tone with official colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-magenta-deep/95 via-magenta-deep/80 to-teal-brand/40" />
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] bg-brand-blue/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-brand-teal/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full">
          <div className="flex items-center gap-8">
          <div className="max-w-2xl animate-fade-in-up flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-heading font-bold text-white uppercase tracking-wider mb-6">
              <HeartPulse className="w-3.5 h-3.5 text-pink-soft animate-pulse" />
              <span>Campaña de Prevención Trixo Solutions</span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-tight mb-5 tracking-tight">
              Detectar a tiempo <br className="hidden sm:inline" />
              es <span className="text-pink-soft">amor propio</span>.
            </h1>

            <p className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-xl mb-8 font-body font-light">
              Guías clínicas claras, una evaluación de riesgo anónima y recordatorios que no dejan pasar
              la fecha. Todo en un solo lugar, pensado para ti y para quienes cuidas.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onScrollToSection('chequeo')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-card text-sm font-bold text-white bg-rosa-primary hover:bg-[#D6156B] shadow-lg shadow-rosa-primary/30 transition-all duration-brand hover:-translate-y-0.5 cursor-pointer font-heading"
              >
                <Sparkles className="w-4 h-4" />
                <span>Iniciar Evaluación de Riesgo</span>
              </button>
              <button
                onClick={() => onScrollToSection('guias')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-card text-sm font-bold text-white bg-white/10 border border-white/25 backdrop-blur-sm hover:bg-white/20 transition-all duration-brand cursor-pointer font-heading"
              >
                <span>Explorar Guías Clínicas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mt-8 text-slate-200 text-xs font-heading">
              <ShieldCheck className="w-4 h-4 text-emerald-300 flex-shrink-0" />
              <span>100% anónimo · Sin registro · Avalado por lineamientos de la OMS y la ACS</span>
            </div>
          </div>

          {/* Hero decorative image — visible on large screens */}
          <div className="hidden lg:block flex-shrink-0 animate-fade-in-up [animation-delay:300ms] [animation-fill-mode:backwards]">
            <img
              src={HERO_OVERLAY_IMAGE}
              alt="Trixo Salud - Prevención activa"
              className="w-72 xl:w-80 h-auto drop-shadow-2xl rounded-3xl opacity-90"
            />
          </div>
          </div>
        </div>
      </div>

      {/* Quick Access Strip — overlaps the parallax banner */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up [animation-delay:150ms] [animation-fill-mode:backwards]">

          {/* Breast cancer — OFFICIAL Rosa Vibrante (#F43F85) */}
          <button
            onClick={() => handleSelectCategoryAndScroll('breast')}
            className="group text-left card-brand p-6 hover:-translate-y-1"
          >
            <div className="w-11 h-11 rounded-xl bg-rosa-primary/10 text-rosa-primary flex items-center justify-center font-bold mb-4 font-heading text-lg">
              ♀
            </div>
            <h3 className="font-heading font-bold text-base text-magenta-deep group-hover:text-rosa-primary transition-colors">
              Campaña Rosa
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed mt-1 mb-3">
              Autoexamen mensual y mamografías: tu guía contra el cáncer de mama.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-rosa-primary">
              Ver guía <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          {/* Prostate — OFFICIAL Teal (#0094B6) */}
          <button
            onClick={() => handleSelectCategoryAndScroll('prostate')}
            className="group text-left card-brand p-6 border-teal-brand hover:-translate-y-1"
          >
            <div className="w-11 h-11 rounded-xl bg-teal-brand/10 text-teal-brand flex items-center justify-center font-bold mb-4 font-heading text-lg">
              ♂
            </div>
            <h3 className="font-heading font-bold text-base text-magenta-deep group-hover:text-teal-brand transition-colors">
              Salud de Próstata
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed mt-1 mb-3">
              PSA anual y chequeo clínico: rompe el tabú, protege tu salud.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-brand">
              Ver guía <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </button>

          {/* Impact stat — brand teal, general chrome */}
          <div className="bg-bento-dark text-white rounded-3xl p-6 shadow-lg shadow-slate-900/10 relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-brand-teal/20 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-baseline gap-1.5 mb-1 relative">
              <span className="text-4xl font-black font-display text-brand-teal-light tracking-tight">95%</span>
              <span className="text-sm font-semibold text-slate-300">curable</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed relative">
              El cáncer de mama detectado a tiempo es altamente tratable con tamizaje clínico regular.
            </p>
            <div className="flex items-center gap-1.5 mt-4 text-[10px] text-slate-400 font-mono relative">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Fuente: OMS / American Cancer Society</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
