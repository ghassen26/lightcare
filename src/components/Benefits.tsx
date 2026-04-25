"use client";

import { motion } from "framer-motion";
import { Users, Building, HardHat, TreePine } from "lucide-react";

const benefitGroups = [
  {
    icon: Users,
    title: "للمواطن",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    hoverColor: "hover:border-amber-400",
    items: [
      "لا حاجة للتنقل إلى البلدية",
      "تبليغ سريع من الهاتف",
      "تتبع حالة الشكوى رقمياً",
      "تحسين السلامة في الشوارع المظلمة"
    ]
  },
  {
    icon: Building,
    title: "للبلدية",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    hoverColor: "hover:border-blue-400",
    items: [
      "تقليل استهلاك الورق",
      "تتبع دقيق وشفافية مطلقة",
      "قرارات استراتيجية مبنية على البيانات",
      "تحسين صورة البلدية وخدماتها"
    ]
  },
  {
    icon: HardHat,
    title: "لفرق الصيانة",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    hoverColor: "hover:border-indigo-400",
    items: [
      "أوامر عمل واضحة وموثقة",
      "موقع GPS دقيق يوفر الوقت",
      "مسار تدخل محسّن لاختصار المسافة",
      "إثبات الإنجاز والإصلاح بالصور"
    ]
  },
  {
    icon: TreePine,
    title: "للبيئة",
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    hoverColor: "hover:border-emerald-400",
    items: [
      "تقليل استهلاك وقود الشاحنات",
      "تقليل الطاقة الكهربائية الضائعة",
      "خفض مباشر لانبعاثات CO₂",
      "دعم حقيقي لرؤية المدينة الخضراء"
    ]
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight">
            مكاسب <span className="text-blue-700">LightCare</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            منظومة "LightCare" تقدم قيمة مضافة ملموسة وحقيقية لكل المتدخلين في المدينة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-white p-8 rounded-3xl border ${group.borderColor} ${group.hoverColor} hover:shadow-lg transition-all group shadow-sm`}
            >
              <div className={`w-14 h-14 rounded-2xl ${group.bgColor} flex items-center justify-center mb-6`}>
                <group.icon className={`w-7 h-7 ${group.color}`} />
              </div>
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-6">{group.title}</h3>
              <ul className="space-y-4">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className={`me-3 mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${group.color.replace('text-', 'bg-')}`}></span>
                    <span className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
