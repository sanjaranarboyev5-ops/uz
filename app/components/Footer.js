"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/app/AppContext";
import { Send, Globe, Landmark, ShieldAlert, BadgeInfo } from "lucide-react";

export default function Footer() {
  const { language } = useApp();

  const translations = {
    uz: {
      about: "UzTravel - O'zbekiston bo'ylab unutilmas sayohatlar va oson bronlash tizimi. Biz bilan tarixiy shaharlar, milliy taomlar va madaniyat maskanlarini kashf eting.",
      exchange: "Valyuta Kurslari",
      quick: "Tezkor Havolalar",
      support: "Ko'mak & Xavfsizlik",
      rights: "Barcha huquqlar himoyalangan.",
      cities: "Shaharlar",
      hotels: "Mehmonxonalar",
      nationalFoods: "Milliy taomlar",
      terms: "Foydalanish shartlari",
      privacy: "Maxfiylik siyosati",
      emergency: "Tezkor aloqalar"
    },
    en: {
      about: "UzTravel - Unforgettable journeys across Uzbekistan and instant booking system. Explore historical cities, national cuisine, and cultural spots with us.",
      exchange: "Exchange Rates",
      quick: "Quick Links",
      support: "Support & Safety",
      rights: "All rights reserved.",
      cities: "Cities",
      hotels: "Hotels",
      nationalFoods: "National Cuisine",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      emergency: "Emergency Contacts"
    },
    ru: {
      about: "UzTravel - Незабываемые путешествия по Узбекистану и мгновенное бронирование. Откройте для себя древние города, национальную кухню и культурные памятники.",
      exchange: "Курсы Валют",
      quick: "Быстрые Ссылки",
      support: "Поддержка и безопасность",
      rights: "Все права защищены.",
      cities: "Города",
      hotels: "Отели",
      nationalFoods: "Национальные блюда",
      terms: "Условия использования",
      privacy: "Политика конфиденциальности",
      emergency: "Экстренные контакты"
    }
  };

  const t = translations[language] || translations.uz;

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 text-slate-400 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About column */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white">
            <span className="text-2xl">🇺🇿</span>
            <span>UzTravel</span>
          </Link>
          <p className="text-xs leading-relaxed text-slate-400">{t.about}</p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-400 transition-all">
              <Send className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-pink-500/20 text-slate-400 hover:text-pink-400 transition-all" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-blue-600/20 text-slate-400 hover:text-blue-500 transition-all" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">{t.quick}</h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link href="/search" className="hover:text-cyan-400 transition-colors">{t.cities}</Link>
            </li>
            <li>
              <Link href="/search?filter=hotel" className="hover:text-cyan-400 transition-colors">{t.hotels}</Link>
            </li>
            <li>
              <Link href="/search?filter=food" className="hover:text-cyan-400 transition-colors">{t.nationalFoods}</Link>
            </li>
            <li>
              <Link href="/map" className="hover:text-cyan-400 transition-colors">Interaktiv Xarita</Link>
            </li>
          </ul>
        </div>

        {/* Currency Rates Exchange Panel */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Landmark className="w-4 h-4 text-cyan-400" />
            <span>{t.exchange}</span>
          </h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
              <span className="font-semibold text-slate-300">1 USD (AQSH Dollari)</span>
              <span className="text-cyan-400 font-bold">12,650 UZS</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
              <span className="font-semibold text-slate-300">1 EUR (Yevro)</span>
              <span className="text-indigo-400 font-bold">13,710 UZS</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
              <span className="font-semibold text-slate-300">1 RUB (Rossiya Rubli)</span>
              <span className="text-emerald-400 font-bold">142 UZS</span>
            </div>
          </div>
        </div>

        {/* Support & emergency contacts */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span>{t.support}</span>
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              <span>Turist Politsiyasi: <strong className="text-white">1173</strong></span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              <span>Tez Yordam: <strong className="text-white">103</strong></span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
              <Link href="/profile" className="hover:text-cyan-400 transition-colors">{t.privacy}</Link>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
              <a href="#" className="hover:text-cyan-400 transition-colors">Qo'llab-quvvatlash bot: @uztravel_support</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} UzTravel. {t.rights}</p>
        <p className="flex items-center gap-1 text-[11px]">
          <BadgeInfo className="w-3.5 h-3.5" />
          <span>Uzbekistan Tourism and Booking Agency License No. 420913</span>
        </p>
      </div>
    </footer>
  );
}
