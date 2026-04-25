"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix leaflet marker icon issues in Next.js
const customIcon = (color: string) => {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

const getMarkerColor = (severity: string) => {
  if (severity === "Critical") return "red";
  if (severity === "High") return "orange";
  if (severity === "Medium") return "yellow";
  return "green";
};

export default function AdminMap({ reports, onMarkerClick }: { reports: any[], onMarkerClick: (report: any) => void }) {
  // Sfax center coordinates
  const center: [number, number] = [34.7406, 10.7603];
  const [mapType, setMapType] = useState<"satellite" | "roadmap">("satellite");

  return (
    <div className="h-full w-full flex flex-col gap-2 relative">
      <div className="absolute top-4 left-4 z-[1000] flex bg-white/90 backdrop-blur-sm p-1 rounded-lg w-fit text-sm font-medium shadow-md border border-slate-200" dir="rtl">
        <button 
          type="button"
          onClick={() => setMapType("satellite")}
          className={`px-3 py-1.5 rounded-md transition-colors ${mapType === 'satellite' ? 'bg-blue-50 shadow-sm text-blue-700 font-bold border border-blue-200' : 'text-slate-600 hover:text-slate-800'}`}
        >
          قمر صناعي
        </button>
        <button 
          type="button"
          onClick={() => setMapType("roadmap")}
          className={`px-3 py-1.5 rounded-md transition-colors ${mapType === 'roadmap' ? 'bg-blue-50 shadow-sm text-blue-700 font-bold border border-blue-200' : 'text-slate-600 hover:text-slate-800'}`}
        >
          خريطة عادية
        </button>
      </div>

      <div className="h-full w-full rounded-lg overflow-hidden border border-slate-200 shadow-sm relative z-0">
        <MapContainer center={center} zoom={12} scrollWheelZoom={true} className="h-full w-full">
          {mapType === "satellite" ? (
            <TileLayer
              key="satellite"
              attribution='&copy; Esri &mdash; Source: Esri'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          ) : (
            <TileLayer
              key="roadmap"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          )}
        {reports.map((report) => {
          const color = getMarkerColor(report.severityLevel);
          return (
            <Marker 
              key={report.id} 
              position={[report.lat, report.lng]} 
              icon={customIcon(color)}
              eventHandlers={{
                click: () => onMarkerClick(report),
              }}
            >
              <Popup>
                <div className="text-right" dir="rtl">
                  <p className="font-bold mb-1">{report.problemType}</p>
                  <p className={`text-xs font-bold px-2 py-1 inline-block rounded border ${
                    color === 'red' ? 'bg-red-50 text-red-700 border-red-200' :
                    color === 'orange' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                    color === 'yellow' ? 'bg-yellow-50 text-yellow-800 border-yellow-200' :
                    'bg-green-50 text-green-700 border-green-200'
                  }`}>الأولوية: {report.priorityScore}%</p>
                  <button 
                    onClick={() => onMarkerClick(report)}
                    className="block text-blue-600 hover:text-blue-800 underline text-xs mt-2"
                  >
                    عرض التفاصيل
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      
      {/* Legend */}
      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-md shadow z-[1000] text-xs border border-slate-200" dir="rtl">
        <div className="space-y-1.5 font-medium text-slate-700">
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> حرج</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> عالي</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span> متوسط</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-600"></span> منخفض</div>
        </div>
      </div>
      </div>
    </div>
  );
}
