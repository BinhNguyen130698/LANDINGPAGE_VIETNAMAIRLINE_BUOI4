import json
import random
import sqlite3
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "database" / "vietnam_airlines.db"
PORT = 8000


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def fetch_all_data():
    conn = get_db_connection()
    try:
        airlines_rows = conn.execute("SELECT id, name, logo, tagline FROM airlines").fetchall()
        airlines = [dict(row) for row in airlines_rows]
        airline_map = {a["id"]: a for a in airlines}

        airports = [dict(row) for row in conn.execute("SELECT code, city, label FROM airports").fetchall()]
        airport_map = {a["code"]: a["city"] for a in airports}

        flight_rows = conn.execute("SELECT * FROM flights").fetchall()
        flights = []
        for r in flight_rows:
            al = airline_map.get(r["airline_id"], {})
            flights.append({
                "id": r["id"],
                "airline": al.get("name", r["airline_id"]),
                "airlineLogo": al.get("logo", ""),
                "flightNumber": r["flight_number"],
                "fromCode": r["from_code"],
                "fromCity": airport_map.get(r["from_code"], r["from_code"]),
                "toCode": r["to_code"],
                "toCity": airport_map.get(r["to_code"], r["to_code"]),
                "departDate": r["depart_date"],
                "departTime": r["depart_time"],
                "arriveTime": r["arrive_time"],
                "duration": r["duration"],
                "tripType": r["trip_type"],
                "stopType": r["stop_type"],
                "aircraft": r["aircraft"],
                "services": json.loads(r["services_json"]),
                "cabinClasses": json.loads(r["cabin_classes_json"]),
                "prices": {
                    "economy": r["price_economy"],
                    "business": r["price_business"],
                },
            })

        tour_rows = conn.execute("SELECT * FROM tours").fetchall()
        itinerary_rows = conn.execute(
            "SELECT tour_id, day_label, title, description FROM tour_itineraries ORDER BY tour_id, day_order"
        ).fetchall()
        itineraries_by_tour = {}
        for ir in itinerary_rows:
            itineraries_by_tour.setdefault(ir["tour_id"], []).append({
                "day": ir["day_label"],
                "title": ir["title"],
                "desc": ir["description"],
            })

        tours = []
        for r in tour_rows:
            al = airline_map.get(r["airline_id"], {})
            tours.append({
                "id": r["id"],
                "title": r["title"],
                "thumbnail": r["thumbnail"],
                "travelAgency": r["travel_agency"],
                "airline": al.get("name", r["airline_id"]),
                "airlineLogo": al.get("logo", ""),
                "duration": r["duration"],
                "fromCity": r["from_city"],
                "toCity": r["to_city"],
                "departDate": r["depart_date"],
                "departTime": r["depart_time"],
                "flightDuration": r["flight_duration"],
                "aircraft": r["aircraft"],
                "price": r["price"],
                "services": json.loads(r["services_json"]),
                "itinerary": itineraries_by_tour.get(r["id"], []),
            })

        return {
            "airlines": airlines,
            "airports": airports,
            "flights": flights,
            "tours": tours,
        }
    finally:
        conn.close()


def create_booking(payload):
    customer_name = (payload.get("customerName") or "").strip()
    customer_phone = (payload.get("customerPhone") or "").strip()
    customer_email = (payload.get("customerEmail") or "").strip()
    items = payload.get("items") or []

    if not customer_name or not customer_phone or not customer_email or not items:
        raise ValueError("Thiếu thông tin khách hàng hoặc giỏ hàng trống.")

    total_amount = sum(int(item["unitPrice"]) * int(item["quantity"]) for item in items)
    booking_code = f"VNA-{random.randint(100000, 999999)}"

    conn = get_db_connection()
    try:
        cur = conn.cursor()
        cur.execute(
            """
            INSERT INTO bookings (booking_code, customer_name, customer_phone, customer_email, total_amount)
            VALUES (?, ?, ?, ?, ?)
            """,
            (booking_code, customer_name, customer_phone, customer_email, total_amount),
        )
        booking_id = cur.lastrowid

        for item in items:
            cur.execute(
                """
                INSERT INTO booking_items (booking_id, item_type, item_ref_id, title, fare_class, unit_price, quantity)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    booking_id,
                    item.get("type", "flight"),
                    str(item.get("id", "")),
                    item.get("title", ""),
                    item.get("fareClass", "Tiêu chuẩn"),
                    int(item["unitPrice"]),
                    int(item["quantity"]),
                ),
            )
        conn.commit()
        return booking_code
    finally:
        conn.close()


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def send_json(self, status_code, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/data":
            try:
                data = fetch_all_data()
                self.send_json(200, data)
            except Exception as exc:
                self.send_json(500, {"error": str(exc)})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/bookings":
            try:
                length = int(self.headers.get("Content-Length", 0))
                raw = self.rfile.read(length).decode("utf-8")
                payload = json.loads(raw) if raw else {}
                booking_code = create_booking(payload)
                self.send_json(201, {"success": True, "bookingCode": booking_code})
            except ValueError as exc:
                self.send_json(400, {"success": False, "error": str(exc)})
            except Exception as exc:
                self.send_json(500, {"success": False, "error": str(exc)})
            return
        self.send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), AppHandler)
    print(f"Vietnam Airlines SQLite Server running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()
