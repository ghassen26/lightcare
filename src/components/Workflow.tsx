"use client";

import { motion } from "framer-motion";

const steps = [
  { id: "1", title: "التبليغ", desc: "يُبلغ المواطن بسرعة وسهولة." },
  { id: "2", title: "التحديد", desc: "النظام يُحدد الموقع والإحداثيات تلقائياً." },
  { id: "3", title: "التوجيه", desc: "المهمة تصل لأقرب فريق صيانة متاح." },
  { id: "4", title: "الإصلاح", desc: "صيانة العطب وتوثيق العمل المنجز بصورة." },
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4 leading-tight">
            مسار عمل <span className="text-blue-700">دقيق وفعّال</span>
          </h2>
          <p className="text-lg text-slate-600">
            خطوات بسيطة وشفافة من مرحلة التبليغ المبدئي حتى الإصلاح الشامل.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.1 }}
                 className="relative bg-white border border-slate-200 p-6 rounded-2xl shadow-sm text-center"
              >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl border-4 border-white shadow-md">
                      {step.id}
                  </div>
                  <h3 className="mt-6 text-xl font-bold font-display text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
