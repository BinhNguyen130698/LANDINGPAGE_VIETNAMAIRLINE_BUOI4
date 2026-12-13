const AIRLINES = [
  {
    id: "vna",
    name: "Vietnam Airlines",
    logo: "images/Vietnamairline.png",
    tagline: "Hãng hàng không Quốc gia"
  },
  {
    id: "vj",
    name: "VietJet Air",
    logo: "images/VietjetAir.jpg",
    tagline: "Bay là thích ngay"
  },
  {
    id: "sun",
    name: "Sun AirLine",
    logo: "images/SunAirLine.jpg",
    tagline: "Trải nghiệm bay đẳng cấp"
  },
  {
    id: "sq",
    name: "Singapore Airlines",
    logo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 64'><rect width='220' height='64' rx='8' fill='%23FFFFFF'/><path d='M28 44 L44 16 L54 16 L40 44 Z' fill='%23F59E0B'/><path d='M42 44 L54 22 L62 22 L51 44 Z' fill='%23006494'/><text x='72' y='37' font-family='Arial, sans-serif' font-size='15' font-weight='bold' fill='%23003B5C'>SINGAPORE</text><text x='72' y='50' font-family='Arial, sans-serif' font-size='10' letter-spacing='2' fill='%23D97706'>AIRLINES</text></svg>",
    tagline: "A Great Way to Fly"
  }
];

const AIRPORTS = [
  { code: "HAN", city: "Hà Nội", label: "Hà Nội (HAN)" },
  { code: "SGN", city: "TP. Hồ Chí Minh", label: "TP. Hồ Chí Minh (SGN)" },
  { code: "DAD", city: "Đà Nẵng", label: "Đà Nẵng (DAD)" },
  { code: "PQC", city: "Phú Quốc", label: "Phú Quốc (PQC)" },
  { code: "CXR", city: "Nha Trang", label: "Nha Trang (CXR)" },
  { code: "SIN", city: "Singapore", label: "Singapore (SIN)" },
  { code: "BKK", city: "Bangkok", label: "Bangkok (BKK)" }
];

