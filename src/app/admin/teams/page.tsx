"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, Phone, MapPin, Activity, CheckCircle, XCircle } from "lucide-react";

export default function TeamsPage() {
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/teams");
      const data = await res.json();
      setTeams(data.teams || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg font-display">إدارة فرق الصيانة</h1>
              <p className="text-xs text-slate-400">LightCare — مركز العمليات</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-sm text-blue-400 hover:text-blue-300 font-medium">
              ← عودة للوحة الإدارة
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full py-24 text-center text-slate-500">جاري تحميل البيانات...</div>
          ) : (
            teams.map((team) => (
              <div key={team.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b bg-slate-50 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{team.teamName}</h3>
                    <p className="text-sm text-slate-500 font-mono">{team.teamCode}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                    team.status === "متاح" ? "bg-green-100 text-green-700" :
                    team.status === "مشغول" ? "bg-orange-100 text-orange-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {team.status === "متاح" && <CheckCircle className="w-3 h-3 inline ml-1"/>}
                    {team.status === "مشغول" && <Activity className="w-3 h-3 inline ml-1"/>}
                    {team.status === "خارج الخدمة" && <XCircle className="w-3 h-3 inline ml-1"/>}
                    {team.status}
                  </span>
                </div>
                
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500 mb-1">السائق</p>
                      <p className="font-medium text-slate-800">{team.driverName || "—"}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">الفني</p>
                      <p className="font-medium text-slate-800">{team.technicianName || "—"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400" /> منطقة التدخل: <span className="font-medium">{team.zone || "تدخل عام"}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Activity className="w-4 h-4 text-slate-400" /> المهام النشطة: <span className="font-medium">{team.activeTasksCount}</span>
                  </div>

                  {team.assignedReports && team.assignedReports.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs text-slate-500 font-bold mb-2">البلاغات الحالية:</p>
                      <div className="space-y-2">
                        {team.assignedReports.map((r: any) => (
                          <div key={r.id} className="text-xs bg-slate-50 p-2 rounded border border-slate-100 flex justify-between">
                            <span className="font-mono font-bold text-blue-600">{r.ticketNumber}</span>
                            <span>{r.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
