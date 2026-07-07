"use client";

import React, { useState } from "react";
import { useApp } from "@/app/AppContext";
import { User, Mail, Phone, MapPin, Heart, Calendar, ShieldAlert, Award, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, setCurrentUser, bookings, favorites, language, theme } = useApp();

  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || "Mehmon Sayyoh",
    email: currentUser?.email || "sayyoh@uztravel.uz",
    phone: "+998 90 123 45 67",
    city: "Toshkent shahar"
  });

  const [saveStatus, setSaveStatus] = useState("");

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        name: profileForm.name,
        email: profileForm.email
      });
    }
    setSaveStatus("Ma'lumotlar muvaffaqiyatli saqlandi!");
    setTimeout(() => setSaveStatus(""), 2500);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  const totalFavs = Object.values(favorites).reduce((acc, curr) => acc + curr.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-8">
        {/* Header banner */}
        <div className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900/60 via-indigo-950/20 to-slate-900/60 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 border-4 border-slate-800 flex items-center justify-center text-2xl font-black text-white uppercase shadow-xl">
              {profileForm.name.slice(0, 2)}
            </div>
            <div className="text-center sm:text-left space-y-1">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
                <span>{profileForm.name}</span>
                {currentUser?.role === "admin" && (
                  <span className="bg-cyan-400 text-slate-950 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Admin
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">{profileForm.email}</p>
              <p className="text-[10px] text-slate-500">Tizimga a'zo sana: Bugun</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-xl border border-rose-500/30 hover:border-rose-500 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Tizimdan Chiqish</span>
          </button>
        </div>

        {/* Profile Details & Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings forms */}
          <div className="lg:col-span-2 p-6 rounded-2xl border border-slate-800 bg-slate-900/10 backdrop-blur-sm space-y-5">
            <h3 className="text-lg font-bold text-white border-b border-slate-850 pb-2 flex items-center gap-2">
              <User className="w-5 h-5 text-cyan-400" />
              <span>Shaxsiy Ma'lumotlar</span>
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-wider font-bold">To'liq ismingiz</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-wider font-bold">Elektron pochta</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-wider font-bold">Telefon raqam</label>
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-wider font-bold">Viloyat / Shahar</label>
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {saveStatus && (
                <p className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-lg">
                  {saveStatus}
                </p>
              )}

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs transition-colors"
              >
                O'zgarishlarni Saqlash
              </button>
            </form>
          </div>

          {/* Quick stats panel */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Sayohat Statistiqasi</h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-850">
                  <Calendar className="w-5 h-5 text-indigo-400 mx-auto" />
                  <p className="text-lg font-black text-white mt-1">{bookings.length}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-bold mt-0.5">Bronlashlar</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-850">
                  <Heart className="w-5 h-5 text-rose-500 mx-auto" />
                  <p className="text-lg font-black text-white mt-1">{totalFavs}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-bold mt-0.5">Sevimlilar</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950 space-y-4 text-xs font-semibold text-slate-300">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Tizim Sozlamalari</h3>
              <div className="flex justify-between items-center py-1">
                <span>Faol til (Active language):</span>
                <span className="uppercase text-cyan-400 font-bold">{language}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Mavzu (Theme mode):</span>
                <span className="capitalize text-indigo-400 font-bold">{theme}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
