"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/app/AppContext";
import { 
  Search, Star, Heart, DollarSign, SlidersHorizontal, 
  MapPin, ShieldAlert, BadgePercent, Clock, Users, Coffee 
} from "lucide-react";
import Link from "next/link";

function SearchContent() {
  const searchParams = useSearchParams();
  const { cities, favorites, toggleFavorite } = useApp();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all"); // all, hotel, restaurant, food, attraction
  const [priceSort, setPriceSort] = useState("any"); // any, low, high
  const [minRating, setMinRating] = useState(0);
  const [filters, setFilters] = useState({
    pool: false,
    breakfast: false,
    parking: false,
    wifi: false,
    family: false,
    premium: false,
    openNow: false
  });

  const [results, setResults] = useState([]);
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);

  // Initialize query from URL search params
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const filterType = searchParams.get("filter") || "all";
    setQuery(q);
    setSelectedCategory(filterType);
  }, [searchParams]);

  // Perform filtering logic
  useEffect(() => {
    let allItems = [];

    // Flatten all items from cities database
    cities.forEach(city => {
      // Add Hotels
      if (city.hotels) {
        city.hotels.forEach(h => {
          allItems.push({
            ...h,
            type: "hotel",
            cityName: city.name,
            cityId: city.id,
            priceDisplay: `${h.price.toLocaleString()} UZS`
          });
        });
      }

      // Add Restaurants
      if (city.restaurants) {
        city.restaurants.forEach(r => {
          allItems.push({
            ...r,
            type: "restaurant",
            cityName: city.name,
            cityId: city.id,
            priceDisplay: "Menyu taomlari"
          });
        });
      }

      // Add Foods
      if (city.foods) {
        city.foods.forEach(f => {
          allItems.push({
            ...f,
            type: "food",
            cityName: city.name,
            cityId: city.id,
            priceDisplay: `${f.price.toLocaleString()} UZS`
          });
        });
      }

      // Add Attractions
      if (city.attractions) {
        city.attractions.forEach(a => {
          allItems.push({
            ...a,
            id: `attr-${city.id}-${a.name.replace(/\s+/g, '-').toLowerCase()}`,
            type: "attraction",
            cityName: city.name,
            cityId: city.id,
            rating: city.rating, // default to city rating
            priceDisplay: "Gid/Kirish chiptalari"
          });
        });
      }
    });

    // 1. Text Query Filter
    if (query.trim()) {
      const q = query.toLowerCase();
      allItems = allItems.filter(item => 
        item.name.toLowerCase().includes(q) || 
        (item.description && item.description.toLowerCase().includes(q)) ||
        item.cityName.toLowerCase().includes(q) ||
        (item.type && item.type.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (selectedCategory !== "all") {
      allItems = allItems.filter(item => item.type === selectedCategory);
    }

    // 3. Rating Filter
    if (minRating > 0) {
      allItems = allItems.filter(item => item.rating >= minRating);
    }

    // 4. Feature Checkbox Filters
    if (filters.pool) {
      allItems = allItems.filter(item => item.pool === true);
    }
    if (filters.breakfast) {
      allItems = allItems.filter(item => item.breakfast === true);
    }
    if (filters.parking) {
      allItems = allItems.filter(item => item.parking === true);
    }
    if (filters.wifi) {
      allItems = allItems.filter(item => item.wifi === true);
    }
    if (filters.family) {
      allItems = allItems.filter(item => item.familyRoom === true || item.family === true);
    }
    if (filters.premium) {
      allItems = allItems.filter(item => item.luxuryRoom === true || item.premium === true);
    }
    if (filters.openNow) {
      // Mocking open/close based on mockHours (e.g. Besh Qozon closes at 18:00)
      allItems = allItems.filter(item => item.openHours ? !item.openHours.includes("15:00") : true);
    }

    // 5. Price Sort
    if (priceSort === "low") {
      allItems.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (priceSort === "high") {
      allItems.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    setResults(allItems);
  }, [query, selectedCategory, priceSort, minRating, filters, cities]);

  const handleFilterToggle = (key) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">Global Qidiruv</h1>
          <p className="text-xs text-slate-400 mt-1">Uzbekistan bo'ylab barcha mehmonxonalar, restoranlar, milliy taomlar va diqqatga sazovor joylar.</p>
        </div>

        {/* Global Input Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Qidiruv so'zini kiriting..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFiltersPanel(!showFiltersPanel)}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white flex items-center justify-center gap-2 text-sm transition-all"
          >
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            <span>Kengaytirilgan Filtrlar</span>
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showFiltersPanel && (
          <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm grid grid-cols-1 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-top duration-200">
            {/* Category selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kategoriya</label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "all", name: "Barchasi" },
                  { id: "hotel", name: "Mehmonxona" },
                  { id: "restaurant", name: "Restoran" },
                  { id: "food", name: "Taom" },
                  { id: "attraction", name: "Diqqatga sazovor joy" }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${selectedCategory === cat.id ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400' : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:text-slate-200'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price sort */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Narx Saralash</label>
              <select
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
              >
                <option value="any">Standart</option>
                <option value="low">Arzonroq birinchi</option>
                <option value="high">Qimmatroq birinchi</option>
              </select>
            </div>

            {/* Rating select */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reyting (Kamida)</label>
              <div className="flex gap-1.5">
                {[0, 4.0, 4.5, 4.8].map(stars => (
                  <button
                    key={stars}
                    onClick={() => setMinRating(stars)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${minRating === stars ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400' : 'border-slate-800 bg-slate-950/40 text-slate-400'}`}
                  >
                    <span>{stars === 0 ? 'Istilgan' : `${stars}+`}</span>
                    {stars > 0 && <Star className="w-3 h-3 fill-cyan-400 text-cyan-400" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Amenities checkboxes */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Qo'shimcha Xizmatlar</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: "wifi", label: "WiFi" },
                  { key: "pool", label: "Basseyn" },
                  { key: "parking", label: "Avtoturargoh" },
                  { key: "breakfast", label: "Nonushta" },
                  { key: "family", label: "Oilaviy" },
                  { key: "premium", label: "Lyuks" }
                ].map(opt => (
                  <label key={opt.key} className="flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer hover:text-slate-200">
                    <input
                      type="checkbox"
                      checked={filters[opt.key]}
                      onChange={() => handleFilterToggle(opt.key)}
                      className="rounded bg-slate-950 border-slate-850 text-cyan-400 focus:ring-0"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results Info */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Jami {results.length} ta natija topildi</span>
        </div>

        {/* Results List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item) => {
            const favKey = item.type === "hotel" ? "hotels" : item.type === "restaurant" ? "restaurants" : item.type === "food" ? "foods" : "attractions";
            const isFavorited = favorites[favKey]?.includes(item.id);

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden hover:border-slate-700/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Banner Image */}
                  <div className="relative w-full h-44 bg-slate-900">
                    <img
                      src={item.image || (item.images && item.images[0]) || "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    
                    {/* Category tag */}
                    <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-cyan-400 text-[10px] uppercase font-black px-2.5 py-1 rounded-full border border-slate-800/80">
                      {item.type}
                    </span>

                    {/* Favorite toggle key */}
                    <button
                      onClick={() => toggleFavorite(favKey, item.id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 border border-slate-800/80 transition-all cursor-pointer"
                    >
                      <Heart className={`w-4.5 h-4.5 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-white text-base leading-tight truncate">{item.name}</h3>
                      {item.rating && (
                        <span className="flex items-center gap-0.5 text-xs text-yellow-400 font-bold">
                          <Star className="w-3.5 h-3.5 fill-yellow-400" />
                          <span>{item.rating}</span>
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs text-slate-400 line-clamp-2">{item.description || "O'zbekistondagi ajoyib joy va sayohat maskanlari haqida to'liq ma'lumot olishingiz mumkin."}</p>

                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{item.cityName} viloyati</span>
                    </div>

                    {/* Features checklist display */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.wifi && <span className="bg-slate-900 border border-slate-800 text-slate-400 text-[9px] px-1.5 py-0.5 rounded flex items-center gap-0.5"><Coffee className="w-2.5 h-2.5" /> Wifi</span>}
                      {item.pool && <span className="bg-slate-900 border border-slate-800 text-slate-400 text-[9px] px-1.5 py-0.5 rounded flex items-center gap-0.5">Basseyn</span>}
                      {item.parking && <span className="bg-slate-900 border border-slate-800 text-slate-400 text-[9px] px-1.5 py-0.5 rounded">Turargoh</span>}
                      {item.breakfast && <span className="bg-slate-900 border border-slate-800 text-slate-400 text-[9px] px-1.5 py-0.5 rounded">Nonushta</span>}
                      {item.discount > 0 && <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[9px] px-1.5 py-0.5 rounded flex items-center gap-0.5"><BadgePercent className="w-2.5 h-2.5" /> -{item.discount}% Chegirma</span>}
                    </div>
                  </div>
                </div>

                {/* Footer price & link */}
                <div className="p-4 border-t border-slate-900 bg-slate-950/20 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Narx / Xizmatlar</p>
                    <p className="text-xs font-black text-slate-200">{item.priceDisplay}</p>
                  </div>
                  <Link
                    href={item.type === "hotel" || item.type === "restaurant" ? `/cities/${item.cityId}#${item.id}` : `/cities/${item.cityId}`}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-[11px] font-bold text-slate-300 transition-all border border-slate-700/80 hover:border-cyan-400"
                  >
                    Batafsil
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-xs text-slate-500">
        Qidiruv yuklanmoqda...
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
