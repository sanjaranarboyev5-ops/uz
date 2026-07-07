"use client";

import React, { useState } from "react";
import { useApp } from "@/app/AppContext";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, Plus, Trash2, Edit, Check, X, ShieldAlert,
  BarChart3, Users, Hotel, Utensils, DollarSign, Settings 
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const { 
    currentUser, cities, bookings, updateBookingStatus, 
    addHotel, deleteHotel, addRestaurant, deleteRestaurant,
    addFood, deleteFood, addCity, deleteCity
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState("stats"); // stats, bookings, hotels, restaurants, foods

  // 1. Hotel form state
  const [hotelForm, setHotelForm] = useState({
    cityId: "toshkent",
    name: "",
    price: 500000,
    discount: 0,
    rating: 4.8,
    contact: "+998 90 999 88 77",
    wifi: true,
    pool: false,
    gym: false,
    spa: false,
    sauna: false,
    breakfast: true,
    familyRoom: true,
    luxuryRoom: false
  });

  // 2. Restaurant form state
  const [restaurantForm, setRestaurantForm] = useState({
    cityId: "toshkent",
    name: "",
    openHours: "10:00 - 22:00",
    phone: "+998 90 888 77 66",
    delivery: true,
    reservation: true,
    premium: false,
    national: true,
    menuItemsRaw: "Osh: 35000\nShashlik: 20000\nManti: 8000"
  });

  // 3. Food form state
  const [foodForm, setFoodForm] = useState({
    cityId: "toshkent",
    name: "",
    price: 30000,
    description: "",
    calories: 500,
    prepTime: "30 daqiqa",
    ingredientsRaw: "Go'sht, Piyoz, Ziravorlar"
  });

  // Security guard check
  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center space-y-4">
        <ShieldAlert className="w-12 h-12 text-rose-500 animate-bounce" />
        <div>
          <h2 className="text-xl font-bold text-white">Kirish taqiqlangan</h2>
          <p className="text-xs text-slate-500 mt-1">Ushbu sahifa faqatgina ma'murlar (Admin) uchun ochiq. Iltimos, admin hisobi orqali kiring.</p>
        </div>
        <button
          onClick={() => router.push("/login")}
          className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs"
        >
          Admin Tizimga Kirish
        </button>
      </div>
    );
  }

  // Calculate statistics
  const totalUsers = 42; // static mock
  const totalHotels = cities.reduce((acc, c) => acc + (c.hotels?.length || 0), 0);
  const totalRestaurants = cities.reduce((acc, c) => acc + (c.restaurants?.length || 0), 0);
  const totalFoods = cities.reduce((acc, c) => acc + (c.foods?.length || 0), 0);
  const totalBookings = bookings.length;
  const totalRevenue = bookings
    .filter(b => b.status === "Confirmed" || b.status === "Completed")
    .reduce((acc, b) => acc + b.amount, 0);

  const handleAddHotel = (e) => {
    e.preventDefault();
    if (!hotelForm.name.trim()) return;

    const newHotel = {
      id: "hotel-" + Date.now(),
      name: hotelForm.name,
      price: Number(hotelForm.price),
      discount: Number(hotelForm.discount),
      rating: Number(hotelForm.rating),
      contact: hotelForm.contact,
      wifi: hotelForm.wifi,
      pool: hotelForm.pool,
      gym: hotelForm.gym,
      spa: hotelForm.spa,
      sauna: hotelForm.sauna,
      restaurant: true,
      breakfast: hotelForm.breakfast,
      familyRoom: hotelForm.familyRoom,
      luxuryRoom: hotelForm.luxuryRoom,
      images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
      reviews: []
    };

    addHotel(hotelForm.cityId, newHotel);
    setHotelForm({ ...hotelForm, name: "" }); // reset name field
  };

  const handleAddRestaurant = (e) => {
    e.preventDefault();
    if (!restaurantForm.name.trim()) return;

    // Parse menu raw text to menu list array
    const menu = restaurantForm.menuItemsRaw.split("\n").map(line => {
      const parts = line.split(":");
      return {
        name: parts[0]?.trim() || "Taom",
        price: Number(parts[1]?.trim() || 25000),
        isNational: true
      };
    });

    const newRest = {
      id: "rest-" + Date.now(),
      name: restaurantForm.name,
      openHours: restaurantForm.openHours,
      phone: restaurantForm.phone,
      delivery: restaurantForm.delivery,
      reservation: restaurantForm.reservation,
      premium: restaurantForm.premium,
      national: restaurantForm.national,
      images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
      menu
    };

    addRestaurant(restaurantForm.cityId, newRest);
    setRestaurantForm({ ...restaurantForm, name: "" });
  };

  const handleAddFood = (e) => {
    e.preventDefault();
    if (!foodForm.name.trim()) return;

    const ingredients = foodForm.ingredientsRaw.split(",").map(i => i.trim());

    const newFood = {
      id: "food-" + Date.now(),
      name: foodForm.name,
      price: Number(foodForm.price),
      description: foodForm.description || "Mazali an'anaviy taom.",
      calories: Number(foodForm.calories),
      prepTime: foodForm.prepTime,
      ingredients,
      bestRestaurants: ["Besh Qozon"],
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
    };

    addFood(foodForm.cityId, newFood);
    setFoodForm({ ...foodForm, name: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar Panel */}
        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950 space-y-4">
          <div className="border-b border-slate-850 pb-3 mb-2 flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h2 className="font-extrabold text-white text-base">Admin Dashboard</h2>
          </div>
          
          <div className="space-y-1.5 text-xs font-bold text-slate-400">
            <button
              onClick={() => setActiveAdminTab("stats")}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${activeAdminTab === "stats" ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-transparent hover:bg-slate-900'}`}
            >
              📊 Tizim Analitikasi
            </button>
            <button
              onClick={() => setActiveAdminTab("bookings")}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${activeAdminTab === "bookings" ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-transparent hover:bg-slate-900'}`}
            >
              📅 Bronlarni Boshqarish ({bookings.length})
            </button>
            <button
              onClick={() => setActiveAdminTab("hotels")}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${activeAdminTab === "hotels" ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-transparent hover:bg-slate-900'}`}
            >
              🏨 Mehmonxona CRUD
            </button>
            <button
              onClick={() => setActiveAdminTab("restaurants")}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${activeAdminTab === "restaurants" ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-transparent hover:bg-slate-900'}`}
            >
              🍽 Restoran CRUD
            </button>
            <button
              onClick={() => setActiveAdminTab("foods")}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${activeAdminTab === "foods" ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-transparent hover:bg-slate-900'}`}
            >
              🍲 Milliy Taom CRUD
            </button>
          </div>
        </div>

        {/* Dashboard Dynamic Content Area */}
        <div className="lg:col-span-3 space-y-6">

          {/* TAB 1: SYSTEM STATISTICS */}
          {activeAdminTab === "stats" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Tizim Analitikasi</h2>
              
              {/* Widgets cards grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <Users className="w-5 h-5 text-indigo-400 mx-auto" />
                  <p className="text-2xl font-black text-white mt-1.5">{totalUsers}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-wider mt-0.5">Jami Mijozlar</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <Hotel className="w-5 h-5 text-cyan-400 mx-auto" />
                  <p className="text-2xl font-black text-white mt-1.5">{totalHotels}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-wider mt-0.5">Jami Mehmonxonalar</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <Utensils className="w-5 h-5 text-emerald-400 mx-auto" />
                  <p className="text-2xl font-black text-white mt-1.5">{totalRestaurants}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-wider mt-0.5">Jami Restoranlar</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
                  <DollarSign className="w-5 h-5 text-amber-500 mx-auto" />
                  <p className="text-lg font-black text-cyan-400 mt-2">{totalRevenue.toLocaleString()} UZS</p>
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-wider mt-0.5">Tizim Daromadi</p>
                </div>
              </div>

              {/* Extra info text description */}
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950 text-xs text-slate-400 space-y-2">
                <h3 className="font-bold text-white">Administrator Ko'rsatmalari:</h3>
                <p>1. Bronlar ro'yxatidan 'Tasdiqlash' tugmasini bosganingizda foydalanuvchining hisobiga muvaffaqiyatli kvitansiya bildirishnomasi jo'natiladi.</p>
                <p>2. CRUD sahifalari orqali kiritilgan yangi obyektlar darhol shahar detail sahifalarida namoyon bo'ladi.</p>
              </div>
            </div>
          )}

          {/* TAB 2: BOOKINGS LIST & APPROVAL MODERATION */}
          {activeAdminTab === "bookings" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Bronlarni Boshqarish</h2>
              
              <div className="space-y-3">
                {bookings.length > 0 ? (
                  bookings.map(b => (
                    <div key={b.id} className="p-4 rounded-xl border border-slate-850 bg-slate-900/25 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{b.item.name}</span>
                          <span className="text-[9px] bg-slate-950 px-1.5 py-0.5 rounded text-slate-500 uppercase">{b.type}</span>
                        </div>
                        <p className="text-slate-500 mt-1 text-[10px]">Sana: {b.date} | Class: {b.roomType} | Summa: <strong className="text-cyan-400">{b.amount.toLocaleString()} UZS</strong></p>
                        <p className="text-[9px] text-slate-400">Holat: <strong className={b.status === 'Confirmed' ? 'text-emerald-400' : 'text-amber-400'}>{b.status}</strong></p>
                      </div>

                      <div className="flex gap-1.5">
                        {b.status === "Pending" && (
                          <button
                            onClick={() => updateBookingStatus(b.id, "Confirmed")}
                            className="p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-[10px] uppercase flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5 text-slate-950" />
                            <span>Tasdiqlash</span>
                          </button>
                        )}
                        {b.status !== "Cancelled" && b.status !== "Completed" && (
                          <button
                            onClick={() => updateBookingStatus(b.id, "Cancelled")}
                            className="p-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-bold text-[10px] uppercase flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Bekor qilish</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">Mijozlar tomonidan hozircha bron yuborilmagan.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: HOTELS CRUD */}
          {activeAdminTab === "hotels" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Yangi Mehmonxona Qo'shish</h2>
              
              {/* Insert Form */}
              <form onSubmit={handleAddHotel} className="p-5 rounded-2xl border border-slate-800 bg-slate-950 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-slate-500">Shahar (Viloyat)</label>
                  <select
                    value={hotelForm.cityId}
                    onChange={(e) => setHotelForm({ ...hotelForm, cityId: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300"
                  >
                    {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Mehmonxona nomi</label>
                  <input
                    type="text"
                    value={hotelForm.name}
                    onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    placeholder="Grand Tashkent Hotel"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Narxi (Bir kechaga, UZS)</label>
                  <input
                    type="number"
                    value={hotelForm.price}
                    onChange={(e) => setHotelForm({ ...hotelForm, price: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Chegirma (Foizda, %)</label>
                  <input
                    type="number"
                    value={hotelForm.discount}
                    onChange={(e) => setHotelForm({ ...hotelForm, discount: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div className="sm:col-span-2 grid grid-cols-3 gap-2 py-2">
                  {[
                    { key: "wifi", label: "WiFi" },
                    { key: "pool", label: "Basseyn" },
                    { key: "spa", label: "SPA & Sauna" }
                  ].map(opt => (
                    <label key={opt.key} className="flex items-center gap-1.5 text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hotelForm[opt.key]}
                        onChange={() => setHotelForm({ ...hotelForm, [opt.key]: !hotelForm[opt.key] })}
                        className="rounded bg-slate-900 border-slate-800 text-cyan-450"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs uppercase"
                >
                  Mehmonxonani Qo'shish
                </button>
              </form>

              {/* Existing List and Delete actions */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase">Amaldagi Mehmonxonalar</h3>
                {cities.map(c => 
                  c.hotels?.map(h => (
                    <div key={h.id} className="p-3.5 rounded-xl border border-slate-900 bg-slate-900/10 flex justify-between items-center text-xs font-bold">
                      <div>
                        <span className="text-white">{h.name}</span>
                        <span className="text-[10px] text-slate-500 ml-2">({c.name} viloyatida)</span>
                      </div>
                      <button
                        onClick={() => deleteHotel(c.id, h.id)}
                        className="p-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: RESTAURANTS CRUD */}
          {activeAdminTab === "restaurants" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Yangi Restoran Qo'shish</h2>
              
              <form onSubmit={handleAddRestaurant} className="p-5 rounded-2xl border border-slate-800 bg-slate-950 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-slate-500">Shahar (Viloyat)</label>
                  <select
                    value={restaurantForm.cityId}
                    onChange={(e) => setRestaurantForm({ ...restaurantForm, cityId: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300"
                  >
                    {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Restoran nomi</label>
                  <input
                    type="text"
                    value={restaurantForm.name}
                    onChange={(e) => setRestaurantForm({ ...restaurantForm, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    placeholder="Sharqona Lazzat"
                    required
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-slate-500">Menyu (Har bir qatorda nom va narx, misol 'Osh: 35000')</label>
                  <textarea
                    rows="3"
                    value={restaurantForm.menuItemsRaw}
                    onChange={(e) => setRestaurantForm({ ...restaurantForm, menuItemsRaw: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs uppercase"
                >
                  Restoranni Qo'shish
                </button>
              </form>

              {/* Active list */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase">Amaldagi Restoranlar</h3>
                {cities.map(c => 
                  c.restaurants?.map(r => (
                    <div key={r.id} className="p-3 rounded-xl border border-slate-900 bg-slate-900/10 flex justify-between items-center text-xs font-bold">
                      <div>
                        <span className="text-white">{r.name}</span>
                        <span className="text-[10px] text-slate-500 ml-2">({c.name} viloyatida)</span>
                      </div>
                      <button
                        onClick={() => deleteRestaurant(c.id, r.id)}
                        className="p-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 5: FOODS CRUD */}
          {activeAdminTab === "foods" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Yangi Milliy Taom Qo'shish</h2>
              
              <form onSubmit={handleAddFood} className="p-5 rounded-2xl border border-slate-800 bg-slate-950 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-slate-500">Viloyat (Asli kelib chiqishi)</label>
                  <select
                    value={foodForm.cityId}
                    onChange={(e) => setFoodForm({ ...foodForm, cityId: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300"
                  >
                    {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Taom nomi</label>
                  <input
                    type="text"
                    value={foodForm.name}
                    onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    placeholder="Mastava"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Narxi (Standart, UZS)</label>
                  <input
                    type="number"
                    value={foodForm.price}
                    onChange={(e) => setFoodForm({ ...foodForm, price: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-500">Kaloriya (kkal)</label>
                  <input
                    type="number"
                    value={foodForm.calories}
                    onChange={(e) => setFoodForm({ ...foodForm, calories: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs uppercase"
                >
                  Taomni Qo'shish
                </button>
              </form>

              {/* Active list */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase">Amaldagi Taomlar</h3>
                {cities.map(c => 
                  c.foods?.map(f => (
                    <div key={f.id} className="p-3 rounded-xl border border-slate-900 bg-slate-900/10 flex justify-between items-center text-xs font-bold">
                      <div>
                        <span className="text-white">{f.name}</span>
                        <span className="text-[10px] text-slate-500 ml-2">({c.name} viloyatida)</span>
                      </div>
                      <button
                        onClick={() => deleteFood(c.id, f.id)}
                        className="p-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
