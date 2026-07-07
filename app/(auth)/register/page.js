"use client";

import React, { useState } from "react";
import { useApp } from "../../AppContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, User, Mail, Lock, Check } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { users, setCurrentUser, addNotification } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: "user-" + Date.now(),
      name,
      email,
      password,
      role: "user"
    };

    // Add to session context users list
    users.push(newUser);
    setCurrentUser(newUser);
    setSuccess(true);

    addNotification(
      "Ro'yxatdan o'tildi",
      `Tizimga a'zoligingiz uchun rahmat, ${name}!`,
      "Muvaffaqiyatli"
    );

    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] w-full flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />

      {/* Glass Panel Form */}
      <div className="w-full max-w-md p-8 rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur-xl shadow-2xl space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-1.5 text-2xl font-bold text-white tracking-wider">
            <span className="text-3xl">🇺🇿</span>
            <span>UzTravel</span>
          </Link>
          <h2 className="text-xl font-bold text-slate-200">Ro'yxatdan O'tish</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Platformada yangi hisob yaratish</p>
        </div>

        {success ? (
          <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Tabriklaymiz!</p>
              <p className="text-xs text-slate-400 mt-1">Ro'yxatdan o'tish muvaffaqiyatli bajarildi. Bosh sahifaga yo'naltirilmoqdasiz...</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider font-bold">To'liq ismingiz</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Sardor Rahimov"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-850 rounded-xl text-white focus:outline-none focus:border-cyan-500 placeholder-slate-600 font-semibold"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider font-bold">Email manzilingiz</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="email"
                  placeholder="sayyoh@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-850 rounded-xl text-white focus:outline-none focus:border-cyan-500 placeholder-slate-600"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider font-bold">Parol o'rnating</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-850 rounded-xl text-white focus:outline-none focus:border-cyan-500 placeholder-slate-600"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-slate-950 font-black tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4.5 h-4.5 text-slate-950" />
              <span>Ro'yxatdan o'tish</span>
            </button>
          </form>
        )}

        <div className="text-center text-slate-500 text-xs pt-2">
          Hisobingiz bormi?{" "}
          <Link href="/login" className="text-cyan-400 font-bold hover:underline">
            Kirish
          </Link>
        </div>
      </div>
    </div>
  );
}
