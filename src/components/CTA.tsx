"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden bg-blue-700">
      <div className="absolute inset-0 bg-gradient-to-bl from-blue-800 to-blue-600" />
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-400/20 rounded-[100%] blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6 leading-tight">
            نحو صفاقس أذكى وأكثر استدامة مع <span className="text-emerald-300">LightCare</span>
          </h2>
          
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            LightCare يحوّل إدارة الإنارة العمومية من إجراءات ورقية بطيئة إلى نظام رقمي ذكي، شفاف، وقابل للقياس.
          </p>

          <a
            href="#demo"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-blue-800 font-bold font-display text-lg shadow-xl shadow-blue-900/50 hover:bg-slate-50 hover:scale-105 transition-all"
          >
            طلب عرض تجريبي
            <ArrowLeft className="me-2 w-6 h-6 flex-shrink-0" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
