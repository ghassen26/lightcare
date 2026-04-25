"use client";

import { useState, useEffect } from "react";
import { X, MapPin, AlertCircle, Phone, Calendar, Clock, Image as ImageIcon, ExternalLink, ChevronDown } from "lucide-react";

const getStatusLabel = (s: string) => {
  const map: any = {
    received: "تم الاستلام",
    pending_review: "قيد التقييم",
    assigned: "تم الإسناد لفريق",
    on_the_way: "الفريق في الطريق",
    in_progress: "جاري الإصلاح",
    resolved: "تم الإصلاح",
    closed: "مغلق",
    rejected: "مرفوض / خارج الاختصاص"
  };
  return map[s] || s;
};

const getPriorityBadge = (score: number) => {
  if (score >= 90) return { label: "حرج", bg: "bg-red-100 text-red-700 border-red-200" };
  if (score >= 75) return { label: "عالي", bg: "bg-orange-100 text-orange-700 border-orange-200" };
  if (score >= 40) return { label: "متوسط", bg: "bg-yellow-100 text-yellow-800 border-yellow-200" };
  return { label: "منخفض", bg: "bg-green-100 text-green-700 border-green-200" };
};

const getStatusColor = (s: string) => {
  if (s === "تم الاستلام") return "bg-blue-100 text-blue-700 border-blue-200";
  if (s === "قيد التقييم") return "bg-gray-100 text-gray-700 border-gray-200";
  if (s === "تم الإسناد لفريق") return "bg-purple-100 text-purple-700 border-purple-200";
  if (s === "الفريق في الطريق") return "bg-indigo-100 text-indigo-700 border-indigo-200";
  if (s === "جاري الإصلاح") return "bg-orange-100 text-orange-700 border-orange-200";
  if (s === "تم الإصلاح") return "bg-green-100 text-green-700 border-green-200";
  if (s === "مغلق") return "bg-slate-100 text-slate-700 border-slate-200";
  if (s === "مرفوض / خارج الاختصاص") return "bg-red-100 text-red-700 border-red-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
};