const FLIGHTS = [
  {
    id: "VN245",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    flightNumber: "VN 245",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "SGN",
    toCity: "TP. Hồ Chí Minh",
    departDate: "2026-12-10",
    departTime: "08:30",
    arriveTime: "10:40",
    duration: "2g 10p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Boeing 787-9 Dreamliner",
    services: ["Hành lý 23kg", "Suất ăn nóng", "Giải trí màn hình"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1850000, business: 4650000 }
  },
  {
    id: "VJ135",
    airline: "VietJet Air",
    airlineLogo: "images/VietjetAir.jpg",
    flightNumber: "VJ 135",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "SGN",
    toCity: "TP. Hồ Chí Minh",
    departDate: "2026-12-10",
    departTime: "05:15",
    arriveTime: "07:25",
    duration: "2g 10p",
    tripType: "oneway",
    stopType: "direct",
    aircraft: "Airbus A321neo",
    services: ["Hành lý xách tay 7kg", "Chọn chỗ trước"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1190000, business: 3290000 }
  },
  {
    id: "SA302",
    airline: "Sun AirLine",
    airlineLogo: "images/SunAirLine.jpg",
    flightNumber: "SA 302",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "SGN",
    toCity: "TP. Hồ Chí Minh",
    departDate: "2026-12-10",
    departTime: "14:20",
    arriveTime: "16:35",
    duration: "2g 15p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Airbus A350-900",
    services: ["Hành lý 23kg", "Suất ăn nhẹ", "Wifi trên bay"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1620000, business: 4200000 }
  },
  {
    id: "VN175",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    flightNumber: "VN 175",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "DAD",
    toCity: "Đà Nẵng",
    departDate: "2026-12-10",
    departTime: "10:00",
    arriveTime: "11:20",
    duration: "1g 20p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Airbus A321",
    services: ["Hành lý 23kg", "Đồ uống miễn phí"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1350000, business: 3450000 }
  },
  {
    id: "SQ183",
    airline: "Singapore Airlines",
    airlineLogo: AIRLINES[3].logo,
    flightNumber: "SQ 183",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "SIN",
    toCity: "Singapore",
    departDate: "2026-12-11",
    departTime: "16:15",
    arriveTime: "19:20",
    duration: "2g 05p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Boeing 777-300ER",
    services: ["Hành lý 30kg", "Suất ăn 5 sao", "KrisWorld Entertainment"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 3450000, business: 9800000 }
  },
  {
    id: "VN651",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    flightNumber: "VN 651",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "SIN",
    toCity: "Singapore",
    departDate: "2026-12-11",
    departTime: "09:10",
    arriveTime: "12:15",
    duration: "2g 05p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Airbus A350-900",
    services: ["Hành lý 23kg", "Suất ăn nóng", "Giải trí màn hình"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 2980000, business: 8200000 }
  },
  {
    id: "VJ812",
    airline: "VietJet Air",
    airlineLogo: "images/VietjetAir.jpg",
    flightNumber: "VJ 812",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "BKK",
    toCity: "Bangkok",
    departDate: "2026-12-12",
    departTime: "19:30",
    arriveTime: "21:05",
    duration: "1g 35p",
    tripType: "oneway",
    stopType: "direct",
    aircraft: "Airbus A321neo",
    services: ["Hành lý xách tay 7kg", "Ưu tiên lên máy bay"],
    cabinClasses: ["economy"],
    prices: { economy: 1490000, business: 3890000 }
  },
  {
    id: "SA510",
    airline: "Sun AirLine",
    airlineLogo: "images/SunAirLine.jpg",
    flightNumber: "SA 510",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "PQC",
    toCity: "Phú Quốc",
    departDate: "2026-12-12",
    departTime: "07:45",
    arriveTime: "09:50",
    duration: "2g 05p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Airbus A321neo",
    services: ["Hành lý 20kg", "Đồ uống miễn phí"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1790000, business: 4100000 }
  },
  {
    id: "VN289",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    flightNumber: "VN 289",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "SGN",
    toCity: "TP. Hồ Chí Minh",
    departDate: "2026-12-10",
    departTime: "21:15",
    arriveTime: "23:25",
    duration: "2g 10p",
    tripType: "oneway",
    stopType: "direct",
    aircraft: "Airbus A350-900",
    services: ["Hành lý 23kg", "Đồ uống & bánh nhẹ"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1550000, business: 4150000 }
  },
  {
    id: "SQ192",
    airline: "Singapore Airlines",
    airlineLogo: AIRLINES[3].logo,
    flightNumber: "SQ 192",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "SIN",
    toCity: "Singapore",
    departDate: "2026-12-13",
    departTime: "12:35",
    arriveTime: "17:10",
    duration: "3g 35p",
    tripType: "roundtrip",
    stopType: "multicity",
    aircraft: "Boeing 787-10 Dreamliner",
    services: ["Hành lý 30kg", "Suất ăn 5 sao", "Wifi miễn phí"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 3890000, business: 10900000 }
  },
  {
    id: "VJ320",
    airline: "VietJet Air",
    airlineLogo: "images/VietjetAir.jpg",
    flightNumber: "VJ 320",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "PQC",
    toCity: "Phú Quốc",
    departDate: "2026-12-14",
    departTime: "15:10",
    arriveTime: "16:10",
    duration: "1g 00p",
    tripType: "roundtrip",
    stopType: "direct",
    aircraft: "Airbus A320",
    services: ["Hành lý xách tay 7kg"],
    cabinClasses: ["economy"],
    prices: { economy: 890000, business: 2490000 }
  },
  {
    id: "SA408",
    airline: "Sun AirLine",
    airlineLogo: "images/SunAirLine.jpg",
    flightNumber: "SA 408",
    fromCode: "DAD",
    fromCity: "Đà Nẵng",
    toCode: "CXR",
    toCity: "Nha Trang",
    departDate: "2026-12-15",
    departTime: "18:40",
    arriveTime: "20:05",
    duration: "1g 25p",
    tripType: "oneway",
    stopType: "multicity",
    aircraft: "Airbus A321",
    services: ["Hành lý 20kg", "Suất ăn nhẹ"],
    cabinClasses: ["economy", "business"],
    prices: { economy: 1280000, business: 3150000 }
  }
];

