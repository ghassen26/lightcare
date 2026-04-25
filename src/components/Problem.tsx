"use client";

import { motion } from "framer-motion";
import { FileWarning, Clock, MapPinOff, RefreshCcw } from "lucide-react";

const problems = [
  {
    icon: FileWarning,
    title: "اعتماد الورق",
    description: "إجراءات إدارية بطيئة تعتمد على المطالب الورقية.",
    delay: 0.1,
  },
  {
    icon: MapPinOff,
    title: "غياب الدقة",
    description: "صعوبة تحديد المواقع بدون إحداثيات تعيق الصيانة.",
    delay: 0.2,
  },
  {
    icon: RefreshCcw,
    title: "تكرار البلاغات",
    description: "شكاوى متعددة لنفس المشكلة دون فلترة.",
    delay: 0.3,
  },
  {
    icon: Clock,
    title: "هدر الوقت",
    description: "إضاعة وقت الفريق في البحث عن العطب.",
    delay: 0.4,
  },
];

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
            المشكلة: طرق <span className="text-rose-600">تقليدية ومكلفة</span>
          </h2>
          <p className="text-lg text-slate-600">
            أكثر من 13,000 نقطة إنارة، ونظام تبليغ يدوي يبطئ الصيانة ويستهلك الموارد.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: problem.delay }}
              className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-rose-300 hover:-translate-y-1 transition-all duration-300 group shadow-sm text-center"
            >
              <div className="w-14 h-14 bg-rose-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-rose-100 transition-colors">
                <problem.icon className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold font-display text-slate-900 mb-2">{problem.title}</h3>
              <p className="text-slate-600 text-sm">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
