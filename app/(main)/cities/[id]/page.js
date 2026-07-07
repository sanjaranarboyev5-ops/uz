"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/app/AppContext";
import { 
  CloudSun, Star, Heart, MapPin, Phone, Clock, Truck, ShieldAlert,
  Calendar, Coffee, Eye, Sparkles, ChevronRight, Award, Compass,
  Utensils, HelpCircle, User, MessageSquare, Plus, Check, Play 
} from "lucide-react";

export default function CityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { cities, favorites, toggleFavorite, addBooking, currentUser } = useApp();
  const [city, setCity] = useState(null);

  // Active Category tab inside city detail
  const [activeTab, setActiveTab] = useState("hotels");
  // Review form state
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  // Video popup modal state
  const [videoOpen, setVideoOpen] = useState(false);
  // Booking modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingItem, setSelectedBookingItem] = useState(null);
  const [selectedBookingType, setSelectedBookingType] = useState("hotel"); // hotel or restaurant
  const [bookingForm, setBookingForm] = useState({
    date: new Date().toISOString().split('T')[0],
    guestCount: 2,
    roomType: "Standard",
    paymentMethod: "Payme"
  });

  useEffect(() => {
    if (params && params.id) {
      const found = cities.find(c => c.id === params.id);
      if (found) {
        setCity(found);
      }
    }
  }, [params, cities]);

  if (!city) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin"></div>
        <p className="text-sm text-slate-400">Shahar yuklanmoqda...</p>
      </div>
    );
  }

  // Favorites checks
  const isCityFavorited = favorites.attractions?.includes(city.id);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      router.push("/login");
      return;
    }

    const priceMultiplier = bookingForm.roomType === "Luxury" ? 1.5 : bookingForm.roomType === "Family" ? 1.25 : 1.0;
    const finalAmount = Math.round((selectedBookingItem.price || 50000) * priceMultiplier * (1 - (selectedBookingItem.discount || 0) / 100));

    addBooking({
      item: selectedBookingItem,
      type: selectedBookingType,
      date: bookingForm.date,
      guestCount: bookingForm.guestCount,
      roomType: bookingForm.roomType,
      paymentMethod: bookingForm.paymentMethod,
      amount: finalAmount
    });

    setBookingModalOpen(false);
    // Redirect to booking status
    router.push("/booking");
  };

  const handleAddReview = (hotelId) => {
    if (!newReviewText.trim()) return;
    if (!currentUser) {
      router.push("/login");
      return;
    }

    const newRevObj = {
      user: currentUser.name,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      text: newReviewText
    };

    // Update in local client state
    const updatedHotels = city.hotels.map(h => {
      if (h.id === hotelId) {
        return {
          ...h,
          reviews: [newRevObj, ...(h.reviews || [])]
        };
      }
      return h;
    });

    setCity({ ...city, hotels: updatedHotels });
    setNewReviewText("");
  };

  return (
    <div className="pb-20">
      {/* City Hero Banner */}
      <section className="relative w-full h-[60vh] flex items-end bg-slate-900 overflow-hidden border-b border-slate-900">
        <img
          src={city.banner}
          alt={city.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {/* Animated Particles */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl sm:text-4xl">{city.flag}</span>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">{city.name}</h1>
              <button
                onClick={() => toggleFavorite("attractions", city.id)}
                className="p-2.5 rounded-full bg-slate-950/80 hover:bg-rose-500/20 text-slate-400 hover:text-rose-500 border border-slate-800/80 transition-all cursor-pointer ml-3"
              >
                <Heart className={`w-5 h-5 ${isCityFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
            <p className="text-sm text-slate-300 max-w-2xl">{city.description}</p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5"><CloudSun className="w-4 h-4 text-cyan-400" /> Ob-havo: {city.weather}</span>
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> Reyting: {city.rating}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-indigo-400" /> Aholi: {city.population}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {city.videoUrl && (
              <button
                onClick={() => setVideoOpen(true)}
                className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
              >
                <Play className="w-4 h-4 text-slate-950 fill-slate-950" />
                <span>Video Sayohat</span>
              </button>
            )}
            <button
              onClick={() => router.push("/map")}
              className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-950/85 hover:bg-slate-900 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Xaritada ochish</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Tabs & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs Selectors */}
          <div className="space-y-2">
            {[
              { id: "hotels", label: "🏨 Mehmonxonalar", desc: "Premium va qulay turar joylar" },
              { id: "restaurants", label: "🍽 Restoranlar", desc: "Milliy va yevropa oshxonalari" },
              { id: "foods", label: "🍲 Milliy taomlar", desc: "Mahalliy lazzatlar va kaloriya" },
              { id: "attractions", label: "🏛 Sayohat joylari", desc: "Tarixiy obidalar va tabiat" },
              { id: "nightlife", label: "🌃 Kechki hayot", desc: "Sayilgohlar va kafelar" },
              { id: "entertainment", label: "🎮 O'yingohlar", desc: "Kino, bowling, parklar" },
              { id: "shopping", label: "🛍 Xarid (Shopping)", desc: "Bozorlar va savdo markazlari" },
              { id: "transport", label: "🚖 Transport", desc: "Taksi, metro va ijara" },
              { id: "emergency", label: "🏥 Shoshilinch", desc: "Kasalxonalar, politsiya, ATM" },
              { id: "ageCategories", label: "👨‍👩‍👧 Yosh toifalari", desc: "Bolalar va kattalar uchun" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all ${activeTab === tab.id ? 'border-cyan-400 bg-cyan-400/5 text-white shadow-[0_0_15px_rgba(6,182,212,0.05)]' : 'border-slate-900 bg-slate-900/10 text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'}`}
              >
                <p className="text-sm font-bold">{tab.label}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{tab.desc}</p>
              </button>
            ))}
          </div>

          {/* Tab Content Display Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* TABS 1: HOTELS */}
            {activeTab === "hotels" && (
              <div className="space-y-8">
                {city.hotels && city.hotels.length > 0 ? (
                  city.hotels.map(hotel => {
                    const isFavorited = favorites.hotels?.includes(hotel.id);
                    return (
                      <div
                        key={hotel.id}
                        id={hotel.id}
                        className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-5"
                      >
                        {/* Upper image and name block */}
                        <div className="flex flex-col md:flex-row gap-5">
                          <div className="w-full md:w-64 h-44 rounded-xl overflow-hidden bg-slate-800 relative shrink-0">
                            <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover" />
                            {hotel.discount > 0 && (
                              <span className="absolute top-3 left-3 bg-cyan-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                                -{hotel.discount}%
                              </span>
                            )}
                          </div>

                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="text-xl font-bold text-white">{hotel.name}</h3>
                                <p className="text-xs text-slate-500 mt-0.5">📞 Kontakt: {hotel.contact}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-0.5 text-xs text-yellow-400 font-bold">
                                  <Star className="w-4 h-4 fill-yellow-400" />
                                  <span>{hotel.rating}</span>
                                </span>
                                <button
                                  onClick={() => toggleFavorite("hotels", hotel.id)}
                                  className="p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-rose-500 border border-slate-850"
                                >
                                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-slate-400 leading-relaxed">Bizning premium xonalarimiz, shinam atmosfera va xushmuomala xodimlarimiz sayohatingizni unutilmas qiladi. Nonushta va bepul WiFi xizmati mavjud.</p>

                            {/* Service Amenities list */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[10px] text-slate-400 font-semibold">
                              <span className={`flex items-center gap-1.5 ${hotel.wifi ? 'text-cyan-400' : 'text-slate-600 line-through'}`}><Coffee className="w-3.5 h-3.5" /> Bepul WiFi</span>
                              <span className={`flex items-center gap-1.5 ${hotel.pool ? 'text-cyan-400' : 'text-slate-600 line-through'}`}><Award className="w-3.5 h-3.5" /> Hovuz</span>
                              <span className={`flex items-center gap-1.5 ${hotel.spa ? 'text-cyan-400' : 'text-slate-600 line-through'}`}><Compass className="w-3.5 h-3.5" /> SPA & Sauna</span>
                              <span className={`flex items-center gap-1.5 ${hotel.gym ? 'text-cyan-400' : 'text-slate-600 line-through'}`}><Star className="w-3.5 h-3.5" /> Fitnes Zal</span>
                            </div>
                          </div>
                        </div>

                        {/* Booking pricing section */}
                        <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div>
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Narxi (Bir kechaga)</span>
                            <div className="flex items-center gap-2 mt-0.5">
                              {hotel.discount > 0 ? (
                                <>
                                  <span className="text-sm text-slate-500 line-through">{(hotel.price).toLocaleString()} UZS</span>
                                  <span className="text-lg font-black text-cyan-400">{Math.round(hotel.price * (1 - hotel.discount/100)).toLocaleString()} UZS</span>
                                </>
                              ) : (
                                <span className="text-lg font-black text-slate-200">{(hotel.price).toLocaleString()} UZS</span>
                              )}
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setSelectedBookingItem(hotel);
                              setSelectedBookingType("hotel");
                              setBookingModalOpen(true);
                            }}
                            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-slate-950 font-black text-xs transition-opacity"
                          >
                            Xonani Bron Qilish
                          </button>
                        </div>

                        {/* Reviews list */}
                        <div className="space-y-3 border-t border-slate-850/60 pt-4">
                          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Mijozlar Fikrlari ({hotel.reviews?.length || 0})</h4>
                          <div className="space-y-2.5 max-h-40 overflow-y-auto pr-2">
                            {hotel.reviews && hotel.reviews.length > 0 ? (
                              hotel.reviews.map((rev, idx) => (
                                <div key={idx} className="p-3 rounded-xl bg-slate-950/20 border border-slate-900/60 text-xs space-y-1">
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-slate-200">{rev.user}</span>
                                    <span className="text-[10px] text-slate-500">{rev.date}</span>
                                  </div>
                                  <p className="text-slate-400">{rev.text}</p>
                                </div>
                              ))
                            ) : (
                              <p className="text-[10px] text-slate-500">Bu mehmonxonaga hali fikr qoldirilmagan.</p>
                            )}
                          </div>

                          {/* Write review input */}
                          <div className="flex gap-2 pt-2">
                            <input
                              type="text"
                              placeholder="Fikringizni yozib qoldiring..."
                              value={newReviewText}
                              onChange={(e) => setNewReviewText(e.target.value)}
                              className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                            />
                            <button
                              onClick={() => handleAddReview(hotel.id)}
                              className="px-4 py-2 rounded-xl bg-slate-850 text-slate-200 font-bold text-xs hover:bg-slate-800 transition-colors"
                            >
                              Jo'natish
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500">Mehmonxonalar ma'lumoti kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 2: RESTAURANTS */}
            {activeTab === "restaurants" && (
              <div className="space-y-6">
                {city.restaurants && city.restaurants.length > 0 ? (
                  city.restaurants.map(rest => {
                    const isFavorited = favorites.restaurants?.includes(rest.id);
                    return (
                      <div key={rest.id} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold text-white">{rest.name}</h3>
                              {rest.premium && <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 text-[9px] font-black px-1.5 py-0.5 rounded">Premium</span>}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">🕒 Ish vaqti: {rest.openHours} | 📞 Telefon: {rest.phone}</p>
                          </div>
                          
                          <button
                            onClick={() => toggleFavorite("restaurants", rest.id)}
                            className="p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-rose-500 border border-slate-850"
                          >
                            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                          </button>
                        </div>

                        {/* Menu list */}
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-slate-400">Taomnoma / Menyu:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {rest.menu && rest.menu.map((menuItem, idx) => (
                              <div key={idx} className="flex justify-between p-2.5 rounded-lg bg-slate-950/30 border border-slate-900">
                                <span className="text-slate-300 font-semibold">{menuItem.name}</span>
                                <span className="text-cyan-400 font-black">{menuItem.price.toLocaleString()} UZS</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Extra indicators */}
                        <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold pt-1 border-t border-slate-850/60">
                          {rest.delivery && <span className="flex items-center gap-1 text-emerald-400"><Check className="w-3.5 h-3.5" /> Bepul Yetkazish</span>}
                          {rest.reservation && <span className="flex items-center gap-1 text-cyan-400"><Check className="w-3.5 h-3.5" /> Oldindan buyurtma</span>}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500">Restoranlar ma'lumoti kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 3: FOODS */}
            {activeTab === "foods" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {city.foods && city.foods.length > 0 ? (
                  city.foods.map(food => {
                    const isFavorited = favorites.foods?.includes(food.id);
                    return (
                      <div key={food.id} className="p-4 rounded-xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                        <div className="w-full h-40 rounded-lg overflow-hidden bg-slate-800 relative">
                          <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
                          <button
                            onClick={() => toggleFavorite("foods", food.id)}
                            className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-rose-500"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                          </button>
                        </div>
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 className="font-bold text-white text-base">{food.name}</h3>
                            <span className="text-sm font-black text-cyan-400">{food.price.toLocaleString()} UZS</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{food.description}</p>
                        </div>

                        {/* Nutrition details */}
                        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] py-2 bg-slate-950/30 rounded-lg border border-slate-900">
                          <div>
                            <p className="text-slate-500">Kaloriya</p>
                            <p className="font-bold text-slate-300">{food.calories} kkal</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Tayyorlanishi</p>
                            <p className="font-bold text-slate-300">{food.prepTime}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Ingredientlar</p>
                            <p className="font-bold text-slate-300 truncate px-1">{food.ingredients?.length || 0} ta tur</p>
                          </div>
                        </div>

                        <p className="text-[10px] text-slate-500">
                          Eng zo'r joylar: <strong className="text-slate-300">{(food.bestRestaurants || []).join(", ")}</strong>
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500">Taomlar kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 4: TOURIST ATTRACTIONS */}
            {activeTab === "attractions" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Sayyohlik Maskanlari</h3>
                <ul className="space-y-2.5 text-xs">
                  {city.attractions && city.attractions.map((attr, idx) => (
                    <li key={idx} className="p-3 rounded-lg bg-slate-950/30 border border-slate-900 flex justify-between items-center">
                      <span className="text-slate-200 font-semibold">{attr.name}</span>
                      <span className="bg-cyan-500/10 text-cyan-400 text-[10px] px-2 py-0.5 rounded border border-cyan-500/15">{attr.type}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* TABS 5: NIGHT LIFE */}
            {activeTab === "nightlife" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Kechki Hordiq & Sayr</h3>
                {city.nightLife && city.nightLife.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {city.nightLife.map((n, idx) => (
                      <div key={idx} className="p-3.5 rounded-lg bg-slate-950/30 border border-slate-900">
                        <p className="font-bold text-slate-200">{n.name}</p>
                        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">{n.type}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Ushbu shahar uchun ma'lumot kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 6: ENTERTAINMENT */}
            {activeTab === "entertainment" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Ko'ngilochar Maskanlar</h3>
                {city.entertainment && city.entertainment.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {city.entertainment.map((ent, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-950/30 border border-slate-900">
                        <p className="font-bold text-slate-200">{ent.name}</p>
                        <p className="text-[10px] text-cyan-400 mt-1">{ent.type}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Ushbu shahar uchun ko'ngilochar joylar kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 7: SHOPPING */}
            {activeTab === "shopping" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Xarid qilish (Shopping Mall & Bozorlar)</h3>
                {city.shopping && city.shopping.length > 0 ? (
                  <ul className="space-y-2 text-xs">
                    {city.shopping.map((sh, idx) => (
                      <li key={idx} className="p-2.5 rounded-lg bg-slate-950/30 border border-slate-900 flex justify-between">
                        <span className="text-slate-300 font-semibold">{sh.name}</span>
                        <span className="text-slate-500">{sh.type}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">Ushbu shahar uchun do'konlar kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 8: TRANSPORT */}
            {activeTab === "transport" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Jamoat Transporti & Ijara</h3>
                {city.transport && city.transport.length > 0 ? (
                  <div className="space-y-2.5 text-xs">
                    {city.transport.map((tr, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-950/30 border border-slate-900">
                        <p className="font-bold text-slate-200">{tr.type}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{tr.details}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Ushbu shahar uchun transport kiritilmagan.</p>
                )}
              </div>
            )}

            {/* TABS 9: EMERGENCY */}
            {activeTab === "emergency" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Shoshilinch Aloqalar</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {city.emergency && city.emergency.map((em, idx) => (
                    <div key={idx} className="p-3.5 rounded-lg bg-slate-950/30 border border-rose-500/20 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-200">{em.name}</p>
                        <p className="text-rose-500 font-extrabold mt-1 text-sm">{em.phone}</p>
                      </div>
                      <Phone className="w-5 h-5 text-rose-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TABS 10: AGE CATEGORIES */}
            {activeTab === "ageCategories" && (
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm space-y-5">
                <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">Yosh Toifalariga Mos Joylar</h3>
                {city.ageCategories ? (
                  <div className="space-y-4 text-xs">
                    {Object.entries(city.ageCategories).map(([key, list]) => (
                      <div key={key} className="space-y-1.5">
                        <span className="capitalize font-bold text-cyan-400 text-xs">
                          {key === "kids" ? "Bolalar uchun (Kids)" : key === "teens" ? "Teens (13+)" : key === "youngAdults" ? "Kattalar (18+)" : key === "adults" ? "Premium (30+)" : "Keksalar (50+)"}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {list.map((item, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded bg-slate-950/40 border border-slate-850 text-slate-300">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Ushbu shahar uchun tavsiflar kiritilmagan.</p>
                )}
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Video Popup Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl aspect-video rounded-2xl border border-slate-800 overflow-hidden bg-slate-900 shadow-2xl">
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950 hover:bg-slate-900 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={city.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Room Booking Modal */}
      {bookingModalOpen && selectedBookingItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl animate-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <span>Xonani band qilish</span>
              </h3>
              <button
                onClick={() => setBookingModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Tanlangan ob'ekt: <strong className="text-white">{selectedBookingItem.name}</strong> ({city.name})
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wider font-bold">Keling kuni (Kelish)</label>
                <input
                  type="date"
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wider font-bold">Mehmonlar Soni</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={bookingForm.guestCount}
                  onChange={(e) => setBookingForm({ ...bookingForm, guestCount: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wider font-bold">Xona turi</label>
                <select
                  value={bookingForm.roomType}
                  onChange={(e) => setBookingForm({ ...bookingForm, roomType: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-300 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Standard">Standard (Barcha qulayliklar)</option>
                  <option value="Family">Family Room (+25% narx)</option>
                  <option value="Luxury">Luxury Room / Premium (+50% narx)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wider font-bold">To'lov Tizimi</label>
                <select
                  value={bookingForm.paymentMethod}
                  onChange={(e) => setBookingForm({ ...bookingForm, paymentMethod: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-300 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Payme">Payme / Click (Uzcard/Humo)</option>
                  <option value="Stripe">Stripe (Visa/Mastercard)</option>
                </select>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl flex justify-between items-center font-bold">
                <span className="text-slate-400">Jami hisob:</span>
                <span className="text-cyan-400 text-sm">
                  {Math.round(
                    (selectedBookingItem.price || 0) * 
                    (bookingForm.roomType === "Luxury" ? 1.5 : bookingForm.roomType === "Family" ? 1.25 : 1.0) *
                    (1 - (selectedBookingItem.discount || 0)/100)
                  ).toLocaleString()} UZS
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-slate-950 font-black tracking-wider uppercase"
              >
                Tasdiqlash va To'lash
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// Custom Close icon
function X(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