const TOURS = [
  {
    id: "tour-phu-quoc-4n3d",
    title: "Khám Phá Đảo Ngọc Phú Quốc - Grand World & VinWonders",
    thumbnail: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&fit=crop",
    travelAgency: "Vietnam Airlines Holidays",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    duration: "4 Ngày 3 Đêm",
    fromCity: "Hà Nội (HAN)",
    toCity: "Phú Quốc (PQC)",
    departDate: "2026-12-12",
    departTime: "07:45",
    flightDuration: "2g 05p",
    aircraft: "Airbus A321neo",
    price: 6490000,
    services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Xe đưa đón", "Hướng dẫn viên"],
    itinerary: [
      { day: "Ngày 1", title: "Hà Nội – Phú Quốc – Grand World", desc: "Đón khách tại sân bay Nội Bài, bay thẳng Phú Quốc. Nhận phòng khách sạn và tự do tham quan thành phố không ngủ Grand World." },
      { day: "Ngày 2", title: "Tour 4 Đảo – Cáp Treo Hòn Thơm", desc: "Trải nghiệm cáp treo vượt biển dài nhất thế giới, lặn ngắm san hô tại Hòn Gầm Ghì và dùng bữa trưa hải sản." },
      { day: "Ngày 3", title: "VinWonders & Vinpearl Safari", desc: "Khám phá công viên chủ đề hàng đầu châu Á và vườn thú bán hoang dã Safari Phú Quốc." },
      { day: "Ngày 4", title: "Mua sắm đặc sản – Trở về Hà Nội", desc: "Tham quan cơ sở nước mắm truyền thống, ngọc trai và làm thủ tục bay về Hà Nội." }
    ]
  },
  {
    id: "tour-da-nang-3n2d",
    title: "Đà Nẵng – Phố Cổ Hội An – Bà Nà Hills Cầu Vàng",
    thumbnail: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&h=400&fit=crop",
    travelAgency: "Vietravel",
    airline: "VietJet Air",
    airlineLogo: "images/VietjetAir.jpg",
    duration: "3 Ngày 2 Đêm",
    fromCity: "TP. Hồ Chí Minh (SGN)",
    toCity: "Đà Nẵng (DAD)",
    departDate: "2026-12-14",
    departTime: "06:30",
    flightDuration: "1g 20p",
    aircraft: "Airbus A321neo",
    price: 4290000,
    services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Vé cáp treo Bà Nà", "Ăn uống theo chương trình"],
    itinerary: [
      { day: "Ngày 1", title: "TP.HCM – Đà Nẵng – Phố Cổ Hội An", desc: "Bay đến Đà Nẵng, tham quan Ngũ Hành Sơn và dạo bước ngắm đèn lồng phố cổ Hội An buổi tối." },
      { day: "Ngày 2", title: "Khu du lịch Bà Nà Hills – Cầu Vàng", desc: "Lên đỉnh Bà Nà bằng cáp treo, check-in Cầu Vàng, Làng Pháp và vui chơi tại Fantasy Park." },
      { day: "Ngày 3", title: "Bán đảo Sơn Trà – Trở về TP.HCM", desc: "Viếng chùa Linh Ứng, tắm biển Mỹ Khê và ra sân bay Đà Nẵng trở về." }
    ]
  },
  {
    id: "tour-nha-trang-3n2d",
    title: "Nha Trang – Vinpearl Harbour & Lặn Biển Hòn Mun",
    thumbnail: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop",
    travelAgency: "Saigontourist",
    airline: "Sun AirLine",
    airlineLogo: "images/SunAirLine.jpg",
    duration: "3 Ngày 2 Đêm",
    fromCity: "Hà Nội (HAN)",
    toCity: "Nha Trang (CXR)",
    departDate: "2026-12-15",
    departTime: "09:15",
    flightDuration: "1g 50p",
    aircraft: "Airbus A321",
    price: 4950000,
    services: ["Vé máy bay khứ hồi", "Resort 4 sao", "Tàu tham quan đảo", "Hướng dẫn viên"],
    itinerary: [
      { day: "Ngày 1", title: "Hà Nội – Cam Ranh – Tháp Bà Ponagar", desc: "Đáp sân bay Cam Ranh, nhận phòng khách sạn ven biển và tham quan Tháp Bà Ponagar." },
      { day: "Ngày 2", title: "Vịnh Nha Trang – Hòn Mun – Vinpearl", desc: "Du ngoạn vịnh Nha Trang, tắm biển và trải nghiệm khu vui chơi giải trí VinWonders." },
      { day: "Ngày 3", title: "Chợ Đầm – Bay về Hà Nội", desc: "Mua sắm đặc sản yến sào, hải sản khô và đáp chuyến bay về Hà Nội." }
    ]
  },
  {
    id: "tour-singapore-4n3d",
    title: "Singapore – Gardens by the Bay & Sentosa Đẳng Cấp",
    thumbnail: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&fit=crop",
    travelAgency: "Vietnam Airlines Holidays",
    airline: "Singapore Airlines",
    airlineLogo: AIRLINES[3].logo,
    duration: "4 Ngày 3 Đêm",
    fromCity: "TP. Hồ Chí Minh (SGN)",
    toCity: "Singapore (SIN)",
    departDate: "2026-12-18",
    departTime: "16:15",
    flightDuration: "2g 05p",
    aircraft: "Boeing 777-300ER",
    price: 11890000,
    services: ["Vé máy bay 5 sao", "Khách sạn trung tâm", "Vé Gardens by the Bay", "Bảo hiểm quốc tế"],
    itinerary: [
      { day: "Ngày 1", title: "TP.HCM – Singapore – Jewel Changi", desc: "Bay cùng Singapore Airlines, chiêm ngưỡng thác nước Rain Vortex tại Jewel Changi." },
      { day: "Ngày 2", title: "Merlion Park – Gardens by the Bay", desc: "Tham quan công viên Sư Tử Biển, nhà hát Esplanade và khu vườn sinh thái Gardens by the Bay." },
      { day: "Ngày 3", title: "Đảo Sentosa – Universal Studios", desc: "Trải nghiệm công viên giải trí Universal Studios Singapore và thủy cung S.E.A Aquarium." },
      { day: "Ngày 4", title: "Orchard Road – Về TP.HCM", desc: "Tự do mua sắm tại thiên đường Orchard Road trước khi ra sân bay về nước." }
    ]
  },
  {
    id: "tour-ha-long-sapa-5n4d",
    title: "Di Sản Vịnh Hạ Long – Đỉnh Fansipan Sapa Hùng Vĩ",
    thumbnail: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&fit=crop",
    travelAgency: "Vietnam Airlines Holidays",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    duration: "5 Ngày 4 Đêm",
    fromCity: "TP. Hồ Chí Minh (SGN)",
    toCity: "Hà Nội (HAN)",
    departDate: "2026-12-16",
    departTime: "08:30",
    flightDuration: "2g 10p",
    aircraft: "Boeing 787-9 Dreamliner",
    price: 7850000,
    services: ["Vé máy bay khứ hồi", "Du thuyền Hạ Long", "Cáp treo Fansipan", "Khách sạn 4 sao"],
    itinerary: [
      { day: "Ngày 1", title: "TP.HCM – Hà Nội – Phố Cổ", desc: "Bay ra Hà Nội, tham quan Hồ Gươm, Văn Miếu và thưởng thức ẩm thực phố cổ." },
      { day: "Ngày 2", title: "Vịnh Hạ Long – Hang Sửng Sốt", desc: "Lên du thuyền tham quan kỳ quan thiên nhiên thế giới Vịnh Hạ Long và đảo Titop." },
      { day: "Ngày 3", title: "Hà Nội – Sapa – Bản Cát Cát", desc: "Di chuyển lên thị trấn sương mù Sapa, khám phá bản làng dân tộc H'Mông." },
      { day: "Ngày 4", title: "Chinh phục Nóc Nhà Đông Dương Fansipan", desc: "Đi cáp treo lên đỉnh Fansipan 3.143m săn mây." },
      { day: "Ngày 5", title: "Sapa – Nội Bài – TP.HCM", desc: "Mua quà lưu niệm Tây Bắc và bay về lại TP. Hồ Chí Minh." }
    ]
  },
  {
    id: "tour-quy-nhon-3n2d",
    title: "Quy Nhơn – Kỳ Co Eo Gió & Tháp Đôi Chăm Pa",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
    travelAgency: "Fiditour",
    airline: "VietJet Air",
    airlineLogo: "images/VietjetAir.jpg",
    duration: "3 Ngày 2 Đêm",
    fromCity: "Hà Nội (HAN)",
    toCity: "Quy Nhơn (UIH)",
    departDate: "2026-12-19",
    departTime: "13:10",
    flightDuration: "1g 35p",
    aircraft: "Airbus A320",
    price: 3990000,
    services: ["Vé máy bay khứ hồi", "Khách sạn gần biển", "Cano đảo Kỳ Co", "Ăn hải sản"],
    itinerary: [
      { day: "Ngày 1", title: "Hà Nội – Quy Nhơn – Ghềnh Ráng", desc: "Đáp sân bay Phù Cát, tham quan khu du lịch Ghềnh Ráng Tiên Sa và bãi tắm Hoàng Hậu." },
      { day: "Ngày 2", title: "Kỳ Co – Eo Gió – Tịnh Xá Ngọc Hòa", desc: "Đi cano ra bãi biển Kỳ Co nước trong vắt, ngắm hoàng hôn tại Eo Gió." },
      { day: "Ngày 3", title: "Tháp Đôi – Bay về Hà Nội", desc: "Tham quan cụm Tháp Đôi Chăm Pa cổ kính và trở về Hà Nội." }
    ]
  },
  {
    id: "tour-bangkok-5n4d",
    title: "Bangkok – Pattaya – Đảo San Hô Coral & Chùa Vàng",
    thumbnail: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&h=400&fit=crop",
    travelAgency: "Vietnam Airlines Holidays",
    airline: "Vietnam Airlines",
    airlineLogo: "images/Vietnamairline.png",
    duration: "5 Ngày 4 Đêm",
    fromCity: "Hà Nội (HAN)",
    toCity: "Bangkok (BKK)",
    departDate: "2026-12-20",
    departTime: "11:20",
    flightDuration: "1g 55p",
    aircraft: "Airbus A350-900",
    price: 8490000,
    services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Du thuyền sông Chao Phraya", "Hướng dẫn viên"],
    itinerary: [
      { day: "Ngày 1", title: "Hà Nội – Bangkok – Pattaya", desc: "Đáp sân bay Suvarnabhumi, di chuyển về thành phố biển Pattaya." },
      { day: "Ngày 2", title: "Đảo San Hô Coral – Trân Bảo Phật Sơn", desc: "Tắm biển đảo Coral, tham quan núi Phật Vàng và xem Alcazar Show." },
      { day: "Ngày 3", title: "Pattaya – Bangkok – Chùa Thuyền", desc: "Quay về Bangkok, viếng Wat Yannawa và dạo thuyền trên sông Chao Phraya." },
      { day: "Ngày 4", title: "Chùa Phật Vàng – Mua sắm IconSiam", desc: "Tự do mua sắm tại trung tâm thương mại lớn nhất Bangkok." },
      { day: "Ngày 5", title: "Bangkok – Trở về Hà Nội", desc: "Làm thủ tục xuất cảnh và bay về Hà Nội." }
    ]
  },
  {
    id: "tour-da-lat-3n2d",
    title: "Đà Lạt – Thành Phố Ngàn Hoa & Săn Mây Cầu Đất",
    thumbnail: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
    travelAgency: "Sun World Travel",
    airline: "Sun AirLine",
    airlineLogo: "images/SunAirLine.jpg",
    duration: "3 Ngày 2 Đêm",
    fromCity: "TP. Hồ Chí Minh (SGN)",
    toCity: "Đà Lạt (DLI)",
    departDate: "2026-12-21",
    departTime: "19:00",
    flightDuration: "0g 55p",
    aircraft: "Airbus A321",
    price: 3650000,
    services: ["Vé máy bay khứ hồi", "Khách sạn trung tâm", "Xe đưa đón", "Vé tham quan"],
    itinerary: [
      { day: "Ngày 1", title: "TP.HCM – Liên Khương – Chợ Đêm Đà Lạt", desc: "Bay đến Đà Lạt, nhận phòng và thưởng thức sữa đậu nành nóng tại chợ đêm." },
      { day: "Ngày 2", title: "Đồi Chè Cầu Đất – Langbiang", desc: "Săn mây sáng sớm tại Cầu Đất, chiều chinh phục đỉnh Langbiang." },
      { day: "Ngày 3", title: "Hồ Xuân Hương – Trở về TP.HCM", desc: "Thưởng thức cà phê view đồi thông và bay về TP. Hồ Chí Minh." }
    ]
  }
];

