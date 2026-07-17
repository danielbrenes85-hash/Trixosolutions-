import React, { useState, useEffect } from 'react';
import { Heart, Activity, CheckCircle2, Eye, Compass } from 'lucide-react';

interface InteractiveGuidesProps {
  selectedCategory: 'breast' | 'prostate';
  onSelectCategory: (category: 'breast' | 'prostate') => void;
}

export default function InteractiveGuides({ selectedCategory, onSelectCategory }: InteractiveGuidesProps) {
  // Active Breast Exam Step
  const [activeBreastStep, setActiveBreastStep] = useState<number>(1);
  
  // Active Mammogram Age Range
  const [mamoAgeRange, setMamoAgeRange] = useState<'40-49' | '50-74' | '75+'>('50-74');
  
  // Active Prostate Age Range
  const [prostateAgeRange, setProstateAgeRange] = useState<'40-44' | '45-49' | '50-69' | '70+'>('50-69');

  // Interactive Checklist states from localStorage
  const [checklist, setChecklist] = useState({
    observation: false,
    palpation: false,
    pressure: false,
    drainage: false,
    psaConsult: false,
    physicalExam: false
  });

  useEffect(() => {
    const saved = localStorage.getItem('trixo_health_checklist');
    if (saved) {
      try {
        setChecklist(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const toggleCheckItem = (key: keyof typeof checklist) => {
    const updated = { ...checklist, [key]: !checklist[key] };
    setChecklist(updated);
    localStorage.setItem('trixo_health_checklist', JSON.stringify(updated));
  };

  const clearChecklist = () => {
    const reset = {
      observation: false,
      palpation: false,
      pressure: false,
      drainage: false,
      psaConsult: false,
      physicalExam: false
    };
    setChecklist(reset);
    localStorage.setItem('trixo_health_checklist', JSON.stringify(reset));
  };

  // Breast Exam Steps Data
  const breastSteps = [
    {
      id: 1,
      title: 'Observación Visual',
      key: 'observation' as const,
      desc: 'Colócate de pie frente al espejo con los brazos a los lados. Observa con calma el aspecto general de tus senos.',
      details: 'Busca asimetrías marcadas (es normal tener diferencias leves), cambios en el color, bultos visibles, hundimiento del pezón, descamación de la piel, o texturas rugosas similares a una cáscara de naranja.',
      visualHint: 'Estilo: Frente al espejo, postura relajada.'
    },
    {
      id: 2,
      title: 'Palpación Circular',
      key: 'palpation' as const,
      desc: 'Levanta un brazo detrás de tu cabeza y usa las yemas de los tres dedos de la otra mano para examinar el seno contrario.',
      details: 'Realiza pequeños círculos de forma concéntrica o espiral, comenzando desde la parte externa (cerca de la axila) y avanzando progresivamente hacia el pezón. Ejerce tres niveles de presión: leve (capa superficial), media (capa media) y profunda (capa profunda).',
      visualHint: 'Estilo: Movimientos firmes y ordenados.'
    },
    {
      id: 3,
      title: 'Presión del Pezón',
      key: 'pressure' as const,
      desc: 'Toma el pezón suavemente entre tus dedos índice y pulgar, ejerciendo una ligera presión hacia afuera.',
      details: 'Observa si hay alguna secreción o salida de líquido sospechoso. Presta especial atención si el líquido es transparente, purulento o sanguinolento, ya que esto requiere valoración médica inmediata.',
      visualHint: 'Estilo: Compresión delicada.'
    },
    {
      id: 4,
      title: 'Drenaje de Axilas',
      key: 'drainage' as const,
      desc: 'Extiende tu palpación hacia la axila correspondiente y el hueco clavicular para examinar el sistema linfático.',
      details: 'Los conductos de drenaje linfático de las mamas se conectan con las axilas. Realiza masajes firmes buscando nódulos pequeños o bultos inflamados en la fosa axilar y sobre la clavícula.',
      visualHint: 'Estilo: Palpación en fosa axilar.'
    }
  ];

  return (
    <section id="guias" className="py-20 bg-white border-t border-b border-bento-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-teal text-xs font-mono font-bold uppercase tracking-widest bg-brand-teal/10 px-3.5 py-1.5 rounded-full">
            Protocolos de Detección
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-bento-dark mt-4 tracking-tight">
            Guías Clínicas Oficiales Hechas Simples
          </h2>
          <p className="text-slate-600 font-sans font-light mt-3 text-sm sm:text-base">
            No sustituimos la consulta con tu médico especialista, pero te brindamos guías resumidas y didácticas, avaladas internacionalmente, para facilitar tus chequeos preventivos de rutina.
          </p>
        </div>

        {/* Toggle Categories Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-2 border border-slate-200 shadow-inner max-w-md w-full">
            <button
              onClick={() => onSelectCategory('breast')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === 'breast'
                  ? 'bg-brand-pink text-white shadow-md shadow-brand-pink/20'
                  : 'text-slate-600 hover:text-bento-dark'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Campaña Rosa</span>
            </button>
            <button
              onClick={() => onSelectCategory('prostate')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === 'prostate'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20'
                  : 'text-slate-600 hover:text-bento-dark'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Salud de Próstata</span>
            </button>
          </div>
        </div>

        {/* Dynamic Content Grid based on category */}
        {selectedCategory === 'breast' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="breast-guides-grid">
            
            {/* 1. Autoexamen Step-by-Step (8 columns) */}
            <div className="lg:col-span-8 bg-slate-50 border border-bento-border rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div>
                <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-brand-pink uppercase tracking-widest bg-brand-pink/10 px-2.5 py-1 rounded-full">
                      Campaña Rosa / Mensual
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-bento-dark mt-2">
                      Autoexamen de Mama
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 font-sans italic">Hacer 7 días después del período</span>
                </div>

                {/* Steps Horizontal Navigation */}
                <div className="flex gap-2 border-b border-slate-200 pb-4 mb-6 overflow-x-auto">
                  {breastSteps.map((step) => (
                    <button
                      key={step.id}
                      onClick={() => setActiveBreastStep(step.id)}
                      className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                        activeBreastStep === step.id
                          ? 'bg-brand-pink text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-200/60 border border-slate-200'
                      }`}
                    >
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                        activeBreastStep === step.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {step.id}
                      </span>
                      <span>{step.title}</span>
                    </button>
                  ))}
                </div>

                {/* Active Step Detailed Details */}
                {(() => {
                  const currentStep = breastSteps[activeBreastStep - 1];
                  const isChecked = checklist[currentStep.key];
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id={`breast-step-${activeBreastStep}-content`}>
                      <div className="md:col-span-7 space-y-4">
                        <h4 className="text-lg font-bold text-bento-dark flex items-center gap-2">
                          <span className="text-brand-pink font-mono">Paso {currentStep.id}:</span>
                          {currentStep.title}
                        </h4>
                        <p className="text-slate-700 text-sm leading-relaxed font-sans font-medium">
                          {currentStep.desc}
                        </p>
                        <p className="text-slate-600 text-xs leading-relaxed font-sans font-light bg-white p-4 rounded-2xl border border-slate-200">
                          {currentStep.details}
                        </p>
                        
                        {/* Check-off step item */}
                        <div className="pt-2">
                          <button
                            onClick={() => toggleCheckItem(currentStep.key)}
                            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs font-bold transition-all duration-200 ${
                              isChecked
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-brand-pink/30 hover:bg-brand-pink/5'
                            }`}
                          >
                            <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'text-emerald-500 fill-emerald-100' : 'text-slate-400'}`} />
                            <span>{isChecked ? '¡Paso completado este mes!' : 'Marcar este paso como completado'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Visual Graphic Representation */}
                      <div className="md:col-span-5 flex items-center justify-center bg-white rounded-3xl p-6 border border-slate-200 relative min-h-[220px]">
                        {/* Stylized Vector Drawing representing exam step */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink/5 to-transparent rounded-3xl pointer-events-none"></div>
                        
                        <div className="text-center relative z-10 flex flex-col items-center">
                          {activeBreastStep === 1 && (
                            <div className="space-y-3">
                              <div className="relative w-24 h-24 mx-auto bg-brand-pink/10 rounded-full border border-brand-pink/20 flex items-center justify-center animate-pulse">
                                <Eye className="w-10 h-10 text-brand-pink" />
                                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-pink text-[8px] text-white flex items-center justify-center">!</span>
                                </span>
                              </div>
                              <p className="text-[10px] font-mono text-slate-500">Postura erguida frente al espejo</p>
                            </div>
                          )}

                          {activeBreastStep === 2 && (
                            <div className="space-y-3">
                              <div className="relative w-24 h-24 mx-auto">
                                <div className="absolute inset-0 bg-brand-pink/10 rounded-full border border-brand-pink/20 animate-spin [animation-duration:8s]"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full border border-slate-200 flex items-center justify-center">
                                  <Compass className="w-6 h-6 text-brand-pink" />
                                </div>
                              </div>
                              <p className="text-[10px] font-mono text-slate-500">Movimientos espirales de afuera hacia adentro</p>
                            </div>
                          )}

                          {activeBreastStep === 3 && (
                            <div className="space-y-3">
                              <div className="relative w-24 h-24 mx-auto bg-brand-pink/10 rounded-full border border-brand-pink/20 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white rounded-full border-2 border-brand-pink flex items-center justify-center scale-95 hover:scale-105 transition-transform duration-300">
                                  <span className="w-3 h-3 rounded-full bg-brand-pink"></span>
                                </div>
                              </div>
                              <p className="text-[10px] font-mono text-slate-500">Presión suave buscando secreción anormal</p>
                            </div>
                          )}

                          {activeBreastStep === 4 && (
                            <div className="space-y-3">
                              <div className="relative w-24 h-24 mx-auto bg-brand-pink/10 rounded-full border border-brand-pink/20 flex items-center justify-center">
                                <div className="w-16 h-16 bg-white rounded-full border border-slate-200 flex items-center justify-center">
                                  <Activity className="w-7 h-7 text-brand-pink animate-pulse" />
                                </div>
                              </div>
                              <p className="text-[10px] font-mono text-slate-500">Exploración axilar y ganglios de clavícula</p>
                            </div>
                          )}

                          <span className="mt-4 block text-[9px] bg-slate-100 text-slate-500 font-mono px-2 py-0.5 rounded-md uppercase tracking-wider">
                            Ilustración Didáctica
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}

              </div>

              {/* Progress Bar Footer */}
              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-500">
                <div className="flex gap-1.5 items-center">
                  <span className="font-bold text-slate-700">Mi Autoexamen Mensual:</span>
                  <span>
                    {Object.values(checklist).slice(0,4).filter(Boolean).length}/4 Pasos listos
                  </span>
                </div>
                <div className="w-32 bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-pink h-full transition-all duration-300"
                    style={{ width: `${(Object.values(checklist).slice(0,4).filter(Boolean).length / 4) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* 2. Programación de Mamografías (4 columns) */}
            <div className="lg:col-span-4 bg-white border border-bento-border rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-pink uppercase tracking-widest bg-brand-pink/10 px-2.5 py-1 rounded-full">
                  Examen Clínico Bilateral
                </span>
                
                <h3 className="font-display font-extrabold text-2xl text-bento-dark mt-2.5 mb-2">
                  Mamografías
                </h3>
                
                <p className="text-slate-500 text-xs font-sans leading-relaxed mb-6">
                  Consenso médico oficial sobre el cribado de cáncer de mama. Selecciona tu rango de edad para conocer el protocolo sugerido.
                </p>

                {/* Age selector buttons */}
                <div className="flex flex-col gap-2 mb-6">
                  {(['40-49', '50-74', '75+'] as const).map((range) => (
                    <button
                      key={range}
                      onClick={() => setMamoAgeRange(range)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer text-left flex justify-between items-center ${
                        mamoAgeRange === range
                          ? 'bg-brand-pink/10 text-brand-pink border border-brand-pink/30'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      <span>Rango de edad: {range} años</span>
                      {mamoAgeRange === range && <div className="w-2 h-2 rounded-full bg-brand-pink animate-ping"></div>}
                    </button>
                  ))}
                </div>

                {/* Dynamic details for the selected age */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 min-h-[140px] flex flex-col justify-center">
                  {mamoAgeRange === '40-49' && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-bento-dark uppercase tracking-wider font-mono text-brand-pink">Recomendación Sugerida</p>
                      <p className="text-xs text-slate-700 font-sans leading-relaxed">
                        Examen clínico e inicio de mamografía anual recomendado si existen <strong>antecedentes de cáncer de mama directos</strong> (madre, hermanas, abuela) o factores genéticos (BRCA1/2). Decisión guiada bajo criterio médico.
                      </p>
                    </div>
                  )}

                  {mamoAgeRange === '50-74' && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider font-mono flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 inline" />
                        Tamizaje Prioritario Obligatorio
                      </p>
                      <p className="text-xs text-slate-700 font-sans leading-relaxed">
                        Etapa de mayor beneficio preventivo. Se recomienda de forma prioritaria realizar una <strong>mamografía bilateral cada 2 años</strong>. Esto disminuye significativamente la tasa de mortalidad oncológica.
                      </p>
                    </div>
                  )}

                  {mamoAgeRange === '75+' && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold text-bento-dark uppercase tracking-wider font-mono">Control Personalizado</p>
                      <p className="text-xs text-slate-700 font-sans leading-relaxed">
                        Continuar con el tamizaje si la expectativa de vida del paciente es mayor de 10 años y el estado de salud en general es bueno. Consultar con el médico de familia para ajustar el espaciado entre mamografías.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-mono text-center">
                Avalado por la OMS y la ACS
              </div>
            </div>

          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="prostate-guides-grid">
            
            {/* 1. Protocolo de Próstata (8 columns) */}
            <div className="lg:col-span-8 bg-slate-50 border border-bento-border rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div>
                <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-brand-blue uppercase tracking-widest bg-brand-blue/10 px-2.5 py-1 rounded-full">
                      Salud Integral Masculina / Bienestar
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-bento-dark mt-2">
                      Detección de Cáncer de Próstata
                    </h3>
                  </div>
                  <span className="text-xs text-slate-500 font-sans italic">Superar los tabúes salva vidas</span>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed font-sans max-w-3xl mb-6">
                  El cáncer de próstata es el de mayor incidencia en hombres. No suele dar síntomas en etapas tempranas. Se detecta de forma muy sencilla y poco invasiva mediante un análisis de sangre (prueba del Antígeno Prostático Específico - PSA) complementado con una evaluación médica clínica integral.
                </p>

                {/* Age selector tabs for Prostate */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                  {(['40-44', '45-49', '50-69', '70+'] as const).map((range) => (
                    <button
                      key={range}
                      onClick={() => setProstateAgeRange(range)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer text-center border ${
                        prostateAgeRange === range
                          ? 'bg-brand-blue text-white border-brand-blue'
                          : 'bg-white hover:bg-slate-200/60 text-slate-600 border-slate-200'
                      }`}
                    >
                      {range} años
                    </button>
                  ))}
                </div>

                {/* Selected Age details for Prostate */}
                <div className="p-5 bg-white rounded-2xl border border-slate-200 min-h-[160px] flex flex-col justify-center">
                  {prostateAgeRange === '40-44' && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-bento-dark font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">Control Temprano Especializado</span>
                      <p className="text-sm text-slate-700 font-sans leading-relaxed">
                        Solo recomendado en hombres con <strong>muy alto riesgo</strong> (mutaciones genéticas conocidas en BRCA2, o con dos o más familiares directos con cáncer de próstata diagnosticado a una edad muy temprana, menor de 55 años).
                      </p>
                    </div>
                  )}

                  {prostateAgeRange === '45-49' && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-brand-blue font-mono uppercase bg-brand-blue-light px-2.5 py-1 rounded-md">Chequeo de Riesgo Medio-Alto</span>
                      <p className="text-sm text-slate-700 font-sans leading-relaxed">
                        Se recomienda iniciar la prueba del PSA si el hombre tiene <strong>antecedentes de primer grado</strong> (padre o hermanos) con cáncer de próstata antes de los 65 años, o si es de ascendencia afrodescendiente, que tiene una prevalencia mayor.
                      </p>
                    </div>
                  )}

                  {prostateAgeRange === '50-69' && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-emerald-700 font-mono uppercase bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1 w-fit">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        Tamizaje General Recomendado
                      </span>
                      <p className="text-sm text-slate-700 font-sans leading-relaxed">
                        Etapa principal. Todo hombre sano en este rango debe realizarse una <strong>prueba de Antígeno Prostático PSA anual</strong> en sangre junto a la evaluación clínica especializada. Es un procedimiento rápido e indoloro que permite detectar cualquier cambio a tiempo de forma segura.
                      </p>
                    </div>
                  )}

                  {prostateAgeRange === '70+' && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-bento-dark font-mono uppercase bg-slate-100 px-2.5 py-1 rounded-md">Evaluación Individualizada</span>
                      <p className="text-sm text-slate-700 font-sans leading-relaxed">
                        El tamizaje preventivo suele desaconsejarse a partir de los 70 o 75 años si la expectativa de vida estimada es menor a 10 años, debido al crecimiento sumamente lento de estos tumores. La decisión debe tomarse en conjunto con el médico.
                      </p>
                    </div>
                  )}
                </div>

              </div>

              {/* Check-off actions for Prostate */}
              <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-4">
                  <button
                    onClick={() => toggleCheckItem('psaConsult')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all duration-200 ${
                      checklist.psaConsult
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-brand-blue/5'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${checklist.psaConsult ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span>PSA en Sangre Anual</span>
                  </button>
                  <button
                    onClick={() => toggleCheckItem('physicalExam')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all duration-200 ${
                      checklist.physicalExam
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-brand-blue/5'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${checklist.physicalExam ? 'text-emerald-500' : 'text-slate-400'}`} />
                    <span>Consulta Urológica Anual</span>
                  </button>
                </div>
                
                <button
                  onClick={clearChecklist}
                  className="text-xs text-slate-400 hover:text-brand-pink underline font-mono cursor-pointer"
                >
                  Reiniciar mis marcas
                </button>
              </div>
            </div>

            {/* 2. Fact Sheet Taboos (4 columns) */}
            <div className="lg:col-span-4 bg-white border border-bento-border rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-blue uppercase tracking-widest bg-brand-blue/10 px-2.5 py-1 rounded-full">
                  Rompiendo Mitos
                </span>
                
                <h3 className="font-display font-extrabold text-2xl text-bento-dark mt-2.5 mb-2">
                  Verdades Clínicas
                </h3>
                
                <p className="text-slate-500 text-xs font-sans leading-relaxed mb-6">
                  Es momento de erradicar los mitos y temores infundados en torno a la salud de próstata.
                </p>

                <div className="space-y-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-brand-blue font-mono mb-1">Mito vs Realidad</p>
                    <p className="text-[11px] text-slate-600 font-sans leading-relaxed">
                      "El examen clínico es la única forma de diagnosticar." <br />
                      <strong>Falso:</strong> El 80% de las sospechas se detectan primero con el simple examen de sangre PSA. Son exámenes complementarios.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-brand-pink font-mono mb-1">Efectividad</p>
                    <p className="text-[11px] text-slate-600 font-sans leading-relaxed">
                      La detección precoz del cáncer de próstata incrementa las tasas de curación y control efectivo a largo plazo a casi un 100%.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-mono text-center">
                Avalado por la AUA y la OPS
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
