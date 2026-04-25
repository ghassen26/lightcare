"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, LocateFixed, Network } from "lucide-react";

const aiFeatures = [
  { icon: Network, title: "تصنيف الأعطاب آلياً", desc: "يقوم النظام بتحليل الوصف المرفق وتحديد نوع العطب ودرجة خطورته بشكل ذاتي." },
  { icon: LocateFixed, title: "اكتشاف الشكايات المتكررة", desc: "دمج البلاغات القادمة من نفس الموقع الجغرافي لتفادي تكرار المهام وتشتيت الجهود." },
  { icon: Network, title: "اقتراح أفضل مسار", desc: "احتساب المسار الأقصر والأسرع عبر الخريطة لتسهيل تنقل فرق التدخل والصيانة." },
  { icon: Brain, title: "تجميع الأعطاب ودعم الصيانة الوقائية", desc: "تحليل المناطق الأكثر تضرراً على المدى الطويل لاقتراح تغييرات وقائية شاملة." },
];

export default function AIFeatures() {
  return (
    <section id="ai-features" className="py-24 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200/50 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 space-x-reverse bg-blue-100 border border-blue-200 rounded-full px-4 py-1.5 mb-6">
            <Cpu className="w-5 h-5 text-blue-700" />
            <span className="text-sm font-bold font-display text-blue-800">الذكاء الاصطناعي</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
            الذكاء الاصطناعي في خدمة <span className="text-blue-700">الكفاءة</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            تجاوزنا المعالجة الزمنية البسيطة (الأول فالتالي). نظام LightCare يصنف وينظم الشكايات وفقاً للأولوية لضمان أقصى تأثير إيجابي.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Formula Display Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl relative overflow-hidden group"
          >
            <h3 className="text-xl font-bold font-display text-slate-900 mb-6 flex items-center">
              <Brain className="me-3 text-blue-600" /> 
              معادلة احتساب درجة الأولوية
            </h3>
            
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl font-mono text-center mb-6 shadow-inner overflow-x-auto" dir="ltr">
              <span className="text-slate-900 font-bold text-lg">P_final = </span>
              <span className="text-rose-600">α·I_danger</span>
              <span className="text-slate-400"> + </span>
              <span className="text-blue-600">β·N_lights</span>
              <span className="text-slate-400"> + </span>
              <span className="text-emerald-600">γ·F_recurrence</span>
              <span className="text-slate-400"> + </span>
              <span className="text-purple-600">δ·C_location</span>
            </div>

            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
              تعتمد درجة الأولوية على المعايير التالية لتحديد سرعة التدخل:
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                <span className="text-slate-700 font-medium">مستوى الخطر المحتمل</span>
                <span className="text-rose-600 font-mono font-semibold" dir="ltr">I_danger</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                <span className="text-slate-700 font-medium">عدد المصابيح المتضررة</span>
                <span className="text-blue-600 font-mono font-semibold" dir="ltr">N_lights</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                <span className="text-slate-700 font-medium">تكرار العطب في نفس الموقع</span>
                <span className="text-emerald-600 font-mono font-semibold" dir="ltr">F_recurrence</span>
              </div>
              <div className="flex justify-between items-center text-sm pb-2">
                <span className="text-slate-700 font-medium">حساسية الموقع (مدارس، مستشفيات...)</span>
                <span className="text-purple-600 font-mono font-semibold" dir="ltr">C_location</span>
              </div>
            </div>
          </motion.div>

          {/* AI Features List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aiFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-bold font-display text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
