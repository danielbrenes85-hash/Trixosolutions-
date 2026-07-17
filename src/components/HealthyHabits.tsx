import React, { useState, useEffect } from 'react';
import { Heart, Flame, ShieldAlert, CheckCircle2, Apple, Trophy, Sparkles, Smile } from 'lucide-react';

interface Habit {
  id: string;
  title: string;
  desc: string;
  icon: any;
  color: string;
  bgColor: string;
  details: string;
  benefits: string[];
  scientificFact: string;
}

export default function HealthyHabits() {
  const [activeHabitId, setActiveHabitId] = useState<string>('diet');
  const [dailyCommitments, setDailyCommitments] = useState({
    fruits: false,
    exercise: false,
    smokeFree: false,
    alcoholFree: false
  });
  const [streak, setStreak] = useState<number>(0);

  useEffect(() => {
    // Load daily commitments and streak from localStorage
    const savedCommitments = localStorage.getItem('trixo_daily_commitments');
    const savedStreak = localStorage.getItem('trixo_streak');
    
    if (savedCommitments) {
      try {
        setDailyCommitments(JSON.parse(savedCommitments));
      } catch (e) {}
    }
    if (savedStreak) {
      setStreak(parseInt(savedStreak, 10) || 0);
    }
  }, []);

  const toggleCommitment = (key: keyof typeof dailyCommitments) => {
    const updated = { ...dailyCommitments, [key]: !dailyCommitments[key] };
    setDailyCommitments(updated);
    localStorage.setItem('trixo_daily_commitments', JSON.stringify(updated));

    // Calculate streak update
    const allChecked = Object.values(updated).every(Boolean);
    if (allChecked) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem('trixo_streak', newStreak.toString());
    } else {
      // If we unchecked one and we were fully checked, we can leave streak as is or decrement. 
      // Let's keep streak robust, unchecking does not reset it completely to avoid frustration.
    }
  };

  const resetDailyTracker = () => {
    const reset = { fruits: false, exercise: false, smokeFree: false, alcoholFree: false };
    setDailyCommitments(reset);
    localStorage.setItem('trixo_daily_commitments', JSON.stringify(reset));
  };

  const habits: Habit[] = [
    {
      id: 'diet',
      title: 'Dieta Balanceada',
      desc: 'Alimentación rica en antioxidantes y fitonutrientes naturales.',
      icon: Apple,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      details: 'La incorporación constante de brócoli, coliflor, frutos rojos, espinacas y legumbres aporta compuestos químicos naturales (glucosinolatos, polifenoles) que inhiben el crecimiento tumoral y reparan el daño en el ADN celular.',
      benefits: [
        'Aporta altas concentraciones de vitamina C, E y beta-carotenos.',
        'Regula la microbiota intestinal estimulando el sistema inmunitario.',
        'Ayuda a mantener un índice de masa corporal idóneo, reduciendo la inflamación crónica.'
      ],
      scientificFact: 'Estudios clínicos comprueban que el consumo regular de verduras crucíferas reduce de manera significativa el riesgo relativo de tumores malignos.'
    },
    {
      id: 'exercise',
      title: 'Ejercicio Regular',
      desc: 'Mueve tu cuerpo al menos 30 minutos al día para balancear hormonas.',
      icon: Flame,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      details: 'El movimiento activa la circulación e influye directamente en el metabolismo de estrógenos y andrógenos. Esto disminuye la cantidad de receptores hormonales activos involucrados en el desarrollo del cáncer de mama y próstata.',
      benefits: [
        'Disminuye la resistencia a la insulina y el azúcar libre en sangre.',
        'Mejora el retorno linfático facilitando la eliminación de toxinas.',
        'Optimiza el bienestar mental al liberar endorfinas y dopamina.'
      ],
      scientificFact: '30 minutos de caminata rápida al día reduce la posibilidad de cáncer de mama hasta en un 20% en mujeres posmenopáusicas.'
    },
    {
      id: 'smoke',
      title: 'Evita el Tabaco',
      desc: 'Dejar el tabaco purifica tu organismo y protege tus células.',
      icon: ShieldAlert,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      details: 'El humo del tabaco contiene más de 70 sustancias cancerígenas que viajan por el torrente sanguíneo, provocando mutaciones en el ADN de las células de todo el cuerpo, incluyendo la vejiga, pulmones y próstata.',
      benefits: [
        'Los niveles de oxígeno en tus tejidos se normalizan a las pocas horas.',
        'Reduce el riesgo de desarrollar hasta 12 tipos diferentes de tumores.',
        'Incrementa significativamente tu calidad y expectativa de vida general.'
      ],
      scientificFact: 'Fumar duplica el riesgo de que el cáncer de próstata sea más agresivo y haga metástasis temprana.'
    },
    {
      id: 'alcohol',
      title: 'Modera el Alcohol',
      desc: 'Disminuir el consumo previene mutaciones y protege el hígado.',
      icon: Heart,
      color: 'text-brand-pink',
      bgColor: 'bg-brand-pink/5',
      details: 'El alcohol se metaboliza en acetaldehído, un carcinógeno celular sumamente potente que rompe el material genético de las células. Reducir su ingesta alivia el esfuerzo de filtración hepática y reduce factores inflamatorios.',
      benefits: [
        'Mejora drásticamente la calidad de tu sueño nocturno y el descanso.',
        'Reduce la concentración circulante de estrógenos en la sangre de las mujeres.',
        'Disminuye la probabilidad de padecer hipertensión y sobrepeso.'
      ],
      scientificFact: 'La OMS clasifica el alcohol en el Grupo 1 de sustancias carcinógenas directas.'
    }
  ];

  const activeHabit = habits.find(h => h.id === activeHabitId) || habits[0];

  return (
    <section id="habitos" className="py-20 bg-white border-t border-b border-bento-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-emerald-600 text-xs font-mono font-bold uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
            Prevención Primaria
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-bento-dark mt-4 tracking-tight">
            Hábitos de Vida: Tu Mayor Escudo Protector
          </h2>
          <p className="text-slate-600 font-sans font-light mt-3 text-sm sm:text-base">
            Adoptar decisiones de vida saludables disminuye hasta en un 40% la probabilidad de desarrollar cualquier tipo de cáncer. Explora la ciencia detrás de cada hábito e interactúa con nuestro plan de compromisos.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="habits-bento-grid">
          
          {/* 1. Habit Detail Card (Large - 8 columns) */}
          <div className="lg:col-span-8 bg-slate-50 border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm min-h-[460px]">
            <div>
              {/* Navigation Tabs for Habits */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                {habits.map((habit) => {
                  const Icon = habit.icon;
                  const isActive = activeHabitId === habit.id;
                  return (
                    <button
                      key={habit.id}
                      onClick={() => setActiveHabitId(habit.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                        isActive
                          ? `${habit.bgColor} ${habit.color} border-current ring-1 ring-current`
                          : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-6 h-6 mb-2" />
                      <span className="text-xs font-bold font-display">{habit.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Habit Details content */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${activeHabit.bgColor} ${activeHabit.color}`}>
                    Evidencia Científica
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Tasa de Prevención Activa</span>
                </div>

                <h3 className="font-display font-extrabold text-2xl text-bento-dark">
                  {activeHabit.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans">
                  {activeHabit.details}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {/* Benefits box */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-brand-teal" />
                      Beneficios Directos
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-600 font-sans">
                      {activeHabit.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fact box */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">Dato Médico Consensuado</h4>
                      <p className="text-xs text-slate-700 font-sans italic mt-2 leading-relaxed">
                        "{activeHabit.scientificFact}"
                      </p>
                    </div>
                    <p className="text-[9px] text-slate-400 font-mono mt-4">Fuente: IARC / OMS</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500 font-sans flex justify-between items-center">
              <span>Frecuencia recomendada: Hábitos diarios</span>
              <span className="font-bold text-brand-teal font-mono">#SaludTrixo</span>
            </div>
          </div>

          {/* 2. Habit Tracker Commitment Card (Small - 4 columns) */}
          <div className="lg:col-span-4 bg-bento-dark text-white border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60 font-bold flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-brand-teal" />
                  Compromiso Diario
                </span>
                <span className="text-[9px] bg-white/10 px-2.5 py-0.5 rounded-full text-brand-teal font-mono font-bold">Local</span>
              </div>

              <h3 className="font-display font-extrabold text-xl text-white mb-2">
                Mi Plan Preventivo Hoy
              </h3>
              <p className="text-slate-300 text-xs font-sans leading-relaxed mb-6">
                Elige adoptar pequeñas acciones diarias de salud. Completa las 4 de hoy para aumentar tu racha protectora.
              </p>

              {/* Commitments Checklist */}
              <div className="space-y-3">
                {[
                  { key: 'fruits' as const, label: 'Consumir porciones de frutas/verduras.' },
                  { key: 'exercise' as const, label: 'Realizar 30 mins de actividad física.' },
                  { key: 'smokeFree' as const, label: 'Mantenerse 100% libre de tabaco.' },
                  { key: 'alcoholFree' as const, label: 'Evitar o moderar el alcohol hoy.' }
                ].map((item) => {
                  const isChecked = dailyCommitments[item.key];
                  return (
                    <button
                      key={item.key}
                      onClick={() => toggleCommitment(item.key)}
                      className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-brand-teal/10 border-brand-teal/30 text-brand-teal-light'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <CheckCircle2 className={`w-4.5 h-4.5 flex-shrink-0 ${isChecked ? 'text-brand-teal' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Streak count indicator */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <Smile className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Racha Protectora</p>
                  <p className="text-[10px] text-slate-400 font-mono">Días consecutivos</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-3xl font-black font-display text-amber-400">{streak}</span>
                <span className="text-xs text-slate-400 block font-mono">días</span>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={resetDailyTracker}
              className="mt-4 text-[10px] text-center text-slate-500 hover:text-slate-300 underline font-mono w-full cursor-pointer"
            >
              Reiniciar plan de hoy
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
