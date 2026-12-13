-- Schema SQLite cho website Vietnam Airlines
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS booking_items;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS tour_itineraries;
DROP TABLE IF EXISTS tours;
DROP TABLE IF EXISTS flights;
DROP TABLE IF EXISTS airports;
DROP TABLE IF EXISTS airlines;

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
  airline_id TEXT NOT NULL,
  flight_number TEXT NOT NULL,
  from_code TEXT NOT NULL,
  to_code TEXT NOT NULL,
  depart_date TEXT NOT NULL,
  depart_time TEXT NOT NULL,
  arrive_time TEXT NOT NULL,
  duration TEXT NOT NULL,
  trip_type TEXT NOT NULL CHECK (trip_type IN ('roundtrip', 'oneway')),
  stop_type TEXT NOT NULL CHECK (stop_type IN ('direct', 'multicity')),
  aircraft TEXT NOT NULL,
  services_json TEXT NOT NULL,
  cabin_classes_json TEXT NOT NULL,
  price_economy INTEGER NOT NULL,
  price_business INTEGER NOT NULL,
  FOREIGN KEY (airline_id) REFERENCES airlines(id),
  FOREIGN KEY (from_code) REFERENCES airports(code),
  FOREIGN KEY (to_code) REFERENCES airports(code)
);

CREATE TABLE tours (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  thumbnail TEXT NOT NULL,
  travel_agency TEXT NOT NULL,
  airline_id TEXT NOT NULL,
  duration TEXT NOT NULL,
  from_city TEXT NOT NULL,
  to_city TEXT NOT NULL,
  depart_date TEXT NOT NULL,
  depart_time TEXT NOT NULL,
  flight_duration TEXT NOT NULL,
  aircraft TEXT NOT NULL,
  price INTEGER NOT NULL,
  services_json TEXT NOT NULL,
  FOREIGN KEY (airline_id) REFERENCES airlines(id)
);

CREATE TABLE tour_itineraries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tour_id TEXT NOT NULL,
  day_order INTEGER NOT NULL,
  day_label TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);

CREATE TABLE bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  total_amount INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE booking_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER NOT NULL,
  item_type TEXT NOT NULL CHECK (item_type IN ('flight', 'tour')),
  item_ref_id TEXT NOT NULL,
  title TEXT NOT NULL,
  fare_class TEXT NOT NULL,
  unit_price INTEGER NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE INDEX idx_flights_route ON flights(from_code, to_code);
CREATE INDEX idx_flights_airline ON flights(airline_id);
CREATE INDEX idx_tours_airline ON tours(airline_id);
CREATE INDEX idx_itineraries_tour ON tour_itineraries(tour_id);
CREATE INDEX idx_booking_items_booking ON booking_items(booking_id);
