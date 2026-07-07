"use client";

import React, { useState } from "react";
import { useApp } from "@/app/AppContext";
import { useRouter } from "next/navigation";
import { 
  Calendar, Check, Download, FileText, CreditCard, Clock, 
  MapPin, User, ChevronRight, X, Printer, Compass, ArrowRight 
} from "lucide-react";

export default function BookingPage() {
  const router = useRouter();
  const { bookings, updateBookingStatus, currentUser, addNotification } = useApp();
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  // Checkout loading simulation states
  const [checkoutBookingId, setCheckoutBookingId] = useState(null);
  const [paymentStep, setPaymentStep] = useState("idle"); // idle, paying, success

  // Filter bookings for the current logged-in user (if none, show prompt or mock)
  const userBookings = bookings; // we display all session bookings in this mock app for convenience

  const handleCheckoutPayment = (bookingId) => {
    setCheckoutBookingId(bookingId);
    setPaymentStep("paying");

    setTimeout(() => {
      setPaymentStep("success");
      updateBookingStatus(bookingId, "Confirmed");
      addNotification(
        "To'lov muvaffaqiyatli!",
        "Bron to'lovi qabul qilindi, faol kvitansiya generatsiya qilindi.",
        "Muvaffaqiyatli"
      );
    }, 2000);
  };

  const handleDownloadInvoice = (booking) => {
    // Standard window.print() or just alert success
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-6 print:hidden">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">Mening Bronlarim</h1>
          <p className="text-xs text-slate-400 mt-1">Siz band qilgan mehmonxonalar, restoran stollari va to'lov kvitansiyalari tarixi.</p>
        </div>

        {userBookings.length === 0 ? (
          <div className="min-h-[40vh] border border-slate-900 rounded-2xl bg-slate-900/10 flex flex-col items-center justify-center space-y-4 p-8 text-center">
            <Calendar className="w-12 h-12 text-slate-600 animate-pulse" />
            <div>
              <p className="text-sm font-semibold text-slate-300">Faol bronlashlar mavjud emas</p>
              <p className="text-xs text-slate-500 mt-1">Sayohatlarni boshlash uchun shahar sahifalariga o'tib, bron xizmatlaridan foydalaning.</p>
            </div>
            <button
              onClick={() => router.push("/search")}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              <span>Shaharlarni o'rganish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Bookings List Column */}
            <div className="lg:col-span-2 space-y-4">
              {userBookings.map((b) => (
                <div
                  key={b.id}
                  className={`p-5 rounded-2xl border bg-slate-900/20 backdrop-blur-sm space-y-4 transition-all ${selectedBooking?.id === b.id ? 'border-cyan-400' : 'border-slate-850 hover:border-slate-800'}`}
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider">Bron ID: {b.id}</span>
                      <h3 className="text-lg font-bold text-white mt-0.5">{b.item.name}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${b.status === "Confirmed" ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : b.status === "Pending" ? 'border-amber-500/20 bg-amber-500/10 text-amber-400' : 'border-slate-800 bg-slate-900 text-slate-400'}`}>
                        {b.status === "Confirmed" ? "Tasdiqlangan / To'langan" : b.status === "Pending" ? "To'lov Kutilmoqda" : b.status}
                      </span>
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs border-y border-slate-850/60 py-3">
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Kuni (Sana)</p>
                      <p className="font-semibold text-slate-300 mt-0.5">{b.date}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Mehmonlar</p>
                      <p className="font-semibold text-slate-300 mt-0.5">{b.guestCount} kishi</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Turi (Klass)</p>
                      <p className="font-semibold text-slate-300 mt-0.5">{b.roomType || "Standard"}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase font-bold">To'lov usuli</p>
                      <p className="font-semibold text-slate-300 mt-0.5">{b.paymentMethod}</p>
                    </div>
                  </div>

                  {/* Actions row */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Jami To'lov</span>
                      <span className="text-base font-black text-cyan-400">{(b.amount).toLocaleString()} UZS</span>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-slate-950 border border-slate-850 hover:border-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                      >
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span>Kvitansiya</span>
                      </button>

                      {b.status === "Pending" && (
                        <button
                          onClick={() => handleCheckoutPayment(b.id)}
                          className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>To'lov qilish (Checkout)</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Invoice Detail display Panel */}
            <div className="lg:col-span-1">
              {selectedBooking ? (
                <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                    <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                      <FileText className="w-4.5 h-4.5 text-cyan-400" />
                      <span>Kvitansiya Tafsiloti</span>
                    </h3>
                    <button onClick={() => setSelectedBooking(null)} className="text-slate-400 hover:text-white">
                      <X className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Kvitansiya Paper Card */}
                  <div className="space-y-4 text-xs font-semibold border-b border-slate-850 pb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Kvitansiya ID</span>
                      <span className="text-white">INV-{selectedBooking.id.split("-")[1]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mijoz (Sayyoh)</span>
                      <span className="text-white">{currentUser?.name || "Sardor Rahimov"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Manzil (O'rni)</span>
                      <span className="text-white truncate max-w-[60%]">{selectedBooking.item.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Turi (Xona)</span>
                      <span className="text-white">{selectedBooking.roomType || "Standard"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Kelish vaqti</span>
                      <span className="text-white">{selectedBooking.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Mehmonlar</span>
                      <span className="text-white">{selectedBooking.guestCount} kishi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">To'lov statusi</span>
                      <span className={selectedBooking.status === "Confirmed" ? 'text-emerald-400' : 'text-amber-400'}>
                        {selectedBooking.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm font-black">
                    <span className="text-slate-400">Jami summasi:</span>
                    <span className="text-cyan-400">{(selectedBooking.amount).toLocaleString()} UZS</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownloadInvoice(selectedBooking)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Printer className="w-4 h-4 text-cyan-400" />
                      <span>Chop etish (PDF)</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center space-y-3 rounded-2xl border border-slate-900/60 bg-slate-900/10">
  <info className="w-8 h-8 text-slate-600" />
  <p className="text-xs text-slate-400 max-w-md">
    Batafsil to'lov varaqasi (kvitansiyasi) va PDF yuklab olish uchun bronning 'Kvitansiya' tugmasini bosing.
  </p>
</div>
              )}
            </div>

          </div>
        )}
      </div>

      {/* Checkout Processing Overlay */}
      {paymentStep === "paying" && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl text-center space-y-4 animate-in zoom-in duration-200">
            <div className="w-12 h-12 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin mx-auto"></div>
            <div>
              <h3 className="font-bold text-white text-base">To'lov bajarilmoqda...</h3>
              <p className="text-xs text-slate-500 mt-1">To'lov gateway ulagichlari orqali tranzaksiya tasdiqlanishi kutilmoqda. Sahifani yopmang.</p>
            </div>
          </div>
        </div>
      )}

      {paymentStep === "success" && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl text-center space-y-5 animate-in zoom-in duration-200">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border-2 border-emerald-400 animate-bounce">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">To'lov Muvaffaqiyatli Bajarildi!</h3>
              <p className="text-xs text-slate-400 mt-1">Xarid tasdiqlandi. Elektron kvitansiya profilingiz bronlashlar bo'limida saqlab qo'yildi.</p>
            </div>
            <button
              onClick={() => {
                setPaymentStep("idle");
                setCheckoutBookingId(null);
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs"
            >
              Yopish
            </button>
          </div>
        </div>
      )}

      {/* PRINT-ONLY CONTAINER */}
      {selectedBooking && (
        <div className="hidden print:block p-10 bg-white text-black space-y-8 min-h-screen text-sm">
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold">UZTRAVEL BOOKING SERVICE</h1>
              <p className="text-xs text-gray-500">Toshkent shahar, Amir Temur shoh ko'chasi 4-uy</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg">KVITANSIYA / INVOICE</p>
              <p className="text-xs text-gray-500">INV-{selectedBooking.id.split("-")[1]}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-bold text-xs text-gray-400 uppercase">Mijoz: (Sayyoh)</p>
              <p className="font-bold text-base">{currentUser?.name || "Sardor Rahimov"}</p>
              <p className="text-xs text-gray-500">{currentUser?.email || "sayyoh@gmail.com"}</p>
            </div>
            <div>
              <p className="font-bold text-xs text-gray-400 uppercase">Obyekt nomi:</p>
              <p className="font-bold text-base">{selectedBooking.item.name}</p>
              <p className="text-xs text-gray-500">O'zbekiston Respublikasi</p>
            </div>
          </div>

          <table className="w-full text-left border-collapse mt-8">
            <thead>
              <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <th className="py-2">Tavsif (Xizmat turi)</th>
                <th className="py-2">Kuni / Sana</th>
                <th className="py-2">Mehmonlar</th>
                <th className="py-2 text-right">Summasi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 font-semibold">{selectedBooking.roomType || "Standard room booking"}</td>
                <td className="py-3">{selectedBooking.date}</td>
                <td className="py-3">{selectedBooking.guestCount} kishi</td>
                <td className="py-3 text-right font-bold">{(selectedBooking.amount).toLocaleString()} UZS</td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-between items-center pt-8 border-t">
            <span className="text-gray-500 text-xs">To'lov usuli: {selectedBooking.paymentMethod} (Tasdiqlangan)</span>
            <span className="font-black text-lg">JAMI TO'LOV: {(selectedBooking.amount).toLocaleString()} UZS</span>
          </div>
        </div>
      )}

    </div>
  );
}
