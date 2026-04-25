"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X, MessageSquare, Send, Image as ImageIcon, Info,
  CheckCircle2, AlertCircle, Loader2, MapPin
} from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

// Lazy-load MapPicker to avoid SSR issues with Google Maps
const MapPicker = dynamic(() => import("./MapPicker"), { ssr: false });

interface ReportChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface FormData {
  approximateAddress: string;
  description: string;
  phone: string;
}

export default function ReportChatbot({ isOpen, onClose }: ReportChatbotProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedProblem, setSelectedProblem] = useState("");
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>({ approximateAddress: "", description: "", phone: "" });
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ticketNumber, setTicketNumber] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [step, lat, imagePreview]);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedProblem("");
      setLat(null); setLng(null);
      setForm({ approximateAddress: "", description: "", phone: "" });
      setImageUrl(null); setImagePreview(null);
      setUploadError(null); setSubmitError(null); setTicketNumber("");
    }
  }, [isOpen]);

  const handleSelectProblem = (problem: string) => {
    setSelectedProblem(problem);
    setStep(2);
  };

  const handleLocationSelect = useCallback((newLat: number, newLng: number) => {
    setLat(newLat);
    setLng(newLng);
  }, []);

  const handleConfirmLocation = () => {
    if (lat !== null && lng !== null) setStep(3);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);

    // Show local preview immediately
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setImageUrl(data.imageUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "فشل رفع الصورة.";
      setUploadError(msg);
      setImageUrl(null);
      setImagePreview(null);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmitReport = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemType: selectedProblem,
          lat, lng,
          approximateAddress: form.approximateAddress || undefined,
          description: form.description || undefined,
          phone: form.phone || undefined,
          imageUrl: imageUrl ?? undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setTicketNumber(data.ticketNumber);
      setStep(6);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "حدث خطأ غير متوقع.";
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl shadow-blue-900/20 flex flex-col border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "92vh" }}
          >
            {/* ─── Header ─── */}
            <div className="bg-white px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-md shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-slate-900 text-sm">LightCare Bot</h3>
                  <p className="text-[11px] text-slate-500">مساعد التبليغ عن أعطاب الإنارة</p>
                </div>
              </div>
              {/* Step indicators */}
              <div className="flex items-center gap-1.5">
                {([1,2,3,4,5] as const).map((s) => (
                  <div key={s} className={`w-1.5 h-1.5 rounded-full transition-colors ${step >= s ? 'bg-blue-600' : 'bg-slate-200'}`} />
                ))}
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors">
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {/* ─── Chat Body ─── */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-5 flex flex-col gap-4">

              {/* ── STEP 1: Problem type ── */}
              <BotMessage text="مرحباً 👋 ما نوع العطب الذي تريد التبليغ عنه؟" />

              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="grid grid-cols-2 gap-2">
                  {["مصباح لا يعمل","عمود متضرر","شارع مظلم","كابل مكشوف"].map((p) => (
                    <button key={p} onClick={() => handleSelectProblem(p)}
                      className="bg-white border border-sky-200 text-slate-700 hover:border-blue-500 hover:text-blue-700 hover:shadow-md py-3 px-2 rounded-xl text-sm font-bold transition-all text-center">
                      {p}
                    </button>
                  ))}
                </motion.div>
              )}

              {/* ── STEP 2: Map ── */}
              {step >= 2 && (
                <>
                  <UserMessage text={`المشكلة المختارة: ${selectedProblem}`} />
                  <BotMessage text="تم اختيار نوع العطب. اضغط على مكان عمود الإنارة أو أقرب نقطة له على الخريطة." />
                </>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="flex flex-col gap-3">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3">
                    <p className="text-xs font-bold text-slate-600 mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      تحديد موقع العطب
                    </p>
                    <MapPicker onLocationSelect={handleLocationSelect} />
                  </div>
                  <button
                    onClick={handleConfirmLocation}
                    disabled={lat === null}
                    className="w-full py-3 rounded-xl bg-blue-700 text-white font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-800 transition-colors shadow-md"
                  >
                    {lat === null ? "اضغط على الخريطة أولاً" : "تأكيد الموقع ✓"}
                  </button>
                </motion.div>
              )}

              {/* ── STEP 3: Details form ── */}
              {step >= 3 && (
                <>
                  <UserMessage text={`تم تحديد الموقع — ${lat?.toFixed(5)}, ${lng?.toFixed(5)}`} />
                  <BotMessage text="أضف بعض التفاصيل لمساعدة فريق الصيانة في تحديد العطب بدقة." />
                </>
              )}

              {step === 3 && (
                <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} onSubmit={handleFormSubmit}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col gap-3">
                  <FormField
                    label="العنوان التقريبي"
                    placeholder="مثال: شارع الحبيب بورقيبة، ساقية الزيت"
                    value={form.approximateAddress}
                    onChange={(v) => setForm(f => ({ ...f, approximateAddress: v }))}
                  />
                  <FormField
                    label="وصف إضافي (اختياري)"
                    placeholder="مثال: العمود بجانب المحل التجاري..."
                    value={form.description}
                    onChange={(v) => setForm(f => ({ ...f, description: v }))}
                    multiline
                  />
                  <FormField
                    label="رقم الهاتف (اختياري)"
                    placeholder="مثال: 22 123 456"
                    value={form.phone}
                    onChange={(v) => setForm(f => ({ ...f, phone: v }))}
                    type="tel"
                  />
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors mt-1">
                    التالي →
                  </button>
                </motion.form>
              )}

              {/* ── STEP 4: Image ── */}
              {step >= 4 && (
                <>
                  <UserMessage text="تم إضافة التفاصيل" />
                  <BotMessage text="يمكنك إضافة صورة للعطب إن وجدت. الصورة تساعد في التقييم الأسرع." />
                </>
              )}

              {step === 4 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-col gap-3">
                  {imagePreview && (
                    <div className="relative w-full rounded-xl overflow-hidden border border-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imagePreview} alt="معاينة" className="w-full h-36 object-cover" />
                      {uploading && (
                        <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                        </div>
                      )}
                      {imageUrl && !uploading && (
                        <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> تم الرفع
                        </div>
                      )}
                    </div>
                  )}

                  {uploadError && (
                    <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{uploadError}</span>
                    </div>
                  )}

                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white border border-blue-200 text-blue-700 font-bold text-sm hover:bg-blue-50 transition-colors disabled:opacity-50"
                    >
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                      {uploading ? "جارٍ الرفع..." : "إضافة صورة"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      disabled={uploading}
                      className="flex-1 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 transition-colors"
                    >
                      تخطي الصورة
                    </button>
                  </div>

                  {imageUrl && !uploading && (
                    <button
                      type="button"
                      onClick={() => setStep(5)}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors shadow-md"
                    >
                      التالي ← تأكيد وأرسل البلاغ
                    </button>
                  )}
                </motion.div>
              )}

              {/* ── STEP 5: Summary + Submit ── */}
              {step >= 5 && step < 6 && (
                <>
                  <UserMessage text="تم. أريد مراجعة البلاغ وإرساله." />
                  <BotMessage text="إليك ملخص البلاغ. راجع المعلومات ثم اضغط على إرسال البلاغ." />
                </>
              )}

              {step === 5 && (
                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="flex flex-col gap-3">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 text-sm space-y-2.5">
                    <SummaryRow label="نوع العطب" value={selectedProblem} color="rose" />
                    <SummaryRow label="الموقع" value="تم تحديده على الخريطة" />
                    <SummaryRow label="الإحداثيات" value={`${lat?.toFixed(5)}, ${lng?.toFixed(5)}`} dir="ltr" />
                    {form.approximateAddress && <SummaryRow label="العنوان التقريبي" value={form.approximateAddress} />}
                    {form.phone && <SummaryRow label="رقم الهاتف" value={form.phone} dir="ltr" />}
                    {imageUrl && (
                      <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="text-slate-600 font-medium">الصورة</span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imagePreview!} alt="العطب" className="w-12 h-9 object-cover rounded-lg border border-slate-200" />
                      </div>
                    )}
                  </div>

                  {submitError && (
                    <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSubmitReport}
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors shadow-lg shadow-blue-700/25 disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> جارٍ الإرسال...</> : "إرسال البلاغ ←"}
                  </button>
                </motion.div>
              )}

              {/* ── STEP 6: Success ── */}
              {step === 6 && (
                <>
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-2xl rounded-tr-sm p-3 shadow-sm text-sm text-slate-800 max-w-[90%] leading-relaxed">
                      ✅ تم إرسال البلاغ إلى مصلحة الإنارة العمومية. سيتم إعلامك عند بداية التدخل.
                    </div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
                    className="bg-white rounded-2xl border border-emerald-200 shadow-md overflow-hidden">
                    <div className="h-1.5 bg-gradient-to-l from-emerald-400 to-emerald-600" />
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="font-bold text-emerald-700">بطاقة البلاغ</span>
                        <span className="mr-auto font-mono font-bold text-blue-600 text-sm bg-blue-50 px-2 py-0.5 rounded-lg">#{ticketNumber}</span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <SummaryRow label="الحالة" value="تم الاستلام" color="emerald" />
                        <SummaryRow label="نوع العطب" value={selectedProblem} color="rose" />
                        <SummaryRow label="الموقع" value="تم تحديده على الخريطة" />
                        <SummaryRow label="الإحداثيات" value={`${lat?.toFixed(5)}, ${lng?.toFixed(5)}`} dir="ltr" />
                        <SummaryRow label="القسم" value="الإنارة العمومية" />
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex gap-2">
                    <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors">
                      إغلاق
                    </button>
                  </div>
                </>
              )}

              <div ref={chatEndRef} className="pb-1" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ─── Sub-components ───

function BotMessage({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
      <div className="bg-white border border-slate-200 rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm text-sm text-slate-800 max-w-[85%] leading-relaxed">
        {text}
      </div>
    </motion.div>
  );
}

function UserMessage({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
      <div className="bg-blue-600 text-white rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm text-sm max-w-[85%] font-medium">
        {text}
      </div>
    </motion.div>
  );
}

function FormField({
  label, placeholder, value, onChange, multiline, type
}: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; multiline?: boolean; type?: string;
}) {
  const cls = "w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all";
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 mb-1">{label}</label>
      {multiline ? (
        <textarea rows={2} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
      ) : (
        <input type={type ?? "text"} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={cls} dir={type === "tel" ? "ltr" : undefined} />
      )}
    </div>
  );
}

function SummaryRow({ label, value, color, dir: d }: {
  label: string; value: string; color?: "rose" | "emerald"; dir?: "ltr";
}) {
  const colorClass = color === "rose" ? "text-rose-600" : color === "emerald" ? "text-emerald-700" : "text-slate-800";
  return (
    <div className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0 last:pb-0">
      <span className="text-slate-600 font-medium">{label}</span>
      <span className={`font-bold ${colorClass}`} dir={d}>{value}</span>
    </div>
  );
}
