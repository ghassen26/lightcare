"use client";

import { useCallback, useRef, useState } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { MapPin, AlertCircle } from "lucide-react";

const SFAX_CENTER = { lat: 34.7406, lng: 10.7603 };
const MAP_CONTAINER_STYLE = { width: "100%", height: "100%" };

const MAP_OPTIONS: google.maps.MapOptions = {
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  zoomControl: true,
  zoom: 14,
  center: SFAX_CENTER,
};

interface MapPickerProps {
  onLocationSelect: (lat: number, lng: number) => void;
}

export default function MapPicker({ onLocationSelect }: MapPickerProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [marker, setMarker] = useState<google.maps.LatLngLiteral | null>(null);
  const [mapType, setMapType] = useState<"hybrid" | "roadmap">("hybrid");
  const mapRef = useRef<google.maps.Map | null>(null);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: apiKey ?? "",
  });

  const onMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (!e.latLng) return;
      const lat = e.latLng.lat();
      const lng = e.latLng.lng();
      setMarker({ lat, lng });
      onLocationSelect(lat, lng);
    },
    [onLocationSelect]
  );

  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  if (!apiKey) {
    return (
      <div className="w-full rounded-xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">مفتاح Google Maps غير موجود</p>
          <p className="text-xs text-amber-700 leading-relaxed">
            الرجاء إضافة <code className="font-mono bg-amber-100 px-1 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> داخل ملف{" "}
            <code className="font-mono bg-amber-100 px-1 rounded">.env.local</code>
          </p>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <p className="text-sm text-rose-700">تعذّر تحميل الخريطة. يرجى التحقق من مفتاح API والاتصال بالإنترنت.</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-xl">
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-slate-500">جارٍ تحميل الخريطة...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex bg-slate-100 p-1 rounded-lg w-fit text-sm font-medium mb-1 border border-slate-200">
        <button 
          type="button"
          onClick={() => setMapType("hybrid")}
          className={`px-3 py-1.5 rounded-md transition-colors ${mapType === 'hybrid' ? 'bg-white shadow-sm text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-800'}`}
        >
          خريطة قمر صناعي
        </button>
        <button 
          type="button"
          onClick={() => setMapType("roadmap")}
          className={`px-3 py-1.5 rounded-md transition-colors ${mapType === 'roadmap' ? 'bg-white shadow-sm text-blue-700 font-bold' : 'text-slate-600 hover:text-slate-800'}`}
        >
          خريطة عادية
        </button>
      </div>
      <div className="w-full h-52 md:h-72 rounded-xl overflow-hidden border border-slate-200 shadow-sm relative">
        <GoogleMap
          mapContainerStyle={MAP_CONTAINER_STYLE}
          center={SFAX_CENTER}
          zoom={14}
          options={{ ...MAP_OPTIONS, mapTypeId: mapType }}
          onClick={onMapClick}
          onLoad={onMapLoad}
        >
          {marker && <Marker position={marker} />}
        </GoogleMap>
      </div>

      {marker ? (
        <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span dir="ltr" className="font-mono">
            {marker.lat.toFixed(6)}, {marker.lng.toFixed(6)}
          </span>
        </div>
      ) : (
        <p className="text-xs text-slate-400 text-center">اضغط على الخريطة لتحديد موقع عمود الإنارة</p>
      )}

      <p className="text-[10px] sm:text-xs text-slate-400 mt-1 leading-relaxed bg-slate-50 p-2 rounded-lg border border-slate-100">
        <strong className="text-slate-500">ملاحظة تقنية:</strong> إذا ظهرت عبارة <em>For development purposes only</em>، يجب تفعيل Billing في Google Cloud وتقييد المفتاح على localhost والدومين الرسمي.
      </p>
    </div>
  );
}
