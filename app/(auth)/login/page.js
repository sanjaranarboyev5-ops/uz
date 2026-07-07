"use client";

import React, { useState } from "react";
import { useApp } from "../../AppContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Mail, Lock, ShieldAlert, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { users, setCurrentUser, addNotification } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    // Look for matching user in mock list
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setCurrentUser(foundUser);
      addNotification(
        "Tizimga kirildi",
        `Xush kelibsiz, ${foundUser.name}! Muvaffaqiyatli kirildi.`,
        "Muvaffaqiyatli"
      );
      
      if (foundUser.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
    } else {
      setErrorMessage("Email yoki parol noto'g'ri. Iltimos, qayta urining.");
    }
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
          <h2 className="text-xl font-bold text-slate-200">Tizimga Kirish</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Sayohatlar olamiga yo'l oling</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-slate-500 uppercase tracking-wider font-bold">Email manzilingiz</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                type="email"
                placeholder="misol@uztravel.uz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-850 rounded-xl text-white focus:outline-none focus:border-cyan-500 placeholder-slate-600 font-semibold"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-500 uppercase tracking-wider font-bold">Parolingiz</label>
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

          {errorMessage && (
            <p className="text-[10px] text-rose-400 font-bold bg-rose-500/10 border border-rose-500/25 p-2 rounded-lg flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              <span>{errorMessage}</span>
            </p>
          )}

          {/* Quick instructions hints */}
          <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-850/60 text-[10px] text-slate-400 space-y-1">
            <p className="font-bold text-slate-300">Sinov uchun hisoblar:</p>
            <p>• Admin: <strong className="text-cyan-400">admin@uztravel.uz</strong> paroli <strong className="text-white">123</strong></p>
            <p>• Foydalanuvchi: <strong className="text-indigo-400">sayyoh@gmail.com</strong> paroli <strong className="text-white">123</strong></p>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-slate-950 font-black tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <LogIn className="w-4.5 h-4.5 text-slate-950" />
            <span>Kirish</span>
          </button>
        </form>

        <div className="text-center text-slate-500 text-xs pt-2">
          Hisobingiz yo'qmi?{" "}
          <Link href="/register" className="text-cyan-400 font-bold hover:underline">
            Ro'yxatdan o'tish
          </Link>
        </div>
      </div>
    </div>
  );
}
