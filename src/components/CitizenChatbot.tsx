"use client";

import { motion } from "framer-motion";
import { MessageCircle, CheckCheck, MapPin, Camera, SignalHigh } from "lucide-react";

export default function CitizenChatbot() {
  return (
    <section id="chatbot" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 leading-tight"
            >
              التبليغ صار <span className="text-blue-700">أسهل من أي وقت مضى</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 mb-8"
            >
              يمكن للمواطنين التبليغ عن الأعطاب في أي وقت عبر المساعد الافتراضي (Chatbot) الذكي الخاص بنا، دون تعقيدات أو تنقل.
            </motion.p>

            <ul className="space-y-4">
              {[
                "يعمل 24/7 دون انقطاع",
                "يطلب الموقع (GPS) والصور قبل إنشاء البلاغ",
                "يرسل تحديثات فورية للمواطن عبر الرسائل"
              ].map((text, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center text-slate-700 font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center me-3 shrink-0">
                    <CheckCheck className="w-3.5 h-3.5 text-blue-700" />
                  </div>
                  <span>{text}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-sm bg-slate-50 rounded-[2.5rem] border-[8px] border-slate-200 relative overflow-hidden shadow-2xl shadow-slate-200"
            >
              {/* Phone Notch/Header */}
              <div className="bg-white p-4 pb-2 border-b border-slate-200 flex flex-col pt-6 z-10 relative shadow-sm">
                <div className="w-40 h-6 bg-slate-100 rounded-full absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                </div>
                <div className="flex items-center justify-between text-slate-900 mt-1">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold font-display leading-tight text-sm">بلدية صفاقس بوت</h4>
                      <div className="flex items-center text-xs text-emerald-600 font-medium">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full me-1.5"></div> متصل الآن
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Simulation */}
              <div className="bg-slate-100/50 h-[400px] p-4 flex flex-col space-y-4 overflow-y-auto font-sans text-sm pb-16">
                
                {/* Message 1: Citoyen */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-start"
                >
                  <div className="bg-blue-600 text-white p-3 py-2 rounded-2xl rounded-tr-sm max-w-[80%] shadow-sm">
                    فما عمود ضوء طايح في نهجنا.
                  </div>
                </motion.div>

                {/* Message 2: Bot */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5 }}
                  className="flex justify-end"
                >
                   <div className="bg-white border border-slate-200 text-slate-800 p-3 py-2.5 rounded-2xl rounded-tl-sm max-w-[90%] shadow-sm leading-relaxed">
                    شكراً على التبليغ. الرجاء إرسال <b>الموقع GPS</b> و<b>صورة</b> للعطب لتسريع التدخل.
                  </div>
                </motion.div>

                {/* Message 3: Citoyen Actions */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 2.5 }}
                  className="flex justify-start flex-col items-start space-y-2"
                >
                   <div className="bg-blue-50 border border-blue-200 text-blue-700 p-3 py-2 rounded-2xl rounded-tr-sm max-w-[80%] shadow-sm flex items-center justify-center font-medium">
                      <Camera className="w-4 h-4 me-2" /> صورة_العطب.jpg
                   </div>
                   <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 py-2 rounded-2xl max-w-[80%] shadow-sm flex items-center justify-center font-medium">
                      <MapPin className="w-4 h-4 me-2" /> تم إرسال الموقع
                   </div>
                </motion.div>

                {/* Message 4: Bot Response */}
                <motion.div 
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 4 }}
                  className="flex justify-end"
                >
                   <div className="bg-white border text-slate-800 p-4 py-3 rounded-2xl rounded-tl-sm max-w-[90%] shadow-md border-r-4 border-r-rose-500 border-y-slate-200 border-l-slate-200">
                    <p className="mb-2 text-sm font-bold text-slate-900">تم تسجيل شكواك بنجاح!</p>
                    <p className="text-xs text-slate-500 mb-1">الرقم المرجعي: <b className="text-slate-700">1024#</b></p>
                    <p className="text-xs mb-3 text-slate-600">الأولوية: عاجلة. فرقنا في طريقها للتدخل قريباً.</p>
                    
                    <div className="flex items-center text-xs space-x-2 space-x-reverse font-bold">
                       <span className="bg-rose-100 text-rose-700 px-2 py-1 rounded">حالة الطوارئ</span>
                       <SignalHigh className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                </motion.div>

              </div>
              
              {/* Input Placeholder */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-white border-t border-slate-200 flex items-center gap-2 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center cursor-pointer border border-slate-200">
                  <span className="w-4 h-4 font-bold text-slate-600 items-center justify-center flex pb-0.5">+</span>
                </div>
                <div className="flex-1 bg-slate-100 border border-slate-200 rounded-full h-9 px-4 flex items-center text-xs text-slate-500">
                  اكتب رسالة...
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
