"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { mockCities, mockUsers } from "./mockData";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Theme & Language
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("uz");

  // Data state (allows live admin CRUD edits during session)
  const [cities, setCities] = useState(mockCities);
  const [users, setUsers] = useState(mockUsers);
  const [currentUser, setCurrentUser] = useState(null);

  // Favorites & Bookings
  const [favorites, setFavorites] = useState({
    hotels: [],
    restaurants: [],
    foods: [],
    attractions: []
  });

  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Xush kelibsiz!", message: "Uzbekistan Travel platformasiga xush kelibsiz!", date: "Bugun", read: false }
  ]);

  // Load from localStorage on client-side mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") || "dark";
      const savedLang = localStorage.getItem("lang") || "uz";
      const savedUser = localStorage.getItem("user");
      const savedFavs = localStorage.getItem("favorites");
      const savedBookings = localStorage.getItem("bookings");
      const savedCities = localStorage.getItem("cities");

      setTheme(savedTheme);
      setLanguage(savedLang);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");

      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      if (savedCities) setCities(JSON.parse(savedCities));
    }
  }, []);

  // Sync to localStorage helpers
  const saveUserData = (user) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  };

  const toggleFavorite = (type, itemId) => {
    const updated = { ...favorites };
    if (updated[type].includes(itemId)) {
      updated[type] = updated[type].filter(id => id !== itemId);
    } else {
      updated[type] = [...updated[type], itemId];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const addBooking = (bookingData) => {
    const newBooking = {
      id: "booking-" + Date.now(),
      date: bookingData.date,
      endDate: bookingData.endDate || bookingData.date,
      guestCount: bookingData.guestCount,
      roomType: bookingData.roomType || "Standard",
      item: bookingData.item, // hotel or restaurant
      type: bookingData.type, // 'hotel' or 'restaurant'
      paymentMethod: bookingData.paymentMethod || "Payme",
      amount: bookingData.amount,
      status: "Pending", // Pending, Confirmed, Cancelled, Completed
      createdAt: new Date().toISOString()
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));

    // Send notification
    addNotification(
      "Bronlash yuborildi",
      `${bookingData.item.name} uchun bronlash qabul qilindi. Tasdiqlash kutilmoqda.`,
      "Muvaffaqiyatli"
    );
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));

    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      addNotification(
        `Bron holati o'zgardi`,
        `${booking.item.name} uchun bron holati: ${newStatus}`,
        newStatus === "Confirmed" ? "Muvaffaqiyatli" : "Ogohlantirish"
      );
    }
  };

  const addNotification = (title, message, type = "info") => {
    const newNotif = {
      id: Date.now(),
      title,
      message,
      type,
      date: "Hozir",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  // Live CRUD methods
  const addCity = (city) => {
    const updated = [...cities, city];
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const updateCity = (updatedCity) => {
    const updated = cities.map(c => c.id === updatedCity.id ? updatedCity : c);
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const deleteCity = (cityId) => {
    const updated = cities.filter(c => c.id !== cityId);
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const addHotel = (cityId, hotel) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return { ...c, hotels: [...c.hotels, hotel] };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const updateHotel = (cityId, updatedHotel) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return {
          ...c,
          hotels: c.hotels.map(h => h.id === updatedHotel.id ? updatedHotel : h)
        };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const deleteHotel = (cityId, hotelId) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return {
          ...c,
          hotels: c.hotels.filter(h => h.id !== hotelId)
        };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const addRestaurant = (cityId, restaurant) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return { ...c, restaurants: [...c.restaurants, restaurant] };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const deleteRestaurant = (cityId, restId) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return {
          ...c,
          restaurants: c.restaurants.filter(r => r.id !== restId)
        };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const addFood = (cityId, food) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return { ...c, foods: [...(c.foods || []), food] };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  const deleteFood = (cityId, foodId) => {
    const updated = cities.map(c => {
      if (c.id === cityId) {
        return {
          ...c,
          foods: (c.foods || []).filter(f => f.id !== foodId)
        };
      }
      return c;
    });
    setCities(updated);
    localStorage.setItem("cities", JSON.stringify(updated));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        changeLanguage,
        cities,
        users,
        currentUser,
        setCurrentUser: saveUserData,
        favorites,
        toggleFavorite,
        bookings,
        addBooking,
        updateBookingStatus,
        notifications,
        addNotification,
        addCity,
        updateCity,
        deleteCity,
        addHotel,
        updateHotel,
        deleteHotel,
        addRestaurant,
        deleteRestaurant,
        addFood,
        deleteFood
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
