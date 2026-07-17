import React, { useState } from 'react';
import { Sparkles, ShieldCheck, RefreshCw, AlertCircle, Calendar, CheckCircle2 } from 'lucide-react';

export default function RiskAssessment() {
  const [examType, setExamType] = useState<'none' | 'breast' | 'prostate'>('none');
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Breast Path states
  const [breastAnswers, setBreastAnswers] = useState({
    age: '',
    familyHistory: '',
    hasSymptoms: '',
    lastMamo: ''
  });

  // Prostate Path states
  const [prostateAnswers, setProstateAnswers] = useState({
    age: '',
    familyHistory: '',
    hasSymptoms: '',
    lastPSA: ''
  });

  const [assessmentResult, setAssessmentResult] = useState<any | null>(null);

  const resetAssessment = () => {
    setExamType('none');
    setCurrentStep(1);
    setBreastAnswers({ age: '', familyHistory: '', hasSymptoms: '', lastMamo: '' });
    setProstateAnswers({ age: '', familyHistory: '', hasSymptoms: '', lastPSA: '' });
    setAssessmentResult(null);
  };

  const startAssessment = (type: 'breast' | 'prostate') => {
    setExamType(type);
    setCurrentStep(1);
    setAssessmentResult(null);
  };

  const handleBreastAnswer = (key: string, value: string) => {
    setBreastAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleProstateAnswer = (key: string, value: string) => {
    setProstateAnswers(prev => ({ ...prev, [key]: value }));
  };

  const calculateBreastRisk = () => {
    const { age, familyHistory, hasSymptoms, lastMamo } = breastAnswers;
    let score = 0;
    
    if (age === '50-69') score += 2;
    if (age === '70+') score += 1;
    if (familyHistory === 'yes-direct') score += 4;
    if (familyHistory === 'yes-extended') score += 2;
    if (hasSymptoms === 'yes') score += 5;

    let riskLevel: 'Bajo' | 'Moderado' | 'Elevado' = 'Bajo';
    if (score >= 5) riskLevel = 'Elevado';
    else if (score >= 2) riskLevel = 'Moderado';

    const recommendations = [];
    if (hasSymptoms === 'yes') {
      recommendations.push('Agenda una consulta ginecológica o mastológica de urgencia para examinar los síntomas detectados.');
    }
    if (familyHistory === 'yes-direct') {
      recommendations.push('Al tener antecedentes directos de cáncer de mama, debes realizarte controles médicos anuales e informar a tu especialista sobre tu historial hereditario.');
    }
    if (age === '50-69') {
      recommendations.push('Te encuentras en el rango prioritario de tamizaje nacional. Debes realizarte una mamografía bilateral cada 2 años de forma obligatoria.');
    } else if (age === '40-49' && familyHistory !== 'no') {
      recommendations.push('Considera consultar con tu médico para iniciar mamografías anuales de forma temprana.');
    }
    if (lastMamo === 'never' || lastMamo === 'more-than-2') {
      recommendations.push('Ha transcurrido bastante tiempo o nunca te has realizado una mamografía. Es el momento perfecto para agendar tu cita.');
    }
    recommendations.push('Mantén la rutina mensual de tu autoexamen (7 días después del período).');

    setAssessmentResult({
      riskLevel,
      score,
      recommendations,
      headline: riskLevel === 'Elevado' 
        ? 'Se requiere control prioritario' 
        : riskLevel === 'Moderado' 
          ? 'Atención preventiva estándar' 
          : 'Excelente, mantén tus hábitos saludables'
    });
    setCurrentStep(5);
  };

  const calculateProstateRisk = () => {
    const { age, familyHistory, hasSymptoms, lastPSA } = prostateAnswers;
    let score = 0;
    
    if (age === '50-69') score += 2;
    if (age === '70+') score += 1;
    if (familyHistory === 'yes-direct') score += 4;
    if (hasSymptoms === 'yes') score += 5;

    let riskLevel: 'Bajo' | 'Moderado' | 'Elevado' = 'Bajo';
    if (score >= 5) riskLevel = 'Elevado';
    else if (score >= 2) riskLevel = 'Moderado';

    const recommendations = [];
    if (hasSymptoms === 'yes') {
      recommendations.push('La presencia de síntomas urinarios obstructivos o irritativos requiere una valoración urológica prioritaria. Podría tratarse de una hiperplasia benigna o inflamación, pero es vital descartar otras condiciones.');
    }
    if (familyHistory === 'yes-direct') {
      recommendations.push('Al tener familiares directos diagnosticados (padre o hermanos), tu riesgo es mayor. Se recomienda iniciar cribado clínico con PSA y tacto rectal anual a partir de los 45 años.');
    }
    if (age === '50-69') {
      recommendations.push('Estás en el rango de edad clave para el tamizaje. Te aconsejamos realizarte la prueba del PSA en sangre cada 1 o 2 años.');
    }
    if (lastPSA === 'never' || lastPSA === 'more-than-2') {
      recommendations.push('Es aconsejable que realices un análisis de Antígeno Prostático PSA para establecer una línea base de control.');
    }
    recommendations.push('Supera el tabú: el tacto rectal complementario es rápido y ayuda a detectar tumores que no elevan el PSA.');

    setAssessmentResult({
      riskLevel,
      score,
      recommendations,
      headline: riskLevel === 'Elevado' 
        ? 'Se requiere valoración médica' 
        : riskLevel === 'Moderado' 
          ? 'Control y seguimiento oportuno' 
          : 'Excelente, mantén la constancia'
    });
    setCurrentStep(5);
  };

  return (
    <section id="chequeo" className="py-20 bg-bento-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container styled in Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="assessment-bento-grid">
          
          {/* Main Wizard Card (8 columns) */}
          <div className="lg:col-span-8 bg-white border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm min-h-[460px]">
            {examType === 'none' && (
              <div className="space-y-6 flex flex-col justify-center h-full">
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/10 px-2.5 py-1 rounded-full">
                    Prevención Digital Segura
                  </span>
                  <h3 className="font-display font-extrabold text-3xl text-bento-dark mt-3">
                    Chequeo Inteligente de Riesgo
                  </h3>
                  <p className="text-slate-600 font-sans font-light text-sm sm:text-base leading-relaxed mt-2">
                    Responde un cuestionario clínico breve (100% anónimo e interactivo) elaborado según consensos internacionales de oncología. Descubre cuál es tu nivel de riesgo sugerido y obtén una pauta de acción preventiva personalizada.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => startAssessment('breast')}
                    className="group border border-brand-pink/20 hover:border-brand-pink/50 rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 bg-gradient-to-br hover:from-brand-pink/5 hover:to-transparent cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-pink/10 text-brand-pink flex items-center justify-center font-bold mb-4 font-display">
                      ♀
                    </div>
                    <h4 className="font-display font-bold text-lg text-bento-dark group-hover:text-brand-pink">Salud de Mama</h4>
                    <p className="text-slate-500 text-xs leading-relaxed mt-1">Evaluación personalizada para la Campaña Rosa y pautas de mamografía.</p>
                  </button>

                  <button
                    onClick={() => startAssessment('prostate')}
                    className="group border border-brand-blue/20 hover:border-brand-blue/50 rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 bg-gradient-to-br hover:from-brand-blue/5 hover:to-transparent cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue-light flex items-center justify-center font-bold mb-4 font-display">
                      ♂
                    </div>
                    <h4 className="font-display font-bold text-lg text-bento-dark group-hover:text-brand-blue">Salud de Próstata</h4>
                    <p className="text-slate-500 text-xs leading-relaxed mt-1">Evaluación preventiva masculina y pautas para la prueba de PSA.</p>
                  </button>
                </div>

                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-xs font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span><strong>Privacidad garantizada:</strong> No guardamos tus respuestas ni tus datos identificativos en ningún servidor externo. Todo ocurre en tu navegador de forma confidencial.</span>
                </div>
              </div>
            )}

            {/* Breast Wizard Path */}
            {examType === 'breast' && currentStep < 5 && (
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span className="text-brand-pink font-bold">♀ Cuestionario de Mama</span>
                    <span>Paso {currentStep} de 4</span>
                  </div>

                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="bg-brand-pink h-full transition-all duration-300" 
                      style={{ width: `${(currentStep / 4) * 100}%` }}
                    />
                  </div>

                  {/* Step 1: Age */}
                  {currentStep === 1 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">1. ¿Qué edad tienes actualmente?</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {['Menor de 40', '40-49', '50-69', '70 o más'].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              handleBreastAnswer('age', opt === '70 o más' ? '70+' : opt);
                              setCurrentStep(2);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-center transition-all ${
                              breastAnswers.age === (opt === '70 o más' ? '70+' : opt)
                                ? 'bg-brand-pink/10 text-brand-pink border-brand-pink'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Family History */}
                  {currentStep === 2 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">2. ¿Tienes antecedentes de cáncer de mama en tu familia?</h4>
                      <div className="flex flex-col gap-2">
                        {[
                          { val: 'no', label: 'No, ninguno en mi familia.' },
                          { val: 'yes-extended', label: 'Sí, en familia lejana (tías, primas o abuelas).' },
                          { val: 'yes-direct', label: 'Sí, familiares directos (madre, hermanas o hijas).' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              handleBreastAnswer('familyHistory', opt.val);
                              setCurrentStep(3);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-left transition-all ${
                              breastAnswers.familyHistory === opt.val
                                ? 'bg-brand-pink/10 text-brand-pink border-brand-pink'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Symptoms */}
                  {currentStep === 3 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">3. ¿Has palpado algún bulto, hundimiento del pezón, secreción o cambios en tu piel recientemente?</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {[
                          { val: 'no', label: 'No, ningún síntoma anormal.' },
                          { val: 'yes', label: 'Sí, he notado cambios sospechosos.' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              handleBreastAnswer('hasSymptoms', opt.val);
                              setCurrentStep(4);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-center transition-all ${
                              breastAnswers.hasSymptoms === opt.val
                                ? 'bg-brand-pink/10 text-brand-pink border-brand-pink'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Last Mammography */}
                  {currentStep === 4 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">4. ¿Cuándo fue tu última mamografía bilateral?</h4>
                      <div className="flex flex-col gap-2">
                        {[
                          { val: 'less-than-1', label: 'Hace menos de 1 año.' },
                          { val: '1-2', label: 'Hace entre 1 y 2 años.' },
                          { val: 'more-than-2', label: 'Hace más de 2 años.' },
                          { val: 'never', label: 'Nunca me he realizado una.' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              const updated = { ...breastAnswers, lastMamo: opt.val };
                              setBreastAnswers(updated);
                              // We can trigger risk calculation directly
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-left transition-all ${
                              breastAnswers.lastMamo === opt.val
                                ? 'bg-brand-pink/10 text-brand-pink border-brand-pink'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-between gap-3">
                  <button
                    onClick={() => {
                      if (currentStep === 1) resetAssessment();
                      else setCurrentStep(currentStep - 1);
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Atrás
                  </button>

                  {currentStep === 4 && (
                    <button
                      onClick={calculateBreastRisk}
                      disabled={!breastAnswers.lastMamo}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-pink hover:bg-brand-pink-hover disabled:opacity-50 cursor-pointer"
                    >
                      Calcular Diagnóstico Preventivo
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Prostate Wizard Path */}
            {examType === 'prostate' && currentStep < 5 && (
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span className="text-brand-blue font-bold">♂ Cuestionario de Próstata</span>
                    <span>Paso {currentStep} de 4</span>
                  </div>

                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="bg-brand-blue h-full transition-all duration-300" 
                      style={{ width: `${(currentStep / 4) * 100}%` }}
                    />
                  </div>

                  {/* Step 1: Age */}
                  {currentStep === 1 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">1. ¿Qué edad tienes actualmente?</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {['Menor de 45', '45-49', '50-69', '70 o más'].map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              handleProstateAnswer('age', opt === '70 o más' ? '70+' : opt);
                              setCurrentStep(2);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-center transition-all ${
                              prostateAnswers.age === (opt === '70 o más' ? '70+' : opt)
                                ? 'bg-brand-blue/10 text-brand-blue border-brand-blue'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Family History */}
                  {currentStep === 2 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">2. ¿Tienes antecedentes familiares directos de cáncer de próstata?</h4>
                      <div className="flex flex-col gap-2">
                        {[
                          { val: 'no', label: 'No, ningún familiar directo.' },
                          { val: 'yes-direct', label: 'Sí, mi padre o algún hermano tuvo cáncer de próstata.' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              handleProstateAnswer('familyHistory', opt.val);
                              setCurrentStep(3);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-left transition-all ${
                              prostateAnswers.familyHistory === opt.val
                                ? 'bg-brand-blue/10 text-brand-blue border-brand-blue'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Symptoms */}
                  {currentStep === 3 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">3. ¿Has experimentado dolor al orinar, dificultad para iniciar la micción, aumento de frecuencia por la noche o flujo débil?</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {[
                          { val: 'no', label: 'No, orino de forma regular y normal.' },
                          { val: 'yes', label: 'Sí, presento síntomas urinarios.' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              handleProstateAnswer('hasSymptoms', opt.val);
                              setCurrentStep(4);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-center transition-all ${
                              prostateAnswers.hasSymptoms === opt.val
                                ? 'bg-brand-blue/10 text-brand-blue border-brand-blue'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Last PSA */}
                  {currentStep === 4 && (
                    <div className="mt-8 space-y-4">
                      <h4 className="font-display font-bold text-xl text-bento-dark">4. ¿Cuándo fue tu última prueba de antígeno prostático (PSA)?</h4>
                      <div className="flex flex-col gap-2">
                        {[
                          { val: 'less-than-1', label: 'Hace menos de 1 año.' },
                          { val: '1-2', label: 'Hace entre 1 y 2 años.' },
                          { val: 'more-than-2', label: 'Hace más de 2 años.' },
                          { val: 'never', label: 'Nunca me he realizado una.' }
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => {
                              const updated = { ...prostateAnswers, lastPSA: opt.val };
                              setProstateAnswers(updated);
                            }}
                            className={`p-4 text-xs font-bold rounded-xl border text-left transition-all ${
                              prostateAnswers.lastPSA === opt.val
                                ? 'bg-brand-blue/10 text-brand-blue border-brand-blue'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-between gap-3">
                  <button
                    onClick={() => {
                      if (currentStep === 1) resetAssessment();
                      else setCurrentStep(currentStep - 1);
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Atrás
                  </button>

                  {currentStep === 4 && (
                    <button
                      onClick={calculateProstateRisk}
                      disabled={!prostateAnswers.lastPSA}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue-hover disabled:opacity-50 cursor-pointer"
                    >
                      Calcular Diagnóstico Preventivo
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Step 5: Assessment Results Card */}
            {currentStep === 5 && assessmentResult && (
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span className="font-bold flex items-center gap-1.5">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                      Reporte Generado Exitosamente
                    </span>
                    <button 
                      onClick={resetAssessment}
                      className="text-brand-teal font-bold flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Reevaluar
                    </button>
                  </div>

                  {/* Results Display Grid */}
                  <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h4 className="text-xl font-extrabold text-bento-dark font-display">{assessmentResult.headline}</h4>
                      <p className="text-xs text-slate-500 font-sans mt-0.5">Basado en protocolos oficiales de cribado clínico.</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Riesgo Sugerido</span>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide mt-1 ${
                        assessmentResult.riskLevel === 'Elevado'
                          ? 'bg-red-100 text-red-700'
                          : assessmentResult.riskLevel === 'Moderado'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {assessmentResult.riskLevel}
                      </span>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="mt-6 space-y-4">
                    <h5 className="text-sm font-bold text-bento-dark font-display flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-brand-teal" />
                      Próximas Acciones Clínicas Recomendadas:
                    </h5>
                    
                    <ul className="space-y-2.5">
                      {assessmentResult.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-xs text-slate-700 font-sans leading-relaxed bg-white p-3.5 rounded-xl border border-slate-100 flex items-start gap-2.5 shadow-xs">
                          <CheckCircle2 className="w-4.5 h-4.5 text-brand-teal flex-shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                <div className="mt-8 p-3.5 bg-brand-teal/5 rounded-2xl border border-brand-teal/20 text-[11px] text-brand-teal-hover font-sans leading-relaxed flex gap-2">
                  <AlertCircle className="w-5 h-5 text-brand-teal flex-shrink-0" />
                  <p>
                    <strong>Nota Importante de Responsabilidad:</strong> Esta evaluación interactiva es un simulador preventivo informativo para promover la concientización y no reemplaza de ninguna manera el criterio médico, la mamografía oficial, el antígeno en sangre, ni el examen clínico especializado de tu doctor de cabecera.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Side Info Cards (4 columns) */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
            
            {/* Side Card 1: Official Sources */}
            <div className="bg-white border border-bento-border rounded-3xl p-6 shadow-sm flex flex-col justify-between h-1/2">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-bento-dark">Fuentes Clínicas</h4>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-sans mb-4">
                  Nuestros cuestionarios han sido validados utilizando los lineamientos preventivos de las siguientes agencias internacionales:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700 font-mono font-medium">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
                    <span>OMS (Organización Mundial de la Salud)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
                    <span>American Cancer Society (ACS)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
                    <span>Ministerio de Salud de Costa Rica</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-teal rounded-full"></span>
                    <span>NCI (National Cancer Institute)</span>
                  </li>
                </ul>
              </div>
              <div className="text-[10px] text-slate-400 font-mono pt-4 border-t border-slate-100">
                Garantía Científica
              </div>
            </div>

            {/* Side Card 2: Interactive Preventative Calendar Info */}
            <div className="bg-bento-dark text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between h-1/2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-5 h-5 text-brand-blue" />
                  <h4 className="font-display font-extrabold text-lg text-white">Próximo Paso</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed font-sans mb-4">
                  ¿Ya completaste tu evaluación de riesgo? El siguiente paso crucial es programar tus chequeos anuales y configurar un recordatorio inteligente para no olvidarlo.
                </p>
              </div>

              <div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs text-slate-300 font-mono mb-4 flex items-center justify-between">
                  <span>Recordatorio Automático:</span>
                  <span className="text-brand-blue font-bold">iCal Descargable</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">
                  Sección interactiva de recordatorios disponible más abajo.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
