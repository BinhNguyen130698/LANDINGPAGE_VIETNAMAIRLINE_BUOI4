-- Schema PostgreSQL (Supabase) cho website Vietnam Airlines
-- Chạy file này đầu tiên trong Supabase SQL Editor

DROP TABLE IF EXISTS booking_items CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS tour_itineraries CASCADE;
DROP TABLE IF EXISTS tours CASCADE;
DROP TABLE IF EXISTS flights CASCADE;
DROP TABLE IF EXISTS airports CASCADE;
DROP TABLE IF EXISTS airlines CASCADE;

CREATE TABLE airlines (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  logo TEXT NOT NULL,
  tagline TEXT
);

CREATE TABLE airports (
  code TEXT PRIMARY KEY,
  city TEXT NOT NULL,
  label TEXT NOT NULL
);

CREATE TABLE flights (
  id TEXT PRIMARY KEY,
  airline_id TEXT NOT NULL REFERENCES airlines(id) ON UPDATE CASCADE,
  flight_number TEXT NOT NULL,
  from_code TEXT NOT NULL REFERENCES airports(code) ON UPDATE CASCADE,
  to_code TEXT NOT NULL REFERENCES airports(code) ON UPDATE CASCADE,
  depart_date DATE NOT NULL,
  depart_time TEXT NOT NULL,
  arrive_time TEXT NOT NULL,
  duration TEXT NOT NULL,
  trip_type TEXT NOT NULL CHECK (trip_type IN ('roundtrip', 'oneway')),
  stop_type TEXT NOT NULL CHECK (stop_type IN ('direct', 'multicity')),
  aircraft TEXT NOT NULL,
  services_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  cabin_classes_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  price_economy BIGINT NOT NULL CHECK (price_economy >= 0),
  price_business BIGINT NOT NULL CHECK (price_business >= 0)
);

CREATE TABLE tours (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  thumbnail TEXT NOT NULL,
  travel_agency TEXT NOT NULL,
  airline_id TEXT NOT NULL REFERENCES airlines(id) ON UPDATE CASCADE,
  duration TEXT NOT NULL,
  from_city TEXT NOT NULL,
  to_city TEXT NOT NULL,
  depart_date DATE NOT NULL,
  depart_time TEXT NOT NULL,
  flight_duration TEXT NOT NULL,
  aircraft TEXT NOT NULL,
  price BIGINT NOT NULL CHECK (price >= 0),
  services_json JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE tour_itineraries (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tour_id TEXT NOT NULL REFERENCES tours(id) ON DELETE CASCADE,
  day_order INTEGER NOT NULL,
  day_label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE bookings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  total_amount BIGINT NOT NULL CHECK (total_amount >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE booking_items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_id BIGINT NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('flight', 'tour')),
  item_ref_id TEXT NOT NULL,
  title TEXT NOT NULL,
  fare_class TEXT NOT NULL,
  unit_price BIGINT NOT NULL CHECK (unit_price >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0)
);

CREATE INDEX idx_flights_route ON flights(from_code, to_code);
CREATE INDEX idx_flights_airline ON flights(airline_id);
CREATE INDEX idx_tours_airline ON tours(airline_id);
CREATE INDEX idx_itineraries_tour ON tour_itineraries(tour_id);
CREATE INDEX idx_booking_items_booking ON booking_items(booking_id);

-- Cấp quyền truy cập schema & bảng cho role anon / authenticated (bắt buộc cho Supabase REST API)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON airlines, airports, flights, tours, tour_itineraries TO anon, authenticated;
GRANT INSERT, SELECT ON bookings TO anon, authenticated;
GRANT INSERT ON booking_items TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Bật Row Level Security (RLS) cho Supabase
ALTER TABLE airlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE airports ENABLE ROW LEVEL SECURITY;
ALTER TABLE flights ENABLE ROW LEVEL SECURITY;
ALTER TABLE tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE tour_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_items ENABLE ROW LEVEL SECURITY;

-- Cho phép đọc công khai dữ liệu chuyến bay, tour, sân bay, hãng bay
CREATE POLICY "Public read airlines" ON airlines FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read airports" ON airports FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read flights" ON flights FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read tours" ON tours FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read tour_itineraries" ON tour_itineraries FOR SELECT TO anon, authenticated USING (true);

-- Cho phép khách đặt chỗ (tạo booking & booking_items)
CREATE POLICY "Public insert bookings" ON bookings FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Public read bookings" ON bookings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public insert booking_items" ON booking_items FOR INSERT TO anon, authenticated WITH CHECK (true);
