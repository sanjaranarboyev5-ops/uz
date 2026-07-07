"use client";

import React from "react";
import { useApp } from "@/app/AppContext";
import { Heart, Trash2, MapPin, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, toggleFavorite, cities } = useApp();

  // Helper to gather all favorited items across our cities mock database
  const getFavItems = () => {
    const list = [];
    cities.forEach(city => {
      // Hotels
      if (city.hotels) {
        city.hotels.forEach(h => {
          if (favorites.hotels?.includes(h.id)) {
            list.push({ ...h, type: "hotel", favKey: "hotels", cityName: city.name, cityId: city.id });
          }
        });
      }
      // Restaurants
      if (city.restaurants) {
        city.restaurants.forEach(r => {
          if (favorites.restaurants?.includes(r.id)) {
            list.push({ ...r, type: "restaurant", favKey: "restaurants", cityName: city.name, cityId: city.id });
          }
        });
      }
      // Foods
      if (city.foods) {
        city.foods.forEach(f => {
          if (favorites.foods?.includes(f.id)) {
            list.push({ ...f, type: "food", favKey: "foods", cityName: city.name, cityId: city.id });
          }
        });
      }
      // Attractions / Cities
      if (favorites.attractions?.includes(city.id)) {
        list.push({
          id: city.id,
          name: city.name,
          image: city.banner,
          rating: city.rating,
          description: city.description,
          type: "city",
          favKey: "attractions",
          cityName: city.name,
          cityId: city.id
        });
      }
    });
    return list;
  };

  const favoriteItems = getFavItems();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">Sevimlilar Ro'yxati</h1>
          <p className="text-xs text-slate-400 mt-1">Sizga ma'qul kelgan mehmonxonalar, taomlar, restoranlar va tarixiy shaharlar to'plami.</p>
        </div>

        {favoriteItems.length === 0 ? (
          <div className="min-h-[40vh] border border-slate-900 rounded-2xl bg-slate-900/10 flex flex-col items-center justify-center space-y-4 p-8 text-center">
            <Heart className="w-12 h-12 text-slate-600 animate-pulse" />
            <div>
              <p className="text-sm font-semibold text-slate-300">Sevimlilar bo'sh</p>
              <p className="text-xs text-slate-500 mt-1">Sizga yoqqan elementlarning yurakchali tugmasini bosib, bu yerga saqlang.</p>
            </div>
            <button
              onClick={() => router.push("/search")}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              <span>Qidirishni boshlash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteItems.map((item) => (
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
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    
                    {/* Category tag */}
                    <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-cyan-400 text-[10px] uppercase font-black px-2.5 py-1 rounded-full border border-slate-800/80">
                      {item.type}
                    </span>

                    {/* Delete trigger */}
                    <button
                      onClick={() => toggleFavorite(item.favKey, item.id)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-md transition-all cursor-pointer"
                      title="O'chirish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-white text-base truncate">{item.name}</h3>
                      {item.rating && (
                        <span className="flex items-center gap-0.5 text-xs text-yellow-400 font-bold">
                          <Star className="w-3.5 h-3.5 fill-yellow-400" />
                          <span>{item.rating}</span>
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs text-slate-400 line-clamp-2">{item.description || "Sevimlilarga qo'shilgan Uzbekistan milliy durdonasi."}</p>

                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      <span>{item.cityName} viloyati</span>
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-4 border-t border-slate-900 bg-slate-950/20 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">{item.type}</span>
                  <Link
                    href={`/cities/${item.cityId}`}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-[11px] font-bold text-slate-300 transition-all border border-slate-700/80"
                  >
                    Batafsil
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
