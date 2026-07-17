import React, { useState } from 'react';
import { QrCode, Scan, Link, ExternalLink, ShieldCheck, Heart, Users } from 'lucide-react';

export default function ResourceGallery() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  const triggerScanSimulation = () => {
    setIsScanning(true);
    setScanSuccess(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
    }, 2200);
  };

  const officialLinks = [
    {
      title: 'Ministerio de Salud de Costa Rica',
      desc: 'Lineamientos nacionales oficiales de tamizaje para cáncer de mama y próstata.',
      url: 'https://www.ministeriodesalud.go.cr',
      category: 'Gobierno'
    },
    {
      title: 'OPS (Organización Panamericana de la Salud)',
      desc: 'Iniciativas globales de concientización y apoyo clínico integral en Latinoamérica.',
      url: 'https://www.paho.org',
      category: 'Internacional'
    },
    {
      title: 'CDC (Centros para el Control de Enfermedades)',
      desc: 'Guías completas sobre síntomas, factores de riesgo y prevención temprana.',
      url: 'https://www.cdc.gov',
      category: 'Investigación'
    }
  ];

  return (
    <section id="recursos" className="py-20 bg-white border-t border-bento-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-brand-blue text-xs font-mono font-bold uppercase tracking-widest bg-brand-blue/10 px-3.5 py-1.5 rounded-full">
            Enlaces y Enfoque Social
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-bento-dark mt-4 tracking-tight">
            Recursos Informativos y Campaña Activa
          </h2>
          <p className="text-slate-600 font-sans font-light mt-3 text-sm sm:text-base">
            Accede de manera directa y rápida a los portales oficiales de salud, profundiza en las investigaciones científicas o únete a nuestras campañas solidarias de apoyo comunitario.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="resources-bento-grid">
          
          {/* 1. QR Scanner Simulator (5 columns) */}
          <div className="lg:col-span-5 bg-slate-50 border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/10 px-2.5 py-1 rounded-full">
                  Acceso Móvil Instantáneo
                </span>
                <h3 className="font-display font-extrabold text-xl text-bento-dark mt-3">
                  Micrositio y QR Preventivo
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans mt-2">
                  Escanea el código QR desde tu celular para llevar las guías interactivas de salud contigo a todas partes o descárgalas en formato PDF portable de forma instantánea.
                </p>
              </div>

              {/* QR Image and laser animation container */}
              <div className="relative w-44 h-44 mx-auto bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-center overflow-hidden shadow-sm">
                {/* Laser line simulator */}
                {isScanning && (
                  <div className="absolute left-0 right-0 h-1 bg-brand-teal shadow-[0_0_8px_#0d9488] z-20 animate-bounce" style={{ top: '10%', animationDuration: '2s' }}></div>
                )}
                
                {/* Stylized QR Code SVG Drawing */}
                <div className={`relative transition-all duration-300 ${isScanning ? 'opacity-40 scale-95' : 'opacity-100 scale-100'}`}>
                  <QrCode className="w-36 h-36 text-slate-800" />
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-2 text-center">
                <button
                  onClick={triggerScanSimulation}
                  disabled={isScanning}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-brand-teal hover:bg-brand-teal-hover flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                >
                  <Scan className="w-4 h-4 animate-pulse" />
                  <span>{isScanning ? 'Escaneando código...' : 'Escanear con Simulador'}</span>
                </button>
              </div>

              {/* Success Notification Modal */}
              {scanSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-800 leading-relaxed font-sans">
                  <p className="font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 inline" />
                    ¡Simulación Exitosa!
                  </p>
                  <p className="mt-1">
                    Este código te dirige de forma instantánea al micrositio informativo de salud oficial. También puedes acceder haciendo clic en:
                  </p>
                  <a 
                    href="https://www.ministeriodesalud.go.cr" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-brand-teal font-bold hover:underline block mt-1 flex items-center gap-1 text-[10px]"
                  >
                    <span>Ir a Guías de Salud Oficiales</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 text-[10px] text-slate-400 font-mono text-center">
              Trixo Solutions • Campaña de Salud
            </div>
          </div>

          {/* 2. Official Health Portals Links (7 columns) */}
          <div className="lg:col-span-7 bg-white border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold">
                  <Link className="w-4 h-4" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-bento-dark">Portales e Instituciones Médicas</h3>
              </div>
              
              <p className="text-slate-500 text-xs sm:text-sm font-sans mb-6">
                Consulta directamente la fuente oficial. Recomendamos informarte a través de portales gubernamentales y agencias sanitarias internacionales, libres de desinformación publicitaria.
              </p>

              {/* Links stack */}
              <div className="space-y-3">
                {officialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-slate-50 border border-slate-200 hover:border-brand-blue/40 rounded-2xl transition-all duration-200 group cursor-pointer"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="px-2 py-0.5 rounded-md text-[8px] font-mono font-bold uppercase tracking-wider bg-slate-200 text-slate-600">
                          {item.category}
                        </span>
                        <h4 className="font-display font-bold text-sm text-bento-dark mt-1 group-hover:text-brand-blue transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-slate-500 text-xs font-sans mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-blue transition-colors flex-shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Garantía de contenido oficial libre de sesgos comerciales.</span>
            </div>
          </div>

          {/* 3. Community Solidary Campaign block (Full Width on Bento Layout - 12 columns) */}
          <div className="lg:col-span-12 bg-bento-dark text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-8 shadow-sm relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 left-0 w-48 h-48 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="space-y-4 max-w-2xl text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-pink/20 border border-brand-pink/30 text-[10px] font-mono font-bold text-brand-pink-light uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-brand-pink-light" />
                <span>Nuestra Comunidad Trixo</span>
              </div>
              
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Solidaridad y Acompañamiento en Equipo
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed font-sans font-light">
                Cada año, los equipos profesionales de Trixo Solutions se visten de rosa para multiplicar el mensaje preventivo. Apoyamos de forma activa actividades de recaudación, caminatas y foros informativos para llevar esperanza y concientización a todo Costa Rica. ¡La salud preventiva la construimos juntos!
              </p>
            </div>

            <div className="flex-shrink-0 flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-2xl max-w-xs text-center sm:text-left shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink flex-shrink-0 border border-brand-pink/20 mx-auto sm:mx-0">
                <Heart className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Unidos por la causa</p>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed mt-0.5">Participación voluntaria en la Campaña Rosa para la erradicación oncológica.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