export default function ComplaintDetailModal({ report, isOpen, onClose, onUpdate, teams }: any) {
  const [selectedTeam, setSelectedTeam] = useState(report?.assignedTeamId || "");
  const [status, setStatus] = useState(report?.status || "");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (report) {
      setSelectedTeam(report.assignedTeamId || "");
      setStatus(getStatusLabel(report.status));
    }
  }, [report]);

  if (!isOpen || !report) return null;

  // Simple recommendation: pick available team in same zone, or just lowest active tasks
  const recommendedTeam = teams.find((t: any) => t.zone === report.zone && t.status === "متاح") 
    || [...teams].sort((a: any, b: any) => a.activeTasksCount - b.activeTasksCount)[0];

  const handleSave = async () => {
    setLoading(true);
    setSuccessMsg("");
    try {
      const res = await fetch(`/api/reports/${report.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          assignedTeamId: selectedTeam || null,
        }),
      });
      if (res.ok) {
        setSuccessMsg("تم حفظ التغييرات بنجاح!");
        setTimeout(() => {
          onUpdate();
          onClose();
          setSuccessMsg("");
        }, 1500);
      }
    } catch (err) {
      console.error(err);
      setSuccessMsg("تعذر حفظ التغييرات. حاول مرة أخرى.");
    }
    setLoading(false);
  };

  const isClosed = report.status === "تم الإصلاح" || report.status === "مغلق" || report.status === "resolved" || report.status === "closed";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" dir="rtl">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-800">تفاصيل البلاغ #{report.ticketNumber}</h2>
            {report.isUrgent && !isClosed && (
              <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded-full flex items-center gap-1 border border-red-200 shadow-sm">
                <AlertCircle className="w-4 h-4" /> عاجل
              </span>
            )}
            {report.isUrgent && isClosed && (
              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-medium rounded-md border border-slate-200">
                كان عاجلاً
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-50 p-4 rounded-lg space-y-4">
              <h3 className="font-semibold text-slate-700 border-b pb-2">معلومات العطب</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">نوع العطب</p>
                  <p className="font-medium">{report.problemType}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">الأولوية</p>
                  {report && (
                    <span className={`px-2 py-0.5 rounded text-xs font-bold border inline-block mt-1 ${getPriorityBadge(report.priorityScore).bg}`}>
                      {report.priorityScore}% {getPriorityBadge(report.priorityScore).label}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">الحالة</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold border inline-block ${getStatusColor(getStatusLabel(report.status))}`}>
                    {getStatusLabel(report.status)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-slate-500">تكرار التبليغ</p>
                  <p className="font-medium">{report.duplicateCount} مرات</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-slate-500 flex items-center gap-1"><MapPin className="w-4 h-4" /> الموقع والإحداثيات</p>
                  <div className="flex items-center justify-between bg-slate-100 p-2 rounded mt-1">
                    <p className="font-medium text-sm" dir="ltr">{report.lat.toFixed(5)}, {report.lng.toFixed(5)} ({report.zone || "غير محدد"})</p>
                    <a href={`https://maps.google.com/?q=${report.lat},${report.lng}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-xs bg-white px-2 py-1 rounded shadow-sm border border-slate-200">
                      فتح الموقع على الخريطة <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-2">الوصف</p>
                <div className="bg-slate-200/50 p-3 rounded-lg border border-slate-200">
                  <p className="font-medium text-slate-800 leading-relaxed text-sm">
                    {report.description || "لا يوجد وصف إضافي"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg space-y-4">
              <h3 className="font-semibold text-slate-700 border-b pb-2">معلومات المواطن</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 flex items-center gap-1"><Phone className="w-4 h-4" /> الهاتف</p>
                  <p className="font-medium" dir="ltr">{report.phone || "غير متوفر"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 flex items-center gap-1"><Calendar className="w-4 h-4" /> تاريخ التبليغ</p>
                  <p className="font-medium">{new Date(report.createdAt).toLocaleDateString("ar-TN")}</p>
                </div>
              </div>
            </div>

            {report.imageUrl && (
              <div className="bg-slate-50 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-700 border-b pb-2 flex items-center gap-1"><ImageIcon className="w-4 h-4" /> صورة العطب</h3>
                <img src={report.imageUrl} alt="Complaint" className="max-h-64 rounded-lg object-cover w-full" />
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg space-y-4">
              <h3 className="font-semibold text-blue-800 border-b border-blue-200 pb-2">إدارة البلاغ</h3>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-blue-700 font-medium">تغيير الحالة</label>
                  <span className={`px-2 py-0.5 text-[10px] rounded border ${getStatusColor(status)}`}>
                    الحالة المحددة
                  </span>
                </div>
                <div className="relative">
                  <select 
                    value={status} 
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full appearance-none pl-8 pr-3 py-2.5 border border-blue-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 text-sm font-medium shadow-sm transition-shadow"
                  >
                    <option value="تم الاستلام">تم الاستلام</option>
                    <option value="قيد التقييم">قيد التقييم</option>
                    <option value="تم الإسناد لفريق">تم الإسناد لفريق</option>
                    <option value="الفريق في الطريق">الفريق في الطريق</option>
                    <option value="جاري الإصلاح">جاري الإصلاح</option>
                    <option value="تم الإصلاح">تم الإصلاح</option>
                    <option value="مغلق">مغلق</option>
                    <option value="مرفوض / خارج الاختصاص">مرفوض / خارج الاختصاص</option>
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-blue-700 font-medium">إسناد لفريق</label>
                <div className="text-xs text-slate-600 mb-1 font-medium">
                  الفريق الحالي: <span className="text-slate-900">{report.assignedTeam?.teamName || "غير مسند"}</span>
                </div>
                {recommendedTeam && !selectedTeam && (
                  <div className="text-xs bg-green-100 text-green-800 p-2 rounded mb-2 border border-green-200">
                    <strong>الفريق المقترح:</strong> {recommendedTeam.teamName} <br/>
                    <span className="text-green-700 mt-1 inline-block">سبب الاقتراح: الفريق الأقرب أو الأقل عبئاً (مهام: {recommendedTeam.activeTasksCount})</span>
                  </div>
                )}
                <div className="relative">
                  <select 
                    value={selectedTeam} 
                    onChange={(e) => setSelectedTeam(e.target.value)}
                    className="w-full appearance-none pl-8 pr-3 py-2.5 border border-blue-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 text-sm font-medium shadow-sm transition-shadow"
                  >
                    <option value="">-- غير مسند --</option>
                    {teams.map((t: any) => (
                      <option key={t.id} value={t.id}>
                        {t.teamName} ({t.status}) - مهام: {t.activeTasksCount}
                      </option>
                    ))}
                  </select>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleSave}
                disabled={loading}
                className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium disabled:opacity-50"
              >
                {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
              </button>
              {successMsg && (
                <div className={`text-sm font-medium p-2 rounded-md text-center mt-2 ${successMsg.includes("تعذر") ? "text-red-700 bg-red-100" : "text-green-700 bg-green-100"}`}>
                  {successMsg}
                </div>
              )}
            </div>

            {report.statusHistory && report.statusHistory.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-700 border-b pb-2 flex items-center gap-1"><Clock className="w-4 h-4" /> سجل الحالات</h3>
                <div className="space-y-3 relative border-r-2 border-slate-200 pr-4">
                  {report.statusHistory.map((h: any, idx: number) => {
                    const stLabel = getStatusLabel(h.newStatus);
                    return (
                      <div key={idx} className="relative pb-2">
                        <div className={`absolute w-3 h-3 rounded-full -right-[23px] top-1 border-2 border-white ${getStatusColor(stLabel).split(' ')[0]}`}></div>
                        <p className="text-sm font-medium text-slate-800">{stLabel}</p>
                        <p className="text-xs text-slate-500">{new Date(h.changedAt).toLocaleString("ar-TN")}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
