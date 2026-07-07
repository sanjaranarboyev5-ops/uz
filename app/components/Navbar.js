"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/app/AppContext";
import { 
  Menu, X, Sun, Moon, Globe, Bell, Heart, Map, Search, 
  Calendar, User, ChevronDown, LogOut, LayoutDashboard 
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { 
    theme, toggleTheme, 
    language, changeLanguage, 
    currentUser, setCurrentUser,
    favorites, bookings, notifications
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [citiesMenuOpen, setCitiesMenuOpen] = useState(false);

  const activeFavsCount = Object.values(favorites).reduce((acc, curr) => acc + curr.length, 0);
  const activeBookingsCount = bookings.filter(b => b.status === "Pending").length;
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const citiesList = [
    { id: "toshkent", name: "Toshkent", flag: "🏙" },
    { id: "samarqand", name: "Samarqand", flag: "🕌" },
    { id: "buxoro", name: "Buxoro", flag: "🏛" },
    { id: "xiva", name: "Xiva", flag: "🏯" },
    { id: "fargona", name: "Farg'ona", flag: "🌳" },
    { id: "andijon", name: "Andijon", flag: "🌄" },
    { id: "namangan", name: "Namangan", flag: "🌿" },
    { id: "jizzax", name: "Jizzax", flag: "🏞" },
    { id: "navoiy", name: "Navoiy", flag: "🌅" },
    { id: "nukus", name: "Nukus", flag: "🌊" }
  ];

  const translations = {
    uz: {
      logo: "UzTravel",
      cities: "Shaharlar",
      map: "Xarita",
      search: "Qidiruv",
      booking: "Bronlash",
      login: "Kirish",
      register: "Ro'yxatdan o'tish",
      profile: "Profil",
      admin: "Admin panel",
      logout: "Chiqish",
      favorites: "Sevimlilar",
      notifs: "Bildirishnomalar"
    },
    en: {
      logo: "UzTravel",
      cities: "Cities",
      map: "Map",
      search: "Search",
      booking: "Booking",
      login: "Sign In",
      register: "Sign Up",
      profile: "Profile",
      admin: "Admin Panel",
      logout: "Logout",
      favorites: "Favorites",
      notifs: "Notifications"
    },
    ru: {
      logo: "UzTravel",
      cities: "Города",
      map: "Карта",
      search: "Поиск",
      booking: "Бронь",
      login: "Войти",
      register: "Регистрация",
      profile: "Профиль",
      admin: "Админ-панель",
      logout: "Выйти",
      favorites: "Избранное",
      notifs: "Уведомления"
    }
  };

  const t = translations[language] || translations.uz;

  const handleLogout = () => {
    setCurrentUser(null);
    setProfileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/70 dark:bg-slate-950/70 light:bg-white/80 border-b border-slate-800/40 dark:border-slate-800/40 light:border-slate-200/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500 drop-shadow-sm">
              <span className="text-3xl">🇺🇿</span>
              <span>{t.logo}</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Cities Mega Menu Trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setCitiesMenuOpen(!citiesMenuOpen);
                  setLangMenuOpen(false);
                  setProfileMenuOpen(false);
                  setNotifMenuOpen(false);
                }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors"
              >
                {t.cities} <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${citiesMenuOpen ? 'rotate-185' : ''}`} />
              </button>

              {citiesMenuOpen && (
                <div className="absolute left-0 mt-2 w-[480px] grid grid-cols-2 gap-2 p-4 rounded-xl border border-slate-800/80 bg-slate-950/95 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-3 duration-250">
                  {citiesList.map(city => (
                    <Link
                      key={city.id}
                      href={`/cities/${city.id}`}
                      onClick={() => setCitiesMenuOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-900 transition-colors border border-transparent hover:border-slate-800/50"
                    >
                      <span className="text-2xl">{city.flag}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{city.name}</p>
                        <p className="text-xs text-slate-400">Turizm & Sayohat</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/search" className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors">
              <Search className="w-4 h-4" /> {t.search}
            </Link>

            <Link href="/map" className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors">
              <Map className="w-4 h-4" /> {t.map}
            </Link>

            {currentUser && (
              <Link href="/booking" className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors relative">
                <Calendar className="w-4 h-4" /> {t.booking}
                {activeBookingsCount > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                )}
              </Link>
            )}

            <Link href="/favorites" className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors relative">
              <Heart className="w-4 h-4 text-rose-500" /> {t.favorites}
              {activeFavsCount > 0 && (
                <span className="ml-1 bg-rose-500/20 text-rose-400 text-xs px-1.5 py-0.5 rounded-full font-bold">
                  {activeFavsCount}
                </span>
              )}
            </Link>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => {
                  setLangMenuOpen(!langMenuOpen);
                  setProfileMenuOpen(false);
                  setNotifMenuOpen(false);
                  setCitiesMenuOpen(false);
                }}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors"
                title="Til / Language"
              >
                <Globe className="w-5 h-5" />
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 rounded-xl border border-slate-800 bg-slate-950 p-1.5 shadow-xl">
                  {["uz", "en", "ru"].map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        changeLanguage(lang);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-900 text-left ${language === lang ? 'text-cyan-400 bg-slate-900/50' : 'text-slate-300'}`}
                    >
                      <span className="capitalize">{lang === 'uz' ? '🇺🇿 O\'zbek' : lang === 'en' ? '🇺🇸 English' : '🇷🇺 Русский'}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors"
              title="Theme Toggle"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => {
                  setNotifMenuOpen(!notifMenuOpen);
                  setLangMenuOpen(false);
                  setProfileMenuOpen(false);
                  setCitiesMenuOpen(false);
                }}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/40 transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1 right-1 bg-cyan-400 text-slate-950 text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-extrabold animate-bounce">
                    {unreadNotifsCount}
                  </span>
                )}
              </button>
              {notifMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl z-50">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                    <h3 className="font-bold text-sm text-white">{t.notifs}</h3>
                    <span className="text-[10px] text-slate-500">{notifications.length} ta xabar</span>
                  </div>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto">
                    {notifications.map(notif => (
                      <div key={notif.id} className="p-2 rounded-lg bg-slate-900/50 hover:bg-slate-900 border border-slate-800/40">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-semibold ${notif.type === 'Muvaffaqiyatli' ? 'text-emerald-400' : notif.type === 'Ogohlantirish' ? 'text-amber-400' : 'text-cyan-400'}`}>
                            {notif.title}
                          </span>
                          <span className="text-[9px] text-slate-500">{notif.date}</span>
                        </div>
                        <p className="text-xs text-slate-300">{notif.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              {currentUser ? (
                <button 
                  onClick={() => {
                    setProfileMenuOpen(!profileMenuOpen);
                    setLangMenuOpen(false);
                    setNotifMenuOpen(false);
                    setCitiesMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 p-1 rounded-full border border-slate-800 hover:border-slate-700 bg-slate-900 transition-colors"
                >
                 <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white uppercase">
  {currentUser?.name?.slice(0, 2) || "U"}
</div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ) : (
                <Link href="/login" className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border border-cyan-500/30 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-white transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_20px_rgba(6,182,212,0.35)]">
                  <User className="w-3.5 h-3.5" />
                  <span>{t.login}</span>
                </Link>
              )}

              {currentUser && profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-800 bg-slate-950 p-1.5 shadow-2xl z-50">
                  <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
                    <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{currentUser.email}</p>
                    {currentUser.role === "admin" && (
                      <span className="inline-block mt-1 bg-cyan-500/20 text-cyan-400 text-[9px] px-1.5 py-0.5 rounded font-extrabold tracking-wider uppercase">
                        Admin
                      </span>
                    )}
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-900 hover:text-white"
                  >
                    <User className="w-4 h-4" /> {t.profile}
                  </Link>
                  {currentUser.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-cyan-400 hover:bg-slate-900"
                    >
                      <LayoutDashboard className="w-4 h-4" /> {t.admin}
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 text-left border-t border-slate-800/40 mt-1"
                  >
                    <LogOut className="w-4 h-4" /> {t.logout}
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900/40 md:hidden transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-900 bg-slate-950 p-4 space-y-3 animate-in slide-in-from-top duration-200">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-2">{t.cities}</p>
          <div className="grid grid-cols-2 gap-1.5 pl-2">
            {citiesList.map(city => (
              <Link
                key={city.id}
                href={`/cities/${city.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 py-1.5 text-sm text-slate-300 hover:text-white"
              >
                <span>{city.flag}</span>
                <span>{city.name}</span>
              </Link>
            ))}
          </div>
          <hr className="border-slate-800/50" />
          <Link href="/search" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900">
            <Search className="w-4.5 h-4.5" /> {t.search}
          </Link>
          <Link href="/map" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900">
            <Map className="w-4.5 h-4.5" /> {t.map}
          </Link>
          {currentUser && (
            <Link href="/booking" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900">
              <Calendar className="w-4.5 h-4.5" /> {t.booking}
            </Link>
          )}
          <Link href="/favorites" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900">
            <Heart className="w-4.5 h-4.5 text-rose-500" /> {t.favorites}
          </Link>
        </div>
      )}
    </nav>
  );
}
