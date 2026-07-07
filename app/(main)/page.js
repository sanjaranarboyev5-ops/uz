"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "../AppContext";
import { MapPin, Search, Sparkles, Navigation, CloudSun, Hotel, Utensils, Star, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const router = useRouter();
  const { cities, language } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [locationStatus, setLocationStatus] = useState("");
  const [gpsLocation, setGpsLocation] = useState(null);

  const translations = {
    uz: {
      heroTitle: "O'zbekiston Bo'ylab Sayohat Qiling",
      heroSubtitle: "Qadimiy madaniyat, moviy gumbazlar va sharqona mehmondo'stlik olamiga sho'ng'ing",
      searchPlaceholder: "Qayerga borishni xohlaysiz? (Shahar, mehmonxona, taom...)",
      gpsBtn: "Qayerdasiz?",
      popularCities: "Ommabop Shaharlar",
      exploreBtn: "Batafsil",
      hotels: "Mehmonxona",
      restaurants: "Restoran",
      attractions: "Sayyohlik joyi",
      gpsSuccess: "Siz Toshkent shahriga yaqinsiz!",
      gpsError: "Geolokatsiyani olish imkoni bo'lmadi."
    },
    en: {
      heroTitle: "Travel Across Uzbekistan",
      heroSubtitle: "Dive into the world of ancient culture, blue domes, and oriental hospitality",
      searchPlaceholder: "Where do you want to go? (City, hotel, food...)",
      gpsBtn: "Where am I?",
      popularCities: "Popular Cities",
      exploreBtn: "Details",
      hotels: "Hotels",
      restaurants: "Restaurants",
      attractions: "Attractions",
      gpsSuccess: "You are near Tashkent!",
      gpsError: "Could not fetch geolocation."
    },
    ru: {
      heroTitle: "Путешествуйте по Узбекистану",
      heroSubtitle: "Погрузитесь в мир древней культуры, голубых куполов и восточного гостеприимства",
      searchPlaceholder: "Куда вы хотите поехать? (Город, отель, еда...)",
      gpsBtn: "Где я?",
      popularCities: "Популярные города",
      exploreBtn: "Подробнее",
      hotels: "Отели",
      restaurants: "Рестораны",
      attractions: "Достопримечательности",
      gpsSuccess: "Вы находитесь рядом с Ташкентом!",
      gpsError: "Не удалось получить геолокацию."
    }
  };

  const t = translations[language] || translations.uz;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleGPSLocation = () => {
    setLocationStatus("loading...");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationStatus(t.gpsSuccess);
        },
        (error) => {
          console.error(error);
          // Fallback mock geolocation
          setGpsLocation({ lat: 41.2995, lng: 69.2401 });
          setLocationStatus(t.gpsSuccess + " (GPS Mocked)");
        }
      );
    } else {
      setLocationStatus(t.gpsError);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="relative w-full pb-20">
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay / Animated Gradient (acting as fullscreen banner/video) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/60 to-slate-950/90 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950 z-5" />
          {/* Animated visual particles using SVG or beautiful CSS */}
          <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] animate-pulse" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/5 text-cyan-400 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 fill-cyan-400 animate-spin" style={{ animationDuration: "3s" }} />
            <span>O'zbekistonning boy merosi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-100 to-slate-300"
          >
            {t.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto"
          >
            {t.heroSubtitle}
          </motion.p>

          {/* Floating Search Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl mx-auto p-2.5 rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl backdrop-blur-md"
          >
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
              <div className="flex w-full sm:w-auto items-center gap-2">
                <button
                  type="button"
                  onClick={handleGPSLocation}
                  className="px-4 py-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center gap-1.5 text-sm transition-all"
                  title="GPS orqali qidirish"
                >
                  <Navigation className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span>{t.gpsBtn}</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Compass className="w-4 h-4 text-slate-950" />
                  <span>Qidirish</span>
                </button>
              </div>
            </form>

            {locationStatus && (
              <p className="text-[10px] font-bold text-cyan-400 mt-2 text-left pl-3 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{locationStatus}</span>
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Popular Cities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="text-cyan-400">#</span> {t.popularCities}
            </h2>
            <p className="text-xs text-slate-400">O'zbekistonning eng go'zal va tarixiy go'shalari</p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {cities.map((city) => (
            <motion.div
              key={city.id}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden shadow-lg hover:shadow-2xl hover:border-slate-700/50 backdrop-blur-sm transition-all duration-300"
            >
              {/* Banner image wrapper */}
              <div className="relative w-full h-48 overflow-hidden bg-slate-900">
                <img
                  src={city.banner}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full border border-slate-800/80 font-bold flex items-center gap-1">
                  <CloudSun className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{city.weather}</span>
                </span>
                <span className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-yellow-400 text-xs px-2.5 py-1 rounded-full border border-slate-800/80 font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-yellow-400" />
                  <span>{city.rating}</span>
                </span>
              </div>

              {/* Card content */}
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-1.5">
                    <span>{city.flag}</span>
                    <span>{city.name}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{city.description}</p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2 border-y border-slate-800/60 py-3 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center justify-center gap-1">
                      <Hotel className="w-3.5 h-3.5 text-cyan-500" />
                    </p>
                    <p className="text-xs font-bold text-slate-200 mt-1">{city.hotels?.length || 0} ta o'rin</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center justify-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-indigo-500" />
                    </p>
                    <p className="text-xs font-bold text-slate-200 mt-1">{city.restaurants?.length || 0} ta oshxona</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center justify-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    </p>
                    <p className="text-xs font-bold text-slate-200 mt-1">{city.attractions?.length || 0} ta sayohat</p>
                  </div>
                </div>

                {/* Explore link button */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-500">Aholi: {city.population}</span>
                  <Link
                    href={`/cities/${city.id}`}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-xs font-bold text-slate-200 transition-all border border-slate-700/60 hover:border-cyan-400"
                  >
                    {t.exploreBtn}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
