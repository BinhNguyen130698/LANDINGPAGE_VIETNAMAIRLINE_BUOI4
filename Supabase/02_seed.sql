-- Seed data cho Supabase (PostgreSQL), khớp với database/seed.sql
-- Chạy file này sau khi đã chạy 01_schema.sql

INSERT INTO airlines (id, name, logo, tagline) VALUES
  ('vna', 'Vietnam Airlines', 'images/Vietnamairline.png', 'Hãng hàng không Quốc gia'),
  ('vj', 'VietJet Air', 'images/VietjetAir.jpg', 'Bay là thích ngay'),
  ('sun', 'Sun AirLine', 'images/SunAirLine.jpg', 'Trải nghiệm bay đẳng cấp'),
  ('sq', 'Singapore Airlines', 'images/SingaporeAirlines.svg', 'A Great Way to Fly')
ON CONFLICT (id) DO NOTHING;

INSERT INTO airports (code, city, label) VALUES
  ('HAN', 'Hà Nội', 'Hà Nội (HAN)'),
  ('SGN', 'TP. Hồ Chí Minh', 'TP. Hồ Chí Minh (SGN)'),
  ('DAD', 'Đà Nẵng', 'Đà Nẵng (DAD)'),
  ('PQC', 'Phú Quốc', 'Phú Quốc (PQC)'),
  ('CXR', 'Nha Trang', 'Nha Trang (CXR)'),
  ('SIN', 'Singapore', 'Singapore (SIN)'),
  ('BKK', 'Bangkok', 'Bangkok (BKK)')
ON CONFLICT (code) DO NOTHING;

