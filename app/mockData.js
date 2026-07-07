export const mockCities = [
  {
    id: "toshkent",
    name: "Toshkent",
    flag: "🇺🇿",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "O'zbekistonning poytaxti, Markaziy Osiyodagi eng yirik shahar va madaniy-iqtisodiy markaz. Qadimiy tarix va zamonaviy osmono'par binolar uyg'unligi.",
    population: "3.0 Mln",
    weather: "32°C Sunny",
    rating: 4.8,
    gallery: [
      "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hotelsCount: 142,
    restaurantsCount: 320,
    attractionsCount: 45,
    hotels: [
      {
        id: "toshkent-hotel-1",
        name: "Hilton Tashkent City",
        price: 1800000, // in UZS
        discount: 15, // percent
        rating: 4.9,
        roomsCount: 250,
        images: [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80"
        ],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 71 210 30 00",
        reviews: [
          { user: "Ali Valiyev", rating: 5, date: "2026-06-15", text: "Ajoyib xizmat ko'rsatish va fantastik manzara!" },
          { user: "Elena Petrova", rating: 4, date: "2026-07-01", text: "Juda toza va qulay, nonushta ajoyib edi." }
        ]
      },
      {
        id: "toshkent-hotel-2",
        name: "Hotel Uzbekistan",
        price: 450000,
        discount: 10,
        rating: 4.2,
        roomsCount: 310,
        images: [
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80"
        ],
        wifi: true,
        parking: true,
        pool: false,
        gym: true,
        spa: false,
        sauna: false,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: false,
        contact: "+998 71 113 00 77",
        reviews: [
          { user: "Sherzod", rating: 4, date: "2026-05-10", text: "Tarixiy mehmonxona, shahar markazida joylashganligi eng katta yutug'i." }
        ]
      },
      {
        id: "toshkent-hotel-3",
        name: "Lotte City Hotel Tashkent Palace",
        price: 1100000,
        discount: 0,
        rating: 4.7,
        roomsCount: 160,
        images: [
          "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=600&q=80"
        ],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: false,
        luxuryRoom: true,
        contact: "+998 71 120 58 00",
        reviews: [
          { user: "Sarah K.", rating: 5, date: "2026-06-20", text: "Classic design, amazing pool yard, friendly staff." }
        ]
      }
    ],
    restaurants: [
      {
        id: "toshkent-rest-1",
        name: "Osh Markazi (Besh Qozon)",
        images: ["https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"],
        rating: 4.8,
        openHours: "09:00 - 18:00",
        phone: "+998 71 228 11 11",
        delivery: true,
        reservation: false,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [
          { name: "To'y Oshi", price: 35000, isNational: true },
          { name: "Choyxona Oshi", price: 38000, isNational: true }
        ]
      },
      {
        id: "toshkent-rest-2",
        name: "Caravan",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.6,
        openHours: "11:00 - 23:00",
        phone: "+998 71 150 75 55",
        delivery: true,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: true,
        family: true,
        menu: [
          { name: "Manti (Go'shtli)", price: 42000, isNational: true },
          { name: "Qozon Kabob", price: 85000, isNational: true },
          { name: "Shashlik Assorti", price: 120000, isNational: true }
        ]
      }
    ],
    foods: [
      {
        id: "osh",
        name: "Osh (Palov)",
        price: 35000,
        description: "Guruch, go'sht (qo'y yoki mol), sabzi, piyoz va ziravorlardan tayyorlanadigan milliy taomlar shoxi.",
        calories: 850,
        ingredients: ["Guruch", "Go'sht", "Sabzi", "Zira", "Kishmish", "Nohot"],
        prepTime: "2 soat",
        bestRestaurants: ["Osh Markazi (Besh Qozon)", "Caravan"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "norin",
        name: "Norin",
        price: 40000,
        description: "Qo'lda yoyilib mayda to'g'ralgan xamir va ot go'shti (qazi) aralashmasidan iborat toshkentcha tansiq taom.",
        calories: 600,
        ingredients: ["Xamir", "Ot go'shti", "Qazi", "Ziravorlar", "Piyoz suvi"],
        prepTime: "3 soat",
        bestRestaurants: ["Caravan", "Milliy Taomlar Uyi"],
        image: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [
      { name: "Tashkent City Park & Musical Fountain", type: "Musical Fountain" },
      { name: "Broadway Street (Sayilgoh)", type: "Night Market & Photo Zone" },
      { name: "Carioca Coffee & Live Music", type: "Coffee Shop" }
    ],
    attractions: [
      { name: "Chorsu Bozori", type: "Historical Places" },
      { name: "Toshkent Metropoliteni", type: "Museum" },
      { name: "Hazrati Imom Majmuasi", type: "Mosque" },
      { name: "Amir Temur Xiyoboni", type: "Park" }
    ],
    entertainment: [
      { name: "Magic City", type: "Water Park & Theme Park" },
      { name: "Next Cinema & Bowling", type: "Bowling & Cinema" },
      { name: "VR Arena Tashkent", type: "VR Arena" }
    ],
    shopping: [
      { name: "Tashkent City Mall", type: "Shopping Mall" },
      { name: "Chorsu Bozori", type: "Local Market" },
      { name: "Tashkent Index", type: "Souvenirs & Traditional Products" }
    ],
    transport: [
      { type: "Taxi", details: "Yandex Go, MyTaxi (24/7)" },
      { type: "Metro", details: "4 ta liniya, 05:00 - 00:00 faol" },
      { type: "Airport", details: "Tashkent International Airport (TAS)" }
    ],
    emergency: [
      { name: "Tez Yordam (Ambulance)", phone: "103" },
      { name: "Militsiya (Police)", phone: "102" },
      { name: "O't o'chirish (Fire Dept)", phone: "101" },
      { name: "Markaziy Shifoxona", phone: "+998 71 230 40 40" }
    ],
    ageCategories: {
      kids: ["Magic City", "Toshkent Hayvonot Bog'i (Zoo)", "Anhor Lokomotiv Park"],
      teens: ["Bowling Next", "VR Arena", "Cinema Park"],
      youngAdults: ["Broadway Night Walk", "Broadway Live Music", "Karting Anhor"],
      adults: ["Caravan Restaurant", "Tashkent City Park", "Humson Play Resort"],
      seniors: ["Hazrati Imom Majmuasi", "Amir Temur Muzeyi", "Botanika Bog'i"]
    }
  },
  {
    id: "samarqand",
    name: "Samarqand",
    flag: "🕌",
    banner: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    description: "Buyuk Ipak yo'lining chorrahasi, qadimiy va boqiylik shahri. Moviy gumbazlar va minoralar yurti.",
    population: "0.6 Mln",
    weather: "34°C Sunny",
    rating: 4.9,
    gallery: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hotelsCount: 95,
    restaurantsCount: 150,
    attractionsCount: 38,
    hotels: [
      {
        id: "samarqand-hotel-1",
        name: "Registan Plaza Hotel",
        price: 900000,
        discount: 10,
        rating: 4.7,
        roomsCount: 120,
        images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 66 233 11 11",
        reviews: [{ user: "Kamola", rating: 5, date: "2026-06-18", text: "Registonga juda yaqin, ajoyib!" }]
      },
      {
        id: "samarqand-hotel-2",
        name: "Samarkand Regency Amir Temur",
        price: 2500000,
        discount: 20,
        rating: 4.9,
        roomsCount: 232,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 66 240 20 20",
        reviews: [{ user: "John D.", rating: 5, date: "2026-07-03", text: "World class resort! Best luxury stay in Central Asia." }]
      }
    ],
    restaurants: [
      {
        id: "samarqand-rest-1",
        name: "Samarqand Non & Osh Markazi",
        images: ["https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"],
        rating: 4.9,
        openHours: "08:00 - 15:00",
        phone: "+998 90 250 50 50",
        delivery: false,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [
          { name: "Samarqandcha Osh", price: 38000, isNational: true },
          { name: "Samarqand Non (Gildan)", price: 15000, isNational: true }
        ]
      }
    ],
    foods: [
      {
        id: "sam_osh",
        name: "Samarqandcha Osh",
        price: 38000,
        description: "Qatlam-qatlam qilib pishiriladigan, aralashtirilmasdan tortiladigan Samarqand milliy palovi.",
        calories: 900,
        ingredients: ["Guruch (Devzira)", "Go'sht", "Ziravorlar", "Qizil sabzi", "Zig'ir yog'i"],
        prepTime: "2.5 soat",
        bestRestaurants: ["Samarqand Non & Osh Markazi"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [
      { name: "Registan Light & Sound Show", type: "Musical Fountain & Show" },
      { name: "Silk Road Samarkand Promenade", type: "Walking Street" }
    ],
    attractions: [
      { name: "Registon Maydoni", type: "Historical Places" },
      { name: "Go'ri Amir Maqbarasi", type: "Historical Places" },
      { name: "Shohi Zinda Majmuasi", type: "Mosque" },
      { name: "Ulug'bek Rasedxonasi", type: "Museum" }
    ],
    entertainment: [
      { name: "Family Park Samarkand", type: "Cinema & Bowling" }
    ],
    shopping: [
      { name: "Siyob Bozori", type: "Local Market" },
      { name: "Samarkand Carpet Factory", type: "Traditional Products" }
    ],
    transport: [
      { type: "Taxi", details: "Yandex Go, Mahalliy taksilar" },
      { type: "Train", details: "Afrosiyob tezyurar poyezdi stansiyasi" }
    ],
    emergency: [
      { name: "Favqulodda vaziyatlar", phone: "105" },
      { name: "Shahar Shifoxonasi", phone: "+998 66 221 22 22" }
    ],
    ageCategories: {
      kids: ["Family Park Playland"],
      teens: ["Ice Arena Park"],
      youngAdults: ["Silk Road Walk"],
      adults: ["Historical Tour", "Registan Square Show"],
      seniors: ["Gur-e-Amir Mosque", "Shahi Zinda Garden"]
    }
  },
  {
    id: "buxoro",
    name: "Buxoro",
    flag: "🏛",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Buxoroi Sharif - Sharq islom olamining muqaddas shahri, ochiq osmon ostidagi tirik muzey.",
    population: "0.3 Mln",
    weather: "36°C Sunny",
    rating: 4.8,
    gallery: [
      "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hotelsCount: 82,
    restaurantsCount: 110,
    attractionsCount: 35,
    hotels: [
      {
        id: "buxoro-hotel-1",
        name: "Mercure Bukhara Old Town",
        price: 1300000,
        discount: 5,
        rating: 4.8,
        roomsCount: 110,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 65 220 10 10",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "buxoro-rest-1",
        name: "Adras National Restaurant",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.7,
        openHours: "10:00 - 23:00",
        phone: "+998 65 224 44 44",
        delivery: true,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: true,
        family: true,
        menu: [
          { name: "Buxoro Gijduvon Shashligi", price: 20000, isNational: true },
          { name: "Buxoro Oshi (Oshi Sofi)", price: 36000, isNational: true }
        ]
      }
    ],
    foods: [
      {
        id: "gij_shashlik",
        name: "Gijduvon Shashligi",
        price: 20000,
        description: "Yumshoq qiymalangan go'shtdan maxsus usulda tayyorlanadigan dunyoga mashhur Gijduvon shashligi.",
        calories: 450,
        ingredients: ["Mol go'shti", "Qo'y yog'i", "Ziravorlar", "Piyoz"],
        prepTime: "30 daqiqa",
        bestRestaurants: ["Adras National Restaurant"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [
      { name: "Lyabi-Khauz Evening Cafe & Music", type: "Live Music" }
    ],
    attractions: [
      { name: "Minorai Kalon", type: "Historical Places" },
      { name: "Buxoro Arki", type: "Fortress" },
      { name: "Chor Minor", type: "Historical Places" },
      { name: "Somoniylar Maqbarasi", type: "Historical Places" }
    ],
    entertainment: [],
    shopping: [
      { name: "Toqi Zargaron", type: "Local Market & Souvenirs" }
    ],
    transport: [
      { type: "Taxi", details: "Mahalliy taksilar va Yandex" }
    ],
    emergency: [
      { name: "Kasalxona", phone: "103" }
    ],
    ageCategories: {
      kids: [],
      teens: [],
      youngAdults: ["Lyabi Khauz Walk"],
      adults: ["Historical Tour", "SPA & Hammom"],
      seniors: ["Mosques & Madrasahs Tour", "Bukhara Park"]
    }
  },
  {
    id: "xiva",
    name: "Xiva",
    flag: "🏯",
    banner: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=1200&q=80",
    description: "Ichan-Qal'a majmuasi bilan mashhur bo'lgan, muzey-shahar maqomidagi qadimiy Xorazm marvaridi.",
    population: "0.1 Mln",
    weather: "35°C Windy",
    rating: 4.9,
    gallery: ["https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    hotelsCount: 45,
    restaurantsCount: 60,
    attractionsCount: 28,
    hotels: [
      {
        id: "xiva-hotel-1",
        name: "Orient Star Khiva (Madrasah)",
        price: 850000,
        discount: 0,
        rating: 4.8,
        roomsCount: 80,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: false,
        pool: false,
        gym: false,
        spa: false,
        sauna: false,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 62 375 25 25",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "xiva-rest-1",
        name: "Khorezm Art Restaurant",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.7,
        openHours: "11:00 - 22:00",
        phone: "+998 91 430 30 30",
        delivery: false,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: true,
        family: true,
        menu: [
          { name: "Shivit Oshi", price: 32000, isNational: true },
          { name: "Tuxum Barak", price: 28000, isNational: true }
        ]
      }
    ],
    foods: [
      {
        id: "shivit_oshi",
        name: "Shivit Oshi",
        price: 32000,
        description: "Shivit (ukrop) suvi qo'shib tayyorlangan yashil xamir va maxsus qayla aralashmasidan iborat Xorazmcha milliy taom.",
        calories: 400,
        ingredients: ["Xamir", "Shivit suvi", "Go'shtli qayla", "Qatiq"],
        prepTime: "1.5 soat",
        bestRestaurants: ["Khorezm Art Restaurant"],
        image: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [
      { name: "Ichan-Kala Night Illumination Walk", type: "Night Walk" }
    ],
    attractions: [
      { name: "Ichan Qal'a", type: "Historical Places" },
      { name: "Kalta Minor", type: "Historical Places" },
      { name: "Tosh Hovli Saroyi", type: "Fortress" }
    ],
    entertainment: [],
    shopping: [
      { name: "Khiva Local Handicraft Market", type: "Traditional Products" }
    ],
    transport: [
      { type: "Train", details: "Xiva vokzali (Urganch bilan bog'langan)" }
    ],
    emergency: [
      { name: "Tibbiy Yordam", phone: "103" }
    ],
    ageCategories: {
      kids: [],
      teens: [],
      youngAdults: ["Night Ichan Qal'a Photo Tour"],
      adults: ["Historical Tour", "Khorezm Music Night"],
      seniors: ["Ichan Qal'a Museum", "Islam Khodja Minaret View"]
    }
  },
  {
    id: "fargona",
    name: "Farg'ona",
    flag: "🌳",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Farg'ona vodiysining eng yashil va go'zal shahri, hunarmandlar yurti Marg'ilonga tutash makon.",
    population: "0.4 Mln",
    weather: "31°C Windy",
    rating: 4.5,
    gallery: [],
    hotelsCount: 30,
    restaurantsCount: 80,
    attractionsCount: 15,
    hotels: [
      {
        id: "fargona-hotel-1",
        name: "Asia Hotel Fergana",
        price: 650000,
        discount: 5,
        rating: 4.5,
        roomsCount: 90,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: false,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: false,
        contact: "+998 73 244 13 13",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "fargona-rest-1",
        name: "Margilan Palace & Osh",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.6,
        openHours: "09:00 - 22:00",
        phone: "+998 90 300 11 22",
        delivery: true,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [{ name: "Devzira Oshi", price: 30000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "devzira_osh",
        name: "Devzira Palov",
        price: 30000,
        description: "Farg'onacha qizil po'stli Devzira guruchidan pishirilgan maxsus, xushbo'y va to'yimli palov.",
        calories: 950,
        ingredients: ["Devzira guruch", "Qo'y go'shti", "Zig'ir yog'i", "Sarimsoq"],
        prepTime: "2 soat",
        bestRestaurants: ["Margilan Palace & Osh"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [],
    attractions: [
      { name: "Yodgorlik Marg'ilon Ipak Zavodi", type: "Historical Places" },
      { name: "Al-Farg'oniy Bog'i", type: "Park" }
    ],
    entertainment: [],
    shopping: [
      { name: "Kumtepa Bozori", type: "Local Market" }
    ],
    transport: [{ type: "Bus", details: "Shahar jamoat transporti" }],
    emergency: [{ name: "Kasalxona", phone: "103" }],
    ageCategories: {
      kids: ["Al-Farg'oniy Park"],
      teens: [],
      youngAdults: [],
      adults: ["Silk Factory Tour"],
      seniors: ["Garden Resort"]
    }
  },
  {
    id: "andijon",
    name: "Andijon",
    flag: "🌄",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Zahiriddin Muhammad Boburning vatani. Sanoat va qishloq xo'jaligi rivojlangan vodiy markazi.",
    population: "0.45 Mln",
    weather: "30°C Cloudy",
    rating: 4.4,
    gallery: [],
    hotelsCount: 22,
    restaurantsCount: 65,
    attractionsCount: 12,
    hotels: [
      {
        id: "andijon-hotel-1",
        name: "Plaza Hotel Andijan",
        price: 550000,
        discount: 0,
        rating: 4.3,
        roomsCount: 45,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: false,
        gym: true,
        spa: false,
        sauna: false,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: false,
        contact: "+998 74 223 44 55",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "andijon-rest-1",
        name: "Boburiy Restaurant",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.5,
        openHours: "10:00 - 22:00",
        phone: "+998 93 250 11 22",
        delivery: true,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [{ name: "Andijon shashlik (Katta)", price: 18000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "and_shashlik",
        name: "Andijon Shashligi",
        price: 18000,
        description: "Kichik bo'lakli mayin go'shtdan yasaladigan, juda tez pishadigan va shirali Andijon shashligi.",
        calories: 380,
        ingredients: ["Qo'y go'shti", "Piyoz", "Dumba yog'i", "Ziravorlar"],
        prepTime: "20 daqiqa",
        bestRestaurants: ["Boburiy Restaurant"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [],
    attractions: [
      { name: "Bogi Shamol (Bobur bog'i)", type: "Park & Nature" },
      { name: "Jome Me'moriy Majmuasi", type: "Mosque" }
    ],
    entertainment: [],
    shopping: [
      { name: "Andijon Jahon Bozori", type: "Local Market" }
    ],
    transport: [{ type: "Taxi", details: "Mahalliy yo'nalishli taksilar" }],
    emergency: [{ name: "Tez Yordam", phone: "103" }],
    ageCategories: {
      kids: ["Bogi Shamol Playground"],
      teens: [],
      youngAdults: [],
      adults: ["Bogi Shamol Resort"],
      seniors: ["Jami Mosque Garden"]
    }
  },
  {
    id: "namangan",
    name: "Namangan",
    flag: "🌿",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Gullar shahri. Ulkan 'Afsonalar Vodiysi' tematik bog'i va shirin taomlari bilan mashhur.",
    population: "0.5 Mln",
    weather: "31°C Sunny",
    rating: 4.5,
    gallery: [],
    hotelsCount: 25,
    restaurantsCount: 75,
    attractionsCount: 14,
    hotels: [
      {
        id: "namangan-hotel-1",
        name: "Sanam Hotel",
        price: 500000,
        discount: 10,
        rating: 4.4,
        roomsCount: 50,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: false,
        gym: false,
        spa: false,
        sauna: false,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: false,
        contact: "+998 69 226 00 11",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "namangan-rest-1",
        name: "Afsonalar Vodiysi Restaurant",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.6,
        openHours: "10:00 - 23:00",
        phone: "+998 94 400 00 22",
        delivery: true,
        reservation: true,
        national: true,
        fastfood: true,
        cafe: true,
        premium: false,
        family: true,
        menu: [{ name: "Chust Somsa", price: 10000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "chust_somsa",
        name: "Chust Somsasi",
        price: 10000,
        description: "Dumaloq va toshli tandirda pishiriladigan, Chust uslubidagi o'ta mazali va sershira somsa.",
        calories: 320,
        ingredients: ["Xamir", "Mol go'shti", "Piyoz", "Dumba yog'i", "Ziravorlar"],
        prepTime: "1 soat",
        bestRestaurants: ["Afsonalar Vodiysi Restaurant", "Chust Somsa Markazi"],
        image: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [{ name: "Afsonalar Vodiysi Light Fountains", type: "Musical Fountain" }],
    attractions: [
      { name: "Afsonalar Vodiysi", type: "Park" },
      { name: "Chust Pichoqchilik Ustaxonalari", type: "Historical Places" }
    ],
    entertainment: [
      { name: "Afsonalar Vodiysi Water Park", type: "Water Park" }
    ],
    shopping: [
      { name: "Namangan Aksessuarlar va Gullar Bozori", type: "Local Market" }
    ],
    transport: [{ type: "Taxi", details: "Shahar taksilari" }],
    emergency: [{ name: "Tez Yordam", phone: "103" }],
    ageCategories: {
      kids: ["Afsonalar Vodiysi Playland"],
      teens: ["Water Park"],
      youngAdults: ["Amusement Rides"],
      adults: ["Flower Garden Walk"],
      seniors: ["Babur Park Mosque"]
    }
  },
  {
    id: "jizzax",
    name: "Jizzax",
    flag: "🏞",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Zomin tog'larining shifobaxsh havosi va mashhur Jizzax somsasi bilan mashhur tog'li o'lka.",
    population: "0.2 Mln",
    weather: "28°C Sunny",
    rating: 4.6,
    gallery: [],
    hotelsCount: 15,
    restaurantsCount: 45,
    attractionsCount: 18,
    hotels: [
      {
        id: "jizzax-hotel-1",
        name: "Zaamin Grand Resort",
        price: 950000,
        discount: 5,
        rating: 4.8,
        roomsCount: 65,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: true,
        spa: true,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: true,
        contact: "+998 72 300 40 40",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "jizzax-rest-1",
        name: "Jizzax Somsa Markazi",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.9,
        openHours: "08:00 - 20:00",
        phone: "+998 99 500 11 22",
        delivery: false,
        reservation: false,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [{ name: "Jizzax Somsasi (Katta)", price: 25000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "jiz_somsa",
        name: "Jizzax Somsasi",
        price: 25000,
        description: "Eng kamida 300-400 gramm keladigan, ichida to'liq go'sht va dumba yog'i bo'lgan ulkan tandir somsa.",
        calories: 680,
        ingredients: ["Xamir", "Qo'y go'shti (maydalanmagan)", "Dumba yog'i", "Ko'p piyoz"],
        prepTime: "45 daqiqa",
        bestRestaurants: ["Jizzax Somsa Markazi"],
        image: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [],
    attractions: [
      { name: "Zomin Milliy Bog'i (Zaamin)", type: "Mountain & Nature" },
      { name: "Aydarkul Ko'li (Aydarkul)", type: "Lake & Nature" }
    ],
    entertainment: [],
    shopping: [],
    transport: [{ type: "Car Rental", details: "Tog'li yo'llar uchun SUV avtomobillar ijarasi" }],
    emergency: [{ name: "Zomin Tibbiy markazi", phone: "+998 72 301 22 22" }],
    ageCategories: {
      kids: [],
      teens: [],
      youngAdults: ["Aydarkul Lake Camping"],
      adults: ["Zaamin Forest Resort"],
      seniors: ["Sanatoriy Zaamin Rest"]
    }
  },
  {
    id: "navoiy",
    name: "Navoiy",
    flag: "🌅",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Sanoat shahri va qadimiy Sarmishsoy petrogliflari (tosh rasmlari) joylashgan cho'l va tarix chorrahasi.",
    population: "0.15 Mln",
    weather: "34°C Sunny",
    rating: 4.3,
    gallery: [],
    hotelsCount: 12,
    restaurantsCount: 30,
    attractionsCount: 8,
    hotels: [
      {
        id: "navoiy-hotel-1",
        name: "Grand Navoi Hotel",
        price: 600000,
        discount: 0,
        rating: 4.2,
        roomsCount: 60,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: true,
        gym: false,
        spa: false,
        sauna: true,
        restaurant: true,
        breakfast: true,
        familyRoom: false,
        luxuryRoom: false,
        contact: "+998 79 224 88 88",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "navoiy-rest-1",
        name: "Sarmishsoy Choyxonasi",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.4,
        openHours: "10:00 - 22:00",
        phone: "+998 90 600 50 50",
        delivery: false,
        reservation: true,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [{ name: "Tog' kabobi", price: 45000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "tog_kabob",
        name: "Tog' Kabobi",
        price: 45000,
        description: "Navoiy tog'li hududlarida tabiat bag'rida, archa shoxlaridan foydalanib pishiriladigan xushbo'y go'sht.",
        calories: 550,
        ingredients: ["Qo'y go'shti", "Archa hidi", "Ziravorlar", "Piyoz"],
        prepTime: "1.5 soat",
        bestRestaurants: ["Sarmishsoy Choyxonasi"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [],
    attractions: [
      { name: "Sarmishsoy Petrogliflari", type: "Historical Places" },
      { name: "Deggaron Masjidi (Qadimiy)", type: "Mosque" }
    ],
    entertainment: [],
    shopping: [],
    transport: [{ type: "Train", details: "Navoiy vokzali (Sharq poyezdlari)" }],
    emergency: [{ name: "Tez Yordam", phone: "103" }],
    ageCategories: {
      kids: [],
      teens: [],
      youngAdults: ["Sarmishsoy Hiking"],
      adults: ["Historical Tour"],
      seniors: ["Deggaron Mosque Visit"]
    }
  },
  {
    id: "nukus",
    name: "Nukus",
    flag: "🌊",
    banner: "https://images.unsplash.com/photo-1584445839213-adfae8812c3f?auto=format&fit=crop&w=1200&q=80",
    description: "Qoraqalpog'iston poytaxti, dunyoga mashhur Savitskiy muzeyi va Orol dengizi fojiasi esdaliklariga yaqin maskan.",
    population: "0.33 Mln",
    weather: "33°C Windy",
    rating: 4.7,
    gallery: [],
    hotelsCount: 10,
    restaurantsCount: 25,
    attractionsCount: 9,
    hotels: [
      {
        id: "nukus-hotel-1",
        name: "Jipek Joli Hotel",
        price: 450000,
        discount: 0,
        rating: 4.6,
        roomsCount: 30,
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"],
        wifi: true,
        parking: true,
        pool: false,
        gym: false,
        spa: false,
        sauna: false,
        restaurant: true,
        breakfast: true,
        familyRoom: true,
        luxuryRoom: false,
        contact: "+998 61 224 25 25",
        reviews: []
      }
    ],
    restaurants: [
      {
        id: "nukus-rest-1",
        name: "Nukus Milliy Taomlar",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"],
        rating: 4.5,
        openHours: "10:00 - 21:00",
        phone: "+998 90 700 88 88",
        delivery: true,
        reservation: false,
        national: true,
        fastfood: false,
        cafe: false,
        premium: false,
        family: true,
        menu: [{ name: "Jugeri Gurtik", price: 26000, isNational: true }]
      }
    ],
    foods: [
      {
        id: "jugeri_gurtik",
        name: "Jugeri Gurtik",
        price: 26000,
        description: "Jo'xori unidan tayyorlanadigan xamir va mol yoki kurka go'shti solib pishiriladigan an'anaviy Qoraqalpoq milliy taomi.",
        calories: 500,
        ingredients: ["Jo'xori uni", "Go'sht (Mol/Kurka)", "Bulon", "Piyoz"],
        prepTime: "1.5 soat",
        bestRestaurants: ["Nukus Milliy Taomlar"],
        image: "https://images.unsplash.com/photo-1541014741259-df5290db5785?auto=format&fit=crop&w=600&q=80"
      }
    ],
    nightLife: [],
    attractions: [
      { name: "Savitskiy Davlat San'at Muzeyi", type: "Museum" },
      { name: "Orol Dengizi Kemalar Qabristoni (Mo'ynoq)", type: "Historical Places" }
    ],
    entertainment: [],
    shopping: [
      { name: "Nukus Dehqon Bozori", type: "Local Market" }
    ],
    transport: [{ type: "Airport", details: "Nukus Xalqaro Aeroporti (NCU)" }],
    emergency: [{ name: "Nukus Kasalxonasi", phone: "+998 61 222 22 22" }],
    ageCategories: {
      kids: [],
      teens: [],
      youngAdults: ["Savitsky Museum Tour"],
      adults: ["Savitsky Museum", "Moynaq Ecological Tour"],
      seniors: ["Savitsky Museum Art Gallery"]
    }
  }
];

export const mockFoodsList = mockCities.flatMap(city => city.foods || []);
export const mockHotelsList = mockCities.flatMap(city => city.hotels.map(h => ({ ...h, cityId: city.id, cityName: city.name })) || []);
export const mockRestaurantsList = mockCities.flatMap(city => city.restaurants.map(r => ({ ...r, cityId: city.id, cityName: city.name })) || []);

export const mockUsers = [
  { id: "user-1", email: "admin@uztravel.uz", password: "123", name: "Administrator", role: "admin" },
  { id: "user-2", email: "sayyoh@gmail.com", password: "123", name: "Sardor Rahimov", role: "user" }
];
