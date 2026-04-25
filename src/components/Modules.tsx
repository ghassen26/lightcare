"use client";

import { motion } from "framer-motion";
import { MessageSquare, Filter, Building2, Wrench, Lightbulb, Package, PieChart, Leaf } from "lucide-react";

const modules = [
  { icon: MessageSquare, name: "تبليغ المواطن", desc: "تطبيق ويب وهاتف للمواطنين." },
  { icon: Filter, name: "فلترة الشكايات بالذكاء الاصطناعي", desc: "فرز آلي وإلغاء للمكرر." },
  { icon: Building2, name: "لوحة قيادة البلدية", desc: "أداة المراقبة والتحكم الشاملة." },
  { icon: Wrench, name: "إدارة الصيانة", desc: "واجهة توجيه ومتابعة الفنيين." },
  { icon: Lightbulb, name: "إدارة أعمدة الإنارة", desc: "جرد دقيق لكل معدات الشبكة." },
  { icon: Package, name: "إدارة المخزون", desc: "رصد لقطع الغيار والمعدات." },
  { icon: PieChart, name: "التحليلات ومؤشرات الأداء", desc: "تقارير وبيانات لاتخاذ القرار." },
  { icon: Leaf, name: "حساب البصمة الكربونية", desc: "رصد مباشر للتوفير البيئي." },
];

export default function Modules() {
  return (
    <section id="modules" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
              وحدات <span className="text-blue-700">النظام</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              تعرّف على الباقة التقنية المتكاملة المصممة لإدارة كل تفصيل في منظومة الإنارة العمومية.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((mod, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-300 hover:shadow-md transition-all shadow-sm"
            >
              <div className="w-12 h-12 bg-slate-50 group-hover:bg-blue-100 border border-slate-100 rounded-xl flex items-center justify-center mb-5 transition-colors">
                <mod.icon className="w-6 h-6 text-slate-500 group-hover:text-blue-700 transition-colors" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900 mb-2">{mod.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