const SUPABASE_CONFIG = {
  url: "https://lfnflqvuuutlgwjruykl.supabase.co",
  key: "sb_publishable_WkrvxKiT6otbPUPkXhdMMg_DQXwcvtc"
};

window.SUPABASE_CONFIG = SUPABASE_CONFIG;

async function supabaseFetch(path, options = {}) {
  const headers = {
    apikey: SUPABASE_CONFIG.key,
    ...(options.headers || {})
  };
  const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${path}`, {
    cache: "no-store",
    ...options,
    headers
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase error ${res.status}: ${errText}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

window.supabaseFetch = supabaseFetch;

async function loadFromSupabase() {
  const [airlinesRows, airportsRows, flightRows, tourRows, itineraryRows] = await Promise.all([
    supabaseFetch("airlines?select=id,name,logo,tagline"),
    supabaseFetch("airports?select=code,city,label"),
    supabaseFetch("flights?select=*"),
    supabaseFetch("tours?select=*"),
    supabaseFetch("tour_itineraries?select=tour_id,day_label,title,description,day_order&order=tour_id.asc,day_order.asc")
  ]);

  if (!Array.isArray(airlinesRows) || !airlinesRows.length) {
    return false;
  }

  const airlineMap = Object.fromEntries(airlinesRows.map((a) => [a.id, a]));
  const airportMap = Object.fromEntries((airportsRows || []).map((a) => [a.code, a.city]));

  const itinerariesByTour = {};
  (itineraryRows || []).forEach((ir) => {
    if (!itinerariesByTour[ir.tour_id]) itinerariesByTour[ir.tour_id] = [];
    itinerariesByTour[ir.tour_id].push({
      day: ir.day_label,
      title: ir.title,
      desc: ir.description
    });
  });

  const flights = (flightRows || []).map((r) => {
    const al = airlineMap[r.airline_id] || {};
    return {
      id: r.id,
      airline: al.name || r.airline_id,
      airlineLogo: al.logo || "",
      flightNumber: r.flight_number,
      fromCode: r.from_code,
      fromCity: airportMap[r.from_code] || r.from_code,
      toCode: r.to_code,
      toCity: airportMap[r.to_code] || r.to_code,
      departDate: r.depart_date,
      departTime: r.depart_time,
      arriveTime: r.arrive_time,
      duration: r.duration,
      tripType: r.trip_type,
      stopType: r.stop_type,
      aircraft: r.aircraft,
      services: Array.isArray(r.services_json) ? r.services_json : [],
      cabinClasses: Array.isArray(r.cabin_classes_json) ? r.cabin_classes_json : [],
      prices: {
        economy: Number(r.price_economy),
        business: Number(r.price_business)
      }
    };
  });

  const tours = (tourRows || []).map((r) => {
    const al = airlineMap[r.airline_id] || {};
    return {
      id: r.id,
      title: r.title,
      thumbnail: r.thumbnail,
      travelAgency: r.travel_agency,
      airline: al.name || r.airline_id,
      airlineLogo: al.logo || "",
      duration: r.duration,
      fromCity: r.from_city,
      toCity: r.to_city,
      departDate: r.depart_date,
      departTime: r.depart_time,
      flightDuration: r.flight_duration,
      aircraft: r.aircraft,
      price: Number(r.price),
      services: Array.isArray(r.services_json) ? r.services_json : [],
      itinerary: itinerariesByTour[r.id] || []
    };
  });

  AIRLINES.splice(0, AIRLINES.length, ...airlinesRows);
  if (Array.isArray(airportsRows) && airportsRows.length) {
    AIRPORTS.splice(0, AIRPORTS.length, ...airportsRows);
  }
  if (flights.length) FLIGHTS.splice(0, FLIGHTS.length, ...flights);
  if (tours.length) TOURS.splice(0, TOURS.length, ...tours);
  return true;
}

async function loadAppData() {
  try {
    const loaded = await loadFromSupabase();
    if (loaded) return;
  } catch (err) {
    console.warn("Không thể tải dữ liệu từ Supabase, thử fallback local API.", err);
  }

  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
    return;
  }
  try {
    const res = await fetch("/api/data", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.airlines)) AIRLINES.splice(0, AIRLINES.length, ...data.airlines);
    if (Array.isArray(data.airports)) AIRPORTS.splice(0, AIRPORTS.length, ...data.airports);
    if (Array.isArray(data.flights)) FLIGHTS.splice(0, FLIGHTS.length, ...data.flights);
    if (Array.isArray(data.tours)) TOURS.splice(0, TOURS.length, ...data.tours);
  } catch (err) {
    console.warn("Không thể tải dữ liệu từ SQLite API, đang dùng dữ liệu mặc định.", err);
  }
}

window.appDataReady = loadAppData();

