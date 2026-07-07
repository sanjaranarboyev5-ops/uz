"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/app/AppContext";
import { 
  MapPin, Navigation, Search, Info, Star, Compass, 
  Map as MapIcon, ShieldAlert, Award, Phone, Crosshair 
} from "lucide-react";

export default function MapPage() {
  const { cities } = useApp();
  const [selectedCityId, setSelectedCityId] = useState("toshkent");
  const [activeCity, setActiveCity] = useState(cities[0]);
  
  // Marker filter flags
  const [markerFilters, setMarkerFilters] = useState({
    hotels: true,
    restaurants: true,
    hospitals: true,
    atms: true,
    attractions: true
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [mapMarkers, setMapMarkers] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [navigationRoute, setNavigationRoute] = useState(null); // { start: {x,y}, end: {x,y}, distance: string, time: string }
  const [gpsStatus, setGpsStatus] = useState("idle"); // idle, locating, success

  useEffect(() => {
    const found = cities.find(c => c.id === selectedCityId) || cities[0];
    setActiveCity(found);
    setSelectedMarker(null);
    setNavigationRoute(null);
  }, [selectedCityId, cities]);

  // Generate mock map markers with pixel offsets for drawing on the custom vector map canvas
  useEffect(() => {
    if (!activeCity) return;
    
    const markers = [];
    const seed = activeCity.id;

    // Helper to generate deterministic offsets based on name length
    const getCoords = (name, index, baseType) => {
      let xOffset = 0;
      let yOffset = 0;
      if (baseType === "hotel") {
        xOffset = (name.length * 7) % 150 + 50;
        yOffset = (name.length * 9) % 150 + 50;
      } else if (baseType === "restaurant") {
        xOffset = (name.length * 11) % 150 + 200;
        yOffset = (name.length * 6) % 150 + 80;
      } else if (baseType === "hospital") {
        xOffset = (name.length * 13) % 180 + 100;
        yOffset = (name.length * 4) % 185 + 160;
      } else if (baseType === "atm") {
        xOffset = (name.length * 8) % 160 + 150;
        yOffset = (name.length * 12) % 170 + 210;
      } else {
        xOffset = (name.length * 15) % 150 + 80;
        yOffset = (name.length * 10) % 160 + 230;
      }
      return { x: xOffset, y: yOffset };
    };

    // 1. Hotels
    if (activeCity.hotels && markerFilters.hotels) {
      activeCity.hotels.forEach((h, index) => {
        const { x, y } = getCoords(h.name, index, "hotel");
        markers.push({ ...h, type: "hotel", label: "Mehmonxona", x, y, icon: "🏨" });
      });
    }

    // 2. Restaurants
    if (activeCity.restaurants && markerFilters.restaurants) {
      activeCity.restaurants.forEach((r, index) => {
        const { x, y } = getCoords(r.name, index, "restaurant");
        markers.push({ ...r, type: "restaurant", label: "Restoran", x, y, icon: "🍽" });
      });
    }

    // 3. Attractions
    if (activeCity.attractions && markerFilters.attractions) {
      activeCity.attractions.forEach((a, index) => {
        const { x, y } = getCoords(a.name, index, "attraction");
        markers.push({ 
          id: `attr-${index}`, 
          name: a.name, 
          rating: activeCity.rating, 
          type: "attraction", 
          label: a.type, 
          x, 
          y, 
          icon: "🏛" 
        });
      });
    }

    // 4. Hospitals
    if (markerFilters.hospitals && activeCity.emergency) {
      const hosp = activeCity.emergency.find(e => e.name.toLowerCase().includes("shifoxona") || e.name.toLowerCase().includes("yordam"));
      if (hosp) {
        markers.push({
          id: "hosp-1",
          name: hosp.name,
          rating: 4.5,
          type: "hospital",
          label: "Kasalxona (Tez Yordam)",
          contact: hosp.phone,
          x: 120,
          y: 280,
          icon: "🏥"
        });
      }
    }

    // 5. ATMs
    if (markerFilters.atms) {
      markers.push({
        id: "atm-1",
        name: "Humo / Uzcard ATM (24/7)",
        rating: 4.8,
        type: "atm",
        label: "Bankomat (ATM)",
        x: 320,
        y: 190,
        icon: "🏧"
      });
      markers.push({
        id: "atm-2",
        name: "National Bank ATM Exchange",
        rating: 4.7,
        type: "atm",
        label: "Valyuta ayirboshlash shoxobchasi",
        x: 80,
        y: 110,
        icon: "💵"
      });
    }

    // Search query match filter
    let filtered = markers;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = markers.filter(m => m.name.toLowerCase().includes(q) || m.label.toLowerCase().includes(q));
    }

    setMapMarkers(filtered);
  }, [activeCity, markerFilters, searchQuery]);

  const handleStartRouteNavigation = (marker) => {
    setSelectedMarker(marker);
    // Draw route from a mock GPS location (centered in bottom left)
    setNavigationRoute({
      start: { x: 50, y: 350 },
      end: { x: marker.x, y: marker.y },
      distance: `${((Math.abs(50 - marker.x) + Math.abs(350 - marker.y)) * 0.015).toFixed(1)} km`,
      time: `${Math.round((Math.abs(50 - marker.x) + Math.abs(350 - marker.y)) * 0.15)} daqiqa`
    });
  };

  const handleGPSActivate = () => {
    setGpsStatus("locating");
    setTimeout(() => {
      setGpsStatus("success");
      // Open tooltip for the closest marker
      if (mapMarkers.length > 0) {
        handleStartRouteNavigation(mapMarkers[0]);
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <MapIcon className="w-8 h-8 text-cyan-400" />
            <span>Interaktiv Sayohat Xaritasi</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Mehmonxonalar, restoranlar, bankomatlar va diqqatga sazovor joylarning jonli GPS marshrut xaritasi.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Controls */}
          <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Select City */}
              <div className="space-y-1.5 text-xs">
                <label className="text-slate-500 uppercase tracking-wider font-bold">Faol Viloyat</label>
                <select
                  value={selectedCityId}
                  onChange={(e) => setSelectedCityId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-300 focus:outline-none focus:border-cyan-500"
                >
                  {cities.map(c => (
                    <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>

              {/* Search Nearby */}
              <div className="relative text-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Yaqin-atrofdan qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Marker Filters Checkbox */}
              <div className="space-y-2 text-xs">
                <label className="text-slate-500 uppercase tracking-wider font-bold block mb-1">Xarita Qatlamlari</label>
                
                {[
                  { key: "hotels", label: "🏨 Mehmonxonalar", color: "text-cyan-400" },
                  { key: "restaurants", label: "🍽 Restoran / Kafelar", color: "text-indigo-400" },
                  { key: "attractions", label: "🏛 Ziyoratgohlar", color: "text-amber-400" },
                  { key: "hospitals", label: "🏥 Shifoxonalar", color: "text-rose-400" },
                  { key: "atms", label: "🏧 Bankomat & ATM", color: "text-emerald-400" }
                ].map(layer => (
                  <label key={layer.key} className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white">
                    <input
                      type="checkbox"
                      checked={markerFilters[layer.key]}
                      onChange={() => setMarkerFilters(prev => ({ ...prev, [layer.key]: !prev[layer.key] }))}
                      className="rounded bg-slate-950 border-slate-800 text-cyan-400 focus:ring-0"
                    />
                    <span className={layer.color}>{layer.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* GPS Tracker Activation Button */}
            <div className="space-y-2 border-t border-slate-850 pt-4">
              <button
                onClick={handleGPSActivate}
                className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${gpsStatus === "success" ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'}`}
              >
                <Crosshair className={`w-4 h-4 text-cyan-400 ${gpsStatus === "locating" ? 'animate-spin' : ''}`} />
                <span>{gpsStatus === "success" ? "GPS Faol (Navigatsiya)" : "Mening Geolokatsiyam"}</span>
              </button>
              
              {gpsStatus === "success" && (
                <p className="text-[9px] text-emerald-400 text-center font-semibold">Toshkent shahar koordinatalari o'rnatildi.</p>
              )}
            </div>
          </div>

          {/* Canvas Interactive Vector Map */}
          <div className="lg:col-span-3 p-4 rounded-2xl border border-slate-800 bg-slate-900/10 backdrop-blur-sm relative min-h-[480px] overflow-hidden flex items-center justify-center">
            {/* Map Canvas Background grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

            {/* Simulated Uzbekistan Map Container */}
            <div className="relative w-[450px] h-[380px] border border-slate-800/40 rounded-3xl bg-slate-950/40 backdrop-blur-md shadow-inner flex items-center justify-center">
              
              {/* Outer SVG Path styling representing a mock Uzbekistan region vector */}
              <svg className="absolute inset-0 w-full h-full text-slate-900 fill-slate-900/20" viewBox="0 0 450 380">
                {/* Border outline */}
                <path 
                  d="M 50 100 Q 120 40 250 80 T 400 120 Q 420 220 350 300 T 150 350 Q 80 320 50 200 Z" 
                  stroke="#1e293b" 
                  strokeWidth="3" 
                  fill="url(#gradient-map)" 
                  strokeDasharray="2 3"
                />
                
                {/* Define gradient colors */}
                <defs>
                  <linearGradient id="gradient-map" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#082f49" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.3" />
                  </linearGradient>
                </defs>

                {/* Animated Navigation Route Line */}
                {navigationRoute && (
                  <>
                    <path
                      d={`M ${navigationRoute.start.x} ${navigationRoute.start.y} L ${navigationRoute.end.x} ${navigationRoute.end.y}`}
                      stroke="#22d3ee"
                      strokeWidth="2.5"
                      fill="none"
                      strokeDasharray="5 5"
                      className="animate-[dash_10s_linear_infinite]"
                      style={{
                        strokeDashoffset: 10
                      }}
                    />
                    <circle cx={navigationRoute.start.x} cy={navigationRoute.start.y} r="5" fill="#a55eea" className="animate-ping" />
                  </>
                )}
              </svg>

              {/* Start/GPS node */}
              {navigationRoute && (
                <div 
                  className="absolute z-20 w-8 h-8 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-xs font-bold text-white shadow-lg animate-pulse"
                  style={{ left: navigationRoute.start.x - 16, top: navigationRoute.start.y - 16 }}
                >
                  📍
                </div>
              )}

              {/* Map Markers Overlay */}
              {mapMarkers.map(marker => (
                <button
                  key={marker.id}
                  onClick={() => handleStartRouteNavigation(marker)}
                  className="absolute z-10 w-9 h-9 rounded-full bg-slate-900 border border-slate-700/80 hover:border-cyan-400 hover:scale-115 flex items-center justify-center text-base shadow-xl transition-all cursor-pointer"
                  style={{ left: marker.x - 18, top: marker.y - 18 }}
                  title={marker.name}
                >
                  <span className="relative">
                    {marker.icon}
                    {selectedMarker?.id === marker.id && (
                      <span className="absolute -inset-2 rounded-full border-2 border-cyan-400 animate-ping"></span>
                    )}
                  </span>
                </button>
              ))}

              {/* Selected Marker Detail Dialog Tooltip */}
              {selectedMarker && (
                <div 
                  className="absolute z-30 w-52 p-3 rounded-xl border border-slate-800 bg-slate-950/95 shadow-2xl backdrop-blur-md text-xs space-y-2 animate-in zoom-in-95 duration-150"
                  style={{ 
                    left: selectedMarker.x - 104, 
                    top: selectedMarker.y - 120 
                  }}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-white truncate max-w-[85%]">{selectedMarker.name}</span>
                    <span className="text-[9px] bg-slate-900 border border-slate-800 text-cyan-400 px-1 rounded uppercase font-black">{selectedMarker.type.slice(0, 3)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="flex items-center gap-0.5"><Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /> {selectedMarker.rating || 4.5}</span>
                    {selectedMarker.price && <span className="font-bold text-cyan-400">{selectedMarker.price.toLocaleString()} UZ</span>}
                  </div>

                  {navigationRoute && (
                    <div className="border-t border-slate-850 pt-1.5 flex justify-between text-[9px] text-cyan-400 font-bold">
                      <span>Masofa: {navigationRoute.distance}</span>
                      <span>Vaqt: {navigationRoute.time}</span>
                    </div>
                  )}

                  <button
                    onClick={() => handleStartRouteNavigation(selectedMarker)}
                    className="w-full py-1 bg-cyan-400 text-slate-950 font-black rounded-lg text-[9px] uppercase tracking-wider block text-center"
                  >
                    Marshrut chizish
                  </button>
                </div>
              )}
            </div>

            {/* GPS HUD Info overlay */}
            {selectedMarker && navigationRoute && (
              <div className="absolute top-4 left-4 p-3 rounded-xl border border-slate-800 bg-slate-950/80 backdrop-blur-md text-xs font-bold text-slate-300 space-y-1">
                <p className="text-[10px] text-slate-500 uppercase">GPS Navigatsiya faol</p>
                <p className="text-white">Yo'nalish: <strong className="text-cyan-400">{selectedMarker.name}</strong></p>
                <div className="flex gap-4 text-cyan-400 font-black pt-1">
                  <span>Masofa: {navigationRoute.distance}</span>
                  <span>Vaqt: {navigationRoute.time}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
