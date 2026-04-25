"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import ReportChatbot from "./ReportChatbot";

export default function Hero() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 pb-16 bg-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 bg-slate-50" />
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-100 blur-[120px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 space-x-reverse bg-blue-50 text-blue-700 rounded-full px-4 py-1.5 mb-6 border border-blue-200">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm font-semibold font-display">مبادرة المدينة الذكية</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-slate-900 mb-6 leading-tight">
            Light<span className="text-emerald-600">Care</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-700 font-medium mb-4">
            منصة ذكية لإدارة شكايات وصيانة الإنارة العمومية في صفاقس
          </p>

          <p className="text-base text-slate-600 mb-10 max-w-xl leading-relaxed">
            منصة رقمية تساعد المواطن على التبليغ عن أعطاب الإنارة العمومية بسرعة، وتمكّن البلدية من تتبع الشكايات وتنظيم تدخلات الصيانة بطريقة واضحة وذكية.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsChatbotOpen(true)}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold font-display hover:scale-105 transition-transform shadow-lg shadow-blue-700/20"
            >
              إبلاغ عن عطب
              <ArrowLeft className="me-2 w-5 h-5 shrink-0" />
            </button>
            <a
              href="#workflow"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-slate-700 font-bold font-display border border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm"
            >
              مراحل العمل
            </a>
          </div>
        </motion.div>

        {/* Visual Content: Image Only */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-lg mx-auto w-full"
        >
          {/* Municipality Image Card */}
          <div className="rounded-[2rem] overflow-hidden border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 p-3 w-full">
            <div className="relative w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden">
               <Image 
                 src="/sfax-municipality.jpg" 
                 alt="بلدية صفاقس" 
                 fill 
                 className="object-cover"
                 priority
               />
               {/* Overlay Gradient for official look */}
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6">
                  <h3 className="text-white font-bold font-display text-2xl tracking-wide drop-shadow-md">بلدية صفاقس</h3>
               </div>
            </div>
          </div>
        </motion.div>

      </div>
      
      {/* Interactive Chatbot Modal */}
      <ReportChatbot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />
    </section>
  );
}
