"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, ExternalLink, Phone, AlertCircle, Activity, CheckCircle, Clock, Users, ArrowUpRight, ArrowDownRight, RefreshCw, Download } from "lucide-react";
import dynamic from "next/dynamic";
import ComplaintDetailModal from "@/components/admin/ComplaintDetailModal";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

// Dynamic import for map to avoid SSR
const AdminMap = dynamic(() => import("@/components/admin/AdminMap"), { ssr: false });

export const getStatusLabel = (s: string) => {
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

export const getPriorityBadge = (score: number) => {
  if (score >= 90) return { label: "حرج", bg: "bg-red-100 text-red-700 border-red-200" };
  if (score >= 75) return { label: "عالي", bg: "bg-orange-100 text-orange-700 border-orange-200" };
  if (score >= 40) return { label: "متوسط", bg: "bg-yellow-100 text-yellow-800 border-yellow-200" };
  return { label: "منخفض", bg: "bg-green-100 text-green-700 border-green-200" };
};

export default function AdminDashboard() {
  const [reports, setReports] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [priorityFilter, setPriorityFilter] = useState("الكل");
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [repRes, teamRes] = await Promise.all([
        fetch("/api/reports"),
        fetch("/api/teams")
      ]);
      const repData = await repRes.json();
      const teamData = await teamRes.json();
      setReports(repData.reports || []);
      setTeams(teamData.teams || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredReports = reports.filter(r => {
    const st = getStatusLabel(r.status);
    if (statusFilter !== "الكل" && st !== statusFilter) return false;
    if (priorityFilter !== "الكل") {
      if (priorityFilter === "حرجة" && r.priorityScore < 90) return false;
      if (priorityFilter === "عالية" && (r.priorityScore < 75 || r.priorityScore >= 90)) return false;
      if (priorityFilter === "متوسطة" && (r.priorityScore < 40 || r.priorityScore >= 75)) return false;
      if (priorityFilter === "منخفضة" && r.priorityScore >= 40) return false;
    }
    if (search && !r.ticketNumber.includes(search) && !r.problemType.includes(search) && !(r.phone || "").includes(search)) return false;
    return true;
  });

  const sortedReports = [...filteredReports].sort((a, b) => {
    if (a.priorityScore !== b.priorityScore) {
      return b.priorityScore - a.priorityScore;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const exportCSV = () => {
    const headers = ["رقم البلاغ", "نوع العطب", "الحالة", "Score", "المنطقة", "تاريخ البلاغ"];
    const rows = filteredReports.map(r => [
      r.ticketNumber,
      r.problemType,
      getStatusLabel(r.status),
      r.priorityScore,
      r.zone || "غير محدد",
      new Date(r.createdAt).toLocaleDateString("ar-TN")
    ]);
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "reports.csv");
    document.body.appendChild(link);
    link.click();
  };

  // KPI calculations
  const today = new Date().toDateString();
  const todayReports = reports.filter(r => new Date(r.createdAt).toDateString() === today);
  const criticalActive = reports.filter(r => r.priorityScore >= 90 && r.status !== "مغلق" && r.status !== "تم الإصلاح");
  const resolvedToday = reports.filter(r => (r.status === "تم الإصلاح" || r.status === "مغلق") && new Date(r.updatedAt).toDateString() === today);
  const activeTeams = teams.filter(t => t.status !== "خارج الخدمة");

  // Chart Data
  const priorityData = [
    { name: "حرج", value: reports.filter(r => r.priorityScore >= 90).length, color: "#ef4444" },
    { name: "عالي", value: reports.filter(r => r.priorityScore >= 75 && r.priorityScore < 90).length, color: "#f97316" },
    { name: "متوسط", value: reports.filter(r => r.priorityScore >= 40 && r.priorityScore < 75).length, color: "#eab308" },
    { name: "منخفض", value: reports.filter(r => r.priorityScore < 40).length, color: "#22c55e" },
  ];

  const zoneCount: Record<string, number> = {};
  reports.forEach(r => {
    const z = r.zone || "غير محدد";
    zoneCount[z] = (zoneCount[z] || 0) + 1;
  });
  const zoneData = Object.keys(zoneCount).map(k => ({ name: k, count: zoneCount[k] })).sort((a,b) => b.count - a.count).slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-100" dir="rtl">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg font-display">LightCare — مركز العمليات</h1>
              <p className="text-xs text-slate-400">بلدية صفاقس — الإدارة السريعة</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/admin/teams" className="text-sm text-slate-300 hover:text-white font-medium flex items-center gap-1">
              <Users className="w-4 h-4" /> إدارة الفرق
            </Link>
            <Link href="/" className="text-sm text-blue-400 hover:text-blue-300 font-medium">
              ← المنصة الرئيسية
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        
        {/* KPI Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 font-medium">شكايات اليوم</p>
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><AlertCircle className="w-5 h-5"/></div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <h3 className="text-3xl font-bold text-slate-800">{todayReports.length}</h3>
              <p className="text-sm text-green-600 flex items-center"><ArrowUpRight className="w-4 h-4"/> 12%</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 font-medium">أعطال حرجة نشطة</p>
              <div className="bg-red-100 p-2 rounded-lg text-red-600"><Activity className="w-5 h-5"/></div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <h3 className="text-3xl font-bold text-red-600">{criticalActive.length}</h3>
              <p className="text-sm text-red-600 flex items-center"><ArrowUpRight className="w-4 h-4"/> انتباه</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 font-medium">تم الحل اليوم</p>
              <div className="bg-green-100 p-2 rounded-lg text-green-600"><CheckCircle className="w-5 h-5"/></div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <h3 className="text-3xl font-bold text-slate-800">{resolvedToday.length}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <p className="text-slate-500 font-medium">فرق العمل المتاحة</p>
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><Users className="w-5 h-5"/></div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <h3 className="text-3xl font-bold text-slate-800">{activeTeams.filter(t => t.status === "متاح").length} <span className="text-lg text-slate-400">/ {activeTeams.length}</span></h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600"/> خريطة الأعطال
              </h2>
            </div>
            {loading ? (
              <div className="flex-1 min-h-[400px] flex items-center justify-center bg-slate-50 rounded-lg"><RefreshCw className="w-8 h-8 text-slate-300 animate-spin" /></div>
            ) : (
              <div className="flex-1 min-h-[400px]">
                <AdminMap reports={filteredReports} onMarkerClick={setSelectedReport} />
              </div>
            )}
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 text-sm">توزيع الأولوية</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={priorityData} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                      {priorityData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-xs mt-2">
                {priorityData.map(d => (
                  <div key={d.name} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: d.color}}></div>
                    <span>{d.name} ({d.value})</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 text-sm">المناطق الأكثر تضرراً</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={zoneData} layout="vertical" margin={{top: 0, right: 10, left: 60, bottom: 0}}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#475569'}} />
                    <Tooltip cursor={{fill: '#f8fafc'}} />
                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 0, 0, 4]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-800">قائمة البلاغات</h2>
            
            <div className="flex items-center gap-3 flex-wrap">
              <input 
                type="text" 
                placeholder="بحث برقم البلاغ، نوع العطب، الهاتف..." 
                className="p-2 text-sm border rounded-lg min-w-[250px]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select className="p-2 text-sm border rounded-lg" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="الكل">كل الأولويات</option>
                <option value="حرجة">عاجل/حرج</option>
                <option value="عالية">عالي</option>
                <option value="متوسطة">متوسط</option>
                <option value="منخفضة">منخفض</option>
              </select>
              <select className="p-2 text-sm border rounded-lg" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="الكل">كل الحالات</option>
                <option value="تم الاستلام">تم الاستلام</option>
                <option value="قيد التقييم">قيد التقييم</option>
                <option value="تم الإسناد لفريق">تم الإسناد لفريق</option>
                <option value="الفريق في الطريق">الفريق في الطريق</option>
                <option value="جاري الإصلاح">جاري الإصلاح</option>
                <option value="تم الإصلاح">تم الإصلاح</option>
                <option value="مغلق">مغلق</option>
                <option value="مرفوض / خارج الاختصاص">مرفوض / خارج الاختصاص</option>
              </select>
              <button title="تحديث البيانات" onClick={fetchData} className="p-2 bg-white border shadow-sm rounded-lg hover:bg-slate-50">
                <RefreshCw className="w-4 h-4 text-slate-600" />
              </button>
              <button onClick={exportCSV} className="p-2 bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm rounded-lg hover:bg-emerald-100 flex items-center gap-1 text-sm font-medium">
                <Download className="w-4 h-4" /> CSV
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                <tr>
                  <th className="px-4 py-3">رقم البلاغ</th>
                  <th className="px-4 py-3">تاريخ/وقت</th>
                  <th className="px-4 py-3">المنطقة</th>
                  <th className="px-4 py-3">نوع العطب</th>
                  <th className="px-4 py-3">الأولوية</th>
                  <th className="px-4 py-3">تكرار</th>
                  <th className="px-4 py-3">الحالة</th>
                  <th className="px-4 py-3">الفريق</th>
                  <th className="px-4 py-3 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedReports.map((r) => {
                  const badge = getPriorityBadge(r.priorityScore);
                  const stLabel = getStatusLabel(r.status);
                  return (
                    <tr key={r.id} className={`hover:bg-blue-50/50 transition-colors ${r.priorityScore >= 90 ? 'bg-red-50/20' : ''}`}>
                      <td className="px-4 py-3 font-mono font-medium text-slate-900">{r.ticketNumber}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{new Date(r.createdAt).toLocaleString("ar-TN")}</td>
                      <td className="px-4 py-3 text-slate-700">{r.zone || "—"}</td>
                      <td className="px-4 py-3 font-medium">{r.problemType}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold border ${badge.bg}`}>
                          {r.priorityScore}% {badge.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {r.duplicateCount > 1 ? (
                          <span className="bg-slate-200 px-2 py-1 rounded-full text-xs font-bold">{r.duplicateCount}</span>
                        ) : "1"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                          stLabel === "تم الاستلام" ? "bg-slate-50 border-slate-200" :
                          stLabel === "مغلق" ? "bg-green-50 text-green-700 border-green-200" :
                          "bg-blue-50 text-blue-700 border-blue-200"
                        }`}>
                          {stLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {r.assignedTeam?.teamName || "—"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button 
                          onClick={() => setSelectedReport(r)}
                          className="bg-blue-600 text-white hover:bg-blue-700 px-3 py-1.5 rounded-md text-xs font-medium shadow-sm transition-colors"
                        >
                          إدارة البلاغ
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {sortedReports.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-slate-400">لا توجد نتائج مطابقة</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ComplaintDetailModal 
        isOpen={!!selectedReport}
        report={selectedReport}
        teams={teams}
        onClose={() => setSelectedReport(null)}
        onUpdate={fetchData}
      />
    </div>
  );
}