INSERT INTO flights (
  id, airline_id, flight_number, from_code, to_code,
  depart_date, depart_time, arrive_time, duration,
  trip_type, stop_type, aircraft, services_json, cabin_classes_json,
  price_economy, price_business
) VALUES
  ('VN245', 'vna', 'VN 245', 'HAN', 'SGN', '2026-12-10', '08:30', '10:40', '2g 10p', 'roundtrip', 'direct', 'Boeing 787-9 Dreamliner', '["Hành lý 23kg","Suất ăn nóng","Giải trí màn hình"]'::jsonb, '["economy","business"]'::jsonb, 1850000, 4650000),
  ('VJ135', 'vj', 'VJ 135', 'HAN', 'SGN', '2026-12-10', '05:15', '07:25', '2g 10p', 'oneway', 'direct', 'Airbus A321neo', '["Hành lý xách tay 7kg","Chọn chỗ trước"]'::jsonb, '["economy","business"]'::jsonb, 1190000, 3290000),
  ('SA302', 'sun', 'SA 302', 'HAN', 'SGN', '2026-12-10', '14:20', '16:35', '2g 15p', 'roundtrip', 'direct', 'Airbus A350-900', '["Hành lý 23kg","Suất ăn nhẹ","Wifi trên bay"]'::jsonb, '["economy","business"]'::jsonb, 1620000, 4200000),
  ('VN175', 'vna', 'VN 175', 'HAN', 'DAD', '2026-12-10', '10:00', '11:20', '1g 20p', 'roundtrip', 'direct', 'Airbus A321', '["Hành lý 23kg","Đồ uống miễn phí"]'::jsonb, '["economy","business"]'::jsonb, 1350000, 3450000),
  ('SQ183', 'sq', 'SQ 183', 'SGN', 'SIN', '2026-12-11', '16:15', '19:20', '2g 05p', 'roundtrip', 'direct', 'Boeing 777-300ER', '["Hành lý 30kg","Suất ăn 5 sao","KrisWorld Entertainment"]'::jsonb, '["economy","business"]'::jsonb, 3450000, 9800000),
  ('VN651', 'vna', 'VN 651', 'SGN', 'SIN', '2026-12-11', '09:10', '12:15', '2g 05p', 'roundtrip', 'direct', 'Airbus A350-900', '["Hành lý 23kg","Suất ăn nóng","Giải trí màn hình"]'::jsonb, '["economy","business"]'::jsonb, 2980000, 8200000),
  ('VJ812', 'vj', 'VJ 812', 'SGN', 'BKK', '2026-12-12', '19:30', '21:05', '1g 35p', 'oneway', 'direct', 'Airbus A321neo', '["Hành lý xách tay 7kg","Ưu tiên lên máy bay"]'::jsonb, '["economy"]'::jsonb, 1490000, 3890000),
  ('SA510', 'sun', 'SA 510', 'HAN', 'PQC', '2026-12-12', '07:45', '09:50', '2g 05p', 'roundtrip', 'direct', 'Airbus A321neo', '["Hành lý 20kg","Đồ uống miễn phí"]'::jsonb, '["economy","business"]'::jsonb, 1790000, 4100000),
  ('VN289', 'vna', 'VN 289', 'HAN', 'SGN', '2026-12-10', '21:15', '23:25', '2g 10p', 'oneway', 'direct', 'Airbus A350-900', '["Hành lý 23kg","Đồ uống & bánh nhẹ"]'::jsonb, '["economy","business"]'::jsonb, 1550000, 4150000),
  ('SQ192', 'sq', 'SQ 192', 'HAN', 'SIN', '2026-12-13', '12:35', '17:10', '3g 35p', 'roundtrip', 'multicity', 'Boeing 787-10 Dreamliner', '["Hành lý 30kg","Suất ăn 5 sao","Wifi miễn phí"]'::jsonb, '["economy","business"]'::jsonb, 3890000, 10900000),
  ('VJ320', 'vj', 'VJ 320', 'SGN', 'PQC', '2026-12-14', '15:10', '16:10', '1g 00p', 'roundtrip', 'direct', 'Airbus A320', '["Hành lý xách tay 7kg"]'::jsonb, '["economy"]'::jsonb, 890000, 2490000),
  ('SA408', 'sun', 'SA 408', 'DAD', 'CXR', '2026-12-15', '18:40', '20:05', '1g 25p', 'oneway', 'multicity', 'Airbus A321', '["Hành lý 20kg","Suất ăn nhẹ"]'::jsonb, '["economy","business"]'::jsonb, 1280000, 3150000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO tours (
  id, title, thumbnail, travel_agency, airline_id, duration,
  from_city, to_city, depart_date, depart_time, flight_duration, aircraft, price, services_json
) VALUES
  ('tour-phu-quoc-4n3d', 'Khám Phá Đảo Ngọc Phú Quốc - Grand World & VinWonders', 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&fit=crop', 'Vietnam Airlines Holidays', 'vna', '4 Ngày 3 Đêm', 'Hà Nội (HAN)', 'Phú Quốc (PQC)', '2026-12-12', '07:45', '2g 05p', 'Airbus A321neo', 6490000, '["Vé máy bay khứ hồi","Khách sạn 4 sao","Xe đưa đón","Hướng dẫn viên"]'::jsonb),
  ('tour-da-nang-3n2d', 'Đà Nẵng – Phố Cổ Hội An – Bà Nà Hills Cầu Vàng', 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&h=400&fit=crop', 'Vietravel', 'vj', '3 Ngày 2 Đêm', 'TP. Hồ Chí Minh (SGN)', 'Đà Nẵng (DAD)', '2026-12-14', '06:30', '1g 20p', 'Airbus A321neo', 4290000, '["Vé máy bay khứ hồi","Khách sạn 4 sao","Vé cáp treo Bà Nà","Ăn uống theo chương trình"]'::jsonb),
  ('tour-nha-trang-3n2d', 'Nha Trang – Vinpearl Harbour & Lặn Biển Hòn Mun', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop', 'Saigontourist', 'sun', '3 Ngày 2 Đêm', 'Hà Nội (HAN)', 'Nha Trang (CXR)', '2026-12-15', '09:15', '1g 50p', 'Airbus A321', 4950000, '["Vé máy bay khứ hồi","Resort 4 sao","Tàu tham quan đảo","Hướng dẫn viên"]'::jsonb),
  ('tour-singapore-4n3d', 'Singapore – Gardens by the Bay & Sentosa Đẳng Cấp', 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&fit=crop', 'Vietnam Airlines Holidays', 'sq', '4 Ngày 3 Đêm', 'TP. Hồ Chí Minh (SGN)', 'Singapore (SIN)', '2026-12-18', '16:15', '2g 05p', 'Boeing 777-300ER', 11890000, '["Vé máy bay 5 sao","Khách sạn trung tâm","Vé Gardens by the Bay","Bảo hiểm quốc tế"]'::jsonb),
  ('tour-ha-long-sapa-5n4d', 'Di Sản Vịnh Hạ Long – Đỉnh Fansipan Sapa Hùng Vĩ', 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&fit=crop', 'Vietnam Airlines Holidays', 'vna', '5 Ngày 4 Đêm', 'TP. Hồ Chí Minh (SGN)', 'Hà Nội (HAN)', '2026-12-16', '08:30', '2g 10p', 'Boeing 787-9 Dreamliner', 7850000, '["Vé máy bay khứ hồi","Du thuyền Hạ Long","Cáp treo Fansipan","Khách sạn 4 sao"]'::jsonb),
  ('tour-quy-nhon-3n2d', 'Quy Nhơn – Kỳ Co Eo Gió & Tháp Đôi Chăm Pa', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop', 'Fiditour', 'vj', '3 Ngày 2 Đêm', 'Hà Nội (HAN)', 'Quy Nhơn (UIH)', '2026-12-19', '13:10', '1g 35p', 'Airbus A320', 3990000, '["Vé máy bay khứ hồi","Khách sạn gần biển","Cano đảo Kỳ Co","Ăn hải sản"]'::jsonb),
  ('tour-bangkok-5n4d', 'Bangkok – Pattaya – Đảo San Hô Coral & Chùa Vàng', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&h=400&fit=crop', 'Vietnam Airlines Holidays', 'vna', '5 Ngày 4 Đêm', 'Hà Nội (HAN)', 'Bangkok (BKK)', '2026-12-20', '11:20', '1g 55p', 'Airbus A350-900', 8490000, '["Vé máy bay khứ hồi","Khách sạn 4 sao","Du thuyền sông Chao Phraya","Hướng dẫn viên"]'::jsonb),
  ('tour-da-lat-3n2d', 'Đà Lạt – Thành Phố Ngàn Hoa & Săn Mây Cầu Đất', 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop', 'Sun World Travel', 'sun', '3 Ngày 2 Đêm', 'TP. Hồ Chí Minh (SGN)', 'Đà Lạt (DLI)', '2026-12-21', '19:00', '0g 55p', 'Airbus A321', 3650000, '["Vé máy bay khứ hồi","Khách sạn trung tâm","Xe đưa đón","Vé tham quan"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

DELETE FROM tour_itineraries;

INSERT INTO tour_itineraries (tour_id, day_order, day_label, title, description) VALUES
  ('tour-phu-quoc-4n3d', 1, 'Ngày 1', 'Hà Nội – Phú Quốc – Grand World', 'Đón khách tại sân bay Nội Bài, bay thẳng Phú Quốc. Nhận phòng khách sạn và tự do tham quan thành phố không ngủ Grand World.'),
  ('tour-phu-quoc-4n3d', 2, 'Ngày 2', 'Tour 4 Đảo – Cáp Treo Hòn Thơm', 'Trải nghiệm cáp treo vượt biển dài nhất thế giới, lặn ngắm san hô tại Hòn Gầm Ghì và dùng bữa trưa hải sản.'),
  ('tour-phu-quoc-4n3d', 3, 'Ngày 3', 'VinWonders & Vinpearl Safari', 'Khám phá công viên chủ đề hàng đầu châu Á và vườn thú bán hoang dã Safari Phú Quốc.'),
  ('tour-phu-quoc-4n3d', 4, 'Ngày 4', 'Mua sắm đặc sản – Trở về Hà Nội', 'Tham quan cơ sở nước mắm truyền thống, ngọc trai và làm thủ tục bay về Hà Nội.'),

  ('tour-da-nang-3n2d', 1, 'Ngày 1', 'TP.HCM – Đà Nẵng – Phố Cổ Hội An', 'Bay đến Đà Nẵng, tham quan Ngũ Hành Sơn và dạo bước ngắm đèn lồng phố cổ Hội An buổi tối.'),
  ('tour-da-nang-3n2d', 2, 'Ngày 2', 'Khu du lịch Bà Nà Hills – Cầu Vàng', 'Lên đỉnh Bà Nà bằng cáp treo, check-in Cầu Vàng, Làng Pháp và vui chơi tại Fantasy Park.'),
  ('tour-da-nang-3n2d', 3, 'Ngày 3', 'Bán đảo Sơn Trà – Trở về TP.HCM', 'Viếng chùa Linh Ứng, tắm biển Mỹ Khê và ra sân bay Đà Nẵng trở về.'),

  ('tour-nha-trang-3n2d', 1, 'Ngày 1', 'Hà Nội – Cam Ranh – Tháp Bà Ponagar', 'Đáp sân bay Cam Ranh, nhận phòng khách sạn ven biển và tham quan Tháp Bà Ponagar.'),
  ('tour-nha-trang-3n2d', 2, 'Ngày 2', 'Vịnh Nha Trang – Hòn Mun – Vinpearl', 'Du ngoạn vịnh Nha Trang, tắm biển và trải nghiệm khu vui chơi giải trí VinWonders.'),
  ('tour-nha-trang-3n2d', 3, 'Ngày 3', 'Chợ Đầm – Bay về Hà Nội', 'Mua sắm đặc sản yến sào, hải sản khô và đáp chuyến bay về Hà Nội.'),

  ('tour-singapore-4n3d', 1, 'Ngày 1', 'TP.HCM – Singapore – Jewel Changi', 'Bay cùng Singapore Airlines, chiêm ngưỡng thác nước Rain Vortex tại Jewel Changi.'),
  ('tour-singapore-4n3d', 2, 'Ngày 2', 'Merlion Park – Gardens by the Bay', 'Tham quan công viên Sư Tử Biển, nhà hát Esplanade và khu vườn sinh thái Gardens by the Bay.'),
  ('tour-singapore-4n3d', 3, 'Ngày 3', 'Đảo Sentosa – Universal Studios', 'Trải nghiệm công viên giải trí Universal Studios Singapore và thủy cung S.E.A Aquarium.'),
  ('tour-singapore-4n3d', 4, 'Ngày 4', 'Orchard Road – Về TP.HCM', 'Tự do mua sắm tại thiên đường Orchard Road trước khi ra sân bay về nước.'),

  ('tour-ha-long-sapa-5n4d', 1, 'Ngày 1', 'TP.HCM – Hà Nội – Phố Cổ', 'Bay ra Hà Nội, tham quan Hồ Gươm, Văn Miếu và thưởng thức ẩm thực phố cổ.'),
  ('tour-ha-long-sapa-5n4d', 2, 'Ngày 2', 'Vịnh Hạ Long – Hang Sửng Sốt', 'Lên du thuyền tham quan kỳ quan thiên nhiên thế giới Vịnh Hạ Long và đảo Titop.'),
  ('tour-ha-long-sapa-5n4d', 3, 'Ngày 3', 'Hà Nội – Sapa – Bản Cát Cát', 'Di chuyển lên thị trấn sương mù Sapa, khám phá bản làng dân tộc H''Mông.'),
  ('tour-ha-long-sapa-5n4d', 4, 'Ngày 4', 'Chinh phục Nóc Nhà Đông Dương Fansipan', 'Đi cáp treo lên đỉnh Fansipan 3.143m săn mây.'),
  ('tour-ha-long-sapa-5n4d', 5, 'Ngày 5', 'Sapa – Nội Bài – TP.HCM', 'Mua quà lưu niệm Tây Bắc và bay về lại TP. Hồ Chí Minh.'),

  ('tour-quy-nhon-3n2d', 1, 'Ngày 1', 'Hà Nội – Quy Nhơn – Ghềnh Ráng', 'Đáp sân bay Phù Cát, tham quan khu du lịch Ghềnh Ráng Tiên Sa và bãi tắm Hoàng Hậu.'),
  ('tour-quy-nhon-3n2d', 2, 'Ngày 2', 'Kỳ Co – Eo Gió – Tịnh Xá Ngọc Hòa', 'Đi cano ra bãi biển Kỳ Co nước trong vắt, ngắm hoàng hôn tại Eo Gió.'),
  ('tour-quy-nhon-3n2d', 3, 'Ngày 3', 'Tháp Đôi – Bay về Hà Nội', 'Tham quan cụm Tháp Đôi Chăm Pa cổ kính và trở về Hà Nội.'),

  ('tour-bangkok-5n4d', 1, 'Ngày 1', 'Hà Nội – Bangkok – Pattaya', 'Đáp sân bay Suvarnabhumi, di chuyển về thành phố biển Pattaya.'),
  ('tour-bangkok-5n4d', 2, 'Ngày 2', 'Đảo San Hô Coral – Trân Bảo Phật Sơn', 'Tắm biển đảo Coral, tham quan núi Phật Vàng và xem Alcazar Show.'),
  ('tour-bangkok-5n4d', 3, 'Ngày 3', 'Pattaya – Bangkok – Chùa Thuyền', 'Quay về Bangkok, viếng Wat Yannawa và dạo thuyền trên sông Chao Phraya.'),
  ('tour-bangkok-5n4d', 4, 'Ngày 4', 'Chùa Phật Vàng – Mua sắm IconSiam', 'Tự do mua sắm tại trung tâm thương mại lớn nhất Bangkok.'),
  ('tour-bangkok-5n4d', 5, 'Ngày 5', 'Bangkok – Trở về Hà Nội', 'Làm thủ tục xuất cảnh và bay về Hà Nội.'),

  ('tour-da-lat-3n2d', 1, 'Ngày 1', 'TP.HCM – Liên Khương – Chợ Đêm Đà Lạt', 'Bay đến Đà Lạt, nhận phòng và thưởng thức sữa đậu nành nóng tại chợ đêm.'),
  ('tour-da-lat-3n2d', 2, 'Ngày 2', 'Đồi Chè Cầu Đất – Langbiang', 'Săn mây sáng sớm tại Cầu Đất, chiều chinh phục đỉnh Langbiang.'),
  ('tour-da-lat-3n2d', 3, 'Ngày 3', 'Hồ Xuân Hương – Trở về TP.HCM', 'Thưởng thức cà phê view đồi thông và bay về TP. Hồ Chí Minh.');
