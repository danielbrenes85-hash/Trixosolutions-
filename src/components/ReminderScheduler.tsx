import React, { useState, useEffect } from 'react';
import { Calendar, Download, Trash2, CheckCircle2, Sparkles, Bell, Mail } from 'lucide-react';

interface ReminderItem {
  id: string;
  name: string;
  type: 'breast-self-exam' | 'mammogram' | 'prostate-psa';
  email: string;
  date: string;
}

export default function ReminderScheduler() {
  const [reminders, setReminders] = useState<ReminderItem[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    type: 'breast-self-exam' as const,
    email: '',
    date: ''
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('trixo_saved_reminders');
    if (saved) {
      try {
        setReminders(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date) return;

    const newReminder: ReminderItem = {
      id: Date.now().toString(),
      name: formData.name || 'Paciente',
      type: formData.type,
      email: formData.email,
      date: formData.date
    };

    const updated = [...reminders, newReminder];
    setReminders(updated);
    localStorage.setItem('trixo_saved_reminders', JSON.stringify(updated));

    setSuccessMessage(`¡Recordatorio programado con éxito para el ${formData.date}!`);
    setTimeout(() => setSuccessMessage(null), 5000);

    // Reset Form
    setFormData({
      name: '',
      type: 'breast-self-exam',
      email: '',
      date: ''
    });
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(r => r.id !== id);
    setReminders(updated);
    localStorage.setItem('trixo_saved_reminders', JSON.stringify(updated));
  };

  const getDaysCountdown = (dateStr: string) => {
    const targetDate = new Date(dateStr);
    const today = new Date();
    // Normalize hours
    targetDate.setHours(0,0,0,0);
    today.setHours(0,0,0,0);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Fecha expirada';
    if (diffDays === 0) return '¡Es hoy!';
    if (diffDays === 1) return 'Mañana';
    return `Faltan ${diffDays} días`;
  };

  const getTypeName = (type: string) => {
    if (type === 'breast-self-exam') return 'Autoexamen de Mama';
    if (type === 'mammogram') return 'Mamografía Bilateral';
    return 'Chequeo PSA Próstata';
  };

  const getBadgeStyle = (type: string) => {
    if (type === 'breast-self-exam') return 'bg-pink-100 text-pink-700';
    if (type === 'mammogram') return 'bg-emerald-100 text-emerald-700';
    return 'bg-sky-100 text-sky-700';
  };

  // Generate iCal ICS calendar download
  const downloadICS = (reminder: ReminderItem) => {
    const title = `Trixo Control Preventivo: ${getTypeName(reminder.type)}`;
    const desc = `Recordatorio preventivo oficial. Hola ${reminder.name}, este es tu compromiso de salud. La detección temprana salva vidas.`;
    
    // Convert 2026-07-16 to 20260716
    const cleanDate = reminder.date.replace(/-/g, '');
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TrixoSalud//Recordatorio Preventivo//ES',
      'BEGIN:VEVENT',
      `UID:${reminder.id}@trixosalud.com`,
      `DTSTART:${cleanDate}T090000`,
      `DTEND:${cleanDate}T100000`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'BEGIN:VALARM',
      'TRIGGER:-PT1D', // Alert 1 day before
      'ACTION:DISPLAY',
      'DESCRIPTION:Recordatorio de control preventivo Trixo',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `recordatorio-trixo-${reminder.type}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="recordatorios" className="py-20 bg-bento-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="reminders-bento-grid">
          
          {/* 1. Scheduler Form (Large - 7 columns) */}
          <div className="lg:col-span-7 bg-white border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center">
                  <Bell className="w-5 h-5 animate-swing" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-teal uppercase tracking-widest block">Programa tu Alerta</span>
                  <h3 className="font-display font-extrabold text-2xl text-bento-dark">No lo Dejes Pasar</h3>
                </div>
              </div>

              <p className="text-slate-500 text-xs sm:text-sm font-sans mb-6">
                El ritmo de vida puede hacernos olvidar las fechas más importantes. Selecciona una fecha conveniente para realizar tu autoexamen mensual o acudir a tus estudios clínicos, e integra una alerta en tu calendario favorito.
              </p>

              {successMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-700 text-xs font-bold mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Form Element */}
              <form onSubmit={saveReminder} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 font-mono mb-1.5 uppercase">Tu Nombre (Opcional)</label>
                    <input
                      type="text"
                      name="name"
                      maxLength={30}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ej. María o Daniel"
                      className="w-full text-xs font-sans px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-brand-teal text-slate-700"
                    />
                  </div>

                  {/* Date field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 font-mono mb-1.5 uppercase">Selecciona una Fecha *</label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full text-xs font-sans px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-brand-teal text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Type of Reminder Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 font-mono mb-1.5 uppercase">Tipo de Recordatorio</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full text-xs font-sans px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-brand-teal text-slate-700"
                    >
                      <option value="breast-self-exam">♀ Autoexamen de Mama</option>
                      <option value="mammogram">♀ Mamografía Bilateral</option>
                      <option value="prostate-psa">♂ Chequeo PSA Próstata</option>
                    </select>
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 font-mono mb-1.5 uppercase">Correo de Referencia (Opcional)</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ejemplo@correo.com"
                      className="w-full text-xs font-sans px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-brand-teal text-slate-700"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl text-xs font-bold text-white bg-brand-teal hover:bg-brand-teal-hover transition-all duration-200 shadow-md shadow-brand-teal/10 mt-2 cursor-pointer"
                >
                  Registrar mi Recordatorio de Salud
                </button>
              </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-400 font-mono">
              <Mail className="w-3.5 h-3.5 text-slate-300" />
              <span>Privado: los correos no se comparten ni se almacenan remotamente.</span>
            </div>
          </div>

          {/* 2. Reminders List / Dashboard (Small - 5 columns) */}
          <div className="lg:col-span-5 bg-white border border-bento-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm min-h-[440px]">
            <div>
              <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <h4 className="font-display font-extrabold text-lg text-bento-dark flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-brand-blue" />
                  Mis Recordatorios
                </h4>
                <span className="text-[10px] font-mono bg-slate-100 px-2.5 py-1 rounded-full text-slate-500 font-bold">
                  {reminders.length} Guardados
                </span>
              </div>

              {reminders.length === 0 ? (
                <div className="text-center py-12 space-y-3 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
                    Ø
                  </div>
                  <p className="text-xs text-slate-400 font-sans">Aún no tienes alertas registradas.</p>
                  <p className="text-[10px] text-slate-400 font-sans font-light max-w-xs">Usa el formulario de la izquierda para guardar tus citas médicas o de autoexamen.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {reminders.map((rem) => (
                    <div key={rem.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-3 group shadow-xs">
                      <div className="space-y-1">
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider ${getBadgeStyle(rem.type)}`}>
                          {getTypeName(rem.type)}
                        </span>
                        <p className="text-xs font-bold text-bento-dark font-sans pt-1">Hola, {rem.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">Para el {rem.date}</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="text-right">
                          <span className="text-xs font-extrabold text-slate-700 block font-sans">
                            {getDaysCountdown(rem.date)}
                          </span>
                        </div>

                        {/* Download Alert button */}
                        <button
                          onClick={() => downloadICS(rem)}
                          title="Descargar recordatorio para Google/Apple Calendar"
                          className="p-2 rounded-lg bg-white hover:bg-slate-100 text-slate-500 hover:text-bento-dark border border-slate-200 transition-all cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete button */}
                        <button
                          onClick={() => deleteReminder(rem.id)}
                          title="Eliminar recordatorio"
                          className="p-2 rounded-lg bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 border border-slate-200 transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {reminders.length > 0 && (
              <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Haz clic en el botón de descarga para integrar el aviso en tu calendario.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
