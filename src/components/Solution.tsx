"use client";

import { motion } from "framer-motion";
import { Smartphone, LayoutDashboard, Wrench, History } from "lucide-react";

const features = [
  { icon: Smartphone, title: "تبليغ رقمي سريع", desc: "الإبلاغ بسهولة وسرعة من الهاتف." },
  { icon: LayoutDashboard, title: "لوحة تحكم ذكية", desc: "مراقبة شاملة لأداء الإنارة." },
  { icon: Wrench, title: "توجيه دقيق للفرق", desc: "إرشاد الفنيين لموقع العطب مباشرة." },
  { icon: History, title: "شفافية وتتبع", desc: "متابعة الشكوى حتى يتم الإصلاح." },
];

export default function Solution() {
  return (
    <section id="solution" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-4 leading-tight"
          >
            الحل <span className="text-blue-700">الرقمي المتكامل</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            نظام ذكي يختصر الوقت والجهد ويحسن من كفاءة الصيانة لخدمة المواطن.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col shadow-sm text-center"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex shrink-0 items-center justify-center mx-auto mb-4 border border-blue-100">
                <item.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-slate-900 font-bold font-display text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
