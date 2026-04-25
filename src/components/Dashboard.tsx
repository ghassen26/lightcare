"use client";

import { motion } from "framer-motion";
import { LineChart, MapPin, Gauge } from "lucide-react";

export default function Dashboard() {
  return (
    <section id="dashboard" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
            لوحة قيادة <span className="text-blue-700">متكاملة</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            توفر لوحة القيادة لصناع القرار رؤية شاملة لمؤشرات الأداء فورياً، وتتبعاً حياً لحالة شبكة الإنارة على خريطة صفاقس.
          </p>
        </div>

        {/* Dashboard Mockup Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 overflow-hidden flex flex-col h-[700px] md:h-[600px]"
        >
          {/* Header */}
          <div className="h-14 bg-slate-100 border-b border-slate-200 flex items-center justify-between px-6 shrink-0 relative z-10">
            <div className="flex space-x-2 space-x-reverse items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-rose-500 shadow-sm border border-rose-600/20"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-sm border border-amber-500/20"></div>
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-sm border border-emerald-600/20"></div>
            </div>
            <div className="text-sm font-bold font-display tracking-wide text-slate-700">LightCare Dashboard - Sfax</div>
            <div className="hidden lg:flex w-24"></div> {/* Spacer for balance */}
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative z-0">
            {/* Sidebar KPI */}
            <div className="w-full md:w-80 bg-slate-50 border-l border-slate-200 p-5 space-y-5 overflow-y-auto shrink-0 z-10 shadow-lg shadow-slate-200/50">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-500 block mb-1">الشكايات المفتوحة</span>
                  <p className="text-3xl font-bold font-display text-rose-600" dir="ltr">124</p>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-500 block mb-1">الشكايات المغلقة</span>
                  <p className="text-3xl font-bold font-display text-emerald-600" dir="ltr">890</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex justify-between items-center group hover:border-blue-300 transition-colors">
                 <div>
                   <span className="text-xs font-bold text-slate-500 block mb-1">متوسط وقت التدخل</span>
                   <p className="text-xl font-bold font-display text-slate-900" dir="ltr">2.4 <span className="text-base text-slate-500 font-medium font-sans">ساعة</span></p>
                 </div>
                 <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                   <LineChart className="text-blue-600 w-5 h-5" />
                 </div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex justify-between items-center group hover:border-amber-300 transition-colors">
                 <div>
                   <span className="text-xs font-bold text-slate-500 block mb-1">الفرق المتاحة</span>
                   <p className="text-xl font-bold font-display text-slate-900" dir="ltr">4 / 6</p>
                 </div>
                 <div className="p-2 bg-amber-50 rounded-lg group-hover:bg-amber-100 transition-colors">
                   <Gauge className="text-amber-600 w-5 h-5" />
                 </div>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <h4 className="text-sm font-bold text-emerald-700 mb-4 tracking-wide font-display">الأثر البيئي والمكاسب</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-slate-600">الوقود الموفر</span>
                      <span className="text-xs font-bold text-slate-900 font-mono" dir="ltr">~150 L</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-blue-500 w-[60%] h-full rounded-full"></div></div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-slate-600">الطاقة الموفرة</span>
                      <span className="text-xs font-bold text-slate-900 font-mono" dir="ltr">32 MWh</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"><div className="bg-emerald-500 w-[80%] h-full rounded-full"></div></div>
                  </div>

                  <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 flex items-center justify-between mt-2">
                    <span className="text-xs font-bold text-slate-700">CO₂ الذي تم تجنبه</span>
                    <span className="text-sm font-bold text-emerald-700 font-mono" dir="ltr">12.5 T</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Area */}
            <div className="flex-1 relative bg-[#e2e8f0]/40 overflow-hidden z-0">
               {/* Grid Pattern to simulate map data background */}
               <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#cbd5e180_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e180_1px,transparent_1px)] bg-[size:40px_40px]"></div>

               {/* Map Vector / Abstract Simulation */}
               <div className="absolute inset-0 z-0 opacity-40 flex items-center justify-center pointer-events-none">
                  {/* Pseudo Map lines */}
                  <svg viewBox="0 0 400 400" className="w-[800px] h-auto stroke-slate-400 fill-none" strokeWidth="1.5">
                    <path d="M50 200 Q 150 50, 250 150 T 400 100" />
                    <path d="M100 350 Q 200 250, 300 350 T 400 300" strokeWidth="2.5" strokeDasharray="6 6" className="stroke-blue-400" />
                    <path d="M0 100 L 400 300" />
                  </svg>
               </div>

               {/* Simulated Pins */}
               <motion.div 
                 animate={{ y: [0, -6, 0] }} 
                 transition={{ repeat: Infinity, duration: 2 }} 
                 className="absolute top-1/3 left-[40%] z-10"
               >
                 <MapPin className="text-rose-600 w-9 h-9 fill-white drop-shadow-md" />
                 <div className="bg-white text-rose-700 text-[10px] font-bold px-2.5 py-1 mt-1.5 rounded-md shadow-md border border-rose-200">منطقة حرجة</div>
               </motion.div>

               <motion.div 
                 animate={{ y: [0, -4, 0] }} 
                 transition={{ repeat: Infinity, duration: 2.2, delay: 0.5 }} 
                 className="absolute top-[45%] right-1/4 z-10"
               >
                 <MapPin className="text-amber-500 w-7 h-7 fill-white drop-shadow-md" />
               </motion.div>

               <motion.div 
                 animate={{ y: [0, -5, 0] }} 
                 transition={{ repeat: Infinity, duration: 1.8, delay: 1 }} 
                 className="absolute bottom-1/4 left-1/4 z-10"
               >
                 <MapPin className="text-emerald-600 w-8 h-8 fill-white drop-shadow-md" />
                 <div className="bg-white text-emerald-700 text-[10px] font-bold px-2.5 py-1 mt-1.5 rounded-md shadow-md border border-emerald-200">في طريق المعالجة</div>
               </motion.div>

               {/* Floating Map UI Control */}
               <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md border border-slate-200 rounded-xl p-1.5 flex flex-col space-y-1 z-20 shadow-lg">
                 <button className="w-9 h-9 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center justify-center text-slate-700 text-xl font-bold transition-colors">+</button>
                 <button className="w-9 h-9 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center justify-center text-slate-700 text-xl font-bold transition-colors">-</button>
               </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
